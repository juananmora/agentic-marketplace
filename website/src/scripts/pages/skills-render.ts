import {
  escapeHtml,
  getGitHubDirectoryUrl,
  getLastUpdatedHtml,
} from "../utils";
import { renderEmptyStateHtml, renderSharedCardHtml } from "./card-render";

export interface RenderableSkillFile {
  name: string;
  path: string;
}

export interface RenderableSkill {
  id: string;
  title: string;
  description?: string;
  path: string;
  skillFile: string;
  category: string;
  hasAssets: boolean;
  assetCount: number;
  files: RenderableSkillFile[];
  lastUpdated?: string | null;
  governance?: {
    version?: string;
  };
}

export type SkillSortOption = "title" | "lastUpdated";

/**
 * Build the URL of a skill's dedicated detail page.
 */
export function getSkillDetailUrl(id: string): string {
  return `${import.meta.env.BASE_URL}skill/${id}/`;
}

export function sortSkills<T extends RenderableSkill>(
  items: T[],
  sort: SkillSortOption
): T[] {
  return [...items].sort((a, b) => {
    if (sort === "lastUpdated") {
      const dateA = a.lastUpdated ? new Date(a.lastUpdated).getTime() : 0;
      const dateB = b.lastUpdated ? new Date(b.lastUpdated).getTime() : 0;
      return dateB - dateA;
    }

    return a.title.localeCompare(b.title);
  });
}

export function renderSkillsHtml(items: RenderableSkill[]): string {
  if (items.length === 0) {
    return renderEmptyStateHtml("No se encontraron skills", "No hay skills disponibles en este momento.");
  }

  return items
    .map((item) => {
      const metaHtml = `
        ${item.governance?.version ? `<span class="resource-tag">v${escapeHtml(item.governance.version)}</span>` : ""}
        ${
          item.hasAssets
            ? `<span class="resource-tag tag-assets">${item.assetCount} recurso${
                item.assetCount === 1 ? "" : "s"
              }</span>`
            : ""
        }
        <span class="resource-tag">${item.files.length} archivo${
          item.files.length === 1 ? "" : "s"
        }</span>
        ${getLastUpdatedHtml(item.lastUpdated)}
      `;

      const actionsHtml = `
        <button class="btn btn-primary copy-install-btn" data-skill-id="${escapeHtml(
          item.id
        )}" title="Copiar comando de instalación">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm.75 4.75a.75.75 0 0 0-1.5 0v2.5h-2.5a.75.75 0 0 0 0 1.5h2.5v2.5a.75.75 0 0 0 1.5 0v-2.5h2.5a.75.75 0 0 0 0-1.5h-2.5v-2.5Z"/>
          </svg>
          Instalar
        </button>
        <button class="btn btn-secondary download-skill-btn" data-skill-id="${escapeHtml(
          item.id
        )}" title="Descargar como ZIP">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
            <path d="M2.75 14A1.75 1.75 0 0 1 1 12.25v-2.5a.75.75 0 0 1 1.5 0v2.5c0 .138.112.25.25.25h10.5a.25.25 0 0 0 .25-.25v-2.5a.75.75 0 0 1 1.5 0v2.5A1.75 1.75 0 0 1 13.25 14Z"/>
            <path d="M7.25 7.689V2a.75.75 0 0 1 1.5 0v5.689l1.97-1.969a.749.749 0 1 1 1.06 1.06l-3.25 3.25a.749.749 0 0 1-1.06 0L4.22 6.78a.749.749 0 1 1 1.06-1.06l1.97 1.969Z"/>
          </svg>
          Descargar
        </button>
        <a href="${getGitHubDirectoryUrl(
          item.path
        )}" class="btn btn-secondary" target="_blank" onclick="event.stopPropagation()" title="Ver en GitHub">GitHub</a>
      `;

      return renderSharedCardHtml({
        title: item.title,
        description: item.description || "Sin descripción",
        href: getSkillDetailUrl(item.id),
        articleAttributes: {
          "data-path": item.skillFile,
          "data-skill-id": item.id,
        },
        metaHtml,
        actionsHtml,
      });
    })
    .join("");
}
