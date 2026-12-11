import {
  escapeHtml,
  getGitHubUrl,
  getVSCodeInstallUrl,
  getLastUpdatedHtml,
} from "../utils";
import { renderEmptyStateHtml, renderSharedCardHtml } from "./card-render";

export interface RenderableAgent {
  id: string;
  title: string;
  description?: string;
  descriptions?: Record<string, string>;
  path: string;
  model?: string | string[];
  tools?: string[];
  hasHandoffs?: boolean;
  lastUpdated?: string | null;
  governance?: {
    environments?: string[];
    version?: string;
  };
}

export type AgentSortOption = "title" | "lastUpdated";

const resourceType = "agent";

function renderEnvironmentBadges(environments: string[] = []): string {
  const badges = environments
    .filter((environment) => environment === "Copilot" || environment === "Codex")
    .map((environment) => `<span class="environment-badge environment-badge--${environment.toLowerCase()}" title="Compatible con ${environment}">${environment}</span>`);

  return badges.length ? `<div class="environment-badges">${badges.join("")}</div>` : "";
}

/**
 * Build the URL of an agent's dedicated detail page.
 */
export function getAgentDetailUrl(id: string): string {
  return `${import.meta.env.BASE_URL}agent/${id}/`;
}

export function sortAgents<T extends RenderableAgent>(
  items: T[],
  sort: AgentSortOption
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

export function renderAgentsHtml(items: RenderableAgent[], environment = ""): string {
  if (items.length === 0) {
    return renderEmptyStateHtml("No se encontraron agentes", "No hay agentes disponibles en este momento.");
  }

  return items
    .map((item) => {
      const metaHtml = `
        ${item.governance?.version ? `<span class="resource-tag">v${escapeHtml(item.governance.version)}</span>` : ""}
        ${
          item.model
            ? `<span class="resource-tag">${escapeHtml(
                Array.isArray(item.model) ? item.model.join(", ") : item.model
              )}</span>`
            : ""
        }
        ${
          item.tools?.length
            ? `<span class="resource-tag">${item.tools.length} herramienta${item.tools.length === 1 ? "" : "s"}</span>`
            : ""
        }
        ${item.hasHandoffs ? `<span class="resource-tag">handoffs</span>` : ""}
        ${getLastUpdatedHtml(item.lastUpdated)}
      `;

      const supportsCopilot = item.governance?.environments?.includes("Copilot") ?? false;
      const vscodeUrl = supportsCopilot
        ? getVSCodeInstallUrl(resourceType, item.path, false)
        : null;

      const actionsHtml = `
        ${
          vscodeUrl
            ? `<a href="${vscodeUrl}" class="btn btn-primary" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="Instalar en VS Code">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm.75 4.75a.75.75 0 0 0-1.5 0v2.5h-2.5a.75.75 0 0 0 0 1.5h2.5v2.5a.75.75 0 0 0 1.5 0v-2.5h2.5a.75.75 0 0 0 0-1.5h-2.5v-2.5Z"/>
          </svg>
          Instalar
        </a>`
            : ""
        }
        <button class="btn btn-secondary action-download" data-path="${escapeHtml(
          item.path
        )}" title="Descargar archivo">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M7.47 10.78a.75.75 0 0 0 1.06 0l3.75-3.75a.75.75 0 0 0-1.06-1.06L8.75 8.44V1.75a.75.75 0 0 0-1.5 0v6.69L4.78 5.97a.75.75 0 0 0-1.06 1.06l3.75 3.75ZM3.75 13a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5h-8.5Z"/>
          </svg>
          Descargar
        </button>
        <a href="${getGitHubUrl(item.path)}" class="btn btn-secondary" target="_blank" onclick="event.stopPropagation()" title="Ver en GitHub">
          GitHub
        </a>
      `;

      return renderSharedCardHtml({
        title: item.title,
        description: item.descriptions?.[environment] || item.description || "Sin descripción",
        href: getAgentDetailUrl(item.id),
        articleAttributes: {
          "data-path": item.path,
        },
        cornerHtml: renderEnvironmentBadges(item.governance?.environments),
        metaHtml,
        actionsHtml,
      });
    })
    .join("");
}
