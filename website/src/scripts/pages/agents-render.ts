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

function renderEnvironmentBadges(environments: string[] = [], agentId = "agent"): string {
  const gradientId = `codex-badge-gradient-${agentId.replace(/[^a-z0-9_-]/gi, "-")}`;
  const badges = environments
    .filter((environment) => environment === "Copilot" || environment === "Codex")
    .map((environment) => {
      const icon = environment === "Copilot"
        ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 1.4c-5.1 0-9.1 2.5-9.7 7.1l-.25 2.15C.8 11.15 0 12.35 0 13.75v3.1c0 .85.4 1.65 1.05 2.15l2.7 1.95c2.5 1.5 5.25 2.25 8.25 2.25s5.75-.75 8.25-2.25L22.95 19A2.7 2.7 0 0 0 24 16.85v-3.1c0-1.4-.8-2.6-2.05-3.1L21.7 8.5C21.1 3.9 17.1 1.4 12 1.4ZM4.4 5.7c1.65-1.2 4.35-1.05 5.05-.25.75.85.7 3.75-.1 4.8-.85 1.1-4.1 1.15-5.15.25-.95-.8-1.15-3.8.2-4.8Zm10.15-.25c.7-.8 3.4-.95 5.05.25 1.35 1 1.15 4 .2 4.8-1.05.9-4.3.85-5.15-.25-.8-1.05-.85-3.95-.1-4.8ZM8.45 14.2a.8.8 0 0 1 .8.8v1.8a.8.8 0 1 1-1.6 0V15a.8.8 0 0 1 .8-.8Zm7.1 0a.8.8 0 0 1 .8.8v1.8a.8.8 0 1 1-1.6 0V15a.8.8 0 0 1 .8-.8Z"/></svg>`
        : `<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="${gradientId}" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse"><stop stop-color="#9d96ff"/><stop offset="1" stop-color="#3346ff"/></linearGradient></defs><path fill="url(#${gradientId})" d="M9.9 2.2a6.2 6.2 0 0 1 5.6 1.2 4.7 4.7 0 0 1 5.3 5.7 4.7 4.7 0 0 1-2 8.8 5.7 5.7 0 0 1-8.3 3.3 5.8 5.8 0 0 1-7.8-6.5A5.6 5.6 0 0 1 5 5.8a6.2 6.2 0 0 1 4.9-3.6Z"/><path d="m7.7 8.2 2.3 3.8-2.3 3.8M12.4 15.8h4" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      return `<span class="environment-badge environment-badge--${environment.toLowerCase()}" title="Compatible con ${environment}" aria-label="Compatible con ${environment}">${icon}</span>`;
    });

  return badges.length ? `<div class="environment-badges">${badges.join("")}</div>` : "";
}

/**
 * Build the URL of an agent's dedicated detail page.
 */
export function getAgentDetailUrl(id: string): string {
  return `/agent/${id}/`;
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
        <a href="${getGitHubUrl(item.path)}" class="btn btn-secondary" target="_blank" onclick="event.stopPropagation()" title="View on GitHub">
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
        cornerHtml: renderEnvironmentBadges(item.governance?.environments, item.id),
        metaHtml,
        actionsHtml,
      });
    })
    .join("");
}
