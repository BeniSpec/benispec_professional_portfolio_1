import { requireElement } from "@/utils/dom";
import { SITE } from "@/config";

/**
 * The contact form opens the visitor's email app with the message already written
 * (a static site has no server to send email from). A "Copy email" button covers
 * people who don't have an email app set up.
 */
export function initContactForm(): void {
  const form = requireElement<HTMLFormElement>("contactForm");
  const nameInput = requireElement<HTMLInputElement>("nameInput");
  const emailInput = requireElement<HTMLInputElement>("emailInput");
  const messageInput = requireElement<HTMLTextAreaElement>("msgInput");
  const status = requireElement<HTMLParagraphElement>("formMessage");
  const copyButton = requireElement<HTMLButtonElement>("copyEmailBtn");

  function setStatus(text: string, kind: "ok" | "error" | ""): void {
    status.textContent = text;
    status.className = `form-status${kind ? ` is-${kind}` : ""}`;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !message) {
      setStatus("Please fill in your name, email and message.", "error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("That email address doesn't look right. Please check it.", "error");
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n(Reply to: ${email})`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email app… If nothing opens, use “Copy email” and write to me directly.", "ok");
  });

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setStatus(`Copied ${SITE.email} to your clipboard.`, "ok");
    } catch {
      setStatus(`Please copy it manually: ${SITE.email}`, "error");
    }
  });
}
