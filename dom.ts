/**
 * Typed wrapper around document.getElementById.
 * Throws early with a clear message if the element is missing:
 * better than a silent `null` that fails confusingly later.
 */
export function requireElement<T extends HTMLElement = HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Expected element #${id} to exist in the DOM, but it was not found.`);
  }
  return el as T;
}

/** Escapes text before it is inserted as HTML, preventing markup injection. */
export function escapeHtml(value: string | undefined | null): string {
  const div = document.createElement("div");
  div.textContent = value ?? "";
  return div.innerHTML;
}
