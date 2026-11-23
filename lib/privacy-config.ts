// A public measurement ID alone must not switch on a vendor. The second flag
// is a deployment decision after checking the GA4 account and transfer terms.
const configuredGaId = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? "";
export const googleAnalyticsId = process.env.PRIVACY_ENABLE_GA4 === "true" && /^G-[A-Z0-9]+$/.test(configuredGaId)
  ? configuredGaId
  : undefined;

export const consumerDisputeUrl = "https://reclamatiisal.anpc.ro/";
export const privacyNoticeUpdated = "23 noiembrie 2026";
