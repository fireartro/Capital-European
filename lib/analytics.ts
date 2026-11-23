"use client";

import { readCookieConsent } from "@/lib/cookie-consent";
import { startUpNationServiceIds } from "@/lib/start-up-nation";

type AnalyticsValue = string | number | boolean | null | undefined;
type AnalyticsParameters = Record<string, AnalyticsValue>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __capitalEuropeanAnalyticsReady?: boolean;
  }
}

const PUBLIC_PATHS = new Set([
  "/", "/fonduri-europene", "/consultanta-fonduri-europene", "/fonduri-europene-pentru-firme",
  "/fonduri-europene-pentru-ong", "/fonduri-europene-pentru-startup", "/servicii-administrative",
  "/servicii-administrative/secretariat", "/servicii-administrative/administrare-documente",
  "/servicii-administrative/infiintare-firma", "/servicii-administrative/infiintare-pfa",
  "/servicii-administrative/infiintare-srl", "/anunturi", "/contact", "/despre", "/intrebari",
  "/cookies", "/confidentialitate", "/termeni"
]);

const EVENT_NAMES = new Set([
  "click_email", "click_phone", "click_whatsapp", "generate_lead", "google_business_click",
  "location_click", "program_source_click", "program_view", "review_click", "select_program", "select_service"
]);

const TEXT_PARAMETERS = {
  destination: ["analiza_eligibilitate", "servicii_administrative"],
  lead_source: ["contact_form"],
  placement: ["compact", "floating_contact", "footer", "navigation", "sitewide_banner", "split", "standard"],
  service: [
    ...startUpNationServiceIds, "fonduri-europene", "consultanta", "servicii-administrative",
    "infiintare-firma", "infiintare-pfa", "infiintare-srl", "documente", "secretariat", "administrativ", "nesigur"
  ],
  service_area: ["fonduri_europene", "servicii_administrative"],
  service_category: ["fonduri-europene", "servicii-administrative", "general"]
};

export function analyticsPageParameters() {
  const { origin, pathname } = window.location;
  const path = PUBLIC_PATHS.has(pathname) ? pathname : pathname.startsWith("/anunturi/") ? "/anunturi/articol" : "/";
  return {
    page_location: `${origin}${path}`,
    page_path: path,
    page_referrer: "",
    page_title: "Capital European"
  };
}

function allowedParameters(parameters: AnalyticsParameters) {
  // Forward only explicit public categories and a count. Form fields, query
  // values, URLs and CMS text never enter the Google tag queue.
  const allowed: AnalyticsParameters = {};
  for (const [key, options] of Object.entries(TEXT_PARAMETERS)) {
    const value = parameters[key];
    if (typeof value === "string" && options.includes(value)) allowed[key] = value;
  }
  const count = parameters.visible_programs;
  if (typeof count === "number" && Number.isSafeInteger(count) && count >= 0) allowed.visible_programs = count;
  return allowed;
}

export function setAnalyticsReady(ready: boolean) {
  if (typeof window === "undefined") return;
  window.__capitalEuropeanAnalyticsReady = ready;
}

export function trackAnalyticsEvent(name: string, parameters: AnalyticsParameters = {}) {
  if (
    typeof window === "undefined" ||
    !EVENT_NAMES.has(name) ||
    !window.__capitalEuropeanAnalyticsReady ||
    typeof window.gtag !== "function" ||
    !readCookieConsent()?.analytics ||
    window.location.pathname.startsWith("/admin")
  ) {
    return false;
  }

  window.gtag("event", name, { ...allowedParameters(parameters), ...analyticsPageParameters() });
  return true;
}
