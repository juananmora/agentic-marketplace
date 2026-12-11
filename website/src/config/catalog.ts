export const REPOSITORY_URL =
  "https://bbvatest.ghe.com/gsd-genai-lab-enablement/.github-private";
export const REPOSITORY_BRANCH = "main";
export const REPOSITORY_BLOB_BASE = `${REPOSITORY_URL}/blob/${REPOSITORY_BRANCH}`;
export const REPOSITORY_TREE_BASE = `${REPOSITORY_URL}/tree/${REPOSITORY_BRANCH}`;
export const MARKETPLACE_NAME = "bbva-plugins";
export const MARKETPLACE_ADD_URL = `ghapp://plugins/marketplace/add?source=${encodeURIComponent(REPOSITORY_URL)}`;
export const SKILLS_REPOSITORY = REPOSITORY_URL;

function repositoryPath(path: string): string {
  return path
    .replace(/^\/+|\/+$/g, "")
    .split("/")
    .map(encodeURIComponent)
    .join("/");
}

export function repositoryFileUrl(path: string): string {
  return `${REPOSITORY_BLOB_BASE}/${repositoryPath(path)}`;
}

export function repositoryDirectoryUrl(path: string): string {
  return `${REPOSITORY_TREE_BASE}/${repositoryPath(path)}`;
}