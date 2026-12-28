import "./styles/index.css";

import { SITE } from "@/config";
import { renderSkills } from "@/modules/skills";
import { renderProjects } from "@/modules/projects";
import { renderTimeline } from "@/modules/timeline";
import { initTypewriter } from "@/modules/typewriter";
import { initScrollEffects } from "@/modules/scrollEffects";
import { initMobileNav } from "@/modules/mobileNav";
import { initContactForm } from "@/modules/contactForm";
import { initCertificates } from "@/modules/certificates";
import { initAnalytics } from "@/modules/analytics";

/** Fills in the links and details that come from src/config.ts. */
function applySiteConfig(): void {
  document.querySelectorAll<HTMLAnchorElement>("[data-site]").forEach((link) => {
    switch (link.dataset.site) {
      case "github":
        link.href = SITE.github;
        break;
      case "linkedin":
        link.href = SITE.linkedin;
        break;
      case "email":
        link.href = `mailto:${SITE.email}`;
        break;
      case "resume-software":
        link.href = SITE.resumes.software;
        break;
      case "resume-data":
        link.href = SITE.resumes.data;
        break;
    }
  });
  document.querySelectorAll<HTMLElement>("[data-site-text]").forEach((el) => {
    if (el.dataset.siteText === "email") el.textContent = SITE.email;
  });
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}

function start(): void {
  applySiteConfig();

  // Build the data-driven sections first, so the scroll effects can see them.
  renderSkills();
  renderProjects();
  renderTimeline();

  initTypewriter();
  initScrollEffects();
  initMobileNav();
  initContactForm();
  initCertificates();
  initAnalytics();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start);
} else {
  start();
}
