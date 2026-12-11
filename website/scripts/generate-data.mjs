import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const websiteRoot = process.cwd();
const repoRoot = path.resolve(websiteRoot, "..");
const dataRoot = path.join(websiteRoot, "public", "data");
const repositoryRoot = path.join(websiteRoot, "public", "repository");
const agentDocsRoot = path.join(repoRoot, "docs", "agents");
const skillDocsRoot = path.join(repoRoot, "docs", "skills");
const mcpDocsRoot = path.join(repoRoot, "docs", "mcps");
const metadataPath = path.join(websiteRoot, "data", "resource-metadata.json");
const taxonomyPath = path.join(websiteRoot, "data", "sdlc-taxonomy.json");
const skillSecurityPath = path.join(websiteRoot, "data", "skill-security.json");
const pluginValidationPath = path.join(websiteRoot, "data", "plugin-validation.json");
const pluginRoots = [
  path.join(repoRoot, "plugins"),
  path.join(repoRoot, ".vscode", "agent-plugins"),
  path.join(repoRoot, ".copilot", "installed-plugins"),
];

const metadataDefaults = {
  version: null,
  actionLevel: null,
  level: null,
  sdlcPhases: [],
  environments: [],
  usageScope: "Global",
  audience: [],
  impact: null,
  sensitiveDataLevel: "Uso Interno",
  architecture: null,
  supportedArchitectures: [],
  transversalCapability: null,
  owner: null,
  validationStatus: "Estimado",
  reviewedAt: null,
  lastUpdated: null,
  score: null,
};

const taxonomy = JSON.parse(fs.readFileSync(taxonomyPath, "utf8"));
const architectureKeys = taxonomy.architectures.map(({ key }) => key);
const semanticVersionPattern = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[\w.-]+)?(?:\+[\w.-]+)?$/;

const allowedMetadataValues = {
  actionLevel: ["Enterprise", "BU", "Local"],
  level: ["Oro", "Plata", "Bronce"],
  sdlcPhases: taxonomy.phases,
  environments: ["Copilot", "Codex"],
  usageScope: ["Global", "BU", "Local"],
  sensitiveDataLevel: ["Uso Interno"],
  architecture: architectureKeys,
  supportedArchitectures: architectureKeys,
  transversalCapability: taxonomy.transversalCapabilities,
  validationStatus: ["Estimado", "Validado", "Revisión requerida"],
};

function walk(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolute = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(absolute) : [absolute];
  });
}

function relativeToRepo(filePath) {
  return path.relative(repoRoot, filePath).split(path.sep).join("/");
}

function readJson(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}

const metadataCatalog = readJson(metadataPath) || {};

function resourceMetadata(resourceType, resourceKey) {
  const metadata = {
    ...metadataDefaults,
    ...(metadataCatalog.defaults || {}),
    ...(metadataCatalog[resourceType]?.[resourceKey] || {}),
  };

  for (const [field, allowedValues] of Object.entries(allowedMetadataValues)) {
    const value = metadata[field];
    const values = Array.isArray(value) ? value : [value];
    if (values.some((entry) => entry !== null && !allowedValues.includes(entry))) {
      throw new Error(`Invalid ${field} metadata for ${resourceType}.${resourceKey}`);
    }
  }

  if (["agents", "skills"].includes(resourceType) && !semanticVersionPattern.test(metadata.version ?? "")) {
    throw new Error(`${resourceType}.${resourceKey} must declare a valid Semantic Versioning version`);
  }

  for (const field of ["sdlcPhases", "environments", "audience"]) {
    if (!Array.isArray(metadata[field])) {
      throw new Error(`${field} must be an array for ${resourceType}.${resourceKey}`);
    }
  }

  if (!Array.isArray(metadata.supportedArchitectures) || metadata.supportedArchitectures.some((value) => typeof value !== "string" || value.trim() === "")) {
    throw new Error(`supportedArchitectures must be an array of non-empty strings for ${resourceType}.${resourceKey}`);
  }

  if (resourceType === "agents" && metadata.sdlcPhases.length !== 1) {
    throw new Error(`agents.${resourceKey} must declare exactly one primary SDLC phase`);
  }

  for (const field of ["architecture", "transversalCapability", "owner"]) {
    if (metadata[field] !== null && (typeof metadata[field] !== "string" || metadata[field].trim() === "")) {
      throw new Error(`${field} must be a non-empty string or null for ${resourceType}.${resourceKey}`);
    }
  }

  if (metadata.reviewedAt !== null && !/^\d{4}-\d{2}-\d{2}$/.test(metadata.reviewedAt)) {
    throw new Error(`reviewedAt must use YYYY-MM-DD or null for ${resourceType}.${resourceKey}`);
  }

  if (metadata.lastUpdated !== null && Number.isNaN(Date.parse(metadata.lastUpdated))) {
    throw new Error(`lastUpdated must be a valid ISO date or null for ${resourceType}.${resourceKey}`);
  }

  if (metadata.score !== null && (!Number.isFinite(metadata.score) || metadata.score < 0 || metadata.score > 100)) {
    throw new Error(`score must be between 0 and 100 for ${resourceType}.${resourceKey}`);
  }

  if (metadata.impact !== null) {
    const { minUsers, maxUsers } = metadata.impact;
    if (!Number.isInteger(minUsers) || !Number.isInteger(maxUsers) || minUsers < 0 || maxUsers < minUsers) {
      throw new Error(`impact must contain a valid user range for ${resourceType}.${resourceKey}`);
    }
  }

  return metadata;
}

function frontmatter(filePath) {
  const source = fs.readFileSync(filePath, "utf8");
  const match = source.match(/^---[ \t]*\r?\n([\s\S]*?)\r?\n---/);
  const values = {};
  for (const line of match?.[1]?.split(/\r?\n/) ?? []) {
    const parsed = line.match(/^(name|description|applyTo|model|tools|handoffs):\s*(.+)$/);
    if (!parsed) continue;
    const [, key, value] = parsed;
    try {
      values[key] = JSON.parse(value.replaceAll("'", '"'));
    } catch {
      values[key] = value.replace(/^['"]|['"]$/g, "");
    }
  }
  return values;
}

function codexAgentMetadata(filePath) {
  const source = fs.readFileSync(filePath, "utf8");
  const values = {};
  for (const key of ["name", "description", "model", "model_reasoning_effort", "sandbox_mode"]) {
    const multilinePattern = new RegExp(String.raw`^${key}\s*=\s*"""([\s\S]*?)"""`, "m");
    const multilineMatch = multilinePattern.exec(source);
    if (multilineMatch) {
      values[key] = multilineMatch[1].trim();
      continue;
    }

    const quotedPattern = new RegExp(String.raw`^${key}\s*=\s*("(?:[^"\\]|\\.)*")`, "m");
    const quotedMatch = quotedPattern.exec(source);
    if (quotedMatch) values[key] = JSON.parse(quotedMatch[1]);
  }
  values.mcpServers = [...source.matchAll(/^\[mcp_servers\.([^\]]+)\]/gm)].map((match) => match[1]);
  return values;
}

function titleFromName(name) {
  return name
    .replace(/\.(agent\.)?md$/i, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function writeData(filename, value) {
  fs.writeFileSync(path.join(dataRoot, filename), `${JSON.stringify(value, null, 2)}\n`);
}

function copyRepositoryFile(filePath) {
  const publicPath = relativeToRepo(filePath).split("/").map((part) => part === ".github" ? "_github" : part).join("/");
  const target = path.join(repositoryRoot, publicPath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(filePath, target);
}

function pluginForFile(filePath) {
  let directory = path.dirname(filePath);
  while (directory.startsWith(repoRoot) && directory !== repoRoot) {
    const manifestPath = path.join(directory, "plugin.json");
    if (fs.existsSync(manifestPath)) {
      const manifest = readJson(manifestPath) || {};
      return {
        id: manifest.name || path.basename(directory),
        name: manifest.name || path.basename(directory),
        path: relativeToRepo(directory),
      };
    }
    directory = path.dirname(directory);
  }
  return null;
}

function gitLastUpdated(filePath, fallback = null) {
  try {
    const value = execFileSync(
      "git",
      ["log", "-1", "--format=%cI", "--", relativeToRepo(filePath)],
      { cwd: repoRoot, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }
    ).trim();
    return value || fallback;
  } catch {
    return fallback;
  }
}

fs.mkdirSync(dataRoot, { recursive: true });
fs.rmSync(path.join(dataRoot, "external-agents.json"), { force: true });
fs.rmSync(path.join(dataRoot, "issues.json"), { force: true });
fs.rmSync(repositoryRoot, { recursive: true, force: true });
fs.mkdirSync(repositoryRoot, { recursive: true });

const agentSources = [
  ...walk(path.join(repoRoot, ".github", "agents")).filter((filePath) => filePath.endsWith(".agent.md")),
  ...walk(path.join(repoRoot, ".codex", "agents")).filter((filePath) => filePath.endsWith(".toml")),
  ...pluginRoots.flatMap((pluginRoot) => walk(pluginRoot)).filter((filePath) =>
    [".agent.md", ".toml"].some((extension) => filePath.endsWith(extension))
      && filePath.split(path.sep).includes("agents")
  ),
]
  .map((filePath) => {
    const isCodexAgent = filePath.endsWith(".toml");
    const environment = isCodexAgent ? "Codex" : "Copilot";
    const metadata = isCodexAgent ? codexAgentMetadata(filePath) : frontmatter(filePath);
    const id = isCodexAgent
      ? metadata.name || path.basename(filePath, ".toml")
      : path.basename(filePath, ".agent.md");
    const governance = resourceMetadata("agents", id);
    const plugin = pluginForFile(filePath);
    const documentationDirectory = path.join(agentDocsRoot, id);
    const documentationFile = path.join(documentationDirectory, "README.md");
    const specificationFile = path.join(documentationDirectory, "specification.md");
    const examplesFile = path.join(documentationDirectory, "examples.md");
    const extensionDirectory = path.dirname(path.dirname(filePath));
    const instructionsDirectory = path.join(extensionDirectory, "instructions");
    const associatedInstructions = walk(instructionsDirectory)
      .filter((instructionPath) => instructionPath.endsWith(".instructions.md"))
      .map(relativeToRepo);
    return {
      id,
      title: metadata.name || titleFromName(path.basename(filePath)),
      description: metadata.description || "Custom agent for this repository.",
      environment,
      path: relativeToRepo(filePath),
      documentationPath: fs.existsSync(documentationFile) ? relativeToRepo(documentationFile) : null,
      specificationPath: fs.existsSync(specificationFile) ? relativeToRepo(specificationFile) : null,
      examplesPath: fs.existsSync(examplesFile) ? relativeToRepo(examplesFile) : null,
      documentationLastUpdated: fs.existsSync(documentationDirectory)
        ? gitLastUpdated(documentationDirectory)
        : null,
      model: metadata.model,
      tools: metadata.tools,
      mcpServers: metadata.mcpServers,
      hasHandoffs: Array.isArray(metadata.handoffs) && metadata.handoffs.length > 0,
      handoffs: metadata.handoffs,
      associatedInstructions,
      plugin,
      sourceFormat: isCodexAgent ? "toml" : "markdown",
      lastUpdated: gitLastUpdated(filePath, governance.lastUpdated),
      governance,
    };
  });

const agentItems = [...agentSources.reduce((agents, source) => {
  const existing = agents.get(source.id);
  const sourceDetails = {
    path: source.path,
    sourceFormat: source.sourceFormat,
    lastUpdated: source.lastUpdated,
    plugin: source.plugin,
  };

  if (!existing) {
    agents.set(source.id, {
      ...source,
      descriptions: { [source.environment]: source.description },
      sources: { [source.environment]: sourceDetails },
      plugins: source.plugin ? [source.plugin] : [],
    });
    return agents;
  }

  if (existing.sources[source.environment]) {
    existing.associatedInstructions = [...new Set([
      ...(existing.associatedInstructions || []),
      ...(source.associatedInstructions || []),
    ])];
    if (source.plugin && !existing.plugins.some((plugin) => plugin.id === source.plugin.id)) {
      existing.plugins.push(source.plugin);
    }
    return agents;
  }

  existing.descriptions[source.environment] = source.description;
  existing.sources[source.environment] = sourceDetails;
  if (source.plugin && !existing.plugins.some((plugin) => plugin.id === source.plugin.id)) {
    existing.plugins.push(source.plugin);
  }
  existing.lastUpdated = [existing.lastUpdated, source.lastUpdated]
    .filter(Boolean)
    .sort()
    .at(-1) ?? null;

  return agents;
}, new Map()).values()];

const skillSourceDirectories = [path.join(repoRoot, "skills"), ...pluginRoots];
const skillItems = skillSourceDirectories.flatMap((directory) => walk(directory))
  .filter((filePath) => path.basename(filePath) === "SKILL.md")
  .map((filePath) => {
    const skillDirectory = path.dirname(filePath);
    const files = walk(skillDirectory).map((skillFile) => ({
      name: path.relative(skillDirectory, skillFile).split(path.sep).join("/"),
      path: relativeToRepo(skillFile),
      size: fs.statSync(skillFile).size,
    }));
    const metadata = frontmatter(filePath);
    const id = path.basename(skillDirectory);
    const governance = resourceMetadata("skills", relativeToRepo(skillDirectory));
    const plugin = pluginForFile(filePath);
    const documentationDirectory = path.join(skillDocsRoot, id);
    const documentationFile = path.join(documentationDirectory, "README.md");
    const specificationFile = path.join(documentationDirectory, "specification.md");
    const examplesFile = path.join(documentationDirectory, "examples.md");
    return {
      id,
      title: metadata.name || titleFromName(id),
      description: metadata.description || "Reusable instructions and resources for Copilot.",
      path: relativeToRepo(skillDirectory),
      skillFile: relativeToRepo(filePath),
      documentationPath: fs.existsSync(documentationFile) ? relativeToRepo(documentationFile) : null,
      specificationPath: fs.existsSync(specificationFile) ? relativeToRepo(specificationFile) : null,
      examplesPath: fs.existsSync(examplesFile) ? relativeToRepo(examplesFile) : null,
      documentationLastUpdated: fs.existsSync(documentationDirectory)
        ? gitLastUpdated(documentationDirectory)
        : null,
      category: "Repository skills",
      files,
      hasAssets: files.some(({ path: file }) => file.includes("/assets/")),
      assetCount: files.filter(({ path: file }) => file.includes("/assets/")).length,
      lastUpdated: gitLastUpdated(skillDirectory, governance.lastUpdated),
      plugin,
      governance,
    };
  });

const skillCatalog = new Map();
for (const source of skillItems) {
  const existing = skillCatalog.get(source.id);
  if (!existing) {
    skillCatalog.set(source.id, {
      ...source,
      plugins: source.plugin ? [source.plugin] : [],
    });
    continue;
  }

  if (source.plugin && !existing.plugins.some((plugin) => plugin.id === source.plugin.id)) {
    existing.plugins.push(source.plugin);
  }
  existing.lastUpdated = [existing.lastUpdated, source.lastUpdated]
    .filter(Boolean)
    .sort()
    .at(-1) ?? null;
}

const deduplicatedSkillItems = [...skillCatalog.values()];

function instructionPatterns(value) {
  if (Array.isArray(value)) return value.flatMap((pattern) => instructionPatterns(pattern));
  if (typeof value !== "string") return [];
  return value.split(",").map((pattern) => pattern.trim()).filter(Boolean);
}

function instructionExtensions(patterns) {
  return [...new Set(patterns.flatMap((pattern) => {
    const braceMatch = pattern.match(/\{([^}]+)\}/);
    const candidates = braceMatch ? braceMatch[1].split(",") : [pattern];
    return candidates
      .map((candidate) => candidate.match(/\.([A-Za-z0-9]+)$/)?.[1]?.toLowerCase())
      .filter(Boolean);
  }))].sort();
}

const instructionFiles = [
  ...walk(path.join(repoRoot, "instructions")),
  ...pluginRoots.flatMap((pluginRoot) => walk(pluginRoot)),
].filter((filePath) => filePath.endsWith(".instructions.md"));

const instructionIdCounts = new Map();
const instructionItems = instructionFiles.map((filePath) => {
  const metadata = frontmatter(filePath);
  const baseId = path.basename(filePath, ".instructions.md");
  const occurrence = (instructionIdCounts.get(baseId) || 0) + 1;
  instructionIdCounts.set(baseId, occurrence);
  const id = occurrence === 1
    ? baseId
    : `${baseId}-${relativeToRepo(filePath)
      .replace(/\.instructions\.md$/i, "")
      .replace(/[^A-Za-z0-9_-]+/g, "-")}`;
  const applyToPatterns = instructionPatterns(metadata.applyTo);
  return {
    id,
    title: metadata.name || titleFromName(baseId),
    description: metadata.description || "Coding standards and best practices for AI assistants.",
    path: relativeToRepo(filePath),
    applyTo: metadata.applyTo || null,
    applyToPatterns,
    extensions: instructionExtensions(applyToPatterns),
    filename: path.basename(filePath),
    lastUpdated: gitLastUpdated(filePath),
  };
});

const instructionExtensionsFilter = [...new Set(instructionItems.flatMap((item) => item.extensions))].sort();
const instructionIdsByPath = new Map(instructionItems.map((item) => [item.path, item.id]));

const pluginItems = pluginRoots.flatMap((pluginRoot) => walk(pluginRoot))
  .filter((filePath) => path.basename(filePath) === "plugin.json")
  .map((filePath) => {
    const manifest = readJson(filePath) || {};
    const pluginDirectory = path.dirname(filePath);
    const items = [];
    const agentResourceId = (agentPath) => agentPath.endsWith(".toml")
      ? codexAgentMetadata(agentPath).name || path.basename(agentPath, ".toml")
      : path.basename(agentPath, ".agent.md");
    const addItem = (kind, itemPath, detailUrl = null) => {
      const normalizedPath = path.posix.normalize(
        `${relativeToRepo(pluginDirectory)}/${itemPath.replace(/^\.\//, "").replaceAll(path.sep, "/")}`
      );
      if (!items.some((item) => item.kind === kind && item.path === normalizedPath)) {
        items.push({ kind, path: normalizedPath, detailUrl });
      }
    };
    for (const extension of Object.values(manifest.extensions || {})) {
      for (const kind of ["agents", "skills", "hooks", "commands"]) {
        const declaredItems = extension?.[kind] || [];
        const itemPaths = Array.isArray(declaredItems) ? declaredItems : [declaredItems];
        for (const itemPath of itemPaths) {
          const singularKind = kind.replace(/s$/, "");
          const absoluteItemPath = path.resolve(pluginDirectory, itemPath);
          if (singularKind === "agent") {
            const agentFiles = fs.existsSync(absoluteItemPath) && fs.statSync(absoluteItemPath).isDirectory()
              ? walk(absoluteItemPath).filter((candidate) => [".agent.md", ".toml"].some((extension) => candidate.endsWith(extension)))
              : fs.existsSync(absoluteItemPath) && [".agent.md", ".toml"].some((extension) => absoluteItemPath.endsWith(extension))
                ? [absoluteItemPath]
                : [];
            for (const agentFile of agentFiles) {
              addItem("agent", path.relative(pluginDirectory, agentFile), `/agent/${agentResourceId(agentFile)}/`);
            }
            continue;
          }

          const resourceExists = singularKind === "skill"
            ? fs.existsSync(path.join(absoluteItemPath, "SKILL.md"))
            : fs.existsSync(absoluteItemPath);
          if (resourceExists) {
            const resourceId = path.basename(itemPath).replace(/\.agent\.md$/i, "");
            addItem(
              singularKind,
              itemPath,
              singularKind === "skill" ? `/skill/${resourceId}/` : null
            );
          }
        }
      }
    }
    for (const itemPath of walk(pluginDirectory)) {
      if ([".agent.md", ".toml"].some((extension) => itemPath.endsWith(extension))) {
        const resourceId = agentResourceId(itemPath);
        addItem("agent", path.relative(pluginDirectory, itemPath), `/agent/${resourceId}/`);
      }
    }
    for (const skillFile of walk(path.join(pluginDirectory, "skills"))) {
      if (path.basename(skillFile) === "SKILL.md") {
        const resourceId = path.basename(path.dirname(skillFile));
        addItem("skill", path.relative(pluginDirectory, path.dirname(skillFile)), `/skill/${resourceId}/`);
      }
    }
    for (const resourcePath of walk(pluginDirectory)) {
      const relativePath = path.relative(pluginDirectory, resourcePath).split(path.sep).join("/");
      const pathSegments = relativePath.split("/");
      if (resourcePath.endsWith(".instructions.md")) {
        const repositoryPath = relativeToRepo(resourcePath);
        const instructionId = instructionIdsByPath.get(repositoryPath);
        addItem("instruction", relativePath, instructionId ? `/instruction/${instructionId}/` : null);
      } else if (pathSegments.includes("hooks") || path.basename(resourcePath) === "hooks.json") {
        addItem("hook", relativePath);
      } else if (pathSegments.includes("commands")) {
        addItem("command", relativePath);
      }
    }
    const mcpManifest = readJson(path.join(pluginDirectory, "mcp.json"));
    for (const name of Object.keys(mcpManifest?.mcpServers || {})) {
      addItem("mcp", "mcp.json", `/mcp/${path.basename(pluginDirectory)}-${name}/`);
    }
    const readme = path.join(pluginDirectory, "README.md");
    const pluginId = manifest.name || path.basename(pluginDirectory);
    const governance = resourceMetadata("plugins", pluginId);
    return {
      id: pluginId,
      name: manifest.name || path.basename(pluginDirectory),
      title: manifest.name || titleFromName(path.basename(pluginDirectory)),
      description: manifest.description || "Plugin for GitHub Copilot.",
      path: relativeToRepo(pluginDirectory),
      readmeFile: fs.existsSync(readme) ? relativeToRepo(readme) : null,
      version: manifest.version || null,
      tags: manifest.keywords || [],
      itemCount: items.length,
      items,
      repository: manifest.repository || null,
      author: manifest.author || null,
      license: manifest.license || null,
      lastUpdated: gitLastUpdated(pluginDirectory, governance.lastUpdated),
    };
  });

const mcpItems = pluginRoots.flatMap((pluginRoot) => walk(pluginRoot))
  .filter((filePath) => path.basename(filePath) === "mcp.json")
  .flatMap((filePath) => {
    const manifest = readJson(filePath) || {};
    const plugin = path.basename(path.dirname(filePath));
    return Object.entries(manifest.mcpServers || {}).map(([name, server]) => {
      const id = `${plugin}-${name}`;
      const governance = resourceMetadata("mcps", id);
      const documentationFile = path.join(mcpDocsRoot, id, "README.md");
      const hasDocs = fs.existsSync(documentationFile);
      const docText = hasDocs ? fs.readFileSync(documentationFile, "utf8") : "";
      const docTitle = docText.match(/^#\s+(.+)$/m)?.[1]?.trim();
      const docSummary = docText
        .split(/\r?\n\r?\n/)
        .map((block) => block.trim())
        .find((block) => block && !block.startsWith("#") && !block.startsWith("|"));
      return {
      id,
      title: docTitle || name,
      description: docSummary?.replace(/\s+/g, " ") || `Servidor MCP declarado por el plugin ${plugin}.`,
      documentationPath: hasDocs ? relativeToRepo(documentationFile) : null,
      plugin,
      path: relativeToRepo(filePath),
      type: server.type || "stdio",
      url: server.url || null,
      command: server.command || null,
      args: server.args || [],
      lastUpdated: gitLastUpdated(filePath, governance.lastUpdated),
    }});
  });

for (const filePath of [
  ...walk(path.join(repoRoot, "agents")),
  ...walk(path.join(repoRoot, ".github", "agents")),
  ...walk(path.join(repoRoot, ".github", "instructions")),
  ...walk(path.join(repoRoot, ".codex", "agents")),
  ...walk(path.join(repoRoot, "instructions")),
  ...walk(path.join(repoRoot, "skills")),
  ...pluginRoots.flatMap((pluginRoot) => walk(pluginRoot)),
  ...walk(agentDocsRoot),
  ...walk(skillDocsRoot),
  ...walk(mcpDocsRoot),
]) {
  copyRepositoryFile(filePath);
}

writeData("agents.json", { items: agentItems });
writeData("skills.json", { items: deduplicatedSkillItems });
if (fs.existsSync(skillSecurityPath)) {
  fs.copyFileSync(skillSecurityPath, path.join(dataRoot, "skill-security.json"));
} else {
  fs.rmSync(path.join(dataRoot, "skill-security.json"), { force: true });
}
writeData("plugins.json", {
  items: pluginItems,
  filters: { tags: [...new Set(pluginItems.flatMap((plugin) => plugin.tags || []))].sort() },
});
if (fs.existsSync(pluginValidationPath)) {
  fs.copyFileSync(pluginValidationPath, path.join(dataRoot, "plugin-validation.json"));
} else {
  fs.rmSync(path.join(dataRoot, "plugin-validation.json"), { force: true });
}
writeData("mcps.json", { items: mcpItems });
writeData("instructions.json", {
  items: instructionItems,
  filters: { extensions: instructionExtensionsFilter },
});
writeData("extensions.json", { items: [] });
writeData("samples.json", { cookbooks: [], totalRecipes: 0, filters: { tags: [] } });
writeData("search-index.json", [
  ...agentItems.map((item) => ({ type: "agent", ...item })),
  ...instructionItems.map((item) => ({ type: "instruction", ...item })),
  ...deduplicatedSkillItems.map((item) => ({ type: "skill", ...item })),
  ...pluginItems.map((item) => ({ type: "plugin", ...item })),
].map((item) => ({
  type: item.type,
  id: item.id,
  title: item.title,
  description: item.description,
  path: item.path,
  tags: item.tags || [],
  searchText: [item.title, item.description, ...(item.tags || [])].filter(Boolean).join(" "),
})));
writeData("manifest.json", {
  counts: {
    agents: agentItems.length,
    instructions: instructionItems.length,
    skills: deduplicatedSkillItems.length,
    hooks: 0,
    workflows: 0,
    plugins: pluginItems.length,
    extensions: 0,
    tools: mcpItems.length,
    mcps: mcpItems.length,
  },
});

console.log(`Generated ${agentItems.length} agents, ${deduplicatedSkillItems.length} skills, ${pluginItems.length} plugins, and ${mcpItems.length} MCP servers.`);