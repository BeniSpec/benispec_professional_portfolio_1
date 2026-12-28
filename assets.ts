/** Builds a URL for a file in /public that works under any base path (local dev, GitHub Pages, custom domain). */
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}
