import { FILTERS, PROJECTS, type Project, type ProjectCategory } from "@/data/projects";
import { requireElement, escapeHtml } from "@/utils/dom";
import { icon } from "@/utils/icons";

/** Builds the project cards and the filter buttons from src/data/projects.ts. */
export function renderProjects(): void {
  const filterBar = requireElement("projectFilters");
  const grid = requireElement("projectGrid");

  filterBar.innerHTML = FILTERS.map((filter) => {
    const id = filter.id;
    const count = id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(id)).length;
    return `<button type="button" class="filter-btn${filter.id === "all" ? " is-active" : ""}" data-filter="${filter.id}" aria-pressed="${filter.id === "all"}">
      ${escapeHtml(filter.label)} <span class="filter-count">${count}</span></button>`;
  }).join("");

  grid.innerHTML = PROJECTS.map(buildCard).join("");

  filterBar.addEventListener("click", (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>(".filter-btn");
    if (!button) return;

    const selected = button.dataset.filter as "all" | ProjectCategory;
    filterBar.querySelectorAll<HTMLButtonElement>(".filter-btn").forEach((b) => {
      const active = b === button;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    grid.querySelectorAll<HTMLElement>(".project-card").forEach((card) => {
      const categories = (card.dataset.categories ?? "").split(" ");
      card.hidden = !(selected === "all" || categories.includes(selected));
    });
  });
}

function buildCard(project: Project, index: number): string {
  const link = project.href
    ? `<a class="card-link" href="${escapeHtml(project.href)}" target="_blank" rel="noopener noreferrer">
         ${escapeHtml(project.hrefLabel ?? "View project")} ${icon("arrow-up-right")}</a>`
    : `<span class="card-link card-link--muted">Write-up coming soon</span>`;

  return `
    <article class="card project-card${project.featured ? " project-card--featured" : ""} reveal" data-categories="${project.categories.join(" ")}" style="--delay:${(index % 3) * 70}ms">
      <div class="project-top">
        <div class="icon-tile">${icon(project.icon)}</div>
        ${project.status ? `<span class="status-chip">${escapeHtml(project.status)}</span>` : ""}
      </div>
      <p class="project-kind">${escapeHtml(project.kind)}</p>
      <h3>${escapeHtml(project.title)}</h3>
      <p class="project-summary">${escapeHtml(project.summary)}</p>
      ${project.highlight ? `<p class="project-highlight">${icon("check")}<span>${escapeHtml(project.highlight)}</span></p>` : ""}
      <ul class="tag-list">${project.stack.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}</ul>
      <div class="project-foot">${link}</div>
    </article>`;
}
