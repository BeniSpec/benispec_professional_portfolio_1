import { SKILL_GROUPS } from "@/data/skills";
import { requireElement, escapeHtml } from "@/utils/dom";
import { icon } from "@/utils/icons";

/** Builds the Skills cards from src/data/skills.ts. */
export function renderSkills(): void {
  const grid = requireElement("skillGrid");

  grid.innerHTML = SKILL_GROUPS.map(
    (group, index) => `
      <article class="card skill-card reveal" style="--delay:${index * 70}ms">
        <div class="icon-tile">${icon(group.icon)}</div>
        <h3>${escapeHtml(group.title)}</h3>
        <p class="skill-blurb">${escapeHtml(group.blurb)}</p>
        <ul class="chip-list">
          ${group.items
            .map(
              (item) =>
                `<li class="chip${item.learning ? " chip--learning" : ""}">${escapeHtml(item.name)}${
                  item.learning ? '<span class="chip-note">learning</span>' : ""
                }</li>`,
            )
            .join("")}
        </ul>
      </article>`,
  ).join("");
}
