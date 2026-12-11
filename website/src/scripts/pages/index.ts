/**
 * Homepage functionality
 */
import { fetchData } from "../utils";

interface Manifest {
  counts: {
    agents: number;
    instructions: number;
    skills: number;
    hooks: number;
    workflows: number;
    plugins: number;
    extensions: number;
    tools: number;
    mcps: number;
  };
}

interface Governance {
  environments?: string[];
}

interface CatalogResource {
  id: string;
  title: string;
  description: string;
  governance?: Governance;
}

interface CatalogData {
  items: CatalogResource[];
}

function renderAgentEnvironmentCounts(agents: CatalogData | null): void {
  const environmentCounts = new Map<string, number>();

  for (const agent of agents?.items ?? []) {
    for (const environment of agent.governance?.environments ?? []) {
      environmentCounts.set(environment, (environmentCounts.get(environment) ?? 0) + 1);
    }
  }

  document.querySelectorAll<HTMLElement>("[data-environment-count]").forEach((element) => {
    const environment = element.dataset.environmentCount;
    element.textContent = String(environmentCounts.get(environment ?? "") ?? 0);
  });
}

export async function initHomepage(): Promise<void> {
  const [manifest, agents] = await Promise.all([
    fetchData<Manifest>("manifest.json"),
    fetchData<CatalogData>("agents.json"),
  ]);

  renderAgentEnvironmentCounts(agents);

  if (manifest && manifest.counts) {
    // Populate counts in cards
    const countKeys = [
      "agents",
      "instructions",
      "skills",
      "hooks",
      "workflows",
      "plugins",
      "extensions",
      "tools",
      "mcps",
    ] as const;
    countKeys.forEach((key) => {
      const countElements = document.querySelectorAll(
        `[data-count="${key}"]`
      );
      if (manifest.counts[key] !== undefined) {
        countElements.forEach((countEl) => {
          countEl.textContent = manifest.counts[key].toString();
        });
      }
    });
  }
}

// Auto-initialize when DOM is ready
document.addEventListener("DOMContentLoaded", initHomepage);
