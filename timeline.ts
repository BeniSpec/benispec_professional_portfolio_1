import { TIMELINE } from "@/data/timeline";
import { requireElement, escapeHtml } from "@/utils/dom";
import { icon } from "@/utils/icons";

/** Builds the Journey timeline from src/data/timeline.ts. */
export function renderTimeline(): void {
  const list = requireElement("timelineList");

  list.innerHTML = TIMELINE.map(
    (item) => `
      <li class="timeline-item reveal${item.current ? " is-current" : ""}">
        <span class="timeline-dot">${icon(item.icon)}</span>
        <div class="card timeline-card">
          <span class="timeline-date">${escapeHtml(item.date)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p class="timeline-org">${escapeHtml(item.org)}</p>
          ${item.text ? `<p class="timeline-text">${escapeHtml(item.text)}</p>` : ""}
        </div>
      </li>`,
  ).join("");
}
