import { SITE } from "@/config";

/**
 * Adds GoatCounter (privacy-friendly analytics: no cookies, no personal data).
 * Skipped on localhost and when SITE.goatcounterCode is empty.
 */
export function initAnalytics(): void {
  const code = SITE.goatcounterCode;
  const isLocal = ["localhost", "127.0.0.1", ""].includes(window.location.hostname);
  if (!code || isLocal) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://gc.zgo.at/count.js";
  script.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
  document.head.appendChild(script);
}
