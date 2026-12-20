const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { readDeckSlideOrder } = require('./deck-slide-order');
const { DEMO_ACCESS_TOKEN, DEMO_PUBLIC_ID } = require('./commercial/repository');
const { FULL_ACCESS_TOKEN, FULL_PUBLIC_ID } = require('./commercial/full-room');
const { applyBusinessBrand } = require('./commercial/white-label');

const ACCESS_TOKEN_PATTERN = /^a_[a-z0-9]{10}$/;
const isAccessToken = (token) => ACCESS_TOKEN_PATTERN.test(token) || DEMO_ACCESS_TOKEN.test(token) || FULL_ACCESS_TOKEN.test(token);
const PUBLIC_ID_PATTERN = /^p_[a-z0-9]+$/;
const TOKEN_ALPHABET = 'abcdefghijklmnopqrstuvwxyz0123456789';
const VALID_ROLES = new Set(['speaker', 'stage', 'audience', 'screen', 'viewer']);
const ROLE_ACCESS_COOKIE_PREFIX = 'immersa_role_access_';
const ROLE_ACCESS_TTL_SECONDS = 120;
const ROLE_GUARD_SECRET = process.env.IMMERSA_ROUTE_GUARD_SECRET || process.env.SESSION_SECRET || process.env.COOKIE_SECRET || crypto.randomBytes(32).toString('hex');

function randomTokenSuffix(length) {
  const bytes = crypto.randomBytes(length);
  let suffix = '';
  for (const byte of bytes) suffix += TOKEN_ALPHABET[byte % TOKEN_ALPHABET.length];
  return suffix;
}

function generateAccessToken() {
  return 'a_' + randomTokenSuffix(10);
}

function generatePublicId() {
  return 'p_' + randomTokenSuffix(8);
}

function isValidRole(role) {
  return VALID_ROLES.has(String(role || '').trim());
}

function normalizeAccessLinkStore(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.access_links)) return data.access_links;
  return [];
}

async function readJsonFile(filePath, fallback) {
  try {
    return JSON.parse(await fs.promises.readFile(filePath, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return fallback;
    throw error;
  }
}

async function writeJsonFile(filePath, data) {
  await fs.promises.mkdir(path.dirname(filePath), { recursive: true });
  await fs.promises.writeFile(filePath, JSON.stringify(data, null, 2) + '\n');
}

async function loadAccessLinks(storePath) {
  return normalizeAccessLinkStore(await readJsonFile(storePath, []));
}

async function saveAccessLinks(storePath, accessLinks) {
  await writeJsonFile(storePath, accessLinks);
}

function publicDeckFromManifest(manifest, entryName) {
  const deckId = manifest.deckId || entryName;
  return {
    deckId,
    title: manifest.title || entryName,
    session_id: manifest.session_id,
    ratio: manifest.ratio || '16:9',
    status: manifest.status || 'ready',
    conversionStatus: manifest.conversion?.status || 'ready'
  };
}

async function findDeckManifestBySessionId(sessionId, deckDirs) {
  for (const rootDir of deckDirs) {
    let entries = [];
    try {
      entries = await fs.promises.readdir(rootDir, { withFileTypes: true });
    } catch (error) {
      if (error.code === 'ENOENT') continue;
      throw error;
    }

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const manifestPath = path.join(rootDir, entry.name, 'manifest.json');
      try {
        const manifest = JSON.parse(await fs.promises.readFile(manifestPath, 'utf8'));
        if (manifest.session_id !== sessionId) continue;
        const { manifest: ordered } = await readDeckSlideOrder(path.dirname(manifestPath), manifest);
        return { manifest: ordered, deck: publicDeckFromManifest(ordered, entry.name) };
      } catch (error) {
        if (error.code !== 'ENOENT') console.warn('Skipping deck manifest', manifestPath, error.message);
      }
    }
  }

  return null;
}

async function findDeckBySessionId(sessionId, deckDirs) {
  const result = await findDeckManifestBySessionId(sessionId, deckDirs);
  return result?.deck || null;
}

async function findDeckManifestByDeckId(deckId, deckDirs) {
  const normalizedDeckId = String(deckId || '').trim();
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(normalizedDeckId)) return null;
  for (const rootDir of deckDirs) {
    try {
      const { manifest } = await readDeckSlideOrder(path.join(rootDir, normalizedDeckId));
      return { manifest, deck: publicDeckFromManifest(manifest, normalizedDeckId) };
    } catch (error) {
      if (error.code !== 'ENOENT') console.warn('Skipping deck manifest', manifestPath, error.message);
    }
  }
  return null;
}

async function findDeckManifestForAccessLink(accessLink, deckDirs) {
  if (accessLink?.deck_id) {
    const byId = await findDeckManifestByDeckId(accessLink.deck_id, deckDirs);
    if (byId) return byId;
  }
  return findDeckManifestBySessionId(accessLink?.session_id, deckDirs);
}

async function findDeckForAccessLink(accessLink, deckDirs) {
  return (await findDeckManifestForAccessLink(accessLink, deckDirs))?.deck || null;
}

function publicAccessLink(accessLink, deck = null) {
  return {
    access_token: accessLink.access_token,
    public_id: accessLink.public_id,
    session_id: accessLink.session_id,
    role: accessLink.role,
    demo_role: deck?.systemDemo?.role || "",
    created_at: accessLink.created_at,
    active: accessLink.active,
    deck
  };
}

function presentationOpenResponse(accessLink, manifest, deck) {
  const slides = Array.isArray(manifest.slides) ? manifest.slides : [];
  const status = manifest.status || 'ready';
  const conversionStatus = manifest.conversion?.status || 'ready';
  const realSlideCount = (status === 'converted' && conversionStatus === 'completed') || (status === 'ready' && conversionStatus === 'ready');
  const manifestUrl = '/decks/' + encodeURIComponent(deck.deckId) + '/manifest.json';

  return {
    access_token: accessLink.access_token,
    public_id: accessLink.public_id,
    session_id: accessLink.session_id,
    role: accessLink.role,
    active: accessLink.active,
    deckId: deck.deckId,
    title: deck.title,
    ratio: manifest.ratio || '16:9',
    status,
    conversionStatus,
    conversionMessage: manifest.conversion?.message || '',
    slides,
    slideCount: realSlideCount ? slides.length : null,
    placeholderSlides: realSlideCount ? 0 : slides.length,
    manifestUrl,
    manifest: {
      deckId: deck.deckId,
      title: deck.title,
      session_id: accessLink.session_id,
      ratio: manifest.ratio || '16:9',
      status,
      source: manifest.source,
      slides,
      conversion: manifest.conversion,
      url: manifestUrl
    },
    deck
  };
}

function findRelatedAccessLink(accessLinks, sessionId, role, privateRoleTokens) {
  return accessLinks.find((link) => link.session_id === sessionId && link.role === role && link.active !== false
    && !privateRoleTokens?.has(link.access_token)) || null;
}

function nextUniqueAccessToken(accessLinks) {
  const usedTokens = new Set(accessLinks.map((link) => link.access_token).filter(Boolean));
  let accessToken = generateAccessToken();
  while (usedTokens.has(accessToken)) accessToken = generateAccessToken();
  return accessToken;
}

function nextUniquePublicId(accessLinks) {
  const usedPublicIds = new Set(accessLinks.map((link) => link.public_id).filter(Boolean));
  let publicId = generatePublicId();
  while (usedPublicIds.has(publicId)) publicId = generatePublicId();
  return publicId;
}

function ensureAudienceAccessLink(accessLinks, sessionId) {
  const readyAudience = accessLinks.find((link) => link.session_id === sessionId && link.role === 'audience' && link.active !== false && PUBLIC_ID_PATTERN.test(String(link.public_id || '')) && ACCESS_TOKEN_PATTERN.test(String(link.access_token || '')));
  if (readyAudience) return { accessLink: readyAudience, changed: false };

  const current = findRelatedAccessLink(accessLinks, sessionId, 'audience');
  if (current) {
    if (!ACCESS_TOKEN_PATTERN.test(String(current.access_token || ''))) current.access_token = nextUniqueAccessToken(accessLinks);
    if (!PUBLIC_ID_PATTERN.test(String(current.public_id || ''))) current.public_id = nextUniquePublicId(accessLinks);
    return { accessLink: current, changed: true };
  }

  const accessLink = {
    access_token: nextUniqueAccessToken(accessLinks),
    public_id: nextUniquePublicId(accessLinks),
    session_id: sessionId,
    role: 'audience',
    created_at: new Date().toISOString(),
    active: true
  };
  accessLinks.push(accessLink);
  return { accessLink, changed: true };
}

function absoluteUrl(req, pathname) {
  const protocol = req.headers['x-forwarded-proto'] || (req.secure ? 'https' : 'http');
  return protocol + '://' + req.get('host') + pathname;
}

function relatedRoleContext(req, accessLink, deck, relatedLinks = {}, featureAccess = {}) {
  const paths = accessLink.commercialFull?.roomPaths;
  const publicPath = paths?.audience
    || (relatedLinks.audience?.public_id ? '/' + relatedLinks.audience.public_id : '');
  const screenPath = paths?.screen || (relatedLinks.screen?.access_token ? '/screen/' + relatedLinks.screen.access_token : '');
  const stagePath = paths?.stage || (relatedLinks.stage?.access_token ? '/stage/' + relatedLinks.stage.access_token : '');
  return {
    access_token: accessLink.access_token,
    session: accessLink.session_id,
    session_id: accessLink.session_id,
    deck: deck.deckId,
    deckId: deck.deckId,
    role: accessLink.role,
    demo_role: deck?.systemDemo?.role || "",
    plan: featureAccess.plan || "FREE",
    features: featureAccess.features || { interactions: false, metrics: false },
    ...(accessLink.role === 'speaker' && featureAccess.temporaryMediaUntil
      ? { temporaryMediaUntil: featureAccess.temporaryMediaUntil } : {}),
    ...(accessLink.role === 'speaker' && featureAccess.temporaryFxUntil !== undefined
      ? { temporaryFxUntil: featureAccess.temporaryFxUntil } : {}),
    ...(featureAccess.commercialDemo ? { commercialDemo: featureAccess.commercialDemo } : {}),
    ...(featureAccess.commercialEvent ? { commercialEvent: featureAccess.commercialEvent } : {}),
    ...(featureAccess.commercialBusiness ? {
      commercialBusiness: { plan: featureAccess.commercialBusiness.plan, connections: featureAccess.commercialBusiness.connections }
    } : {}),
    ...(accessLink.commercialFull ? { commercialFull: { roomId: accessLink.commercialFull.roomId } } : {}),
    presentation_session_id: accessLink.presentation_session_id || relatedLinks.screen?.presentation_session_id || '',
    public_id: relatedLinks.audience?.public_id || '',
    public_url: publicPath ? absoluteUrl(req, publicPath) : '',
    screen_url: screenPath ? absoluteUrl(req, screenPath) : '',
    stage_url: stagePath ? absoluteUrl(req, stagePath) : ''
  };
}

function roleIndexPath(publicDir, route) {
  const page = route === 'viewer' ? 'screen' : route;
  return path.join(publicDir, page, 'index.html');
}

function injectRoleContext(html, context) {
  const safeContext = JSON.stringify(context).replace(/</g, '\\u003c');
  const script = '<script>window.IMMERSA_ROLE_OPEN = ' + safeContext + ';</script>';
  if (html.includes('</head>')) return html.replace('</head>', '  ' + script + '\n</head>');
  return script + '\n' + html;
}

function preloadFullFirstSlide(res, accessLink, deckResult) {
  if (!accessLink.commercialFull) return;
  const source = deckResult.manifest.slides?.[0]?.src;
  if (typeof source !== 'string' || !/^[a-z0-9][a-z0-9_./-]*\.(?:jpe?g|png|webp|svg)(?:\?[a-z0-9&=_.%+-]+)?$/i.test(source)
    || source.split('/').includes('..')) return;
  const deckPath = '/decks/' + encodeURIComponent(deckResult.deck.deckId) + '/';
  res.append('Link', '<' + deckPath + source + '>; rel=preload; as=image');
}

function base64UrlEncode(value) {
  return Buffer.from(value).toString('base64url');
}

function base64UrlDecode(value) {
  return Buffer.from(value, 'base64url').toString('utf8');
}

function signRoleAccessPayload(payload) {
  return crypto.createHmac('sha256', ROLE_GUARD_SECRET).update(payload).digest('base64url');
}

function roleAccessCookieName(role) {
  return ROLE_ACCESS_COOKIE_PREFIX + String(role || '').replace(/[^a-z0-9_-]/gi, '').toLowerCase();
}

function createRoleAccessValue({ accessLink, deck, route }) {
  const payload = JSON.stringify({
    access_token: accessLink.access_token,
    session_id: accessLink.session_id,
    deckId: deck.deckId,
    role: accessLink.role,
    route,
    exp: Date.now() + ROLE_ACCESS_TTL_SECONDS * 1000
  });
  const encodedPayload = base64UrlEncode(payload);
  return encodedPayload + '.' + signRoleAccessPayload(encodedPayload);
}

function parseCookies(cookieHeader) {
  const cookies = new Map();
  for (const part of String(cookieHeader || '').split(';')) {
    const index = part.indexOf('=');
    if (index === -1) continue;
    const name = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (name) cookies.set(name, decodeURIComponent(value));
  }
  return cookies;
}

function timingSafeEqualString(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

function parseRoleAccessCookie(cookieHeader, role) {
  const cookieValue = parseCookies(cookieHeader).get(roleAccessCookieName(role));
  if (!cookieValue) return null;

  const [encodedPayload, signature] = cookieValue.split('.');
  if (!encodedPayload || !signature) return null;
  if (!timingSafeEqualString(signature, signRoleAccessPayload(encodedPayload))) return null;

  try {
    const payload = JSON.parse(base64UrlDecode(encodedPayload));
    if (!payload || Number(payload.exp) < Date.now()) return null;
    return payload;
  } catch (_error) {
    return null;
  }
}

function serializeCookie(name, value, req) {
  const parts = [
    name + '=' + encodeURIComponent(value),
    'Max-Age=' + ROLE_ACCESS_TTL_SECONDS,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax'
  ];
  if (req.secure || req.headers['x-forwarded-proto'] === 'https') parts.push('Secure');
  return parts.join('; ');
}

function injectPublicAudienceContext(html, accessLink, deck, presentationSessionId = '', welcome = false, registration = null) {
  const context = JSON.stringify({
    session: accessLink.session_id,
    deck: deck.deckId,
    presentation_session_id: presentationSessionId,
    ...(accessLink.commercialDemo ? { commercialDemo: { product: accessLink.commercialDemo.id, name: accessLink.commercialDemo.name } } : {}),
    ...(accessLink.commercialFull ? {
      public_url: accessLink.commercialFull.roomPaths.audience,
      commercialFull: { welcomeKey: accessLink.commercialFull.welcomeKey }
    } : {}),
    ...(welcome ? { welcome: { title: deck.title, path: '/' + accessLink.public_id, registration } } : {})
  }).replace(/</g, '\\u003c');
  const script = '<script>window.IMMERSA_PUBLIC_OPEN = ' + context + ';</script>';
  if (html.includes('</head>')) return html.replace('</head>', '  ' + script + '\n</head>');
  return script + '\n' + html;
}

function createAccessLinkHandlers({ dataDir, staticDecksDir, dataDecksDir, publicDir, startScreenExecution = null, resolveDeckFeatureAccess = null, rolePageAssets = null, privateRoleTokens = null, audienceWelcome = false, audienceRegistration = null, decorateReferralPage = null, resolveCommercialDemo = null, resolveCommercialFull = null, resolveBusinessBrand = null }) {
  const storePath = path.join(dataDir, 'access-links.json');
  const deckDirs = [dataDecksDir, staticDecksDir];
  const audienceIndexPath = publicDir ? path.join(publicDir, 'audience', 'index.html') : null;

  function latestPresentationSessionId(accessLinks, sessionId) {
    return accessLinks
      .filter((link) => link.session_id === sessionId && link.role === 'screen' && link.presentation_session_id)
      .sort((a, b) => Date.parse(b.created_at || 0) - Date.parse(a.created_at || 0))[0]?.presentation_session_id || '';
  }

  async function bindScreenExecution(accessLink, deck, accessLinks) {
    if (accessLink.role !== 'screen' || typeof startScreenExecution !== 'function') return accessLink;
    if (typeof resolveDeckFeatureAccess === 'function') {
      const access = await resolveDeckFeatureAccess(deck.deckId);
      if (access?.capabilities?.['metrics.basic'] !== true && access?.features?.['metrics.basic'] !== true) {
        return { ...accessLink, presentation_session_id: null };
      }
    }
    const execution = await startScreenExecution({
      deckId: deck.deckId,
      sourceSessionId: accessLink.session_id,
      screenLinkId: accessLink.access_token,
      presentationSessionId: accessLink.presentation_session_id || null
    });
    const presentationSessionId = String(execution?.presentationSessionId || '').trim();
    if (!presentationSessionId) throw new Error('Screen execution did not return presentationSessionId');
    const storedLink = accessLinks.find((link) => link.access_token === accessLink.access_token);
    if (!storedLink) throw new Error('Screen access link disappeared while binding its execution');
    if (storedLink.presentation_session_id !== presentationSessionId) {
      storedLink.presentation_session_id = presentationSessionId;
      await saveAccessLinks(storePath, accessLinks);
    }
    return storedLink;
  }

  async function findActiveAccessLink(accessToken) {
    if (DEMO_ACCESS_TOKEN.test(accessToken)) {
      return await resolveCommercialDemo?.(accessToken) || { status: 404, error: 'Demo link expired or not found' };
    }
    if (FULL_ACCESS_TOKEN.test(accessToken)) {
      return await resolveCommercialFull?.(accessToken) || { status: 404, error: 'Full link expired or not found' };
    }
    if (!ACCESS_TOKEN_PATTERN.test(accessToken)) return { status: 404, error: 'Access link not found' };

    const accessLinks = await loadAccessLinks(storePath);
    const accessLink = accessLinks.find((link) => link.access_token === accessToken);
    if (!accessLink) return { status: 404, error: 'Access link not found' };
    if (accessLink.active === false) return { status: 403, error: 'Access link inactive' };
    return { accessLink };
  }

  async function resolveRoleLink(token, role) {
    const { accessLink, error } = await findActiveAccessLink(token);
    if (error || accessLink.role !== role) return null;
    const deck = await findDeckForAccessLink(accessLink, deckDirs);
    return deck ? { accessLink, deck } : null;
  }

  async function findActivePublicAudienceLink(publicId) {
    if (!PUBLIC_ID_PATTERN.test(publicId)) return { status: 404, error: 'Public link not found' };
    if (DEMO_PUBLIC_ID.test(publicId)) {
      return await resolveCommercialDemo?.(publicId) || { status: 404, error: 'Demo link expired or not found' };
    }
    if (FULL_PUBLIC_ID.test(publicId)) {
      return await resolveCommercialFull?.(publicId) || { status: 404, error: 'Full link expired or not found' };
    }

    const accessLinks = await loadAccessLinks(storePath);
    const accessLink = accessLinks.find((link) => link.public_id === publicId);
    if (!accessLink) return { status: 404, error: 'Public link not found' };
    if (!ACCESS_TOKEN_PATTERN.test(String(accessLink.access_token || ''))) return { status: 404, error: 'Public link not found' };
    if (accessLink.role !== 'audience') return { status: 403, error: 'Public link role is not allowed' };
    if (accessLink.active === false) return { status: 403, error: 'Public link inactive' };
    return { accessLink };
  }

  async function resolvePublicAudienceLink(publicId) {
    const { accessLink } = await findActivePublicAudienceLink(publicId);
    if (!accessLink) return null;
    const deck = await findDeckForAccessLink(accessLink, deckDirs);
    return deck ? { accessLink, deck } : null;
  }

  async function createAccessLink(req, res) {
    const sessionId = String(req.body?.session_id || '').trim();
    const role = String(req.body?.role || '').trim();

    if (!sessionId) return res.status(400).json({ error: 'session_id is required' });
    if (!isValidRole(role)) return res.status(400).json({ error: 'Invalid role' });

    try {
      const deckResult = req.ownedDeckId
        ? await findDeckManifestByDeckId(req.ownedDeckId, deckDirs)
        : await findDeckManifestBySessionId(sessionId, deckDirs);
      const deck = deckResult?.deck;
      if (!deck) return res.status(404).json({ error: 'Presentation not found' });

      const accessLinks = await loadAccessLinks(storePath);
      if (role === 'audience') {
        const audienceResult = ensureAudienceAccessLink(accessLinks, sessionId);
        if (audienceResult.accessLink.deck_id !== deck.deckId) {
          audienceResult.accessLink.deck_id = deck.deckId;
          audienceResult.changed = true;
        }
        if (audienceResult.changed) await saveAccessLinks(storePath, accessLinks);
        return res.status(audienceResult.changed ? 201 : 200).json(publicAccessLink(audienceResult.accessLink, deck));
      }

      const usedTokens = new Set(accessLinks.map((link) => link.access_token).filter(Boolean));
      let accessToken = generateAccessToken();
      while (usedTokens.has(accessToken)) accessToken = generateAccessToken();

      const accessLink = {
        access_token: accessToken,
        session_id: sessionId,
        deck_id: deck.deckId,
        role,
        created_at: new Date().toISOString(),
        active: true
      };

      accessLinks.push(accessLink);
      await saveAccessLinks(storePath, accessLinks);
      return res.status(201).json(publicAccessLink(accessLink, deck));
    } catch (error) {
      console.error('Unable to create access link', error);
      return res.status(500).json({ error: 'Unable to create access link' });
    }
  }

  async function createAccessLinkForDeck({ deckId, role }) {
    const normalizedRole = String(role || '').trim();
    if (!isValidRole(normalizedRole)) throw new Error('Invalid role');
    const deckResult = await findDeckManifestByDeckId(deckId, deckDirs);
    const deck = deckResult?.deck;
    if (!deck?.session_id) throw new Error('Presentation not found');

    const accessLinks = await loadAccessLinks(storePath);
    const usedTokens = new Set(accessLinks.map((link) => link.access_token).filter(Boolean));
    let accessToken = generateAccessToken();
    while (usedTokens.has(accessToken)) accessToken = generateAccessToken();
    const accessLink = {
      access_token: accessToken,
      session_id: deck.session_id,
      deck_id: deck.deckId,
      role: normalizedRole,
      created_at: new Date().toISOString(),
      active: true
    };
    accessLinks.push(accessLink);
    await saveAccessLinks(storePath, accessLinks);
    return publicAccessLink(accessLink, deck);
  }

  async function resolveAccessLink(req, res) {
    const accessToken = String(req.params.access_token || '').trim();

    try {
      const result = await findActiveAccessLink(accessToken);
      if (result.error) return res.status(result.status).json({ error: result.error });

      const deck = await findDeckForAccessLink(result.accessLink, deckDirs);
      return res.json(publicAccessLink(result.accessLink, deck));
    } catch (error) {
      console.error('Unable to resolve access link', error);
      return res.status(500).json({ error: 'Unable to resolve access link' });
    }
  }

  async function openPresentation(req, res) {
    const accessToken = String(req.params.access_token || '').trim();

    try {
      const result = await findActiveAccessLink(accessToken);
      if (result.error) return res.status(result.status).json({ error: result.error });

      const deckResult = await findDeckManifestForAccessLink(result.accessLink, deckDirs);
      if (!deckResult) return res.status(404).json({ error: 'Presentation not found' });

      return res.json(presentationOpenResponse(result.accessLink, deckResult.manifest, deckResult.deck));
    } catch (error) {
      console.error('Unable to open presentation', error);
      return res.status(500).json({ error: 'Unable to open presentation' });
    }
  }

  function openRole(requiredRole, route) {
    return async (req, res, next) => {
      const accessToken = String(req.params.access_token || '').trim();
      if (!isAccessToken(accessToken)) return next();

      try {
        const result = await findActiveAccessLink(accessToken);
        if (result.error) return res.status(result.status).json({ error: result.error });
        if (result.accessLink.role !== requiredRole) return res.status(403).json({ error: 'Role not allowed for this experience' });

        const deckResult = await findDeckManifestForAccessLink(result.accessLink, deckDirs);
        const deck = deckResult?.deck;
        if (!deck) return res.status(404).json({ error: 'Presentation not found' });
        const featureAccess = typeof resolveDeckFeatureAccess === 'function'
          ? await resolveDeckFeatureAccess(deck.deckId, result.accessLink)
          : { plan: 'DEMO', capabilities: { 'access.backstage': true }, features: { interactions: true, metrics: true } };
        if (requiredRole === 'stage' && featureAccess.capabilities?.['access.backstage'] !== true) {
          return res.status(403).json({
            error: 'BACKSTAGE está disponible desde SPEAKER',
            code: 'PLAN_FEATURE_LOCKED',
            feature: 'access.backstage'
          });
        }

        if (result.accessLink.commercialDemo || result.accessLink.commercialFull) {
          const html = await fs.promises.readFile(roleIndexPath(publicDir, route), 'utf8');
          if (result.accessLink.commercialFull && requiredRole === 'screen' && startScreenExecution
            && featureAccess.capabilities?.['metrics.basic'] === true) {
            const execution = await startScreenExecution({
              deckId: deck.deckId, sourceSessionId: result.accessLink.session_id, screenLinkId: result.accessLink.access_token
            });
            result.accessLink.presentation_session_id = execution?.presentationSessionId;
          }
          const context = relatedRoleContext(req, result.accessLink, deck, result.relatedLinks, featureAccess);
          res.setHeader('Cache-Control', 'no-store');
          res.setHeader('Referrer-Policy', 'no-referrer');
          preloadFullFirstSlide(res, result.accessLink, deckResult);
          res.setHeader('Set-Cookie', serializeCookie(roleAccessCookieName(requiredRole), createRoleAccessValue({ accessLink: result.accessLink, deck, route }), req));
          const assets = result.accessLink.commercialFull && rolePageAssets?.({ req, accessLink: result.accessLink, deck, featureAccess });
          const page = injectRoleContext(html, context);
          return res.type('html').send(assets ? page.replace('</body>', assets + '\n</body>') : page);
        }
        const accessLinks = await loadAccessLinks(storePath);
        const activeAccessLink = await bindScreenExecution(result.accessLink, deck, accessLinks);
        const audienceResult = ensureAudienceAccessLink(accessLinks, result.accessLink.session_id);
        if (audienceResult.accessLink.deck_id !== deck.deckId) {
          audienceResult.accessLink.deck_id = deck.deckId;
          audienceResult.changed = true;
        }
        if (audienceResult.changed) await saveAccessLinks(storePath, accessLinks);
        const relatedLinks = {
          audience: audienceResult.accessLink,
          screen: findRelatedAccessLink(accessLinks, result.accessLink.session_id, 'screen', privateRoleTokens),
          stage: featureAccess.capabilities?.['access.backstage'] === true
            ? findRelatedAccessLink(accessLinks, result.accessLink.session_id, 'stage', privateRoleTokens)
            : null
        };
        const html = await fs.promises.readFile(roleIndexPath(publicDir, route), 'utf8');
        const context = relatedRoleContext(req, activeAccessLink, deck, relatedLinks, featureAccess);
        const assets = rolePageAssets?.({ req, accessLink: activeAccessLink, deck, featureAccess });

        res.setHeader('Set-Cookie', serializeCookie(roleAccessCookieName(requiredRole), createRoleAccessValue({ accessLink: activeAccessLink, deck, route }), req));
        const decorated = ["speaker", "audience"].includes(requiredRole) && !featureAccess.eventHubStage
          ? decorateReferralPage?.(html) || html : html;
        const brand = await resolveBusinessBrand?.(featureAccess);
        const page = applyBusinessBrand(injectRoleContext(decorated, context), brand);
        if (assets || brand) {
          res.setHeader('Cache-Control', 'no-store');
          res.setHeader('Referrer-Policy', 'no-referrer');
        }
        return res.type('html').send(assets ? page.replace('</body>', assets + '\n</body>') : page);
      } catch (error) {
        console.error('Unable to open role experience', error);
        return res.status(500).json({ error: 'Unable to open role experience' });
      }
    };
  }

  async function registerPublicAudience(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (!audienceRegistration) return res.status(404).json({ error: 'Registro no disponible.' });
    const publicId = String(req.params.public_id || '');
    if (!PUBLIC_ID_PATTERN.test(publicId)) return res.status(404).json({ error: 'Enlace no encontrado.' });
    try {
      const result = await findActivePublicAudienceLink(publicId);
      if (result.error) return res.status(result.status).json({ error: result.error });
      if (result.accessLink.commercialDemo || (!audienceWelcome && !result.accessLink.commercialFull)) return res.sendStatus(404);
      const deck = await findDeckForAccessLink(result.accessLink, deckDirs);
      if (!deck) return res.status(404).json({ error: 'Presentación no encontrada.' });
      const full = result.accessLink.commercialFull;
      return res.json(await audienceRegistration.register(full?.registrationDeckId || deck.deckId, req.body || {}, full?.rehearsal ? full.roomId : undefined));
    } catch (error) {
      if (!error.statusCode) console.error('Unable to register audience', error);
      return res.status(error.statusCode || 500).json({ error: error.statusCode ? error.message : 'No se pudo guardar el registro.' });
    }
  }

  async function openPublicAudience(req, res, next) {
    const publicId = String(req.params.public_id || '').trim();
    if (!PUBLIC_ID_PATTERN.test(publicId)) return next();

    try {
      const result = await findActivePublicAudienceLink(publicId);
      if (result.error) return res.status(result.status).json({ error: result.error });

      const deckResult = await findDeckManifestForAccessLink(result.accessLink, deckDirs);
      const deck = deckResult?.deck;
      if (!deck) return res.status(404).json({ error: 'Presentation not found' });
      if (!audienceIndexPath) return res.status(500).json({ error: 'Audience experience is not configured' });

      if (result.accessLink.commercialDemo || result.accessLink.commercialFull) {
        const html = await fs.promises.readFile(audienceIndexPath, 'utf8');
        res.setHeader('Cache-Control', 'no-store');
        res.setHeader('Referrer-Policy', 'no-referrer');
        preloadFullFirstSlide(res, result.accessLink, deckResult);
        res.setHeader('Set-Cookie', serializeCookie(roleAccessCookieName('audience'), createRoleAccessValue({ accessLink: result.accessLink, deck, route: 'audience' }), req));
        const full = result.accessLink.commercialFull;
        const registration = full && await audienceRegistration?.config(full.registrationDeckId);
        return res.type('html').send(injectPublicAudienceContext(html, result.accessLink, deck, '', Boolean(full && (audienceWelcome || audienceRegistration)), registration));
      }
      const accessLinks = await loadAccessLinks(storePath);
      const presentationSessionId = latestPresentationSessionId(accessLinks, result.accessLink.session_id);
      const registration = audienceWelcome ? await audienceRegistration?.config(deck.deckId) : null;
      const html = await fs.promises.readFile(audienceIndexPath, 'utf8');
      res.setHeader('Set-Cookie', serializeCookie(roleAccessCookieName('audience'), createRoleAccessValue({ accessLink: result.accessLink, deck, route: 'audience' }), req));
      res.setHeader('Cache-Control', 'no-store');
      const featureAccess = decorateReferralPage || resolveBusinessBrand
        ? await resolveDeckFeatureAccess?.(deck.deckId, result.accessLink) : null;
      const page = !featureAccess?.eventHubStage ? decorateReferralPage?.(html) || html : html;
      const brand = await resolveBusinessBrand?.(featureAccess);
      if (brand) res.setHeader('Referrer-Policy', 'no-referrer');
      const contextPage = injectPublicAudienceContext(page, result.accessLink, deck, presentationSessionId, audienceWelcome, registration);
      return res.type('html').send(applyBusinessBrand(contextPage, brand));
    } catch (error) {
      console.error('Unable to open public audience link', error);
      return res.status(500).json({ error: 'Unable to open public audience link' });
    }
  }

  function guardLegacyRoute(requiredRole, route) {
    return async (req, res, next) => {
      const sessionId = String(req.query?.session || '').trim();
      const deckId = String(req.query?.deck || '').trim();
      if (!sessionId && !deckId) return next();
      if (!sessionId || !deckId) return res.status(403).json({ error: 'Access token required' });

      const payload = parseRoleAccessCookie(req.headers.cookie, requiredRole);
      if (!payload) return res.status(403).json({ error: 'Access token required' });
      if (payload.session_id !== sessionId || payload.deckId !== deckId || payload.role !== requiredRole || payload.route !== route) {
        return res.status(403).json({ error: 'Access token required' });
      }

      try {
        const result = await findActiveAccessLink(String(payload.access_token || ''));
        if (result.error) return res.status(result.status).json({ error: result.error });
        if (result.accessLink.session_id !== sessionId || result.accessLink.role !== requiredRole) {
          return res.status(403).json({ error: 'Access token required' });
        }

        const deck = await findDeckForAccessLink(result.accessLink, deckDirs);
        if (!deck || deck.deckId !== deckId) return res.status(404).json({ error: 'Presentation not found' });
        return next();
      } catch (error) {
        console.error('Unable to validate legacy route access', error);
        return res.status(500).json({ error: 'Unable to validate route access' });
      }
    };
  }

  function guardAccessRoles(allowedRoles = []) {
    const roles = new Set(allowedRoles.map((role) => String(role || '').trim()).filter(Boolean));
    return async (req, res, next) => {
      const accessToken = String(req.params?.access_token || '').trim();
      if (!isAccessToken(accessToken)) return res.status(404).json({ error: 'Access link not found' });

      try {
        const result = await findActiveAccessLink(accessToken);
        if (result.error) return res.status(result.status).json({ error: result.error });
        if (!roles.has(result.accessLink.role)) return res.status(403).json({ error: 'Role not allowed for this resource' });

        const deck = await findDeckForAccessLink(result.accessLink, deckDirs);
        if (!deck) return res.status(404).json({ error: 'Presentation not found' });
        req.immersaAccess = { accessLink: result.accessLink, deck };
        return next();
      } catch (error) {
        console.error('Unable to validate resource access', error);
        return res.status(500).json({ error: 'Unable to validate resource access' });
      }
    };
  }

  function guardDeckRoles(allowedRoles = [], deckParam = 'deckId') {
    const roles = allowedRoles.map((role) => String(role || '').trim()).filter(Boolean);
    return async (req, res, next) => {
      const deckId = String(req.params?.[deckParam] || '').trim();
      const headerToken = String(req.headers['x-immersa-access-token'] || '').trim();
      if (isAccessToken(headerToken)) {
        try {
          const result = await findActiveAccessLink(headerToken);
          if (!result.error && roles.includes(result.accessLink.role)) {
            const deck = await findDeckForAccessLink(result.accessLink, deckDirs);
            if (deck?.deckId === deckId) {
              req.immersaAccess = { accessLink: result.accessLink, deck };
              return next();
            }
          }
        } catch (error) {
          console.error('Unable to validate deck access token', error);
          return res.status(500).json({ error: 'Unable to validate deck access' });
        }
      }
      for (const role of roles) {
        const payload = parseRoleAccessCookie(req.headers.cookie, role);
        if (!payload || payload.deckId !== deckId || payload.role !== role) continue;
        try {
          const result = await findActiveAccessLink(String(payload.access_token || ''));
          if (!result.error && result.accessLink.session_id === payload.session_id && result.accessLink.role === role) {
            req.immersaAccess = { accessLink: result.accessLink, deck: { deckId } };
            return next();
          }
        } catch (error) {
          console.error('Unable to validate deck role access', error);
          return res.status(500).json({ error: 'Unable to validate deck access' });
        }
      }
      return res.status(401).json({ error: 'Authentication required' });
    };
  }

  async function publicAudiencePathForDeck(deckId) {
    const normalizedDeckId = String(deckId || '').trim();
    if (!normalizedDeckId) return null;
    const accessLinks = await loadAccessLinks(storePath);
    const link = accessLinks.find((item) => (
      item.role === 'audience'
      && item.active !== false
      && item.deck_id === normalizedDeckId
      && PUBLIC_ID_PATTERN.test(String(item.public_id || ''))
    ));
    return link ? '/' + link.public_id : null;
  }

  return { createAccessLink, createAccessLinkForDeck, resolveAccessLink, openPresentation, openRole, openPublicAudience, registerPublicAudience, guardLegacyRoute, guardAccessRoles, guardDeckRoles, publicAudiencePathForDeck, resolveRoleLink, resolvePublicAudienceLink };
}

module.exports = {
  createAccessLinkHandlers,
  generateAccessToken,
  isValidRole
};
