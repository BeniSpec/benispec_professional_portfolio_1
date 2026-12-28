import { requireElement } from "@/utils/dom";

/**
 * Scroll behaviour in one place:
 * - fades elements with `.reveal` in as they enter the screen
 * - highlights the nav link for the section being read
 * - shows a reading-progress bar, a header shadow and the back-to-top button
 * Call this AFTER the dynamic sections (skills, projects, journey) are rendered.
 */
export function initScrollEffects(): void {
  const header = requireElement("siteHeader");
  const progress = requireElement("scrollProgress");
  const topButton = requireElement<HTMLButtonElement>("topBtn");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- reveal on scroll ----
  const revealTargets = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  // ---- active nav link ----
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-link[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector<HTMLElement>(link.hash))
    .filter((el): el is HTMLElement => el !== null);

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          for (const link of navLinks) {
            const active = link.hash === `#${entry.target.id}`;
            link.classList.toggle("is-active", active);
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => spy.observe(section));
  }

  // ---- header shadow, progress bar, back-to-top ----
  let ticking = false;
  function update(): void {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("is-scrolled", scrollTop > 12);
    progress.style.transform = `scaleX(${maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0})`;
    topButton.classList.toggle("is-visible", scrollTop > 500);
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );

  topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  update();
}
