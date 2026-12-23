import { betterAuth } from "better-auth";
import { getOAuthState } from "better-auth/api";
import referralConfig from "../referrals/config.js";
import referralModule from "../referrals/repository.js";
import { fromNodeHeaders, toNodeHandler } from "better-auth/node";
import workspaceModule from "./workspace-repository.js";
import profileModule from "./profile-repository.js";
import accountActivationModule from "./account-activation-notifier.js";
import liveShopConfig from "../live-shop-config.js";
import downgradeNotifierModule from "./downgrade-notifier.js";

const { WorkspaceRepository } = workspaceModule;
const { ProfileRepository } = profileModule;
const { AccountActivationNotifier } = accountActivationModule;
const { DowngradeNotifier } = downgradeNotifierModule;

function requireSetting(env, name) {
  const value = String(env?.[name] || "").trim();
  if (!value) throw new Error(`${name} is required when the Better Auth compatibility spike is enabled`);
  return value;
}

function readBaseUrl(env) {
  const value = requireSetting(env, "BETTER_AUTH_URL");
  try {
    return new URL(value).toString().replace(/\/$/, "");
  } catch (_error) {
    throw new Error("BETTER_AUTH_URL must be an absolute URL");
  }
}

export function createBetterAuthOptions(options = {}) {
  const env = options.env || process.env;
  const database = options.database;
  if (!database) throw new Error("A MySQL pool is required by Immersa Auth");

  const secret = requireSetting(env, "BETTER_AUTH_SECRET");
  if (secret.length < 32) throw new Error("BETTER_AUTH_SECRET must contain at least 32 characters");

  const emailSender = options.emailSender;
  const googleClientId = String(env.GOOGLE_CLIENT_ID || "").trim();
  const googleClientSecret = String(env.GOOGLE_CLIENT_SECRET || "").trim();
  if (Boolean(googleClientId) !== Boolean(googleClientSecret)) {
    throw new Error("GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET must be configured together");
  }

  const workspaces = options.workspaces || new WorkspaceRepository(database, { env });
  const accountNotifier = options.accountNotifier || null;
  const baseURL = readBaseUrl(env);
  const referrals = options.referrals || (referralConfig.referralsEnabled(env) ? new referralModule.ReferralRepository(database) : null);
  async function confirmReferral(user) {
    await referrals.confirm(user.id).catch(error => console.error("[referrals] account confirmation", error.code || error.name));
  }
  const authOptions = {
    appName: "IMMERSA",
    baseURL,
    secret,
    database,
    advanced: {
      ipAddress: {
        ipAddressHeaders: ["x-real-ip"]
      }
    },
    emailAndPassword: {
      enabled: true,
      ...(liveShopConfig.liveShopDemoEnabled(env) ? { disableSignUp: true } : {}),
      requireEmailVerification: true,
      ...(emailSender ? {
        sendResetPassword: async ({ user, url }) => emailSender({
          kind: "password-reset",
          to: user.email,
          name: user.name,
          url
        })
      } : {})
    },
    ...(emailSender ? {
      emailVerification: {
        sendOnSignUp: true,
        sendOnSignIn: true,
        autoSignInAfterVerification: true,
        ...(referrals ? { afterEmailVerification: confirmReferral } : {}),
        sendVerificationEmail: async ({ user, url }) => emailSender({
          kind: "email-verification",
          to: user.email,
          name: user.name,
          url
        })
      }
    } : {}),
    ...(googleClientId ? {
      socialProviders: {
        google: { clientId: googleClientId, clientSecret: googleClientSecret }
      }
    } : {}),
    databaseHooks: {
      user: {
        create: {
          after: async (user, ctx) => {
            if (referrals && ctx) {
              const callbackURL = ctx.path === "/sign-up/email" ? ctx.body?.callbackURL
                : ctx.path === "/callback/:id" ? (await getOAuthState())?.callbackURL : "";
              const token = referralConfig.signupIntent(callbackURL, baseURL);
              // Better Auth invokes this only for a user it actually created.
              if (token) await referrals.attributeNewUser(user, token);
            }
            await workspaces.ensurePersonalWorkspace(user);
          }
        }
      },
      ...(accountNotifier ? {
        session: {
          create: {
            after: (session) => {
              Promise.resolve(accountNotifier.notify(session)).catch((error) => {
                console.error("Unable to schedule Immersa account activation notification", error);
              });
            }
          }
        }
      } : {})
    }
  };

  return authOptions;
}

export function createBetterAuthRuntime(options = {}) {
  const workspaces = options.workspaces || new WorkspaceRepository(options.database, { env: options.env, preserveImpact: options.preserveImpact });
  const profiles = options.profiles || new ProfileRepository(options.database);
  const accountNotifier = options.accountNotifier || new AccountActivationNotifier(options.database, {
    emailSender: options.emailSender,
    env: options.env || process.env,
    logger: options.logger || console
  });
  const downgradeNotifier = options.downgradeNotifier || new DowngradeNotifier(options.database, {
    emailSender: options.emailSender,
    env: options.env || process.env,
    logger: options.logger || console
  });
  const auth = betterAuth(createBetterAuthOptions({ ...options, workspaces, accountNotifier }));

  return {
    auth,
    workspaces,
    profiles,
    accountNotifier,
    downgradeNotifier,
    capabilities: {
      email: Boolean(options.emailSender) || liveShopConfig.liveShopDemoEnabled(options.env),
      ...(liveShopConfig.liveShopDemoEnabled(options.env) ? { passwordOnly: true } : {}),
      google: Boolean(String((options.env || process.env).GOOGLE_CLIENT_ID || "").trim())
    },
    handler: toNodeHandler(auth),
    async getSession(nodeHeaders = {}) {
      return auth.api.getSession({ headers: fromNodeHeaders(nodeHeaders) });
    },
    async getAccountContext(nodeHeaders = {}) {
      const session = await auth.api.getSession({ headers: fromNodeHeaders(nodeHeaders) });
      return workspaces.accountContext(session);
    }
  };
}
