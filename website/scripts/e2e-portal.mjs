import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import JSZip from "jszip";

const require = createRequire(import.meta.url);
const websiteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(websiteDir, "dist");
const dataDir = path.join(websiteDir, "public", "data");
const astroPackageJson = require.resolve("astro/package.json");
const astroBin = require(astroPackageJson).bin;
const astroBinPath = path.join(path.dirname(astroPackageJson), typeof astroBin === "string" ? astroBin : astroBin.astro);
const port = Number.parseInt(process.env.E2E_PORT || "4324", 10);
const baseUrl = process.env.E2E_BASE_URL?.trim() || `http://127.0.0.1:${port}/agentic-marketplace/`;
const ownsServer = !process.env.E2E_BASE_URL;

const catalogRoutes = ["/agents/", "/skills/", "/plugins/", "/mcps/", "/learning-hub/"];
let server;
let browser;

try {
  if (ownsServer) {
    await access(distDir);
    server = spawn(process.execPath, [astroBinPath, "preview", "--host", "127.0.0.1", "--port", String(port)], {
      cwd: websiteDir,
      stdio: ["ignore", "pipe", "pipe"],
    });
    await waitForServer(baseUrl, server);
  }

  const agents = await readCatalog("agents.json");
  const skills = await readCatalog("skills.json");
  const plugins = await readCatalog("plugins.json");
  const mcps = await readCatalog("mcps.json");
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const consoleErrors = [];
  page.on("console", (message) => message.type() === "error" && consoleErrors.push(message.text()));
  page.on("pageerror", (error) => consoleErrors.push(error.message));

  await runCase("CP01", "Entrada y navegación principal", () => testHomeAndNavigation(page));
  await runCase("CP02", "Catálogos de segundo nivel", () => testCatalogues(page));
  await runCase("CP03", "Búsqueda y filtros de catálogos", () => testCatalogueInteractions(page));
  await runCase("CP04", "Fichas de detalle de tercer nivel", () => testDetailPages(page, { agents, skills, plugins, mcps }));
  await runCase("CP05", "Navegación profunda y enlaces internos", () => testDeepNavigation(page, { agents, skills, plugins }));

  const unexpectedConsoleErrors = consoleErrors.filter(
    (message) => !message.includes("AnalyticsClient ha-url meta tag not found"),
  );
  assert.deepEqual(unexpectedConsoleErrors, [], `Errores de navegador:\n${unexpectedConsoleErrors.join("\n")}`);
  console.log("Playwright portal regression suite passed (5 cases, 4 navigation levels).");
} catch (error) {
  console.error(`Playwright portal regression suite failed: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
} finally {
  await browser?.close();
  if (server) server.kill();
}

async function readCatalog(filename) {
  const value = JSON.parse(await readFile(path.join(dataDir, filename), "utf8"));
  return value.items;
}

async function runCase(id, title, test) {
  await test();
  console.log(`${id} passed: ${title}`);
}

async function goto(page, route) {
  const response = await page.goto(new URL(route.replace(/^\//, ""), baseUrl).toString(), { waitUntil: "networkidle", timeout: 30_000 });
  assert.equal(response?.status(), 200, `${route} debe responder HTTP 200`);
  assert.ok(await page.locator("h1:visible").first().isVisible(), `${route} debe tener un H1 visible`);
}

async function testHomeAndNavigation(page) {
  await goto(page, "/");
  for (const label of ["Agentes", "Skills", "Plugins", "MCPs", "Aprendizaje"]) {
    const link = page.getByRole("link", { name: label, exact: true }).first();
    assert.equal(await link.count(), 1, `La navegación debe incluir ${label}`);
    assert.ok((await link.getAttribute("href"))?.startsWith("/"), `${label} debe ser interno`);
  }
  await page.locator("#home-search-input").fill("Spring Boot");
  await page.locator("#home-search-input").press("Enter");
  await page.waitForFunction(
    () => document.querySelector("#starlight__search input")?.value === "Spring Boot",
    { timeout: 10_000 },
  );
  assert.ok(await page.locator("site-search dialog[open]").count(), "La búsqueda de portada debe abrir el buscador del catálogo");
  for (const phase of ["Especificación", "Análisis", "Diseño", "Construcción", "Testing", "Documentación"]) {
    assert.ok(await page.getByText(phase, { exact: true }).count(), `La portada debe incluir la fase ${phase}`);
  }
  assert.equal(await page.getByRole("link", { name: "Agentes externos", exact: true }).count(), 0);
  const removed = await page.request.get(new URL("external-agents/", baseUrl).toString());
  assert.equal(removed.status(), 404, "La página de agentes externos no debe publicarse");
  assert.equal(await page.getByRole("link", { name: "Issues", exact: true }).count(), 0, "La navegación no debe incluir Issues");
  const issuesPage = await page.request.get(new URL("issues/", baseUrl).toString());
  assert.equal(issuesPage.status(), 404, "La página de Issues no debe publicarse");
}

async function testCatalogues(page) {
  for (const route of catalogRoutes) {
    await goto(page, route);
    assert.ok(await page.locator("#main-content, .sl-markdown-content").first().count(), `${route} debe renderizar contenido`);
  }
}

async function testCatalogueInteractions(page) {
  await goto(page, "/plugins/");
  const pluginCount = await page.locator("#resource-list .resource-item").count();
  assert.ok(pluginCount > 0, "Plugins debe mostrar resultados");
  await page.locator(".listing-controls summary").click();
  await page.locator("#filter-tag").selectOption("agent-plugins", { force: true });
  assert.equal(await page.locator("#resource-list .resource-item").count(), 1, "El filtro de etiqueta debe aplicarse");

  await goto(page, "/agents/");
  const badges = page.locator(".environment-badge");
  assert.ok(await badges.count() > 0, "Los agentes deben mostrar sus entornos compatibles");
  assert.ok(/^(Copilot|Codex)$/.test((await badges.first().textContent()).trim()), "Las insignias deben nombrar el entorno en texto");
  await page.locator(".listing-controls summary").click();
  await page.locator("#environment-select").selectOption("Codex");
  assert.ok(Number.parseInt(await page.locator("#results-count").textContent(), 10) > 0, "El filtro de entorno debe conservar resultados");
}

async function testDetailPages(page, { agents, skills, plugins, mcps }) {
  for (const [id, architecture] of [
    ["springboot_engineer", "Spring Boot"],
    ["springboot_dto_generator", "Spring Boot"],
    ["dotnet_engineer", ".NET"],
    ["frontend_engineer", "Frontend"],
    ["frontend_navigation_developer", "Frontend"],
    ["frontend_multistep_navigation", "Frontend"],
    ["frontend_service_integration", "Frontend"],
    ["frontend_component_services", "Frontend"],
    ["dotnet_backend_adapter", ".NET"],
    ["dotnet_business_logic_generator", ".NET"],
    ["dotnet_dependency_configurator", ".NET"],
    ["dotnet_functional_test_generator", ".NET"],
    ["dotnet_mapper_generator", ".NET"],
    ["dotnet_unit_test", ".NET"],
    ["batch_python_engineer", "Batch"],
    ["batch_python_specifier", "Python"],
    ["batch_python_logic", "Python"],
    ["batch_python_connectors", "Python"],
    ["batch_python_events", "Python"],
    ["batch_python_tests", "Python"],
    ["batch_python_mapper", "Python"],
    ["batch_python_job_builder", "Python"],
    ["batch_python_configurator", "Python"],
    ["batch_python_query_manager", "Python"],
    ["batch_process_specifier", "Batch"],
    ["batch_process_builder", "Batch"],
    ["batch_process_modifier", "Batch"],
    ["python_data_quality_configurator", "Python"],
    ["python_ingestion_configurator", "Python"],
  ]) {
    const agent = agents.find((item) => item.id === id);
    assert.ok(agent, `El catálogo debe incluir ${id}`);
    assert.equal(agent.governance?.architecture, architecture, `${id} debe tener la arquitectura correcta`);
    await goto(page, `/agent/${encodeURIComponent(id)}/`);
    const publicPath = agent.path.split("/").map((part) => part === ".github" ? "_github" : part).join("/");
    const source = await page.request.get(new URL(`repository/${publicPath}`, baseUrl).toString());
    assert.equal(source.status(), 200, `La fuente de ${id} debe publicarse en Pages`);
    assert.ok((await source.text()).includes(`name: ${id}`), `La fuente de ${id} debe corresponder al agente`);
  }
  const dtoAgent = agents.find((item) => item.id === "springboot_dto_generator");
  assert.ok(dtoAgent.sources?.Codex, "El generador de DTO debe incluir la variante Codex");
  for (const architecture of ["Spring Boot", ".NET", "Frontend", "Batch", "Python"]) {
    assert.ok(
      agents.some((item) => item.governance?.architecture === architecture),
      `El catálogo debe incluir agentes de ${architecture}`,
    );
  }
  await goto(page, "/agent-docs/springboot_dto_generator/specification/");
  const codexSource = await page.request.get(new URL(`repository/${dtoAgent.sources.Codex.path}`, baseUrl).toString());
  assert.equal(codexSource.status(), 200, "La variante Codex del generador DTO debe publicarse en Pages");
  const routes = [
    `/agent/${encodeURIComponent(agents[0].id)}/`,
    `/skill/${encodeURIComponent(skills[0].id)}/`,
    `/plugin/${encodeURIComponent(plugins[0].id)}/`,
    mcps.length ? `/mcp/${encodeURIComponent(mcps[0].id)}/` : null,
  ].filter(Boolean);
  for (const route of routes) await goto(page, route);
}

async function testDeepNavigation(page, { agents, skills, plugins }) {
  const agent = agents.find((item) => item.id === "springboot_engineer") || agents[0];
  if (agent.path.split("/").includes(".github")) {
    const publicPath = agent.path.split("/").map((part) => part === ".github" ? "_github" : part).join("/");
    const response = await page.request.get(new URL(`repository/${publicPath}`, baseUrl).toString());
    assert.equal(response.status(), 200, "El agente debe estar disponible en el artefacto de Pages");
  }
  await goto(page, `/agent/${encodeURIComponent(agent.id)}/`);
  await assertInternalLinks(page, ".agent-documentation-tabs a");
  const agentInstallUrl = await page.locator(".install-btn-main").getAttribute("href");
  assert.ok(agentInstallUrl?.startsWith("vscode:chat-agent/install?url="), "La instalación del agente debe usar el esquema de VS Code");
  const agentSourceUrl = new URL(agentInstallUrl).searchParams.get("url");
  assert.ok(agentSourceUrl, "La instalación del agente debe incluir una fuente descargable");
  const parsedAgentSourceUrl = new URL(agentSourceUrl);
  const basePath = new URL(baseUrl).pathname;
  assert.ok(parsedAgentSourceUrl.pathname.startsWith(basePath), "La fuente del agente debe usar la ruta pública base del portal");
  assert.equal(
    (await page.request.get(new URL(parsedAgentSourceUrl.pathname.slice(basePath.length), baseUrl).toString())).status(),
    200,
    "La fuente de instalación del agente debe estar disponible en Pages",
  );
  if (agent.associatedInstructions?.length) {
    await page.locator("[data-install-toggle]").click();
    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("menuitem", { name: "Descargar archivo" }).click();
    const download = await downloadPromise;
    const zip = await JSZip.loadAsync(await readFile(await download.path()));
    const entries = Object.keys(zip.files).filter((name) => !zip.files[name].dir);
    assert.ok(entries.includes(`agents/${agent.path.split("/").pop()}`), "El ZIP debe contener el agente en agents/");
    assert.equal(
      entries.filter((name) => name.startsWith("instructions/")).length,
      agent.associatedInstructions.length,
      "El ZIP debe contener todas las instrucciones asociadas en instructions/",
    );
  }

  const skill = skills.find((item) => item.documentationPath || item.specificationPath) || skills[0];
  await goto(page, `/skill/${encodeURIComponent(skill.id)}/`);
  await assertInternalLinks(page, ".skill-tabs a");
  assert.equal(
    await page.locator(".skill-install-command").getAttribute("data-install-command"),
    `gh skill install juananmora/agentic-marketplace ${skill.id}`,
    "La instalación de skills debe usar el formato owner/repository de GitHub CLI",
  );

  const plugin = plugins[0];
  await goto(page, `/plugin/${encodeURIComponent(plugin.id)}/`);
  const marketplaceAddUrl = await page.getByRole("link", { name: "Add marketplace in GitHub Copilot app" }).getAttribute("href");
  assert.equal(
    new URL(marketplaceAddUrl).searchParams.get("source"),
    "https://github.com/juananmora/agentic-marketplace",
    "El enlace para añadir el marketplace debe apuntar al repositorio público",
  );
  const pluginInstallUrl = await page.locator(".install-btn-main").getAttribute("href");
  assert.equal(
    new URL(pluginInstallUrl).searchParams.get("source"),
    `${plugin.id}@engineering-ai-plugins`,
    "El enlace de instalación debe usar el formato plugin@marketplace",
  );
  assert.equal(
    await page.locator(".skill-install-command").getAttribute("data-install-command"),
    `copilot plugin marketplace add https://github.com/juananmora/agentic-marketplace\ncopilot plugin install ${plugin.id}@engineering-ai-plugins`,
    "El comando de Copilot CLI debe añadir el marketplace antes de instalar el plugin",
  );
  await assertInternalLinks(page, ".included-items a.included-link");
  await goto(page, `/plugin/${encodeURIComponent(plugins[0].id)}/analysis/`);
}

async function assertInternalLinks(page, selector) {
  const links = await page.locator(selector).evaluateAll((elements) =>
    elements.map((element) => element.href).filter((href) => new URL(href).origin === window.location.origin),
  );
  assert.ok(links.length > 0, `${selector} debe contener enlaces`);
  for (const link of links) {
    const response = await page.request.get(link);
    assert.equal(response.status(), 200, `${link} debe responder HTTP 200`);
  }
}

async function waitForServer(url, child) {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error(`Preview server terminó con código ${child.exitCode}`);
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      // Server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`Tiempo agotado esperando ${url}`);
}
