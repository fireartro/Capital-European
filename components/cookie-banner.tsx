"use client";

import Link from "next/link";
import { BarChart3, Check, LockKeyhole, MapPin, Settings2, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  COOKIE_SETTINGS_EVENT,
  type CookieConsent,
  hasGlobalPrivacyControl,
  isCurrentCookieConsent,
  readCookieConsent,
  reloadAfterConsentWithdrawal,
  subscribeCookieConsent,
  saveCookieConsent
} from "@/lib/cookie-consent";
import { analyticsPageParameters, setAnalyticsReady } from "@/lib/analytics";

type BannerView = "loading" | "banner" | "settings" | "hidden";

const analyticsCookies = /^(?:_ga(?:_.+)?|_gid|_gat(?:_.+)?|_gac_.+)$/;
const legacyMarketingCookies = /^(?:_gcl_.+|_clck|_clsk|CLID|ANONCHK|MR|MUID|SM)$/;

function deleteTrackingCookies(pattern: RegExp) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  const labels = window.location.hostname.split(".");
  const domains = labels.slice(0, -1).map((_, index) => labels.slice(index).join("."));
  let cookies: string;
  try {
    cookies = document.cookie;
  } catch {
    return;
  }

  cookies.split(";").forEach((entry) => {
    const name = entry.split("=")[0]?.trim();
    if (!name || !pattern.test(name)) return;

    const expired = `${name}=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
    try {
      document.cookie = expired;
      domains.forEach((domain) => { document.cookie = `${expired}; Domain=${domain}`; });
    } catch {
      // Storage restrictions must not interrupt withdrawal.
    }
  });
}

function appendTrackingScript(src: string, marker: string, onLoad?: () => void, onError?: () => void) {
  const existing = document.querySelector<HTMLScriptElement>(`script[${marker}]`);
  if (existing) {
    if (existing.dataset.loaded === "true") onLoad?.();
    else {
      if (onLoad) existing.addEventListener("load", onLoad, { once: true });
      if (onError) existing.addEventListener("error", onError, { once: true });
    }
    return;
  }

  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = src;
  script.setAttribute(marker, "true");
  script.addEventListener("load", () => {
    script.dataset.loaded = "true";
    onLoad?.();
  }, { once: true });
  if (onError) script.addEventListener("error", onError, { once: true });
  document.head.appendChild(script);
}

function removeTrackingScript(marker: string) {
  document.querySelector(`script[${marker}]`)?.remove();
}

function reconcileTrackingConsent(consent: CookieConsent | null, googleAnalyticsId?: string) {
  const flags = window as unknown as Record<string, unknown>;
  const allowed = isCurrentCookieConsent(consent) && !window.location.pathname.startsWith("/admin");
  const analytics = Boolean(allowed && consent.analytics && googleAnalyticsId && !flags.__ceTrackingReloading);
  const analyticsWithdrawn = flags.__ceAnalyticsGranted === true && !analytics;
  flags.__ceAnalyticsGranted = analytics;

  if (googleAnalyticsId) flags[`ga-disable-${googleAnalyticsId}`] = !analytics;
  if (!analytics) {
    setAnalyticsReady(false);
    removeTrackingScript("data-ce-ga");
    deleteTrackingCookies(analyticsCookies);
  }
  deleteTrackingCookies(legacyMarketingCookies);

  // Removing a script cannot unload vendor listeners or queued requests. Reset the document on withdrawal.
  const needsReload = analyticsWithdrawn && flags.__ceGaInitialized;
  if (needsReload && !flags.__ceTrackingReloading) {
    flags.__ceTrackingReloading = true;
    window.setTimeout(reloadAfterConsentWithdrawal, 0);
  }
  return { analytics, reloading: Boolean(flags.__ceTrackingReloading) };
}

function TrackingController({
  googleAnalyticsId,
  consent
}: {
  googleAnalyticsId: string;
  consent: CookieConsent | null;
}) {
  const pathname = usePathname();

  useEffect(() => {
    let disposed = false;
    const flags = window as unknown as Record<string, unknown>;
    window.dataLayer ??= [];
    window.gtag ??= function gtag(...args: unknown[]) {
      void args;
      // Google consumes the native arguments object, not an array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
    if (!flags.__ceConsentDefault) {
      window.gtag("consent", "default", {
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
      });
      flags.__ceConsentDefault = true;
    }

    const current = reconcileTrackingConsent(readCookieConsent(), googleAnalyticsId);
    if (current.reloading) return;

    if (current.analytics && googleAnalyticsId && /^G-[A-Z0-9]+$/i.test(googleAnalyticsId)) {
      const page = analyticsPageParameters();
      if (!flags.__ceGaInitialized) {
        window.gtag("consent", "update", {
          analytics_storage: "granted",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied"
        });
        window.gtag("js", new Date());
        window.gtag("config", googleAnalyticsId, {
          ...page,
          send_page_view: false,
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
          cookie_expires: 180 * 24 * 60 * 60,
          cookie_update: false,
          // Enhanced measurement must also be disabled in the GA property.
          ignore_referrer: true
        });
        flags.__ceGaInitialized = true;
      }
      window.gtag("set", page);
      // Dedupe effect replays/category-only changes, but count a later return to this route.
      if (flags.__ceLastPagePath !== pathname) {
        window.gtag("event", "page_view", { ...page, send_to: googleAnalyticsId });
        flags.__ceLastPagePath = pathname;
      }
      appendTrackingScript(
        `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleAnalyticsId)}`,
        "data-ce-ga",
        () => {
          if (!disposed && readCookieConsent()?.analytics && flags.__ceAnalyticsGranted) setAnalyticsReady(true);
        },
        () => setAnalyticsReady(false)
      );
    }

    return () => { disposed = true; };
  }, [consent, googleAnalyticsId, pathname]);

  return null;
}

export function CookieBanner({ googleAnalyticsId }: { googleAnalyticsId?: string }) {
  const pathname = usePathname();
  const [consent, setConsent] = useState<CookieConsent | null>(null);
  const [view, setView] = useState<BannerView>("loading");
  const [analyticsDraft, setAnalyticsDraft] = useState(false);
  const [externalContentDraft, setExternalContentDraft] = useState(false);
  const [gpc, setGpc] = useState(false);
  const settingsRef = useRef<HTMLDialogElement>(null);
  const initiatorRef = useRef<HTMLElement | null>(null);
  const bannerSettingsRef = useRef<HTMLButtonElement>(null);
  const restoreBannerFocus = useCallback(() => bannerSettingsRef.current?.focus(), []);

  useEffect(() => {
    const unsubscribe = subscribeCookieConsent((current) => {
      reconcileTrackingConsent(current, googleAnalyticsId);
      setGpc(hasGlobalPrivacyControl());
      setConsent(current);
      setAnalyticsDraft(current?.analytics ?? false);
      setExternalContentDraft(current?.externalContent ?? false);
      setView(current ? "hidden" : "banner");
    });
    const openSettings = () => {
      initiatorRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const current = readCookieConsent();
      reconcileTrackingConsent(current, googleAnalyticsId);
      setGpc(hasGlobalPrivacyControl());
      setConsent(current);
      setAnalyticsDraft(current?.analytics ?? false);
      setExternalContentDraft(current?.externalContent ?? false);
      setView("settings");
    };
    window.addEventListener(COOKIE_SETTINGS_EVENT, openSettings);
    return () => {
      unsubscribe();
      window.removeEventListener(COOKIE_SETTINGS_EVENT, openSettings);
    };
  }, [googleAnalyticsId]);

  useEffect(() => {
    const dialog = settingsRef.current;
    if (view !== "settings" || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      const previousFocus = initiatorRef.current;
      window.requestAnimationFrame(() => {
        if (previousFocus?.isConnected) previousFocus.focus();
        else restoreBannerFocus();
      });
    };
  }, [view, pathname, restoreBannerFocus]);

  const applyConsent = (analytics: boolean, externalContent: boolean) => {
    const nextConsent = saveCookieConsent({ analytics: Boolean(googleAnalyticsId) && analytics, marketing: false, externalContent });
    reconcileTrackingConsent(nextConsent, googleAnalyticsId);
    setConsent(nextConsent);
    setView(nextConsent ? "hidden" : "banner");
  };
  const isAdmin = pathname.startsWith("/admin");

  return (
    <>
      {googleAnalyticsId && <TrackingController googleAnalyticsId={googleAnalyticsId} consent={consent} />}

      {!isAdmin && view === "banner" && (
        <section
          className="cookie-banner"
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-banner-title"
          aria-describedby="cookie-banner-description"
        >
          <div className="cookie-banner-copy">
            <span className="cookie-banner-icon" aria-hidden="true"><LockKeyhole /></span>
            <div>
              <strong id="cookie-banner-title">Alege cum putem folosi cookie-urile</strong>
              <p id="cookie-banner-description">
                Memorăm alegerea ta. {googleAnalyticsId && !gpc
                  ? "Harta Google Maps și analiza audienței rămân dezactivate fără acord."
                  : "Harta Google Maps rămâne dezactivată fără acord."}
                {" "}Poți folosi site-ul și fără opționale.
              </p>
              <div className="cookie-banner-links">
                <Link href="/cookies">Politica de cookies</Link>
                <Link href="/confidentialitate">Confidențialitate</Link>
              </div>
            </div>
          </div>
          <div className="cookie-banner-actions">
            <button type="button" className="cookie-button cookie-button-secondary" onClick={() => applyConsent(false, false)}>
              Refuză opționalele
            </button>
            <button type="button" className="cookie-button cookie-button-secondary" onClick={() => applyConsent(true, true)}>
              {googleAnalyticsId && !gpc ? "Acceptă toate" : "Permite harta"}
            </button>
            <button ref={bannerSettingsRef} type="button" className="cookie-button cookie-button-secondary cookie-button-customize" onClick={() => {
              initiatorRef.current = null;
              setView("settings");
            }}>
              <Settings2 aria-hidden="true" /> Alege preferințele
            </button>
          </div>
        </section>
      )}

      {!isAdmin && view === "settings" && (
          <dialog
            className="cookie-preferences"
            aria-labelledby="cookie-preferences-title"
            ref={settingsRef}
            onCancel={(event) => {
              event.preventDefault();
              setView(consent ? "hidden" : "banner");
            }}
          >
            <header className="cookie-preferences-header">
              <div>
                <span className="cookie-preferences-kicker">Controlul consimțământului</span>
                <h2 id="cookie-preferences-title">Preferințe pentru cookies</h2>
              </div>
              <button
                type="button"
                className="cookie-preferences-close"
                onClick={() => setView(consent ? "hidden" : "banner")}
                aria-label="Închide setările pentru cookies"
              >
                <X aria-hidden="true" />
              </button>
            </header>
            <p className="cookie-preferences-intro">
              Poți modifica opțiunile oricând. Cookie-urile strict necesare rămân active pentru securitate și memorarea alegerii. Harta are o categorie opțională separată.
            </p>

            <div className="cookie-category">
              <span className="cookie-category-icon"><LockKeyhole aria-hidden="true" /></span>
              <div>
                <h3>Strict necesare</h3>
                <p>Active permanent pentru funcționarea website-ului, securitate și memorarea consimțământului.</p>
              </div>
              <span className="cookie-category-required"><Check aria-hidden="true" /> Activ</span>
            </div>

            {googleAnalyticsId && !gpc && <label className="cookie-category cookie-category-toggle">
              <span className="cookie-category-icon"><BarChart3 aria-hidden="true" /></span>
              <span>
                <strong>Analiză audiență</strong>
                <small>
                  Permite Google Analytics 4 pentru statistici de audiență, fără publicitate personalizată.
                </small>
              </span>
              <input
                type="checkbox"
                checked={analyticsDraft}
                onChange={(event) => setAnalyticsDraft(event.target.checked)}
                aria-label="Permite cookie-uri de analiză"
              />
            </label>}
            {gpc && <p className="cookie-preferences-note">Global Privacy Control este activ. Analiza și marketingul rămân dezactivate.</p>}

            <label className="cookie-category cookie-category-toggle">
              <span className="cookie-category-icon"><MapPin aria-hidden="true" /></span>
              <span>
                <strong>Conținut extern — Google Maps</strong>
                <small>Încarcă harta de la Google, care poate primi adresa IP și date despre browser și poate utiliza propriile cookie-uri. Nu activează analiza sau marketingul.</small>
              </span>
              <input
                type="checkbox"
                checked={externalContentDraft}
                onChange={(event) => setExternalContentDraft(event.target.checked)}
                aria-label="Permite conținut extern Google Maps"
              />
            </label>

            <p className="cookie-preferences-note">
              Detalii despre durată, furnizori și retragerea consimțământului sunt disponibile în <Link href="/cookies" onClick={() => setView(consent ? "hidden" : "banner")}>Politica de cookies</Link>.
            </p>

            <div className="cookie-preferences-actions">
              <button type="button" className="cookie-button cookie-button-secondary" onClick={() => applyConsent(false, false)}>
                Refuză opționalele
              </button>
              <button type="button" className="cookie-button cookie-button-secondary" onClick={() => applyConsent(analyticsDraft, externalContentDraft)}>
                Salvează preferințele
              </button>
            </div>
          </dialog>
      )}
    </>
  );
}
