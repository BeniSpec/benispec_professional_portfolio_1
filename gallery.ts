import type { Certificate } from "@/types/certificate";
import { requireElement, escapeHtml } from "@/utils/dom";
import { icon } from "@/utils/icons";
import type { CertificateStore } from "./store";

export interface GalleryOptions {
  store: CertificateStore;
  onCardClick: (certificate: Certificate) => void;
}

/** Renders the public certificate grid and keeps it in sync with the store. */
export function initCertificateGallery({ store, onCardClick }: GalleryOptions): void {
  const grid = requireElement<HTMLDivElement>("certGrid");
  const emptyState = requireElement<HTMLParagraphElement>("certEmptyState");

  function render(certificates: readonly Certificate[]): void {
    grid.innerHTML = "";
    emptyState.classList.toggle("is-visible", certificates.length === 0);

    for (const certificate of certificates) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "card cert-card reveal is-visible";
      card.setAttribute("aria-label", `View certificate: ${certificate.title}`);
      card.innerHTML = `
        <span class="cert-thumb"><img src="${escapeHtml(certificate.image)}" alt="" loading="lazy"></span>
        <span class="cert-body">
          <strong>${escapeHtml(certificate.title)}</strong>
          <span class="cert-meta">${icon("award")} ${escapeHtml(certificate.issuer)}${
            certificate.date ? ` · ${escapeHtml(certificate.date)}` : ""
          }</span>
        </span>`;
      card.addEventListener("click", () => onCardClick(certificate));
      grid.appendChild(card);
    }
  }

  render(store.getAll());
  store.onChange(render);
}
