import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import matter from "gray-matter";
import { enhanceMarkdownA11y } from "./markdown-a11y";
import { sanitizeHtml } from "./sanitize-html";
import { publicRepositoryPath, repositoryFileUrl } from "../config/catalog";

/**
 * Build-time helpers shared by the resource detail pages
 * (src/pages/agent/[id].astro, src/pages/instruction/[id].astro, ...).
 *
 * This module is intentionally free of any DOM/browser dependencies so it can
 * run in Astro frontmatter at build time (unlike src/scripts/utils.ts, which is
 * client-side).
 */

const RAW_BASE = `${import.meta.env.BASE_URL}repository`;

// Per resource-type VS Code install configuration.
const INSTALL_CONFIG = {
  agent: {
    command: "chat-agent",
  },
  instruction: {
    command: "chat-instructions",
  },
} as const satisfies Record<string, { command: string }>;

export type ResourceType = keyof typeof INSTALL_CONFIG;

export interface DetailPageInput {
  path: string;
  lastUpdated?: string | null;
}

export interface DetailPageData {
  vscodeUrl: string;
  insidersUrl: string;
  githubUrl: string;
  markdownHtml: string;
  frontmatterText: string;
  rawMarkdown: string;
  lastUpdated: string | null;
}

// Repo root. Astro runs (both `dev` and `build`) execute with the website/
// directory as the working directory, so the repo root is its parent. This is
// resolved from the working directory rather than `import.meta.url` because the
// latter is unreliable once this module is bundled during a production build.
const repoRoot = path.resolve(process.cwd(), "..");

function buildInstallUrl(
  filePath: string,
  type: ResourceType,
  insiders: boolean
): string {
  const { command } = INSTALL_CONFIG[type];
  const rawUrl = new URL(`${RAW_BASE}/${publicRepositoryPath(filePath)}`, import.meta.env.SITE).toString();
  const editor = insiders ? "vscode-insiders" : "vscode";
  return `${editor}:${command}/install?url=${encodeURIComponent(rawUrl)}`;
}

export function formatLastUpdated(
  lastUpdated?: string | null
): string | null {
  return lastUpdated
    ? new Date(lastUpdated).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;
}

/**
 * Read a resource's markdown file at build time and return its rendered HTML,
 * trimmed frontmatter block, and the raw file contents.
 */
export function readResourceMarkdown(filePath: string): {
  markdownHtml: string;
  frontmatterText: string;
  rawMarkdown: string;
} {
  let markdownHtml = "";
  let frontmatterText = "";
  let rawMarkdown = "";
  try {
    const raw = fs.readFileSync(path.join(repoRoot, filePath), "utf-8");
    rawMarkdown = raw;
    const parsed = matter(raw);
    frontmatterText = parsed.matter?.trim() ?? "";
    const renderer = new marked.Renderer();
    const renderImage = renderer.image.bind(renderer);
    renderer.image = (token) => {
      if (!/^(?:[a-z][a-z\d+.-]*:|\/|#)/i.test(token.href)) {
        const assetPath = path.posix.normalize(
          `${path.posix.dirname(filePath.replaceAll("\\", "/"))}/${token.href}`
        );
        token = { ...token, href: `${RAW_BASE}/${publicRepositoryPath(assetPath)}` };
      }
      return renderImage(token);
    };
    markdownHtml = enhanceMarkdownA11y(
      sanitizeHtml(marked.parse(parsed.content, { async: false, renderer }) as string)
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(
      `[detail-page] Failed to read or parse markdown for "${filePath}": ${message}`
    );
    markdownHtml = "";
  }
  return { markdownHtml, frontmatterText, rawMarkdown };
}

function readResourceSource(filePath: string): {
  markdownHtml: string;
  frontmatterText: string;
  rawMarkdown: string;
} {
  try {
    const rawMarkdown = fs.readFileSync(path.join(repoRoot, filePath), "utf-8");
    const escapedSource = rawMarkdown
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
    return {
      markdownHtml: `<pre tabindex="0" class="skill-file-plain"><code>${escapedSource}</code></pre>`,
      frontmatterText: "",
      rawMarkdown,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(`[detail-page] Failed to read source for "${filePath}": ${message}`);
    return { markdownHtml: "", frontmatterText: "", rawMarkdown: "" };
  }
}

/**
 * Build every piece of shared data a resource detail page needs: install URLs,
 * the GitHub source URL, rendered/raw markdown, and the formatted update date.
 */
export function loadDetailPage(
  item: DetailPageInput,
  type: ResourceType
): DetailPageData {
  return {
    vscodeUrl: buildInstallUrl(item.path, type, false),
    insidersUrl: buildInstallUrl(item.path, type, true),
    githubUrl: repositoryFileUrl(item.path),
    ...(item.path.endsWith(".toml")
      ? readResourceSource(item.path)
      : readResourceMarkdown(item.path)),
    lastUpdated: formatLastUpdated(item.lastUpdated),
  };
}
