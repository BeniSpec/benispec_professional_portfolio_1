import { CertificateStore } from "./store";
import { initCertificateGallery } from "./gallery";
import { initCertificateLightbox } from "./lightbox";
import { initCertificateAdmin } from "./admin";

/**
 * Sets up the whole Certificates feature: one shared store, a public gallery
 * that reacts to it, a lightbox for viewing/downloading, and the owner-only
 * admin panel for adding and removing certificates.
 */
export function initCertificates(): void {
  const store = new CertificateStore();
  const lightbox = initCertificateLightbox();

  initCertificateGallery({ store, onCardClick: (certificate) => lightbox.open(certificate) });
  initCertificateAdmin(store);
}
