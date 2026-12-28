import { requireElement } from "@/utils/dom";

/** Opens and closes the mobile menu. Closes on link click, Escape, outside click, or when the screen widens. */
export function initMobileNav(): void {
  const header = requireElement("siteHeader");
  const toggle = requireElement<HTMLButtonElement>("navToggle");
  const menu = requireElement("navMenu");

  function setOpen(open: boolean): void {
    header.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", () => setOpen(!header.classList.contains("nav-open")));
  menu.addEventListener("click", (event) => {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (!header.contains(event.target as Node)) setOpen(false);
  });
  window.matchMedia("(min-width: 861px)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false);
  });
}
