export const REPOSITORY_URL =
  "https://github.com/juananmora/agentic-marketplace";
export const REPOSITORY_SLUG = "juananmora/agentic-marketplace";
export const REPOSITORY_BRANCH = "main";
export const REPOSITORY_BLOB_BASE = `${REPOSITORY_URL}/blob/${REPOSITORY_BRANCH}`;
export const REPOSITORY_TREE_BASE = `${REPOSITORY_URL}/tree/${REPOSITORY_BRANCH}`;
export const MARKETPLACE_NAME = "engineering-ai-plugins";
export const MARKETPLACE_ADD_URL = `ghapp://plugins/marketplace/add?source=${encodeURIComponent(REPOSITORY_URL)}`;
export const SKILLS_REPOSITORY = REPOSITORY_SLUG;

export function publicRepositoryPath(path: string): string {
  return path.split("/").map((part) => part === ".github" ? "_github" : part).join("/");
}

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