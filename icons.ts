/**
 * The icon set lives as an inline SVG sprite at the top of index.html.
 * This helper builds the matching <svg><use/></svg> markup for icons
 * that are created from TypeScript.
 */
export type IconName =
  | "github" | "linkedin" | "mail" | "arrow-right" | "arrow-up" | "arrow-up-right"
  | "download" | "map-pin" | "graduation" | "chart" | "cpu" | "smartphone" | "code"
  | "layout" | "database" | "lock" | "x" | "award" | "check" | "menu" | "send"
  | "trash" | "upload" | "shield-check" | "briefcase" | "file-text" | "terminal"
  | "copy" | "log-out" | "globe" | "users" | "sparkles";

export function icon(name: IconName, className = ""): string {
  return `<svg class="icon ${className}" aria-hidden="true" focusable="false"><use href="#i-${name}"></use></svg>`;
}
