// Resolve a public-folder asset against Vite's base path.
// Hardcoded absolute paths like "/notion.png" do NOT get the base prefix at
// build time, so they 404 when the app is served from a sub-path
// (e.g. GitHub Pages at /vb-retrain/). This prepends import.meta.env.BASE_URL.
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
