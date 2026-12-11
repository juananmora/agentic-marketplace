import {
  escapeHtml,
  getGitHubUrl,
  getVSCodeInstallUrl,
  getLastUpdatedHtml,
} from '../utils';
import { renderEmptyStateHtml, renderSharedCardHtml } from './card-render';

export interface RenderableInstruction {
  id: string;
  title: string;
  description?: string;
  path: string;
  applyTo?: string | string[] | null;
  extensions?: string[];
  lastUpdated?: string | null;
}

export type InstructionSortOption = 'title' | 'lastUpdated';

/**
 * Build the URL of an instruction's dedicated detail page.
 */
export function getInstructionDetailUrl(id: string): string {
  return `${import.meta.env.BASE_URL}instruction/${id}/`;
}

export function sortInstructions<T extends RenderableInstruction>(
  items: T[],
  sort: InstructionSortOption
): T[] {
  return [...items].sort((a, b) => {
    if (sort === 'lastUpdated') {
      const dateA = a.lastUpdated ? new Date(a.lastUpdated).getTime() : 0;
      const dateB = b.lastUpdated ? new Date(b.lastUpdated).getTime() : 0;
      return dateB - dateA;
    }

    return a.title.localeCompare(b.title);
  });
}

export function renderInstructionsHtml(
  items: RenderableInstruction[]
): string {
  if (items.length === 0) {
    return renderEmptyStateHtml('No se encontraron instrucciones', 'Pruebe a cambiar los filtros seleccionados.');
  }

  return items
    .map((item) => {
      const applyToText = Array.isArray(item.applyTo)
        ? item.applyTo.join(', ')
        : item.applyTo;

      const metaHtml = `
        ${applyToText ? `<span class="resource-tag">aplica a: ${escapeHtml(applyToText)}</span>` : ''}
        ${
          item.extensions?.length
            ? `<span class="resource-tag">${item.extensions.length} extensión${item.extensions.length === 1 ? '' : 'es'}</span>`
            : ''
        }
        ${getLastUpdatedHtml(item.lastUpdated)}
      `;

      const vscodeUrl = getVSCodeInstallUrl('instructions', item.path, false);

      const actionsHtml = `
        ${
          vscodeUrl
            ? `<a href="${vscodeUrl}" class="btn btn-primary" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="Instalar en VS Code">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm.75 4.75a.75.75 0 0 0-1.5 0v2.5h-2.5a.75.75 0 0 0 0 1.5h2.5v2.5a.75.75 0 0 0 1.5 0v-2.5h2.5a.75.75 0 0 0 0-1.5h-2.5v-2.5Z"/>
          </svg>
          Instalar
        </a>`
            : ''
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
        description: item.description || 'Sin descripción',
        href: getInstructionDetailUrl(item.id),
        articleAttributes: {
          'data-path': item.path,
        },
        metaHtml,
        actionsHtml,
      });
    })
    .join('');
}
