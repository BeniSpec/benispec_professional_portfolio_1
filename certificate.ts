/**
 * A single certificate/achievement shown in the Certificates gallery.
 *
 * `image` is a URL the <img> tag can use directly: either a path under
 * /public (e.g. "images/cert-placeholder.svg") or a base64 data URL
 * produced by the browser when the owner uploads a certificate in Admin Mode.
 */
export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  /** Free-text date label, e.g. "2026". Optional on purpose. */
  date?: string;
  image: string;
}

/** Shape of the JSON file produced by "Export" and accepted by "Import" in Admin Mode. */
export type CertificateExport = Certificate[];
