const { test } = require("node:test");
const assert = require("node:assert/strict");
const { randomBytes, randomUUID } = require("node:crypto");
const { createSessionProof, signupIntent, referralsEnabled } = require("../referrals/config");
const { publicProfile, profileInput } = require("../referrals/repository");

test("the referrals program is scoped to Railway Beta and can be turned off", () => {
  const beta = { RAILWAY_ENVIRONMENT_ID: "9ae7d5ba-2954-4c96-818a-ee918310e20d", NODE_ENV: "production" };
  assert.equal(referralsEnabled(beta), true);
  assert.equal(referralsEnabled({ ...beta, IMMERSA_REFERRALS_ENABLED: "false" }), false);
  assert.equal(referralsEnabled({ ...beta, RAILWAY_ENVIRONMENT_ID: "temporal", IMMERSA_REFERRALS_ENABLED: "true" }), false);
  assert.equal(referralsEnabled({ NODE_ENV: "production", IMMERSA_REFERRALS_ENABLED: "true" }), false);
});

test("audience receipts bind an invitation and a browser identity", () => {
  const secret = randomBytes(32);
  const proof = createSessionProof(secret);
  const id = randomUUID();
  const visitorId = "aud_" + randomUUID();
  const receipt = proof.issue(id, visitorId);
  assert.deepEqual(proof.read(receipt), { id, visitorId });
  assert.equal(createSessionProof(randomBytes(32)).read(receipt), null);
  assert.equal(proof.read(receipt.replace(/^[^.]/, receipt.startsWith("A") ? "B" : "A")), null);
  assert.equal(proof.issue(id, "invalid*"), "");
});

test("the signup callback carries only a valid same-origin opaque intent", () => {
  const token = randomBytes(32).toString("base64url");
  const base = "https://beta.immersalive.com";
  const path = "/referidos/bienvenida/" + token;
  assert.equal(signupIntent(path, base), token);
  assert.equal(signupIntent(base + path, base), token);
  assert.equal(signupIntent("https://otro.example" + path, base), "");
  assert.equal(signupIntent("/home?ref=" + token, base), "");
  assert.equal(signupIntent("/referidos/bienvenida/referidor", base), "");
});

test("public invitation data never contains the private delivery link or account data", () => {
  const input = { alias: " Autora ", publicName: "Autora", title: "Invitación", message: "Hola", buttonText: "Crear cuenta", benefit: "Libro", benefitUrl: "https://example.test/libro" };
  const profile = profileInput(input);
  const card = publicProfile({ ...profile, id: randomUUID(), user_id: randomUUID(), email: "private@example.test" });
  assert.equal(card.alias, "autora");
  assert.equal(card.benefit, "Libro");
  assert.equal(card.benefitUrl, undefined);
  assert.equal(card.user_id, undefined);
  assert.equal(card.email, undefined);
  assert.throws(() => profileInput({ ...input, benefitUrl: "javascript:alert(1)" }), { status: 400 });
});

test("email attribution is invoked only by Better Auth's new account hook", async () => {
  const { createBetterAuthOptions } = await import("../auth/better-auth-runtime.mjs");
  const attributed = [];
  const confirmed = [];
  const token = randomBytes(32).toString("base64url");
  const callbackURL = "/referidos/bienvenida/" + token;
  const user = { id: "new-user" };
  const options = createBetterAuthOptions({
    database: {},
    env: { BETTER_AUTH_URL: "https://beta.immersalive.com", BETTER_AUTH_SECRET: "x".repeat(32) },
    workspaces: { async ensurePersonalWorkspace() {} },
    emailSender: async () => {},
    referrals: {
      async attributeNewUser(...args) { attributed.push(args); },
      async confirm(id) { confirmed.push(id); }
    }
  });
  const created = options.databaseHooks.user.create.after;
  await created(user, { path: "/sign-in/email", body: { callbackURL } });
  assert.deepEqual(attributed, []);
  await created(user, { path: "/sign-up/email", body: { callbackURL } });
  await options.emailVerification.afterEmailVerification(user);
  assert.deepEqual(attributed, [[user, token]]);
  assert.deepEqual(confirmed, [user.id]);
});
