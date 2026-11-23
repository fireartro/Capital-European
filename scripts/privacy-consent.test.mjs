import assert from "node:assert/strict";
import test from "node:test";
const refusal = { analytics: false, marketing: false, externalContent: false };
const mapOnly = { ...refusal, externalContent: true };

let moduleInstance = 0;
const freshConsentModule = () => import(`../lib/cookie-consent.ts?test=${moduleInstance++}`);

function browser(t, { blockCookies = false, blockStorage = false, gpc = false } = {}) {
  const entries = new Map();
  const cookieJar = new Map();
  const page = new EventTarget();
  Object.assign(page, {
    navigator: { globalPrivacyControl: gpc },
    location: new URL("https://example.test/contact"),
    history: {
      replaceState(_state, _unused, url) {
        page.location = new URL(url);
      }
    },
    localStorage: {
      getItem: (key) => entries.get(key) ?? null,
      setItem: (key, value) => {
        if (blockStorage) throw new Error("Storage is read-only");
        entries.set(key, value);
      },
      removeItem: (key) => {
        if (blockStorage) throw new Error("Storage is read-only");
        entries.delete(key);
      }
    }
  });
  const cookieWrites = [];
  const document = {
    get cookie() { return [...cookieJar].map(([key, value]) => `${key}=${value}`).join("; "); },
    set cookie(value) {
      if (blockCookies) return;
      cookieWrites.push(value);
      const [entry] = value.split(";");
      const index = entry.indexOf("=");
      if (value.includes("Max-Age=0")) cookieJar.delete(entry.slice(0, index));
      else cookieJar.set(entry.slice(0, index), entry.slice(index + 1));
    }
  };
  for (const [key, value] of Object.entries({ window: page, document })) {
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => Reflect.deleteProperty(globalThis, key));
  }
  return { page, entries, cookieWrites };
}

test("GPC keeps analytics and marketing off even after a prior grant", async (t) => {
  const { page } = browser(t);
  const { readCookieConsent, saveCookieConsent } = await freshConsentModule();
  assert.equal(saveCookieConsent({ ...mapOnly, analytics: true })?.analytics, true);
  page.navigator.globalPrivacyControl = true;
  assert.equal(readCookieConsent()?.analytics, false);
  saveCookieConsent({ analytics: true, marketing: true, externalContent: true });
  const choice = readCookieConsent();
  assert.equal(choice?.analytics, false);
  assert.equal(choice?.marketing, false);
  assert.equal(choice?.externalContent, true);
});

test("with all persistence blocked, an explicit map-only choice works in this document", async (t) => {
  browser(t, { blockCookies: true, blockStorage: true });
  const { readCookieConsent, saveCookieConsent } = await freshConsentModule();
  assert.equal(saveCookieConsent(mapOnly)?.externalContent, true);
  assert.equal(readCookieConsent()?.analytics, false);
  assert.equal(saveCookieConsent(refusal)?.externalContent, false);
});

test("declining the map remains effective after a reload when an older grant is read-only", async (t) => {
  const { page, entries } = browser(t, { blockCookies: true, blockStorage: true });
  const { COOKIE_CONSENT_KEY, readCookieConsent, saveCookieConsent } = await freshConsentModule();
  entries.set(COOKIE_CONSENT_KEY, JSON.stringify({ ...mapOnly, version: 5, necessary: true, updatedAt: new Date().toISOString() }));
  assert.equal(readCookieConsent()?.externalContent, true);
  assert.equal(saveCookieConsent(refusal)?.externalContent, false);
  assert.equal(page.location.searchParams.get("ce-privacy"), "denied");
  const reloaded = await freshConsentModule();
  assert.equal(reloaded.readCookieConsent()?.externalContent, false);
  assert.equal(reloaded.readCookieConsent()?.analytics, false);
});

test("the cookie fallback remembers a choice for 180 days via an HTTPS, first-party cookie", async (t) => {
  const { cookieWrites } = browser(t, { blockStorage: true });
  const { COOKIE_CONSENT_KEY, saveCookieConsent } = await freshConsentModule();
  saveCookieConsent(mapOnly);
  assert.match(cookieWrites.at(-1), new RegExp(`^${COOKIE_CONSENT_KEY}=.*; Path=/; Max-Age=15552000; SameSite=Lax; Secure$`));
  const reloaded = await freshConsentModule();
  assert.equal(reloaded.readCookieConsent()?.externalContent, true);
});

test("an expired choice and legacy consent are ignored", async (t) => {
  const { entries } = browser(t);
  const { COOKIE_CONSENT_KEY, readCookieConsent } = await freshConsentModule();
  entries.set("ce_cookie_consent_v4", JSON.stringify({ ...mapOnly, version: 4, necessary: true, updatedAt: new Date().toISOString() }));
  entries.set(COOKIE_CONSENT_KEY, JSON.stringify({ ...mapOnly, version: 5, necessary: true, updatedAt: "2024-01-01T00:00:00Z" }));
  assert.equal(readCookieConsent(), null);
  assert.equal(entries.size, 0);
});
