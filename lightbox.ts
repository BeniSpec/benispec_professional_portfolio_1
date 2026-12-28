import type { Certificate } from "@/types/certificate";
import { requireElement } from "@/utils/dom";

export interface Lightbox {
  open: (certificate: Certificate) => void;
}

/** A modal that shows a certificate at full size with a download link. Never exposes editing controls. */
export function initCertificateLightbox(): Lightbox {
  const overlay = requireElement<HTMLDivElement>("certLightbox");
  const backdrop = overlay.querySelector<HTMLDivElement>(".modal-backdrop");
  const closeButton = requireElement<HTMLButtonElement>("certLightboxClose");
  const image = requireElement<HTMLImageElement>("certLightboxImg");
  const title = requireElement<HTMLHeadingElement>("certLightboxTitle");
  const meta = requireElement<HTMLParagraphElement>("certLightboxMeta");
  const downloadLink = requireElement<HTMLAnchorElement>("certLightboxDownload");

  let lastFocused: HTMLElement | null = null;

  function open(certificate: Certificate): void {
    lastFocused = document.activeElement as HTMLElement | null;
    image.src = certificate.image;
    image.alt = certificate.title;
    title.textContent = certificate.title;
    meta.textContent = [certificate.issuer, certificate.date].filter(Boolean).join(" · ");
    downloadLink.href = certificate.image;
    downloadLink.setAttribute("download", `${certificate.title.replace(/\s+/g, "_")}.png`);

    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  function close(): void {
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
    lastFocused?.focus();
  }

  closeButton.addEventListener("click", close);
  backdrop?.addEventListener("click", close);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("is-open")) close();
  });

  return { open };
}
