import type { Certificate, CertificateExport } from "@/types/certificate";
import { requireElement, escapeHtml } from "@/utils/dom";
import { icon } from "@/utils/icons";
import type { CertificateStore } from "./store";

/**
 * SHA-256 fingerprint of the owner passcode (currently the same passcode you already use).
 * To change the passcode, replace this value with the SHA-256 of the new one.
 * In the browser console on any page, run:
 *   crypto.subtle.digest("SHA-256", new TextEncoder().encode("YOUR NEW PASSCODE"))
 *     .then(b => console.log([...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("")))
 *
 * Note: this is a static site, so this is only a light deterrent, not real security.
 * Anyone can see this value, so never reuse a password you use anywhere else.
 */
const ADMIN_PASSCODE_SHA256 = "a76eb00f5d500a2819f6cdbb6de3f7098503d2eafb0f168a1727c7c634dfea1e";

const SESSION_KEY = "benat_portfolio_admin_unlocked";
const MAX_UPLOAD_BYTES = 3 * 1024 * 1024; // 3MB keeps browser storage reasonable

async function sha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function initCertificateAdmin(store: CertificateStore): void {
  const unlockButton = requireElement<HTMLButtonElement>("adminUnlockBtn");

  const loginModal = requireElement<HTMLDivElement>("adminLoginModal");
  const loginBackdrop = loginModal.querySelector<HTMLDivElement>(".modal-backdrop");
  const loginCloseButton = requireElement<HTMLButtonElement>("adminLoginClose");
  const passcodeInput = requireElement<HTMLInputElement>("adminPasscode");
  const loginError = requireElement<HTMLParagraphElement>("adminLoginError");
  const loginSubmitButton = requireElement<HTMLButtonElement>("adminLoginSubmit");

  const panel = requireElement<HTMLElement>("adminPanel");
  const logoutButton = requireElement<HTMLButtonElement>("adminLogoutBtn");

  const uploadForm = requireElement<HTMLFormElement>("certUploadForm");
  const titleInput = requireElement<HTMLInputElement>("certTitleInput");
  const issuerInput = requireElement<HTMLInputElement>("certIssuerInput");
  const dateInput = requireElement<HTMLInputElement>("certDateInput");
  const fileInput = requireElement<HTMLInputElement>("certFileInput");
  const uploadMessage = requireElement<HTMLParagraphElement>("certUploadMessage");

  const certList = requireElement<HTMLDivElement>("adminCertList");
  const certCount = requireElement<HTMLSpanElement>("adminCertCount");
  const exportButton = requireElement<HTMLButtonElement>("exportCertsBtn");
  const importInput = requireElement<HTMLInputElement>("importCertsInput");

  let isAdmin = sessionStorage.getItem(SESSION_KEY) === "true";

  // ---- Login modal ---------------------------------------------------

  function openLoginModal(): void {
    loginModal.classList.add("is-open");
    passcodeInput.value = "";
    loginError.textContent = "";
    setTimeout(() => passcodeInput.focus(), 50);
  }

  function closeLoginModal(): void {
    loginModal.classList.remove("is-open");
  }

  async function attemptLogin(): Promise<void> {
    if (!window.crypto?.subtle) {
      loginError.textContent = "Admin Mode needs a secure (https) connection.";
      return;
    }
    const entered = await sha256Hex(passcodeInput.value.trim());
    if (entered === ADMIN_PASSCODE_SHA256) {
      isAdmin = true;
      sessionStorage.setItem(SESSION_KEY, "true");
      closeLoginModal();
      openPanel();
    } else {
      loginError.textContent = "That passcode isn't right. Try again.";
    }
  }

  unlockButton.addEventListener("click", () => (isAdmin ? openPanel() : openLoginModal()));
  loginCloseButton.addEventListener("click", closeLoginModal);
  loginBackdrop?.addEventListener("click", closeLoginModal);
  loginSubmitButton.addEventListener("click", () => void attemptLogin());
  passcodeInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") void attemptLogin();
  });

  // ---- Panel -----------------------------------------------------------

  function openPanel(): void {
    unlockButton.classList.add("is-unlocked");
    panel.classList.add("is-open");
    renderAdminList(store.getAll());
  }

  function closePanel(): void {
    panel.classList.remove("is-open");
  }

  logoutButton.addEventListener("click", () => {
    isAdmin = false;
    sessionStorage.removeItem(SESSION_KEY);
    unlockButton.classList.remove("is-unlocked");
    closePanel();
  });

  // ---- Upload form -----------------------------------------------------

  uploadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const issuer = issuerInput.value.trim();
    const date = dateInput.value.trim();
    const file = fileInput.files?.[0];

    if (!title || !issuer || !file) {
      showUploadMessage("Please fill in the title, issuer and choose an image.", false);
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      showUploadMessage("That image is a bit large for browser storage. Try one under 3MB.", false);
      return;
    }

    readFileAsDataUrl(file)
      .then((dataUrl) => {
        const certificate: Certificate = {
          id: `cert-${Date.now()}`,
          title,
          issuer,
          date: date || undefined,
          image: dataUrl,
        };
        store.add(certificate);
        uploadForm.reset();
        showUploadMessage(`"${title}" was added. It's visible in the gallery now.`, true);
      })
      .catch((error: unknown) => {
        showUploadMessage(
          error instanceof Error ? error.message : "Couldn't read that file. Please try a different image.",
          false,
        );
      });
  });

  function showUploadMessage(text: string, success: boolean): void {
    uploadMessage.textContent = text;
    uploadMessage.classList.toggle("is-success", success);
    uploadMessage.classList.toggle("is-error", !success);
  }

  function readFileAsDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }

  // ---- Admin list (with delete) ----------------------------------------

  function renderAdminList(certificates: readonly Certificate[]): void {
    certCount.textContent = String(certificates.length);

    if (certificates.length === 0) {
      certList.innerHTML = `<p class="admin-empty">No certificates yet. Add your first one above.</p>`;
      return;
    }

    certList.innerHTML = "";
    for (const certificate of certificates) certList.appendChild(buildAdminRow(certificate));
  }

  function buildAdminRow(certificate: Certificate): HTMLElement {
    const row = document.createElement("div");
    row.className = "admin-row";
    row.innerHTML = `
      <img src="${escapeHtml(certificate.image)}" alt="">
      <div class="admin-row-info">
        <strong>${escapeHtml(certificate.title)}</strong>
        <span>${escapeHtml(certificate.issuer)}${certificate.date ? ` · ${escapeHtml(certificate.date)}` : ""}</span>
      </div>
      <button type="button" class="icon-btn icon-btn--danger" aria-label="Remove ${escapeHtml(certificate.title)}">
        ${icon("trash")}
      </button>`;

    row.querySelector("button")?.addEventListener("click", () => {
      if (confirm(`Remove "${certificate.title}"? This can't be undone.`)) store.remove(certificate.id);
    });
    return row;
  }

  // Keeps the admin list in sync whenever the store changes (uploads, deletes, imports).
  store.onChange(renderAdminList);

  // ---- Export / Import -------------------------------------------------

  exportButton.addEventListener("click", () => {
    const payload: CertificateExport = [...store.getAll()];
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "benat-certificates.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  importInput.addEventListener("change", () => {
    const file = importInput.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed: unknown = JSON.parse(reader.result as string);
        if (!Array.isArray(parsed)) throw new Error("File doesn't contain a certificate list.");
        store.replaceAll(parsed as Certificate[]);
        alert("Certificates imported successfully.");
      } catch {
        alert("That file couldn't be read as a certificate list. Make sure it's a JSON file exported from this same panel.");
      } finally {
        importInput.value = "";
      }
    };
    reader.readAsText(file);
  });

  // ---- Init ---------------------------------------------------------------

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLoginModal();
  });

  if (isAdmin) unlockButton.classList.add("is-unlocked");
}
