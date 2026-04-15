/** Public repo URL for the floating GitHub button and CTAs. Override with `.env.local`: NEXT_PUBLIC_GITHUB_REPO_URL */
export const githubRepoUrl =
  process.env.NEXT_PUBLIC_GITHUB_REPO_URL ?? "https://github.com/henrynkoh/llmwiki-combined";

/**
 * Path from repo root to this app (no leading/trailing slashes). Empty when this repo *is* the app root.
 * In a monorepo, set e.g. `seattle-agentic-curriculum` for correct `blob/main/...` links.
 */
export const githubProjectRoot = process.env.NEXT_PUBLIC_GITHUB_PROJECT_ROOT ?? "";

/** Link to a file in this project on GitHub (default branch `main`). */
export function githubBlobUrl(pathFromProjectRoot: string): string {
  const clean = pathFromProjectRoot.replace(/^\/+/, "");
  if (!githubProjectRoot) {
    return `${githubRepoUrl}/blob/main/${clean}`;
  }
  return `${githubRepoUrl}/blob/main/${githubProjectRoot}/${clean}`;
}
