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
const baseUrl = process.env.E2E_BASE_URL?.trim() || `http://127.0.0.1:${port}/`;
const ownsServer = !process.env.E2E_BASE_URL;

const catalogRoutes = ["/agents/", "/external-agents/", "/skills/", "/plugins/", "/mcps/", "/learning-hub/"];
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
  await runCase("CP06", "Agentes de repositorios externos", () => testExternalAgents(page));

  const unexpectedConsoleErrors = consoleErrors.filter(
    (message) => !message.includes("AnalyticsClient ha-url meta tag not found"),
  );
  assert.deepEqual(unexpectedConsoleErrors, [], `Errores de navegador:\n${unexpectedConsoleErrors.join("\n")}`);
  console.log("Playwright portal regression suite passed (6 cases, 4 navigation levels).");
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
  const response = await page.goto(new URL(route, baseUrl).toString(), { waitUntil: "networkidle", timeout: 30_000 });
  assert.equal(response?.status(), 200, `${route} debe responder HTTP 200`);
  assert.ok(await page.locator("h1:visible").first().isVisible(), `${route} debe tener un H1 visible`);
}

async function testHomeAndNavigation(page) {
  await goto(page, "/");
  for (const label of ["Agentes", "Agentes externos", "Skills", "Plugins", "MCPs", "Aprendizaje"]) {
    const link = page.getByRole("link", { name: label, exact: true }).first();
    assert.equal(await link.count(), 1, `La navegación debe incluir ${label}`);
    assert.ok((await link.getAttribute("href"))?.startsWith("/"), `${label} debe ser interno`);
  }
}

async function testCatalogues(page) {
  for (const route of catalogRoutes) {
    await goto(page, route);
    assert.ok(await page.locator("#main-content, .sl-markdown-content").first().count(), `${route} debe renderizar contenido`);
  }
}

async function testExternalAgents(page) {
  const { repositories } = JSON.parse(await readFile(path.join(dataDir, "external-agents.json"), "utf8"));
  await goto(page, "/external-agents/");
  assert.equal(await page.locator(".external-repository").count(), repositories.length);
  assert.equal(
    await page.locator(".external-repository .resource-item").count(),
    repositories.reduce((total, repository) => total + repository.agents.length, 0),
  );
  const linkCounts = await Promise.all(repositories.flatMap((repository) =>
    repository.agents.map((agent) => page.locator(`a.resource-preview[href="${agent.url}"]`).count())
  ));
  assert.ok(linkCounts.every((count) => count === 1), 'Cada agente debe enlazar a su archivo original');
  const descriptions = await page.locator('.external-repository .resource-description').allTextContents();
  assert.deepEqual(descriptions, repositories.flatMap((repository) => repository.agents.map((agent) => agent.description)));
  assert.ok(descriptions.every((description) => description.endsWith('...')));
}

async function testCatalogueInteractions(page) {
  await goto(page, "/plugins/");
  const pluginCount = await page.locator("#resource-list .resource-item").count();
  assert.ok(pluginCount > 0, "Plugins debe mostrar resultados");
  await page.locator(".listing-controls summary").click();
  await page.locator("#filter-tag").selectOption("agent-plugins", { force: true });
  assert.equal(await page.locator("#resource-list .resource-item").count(), 1, "El filtro de etiqueta debe aplicarse");

  await goto(page, "/agents/");
  await page.locator(".listing-controls summary").click();
  await page.locator("#environment-select").selectOption("Codex");
  assert.ok(Number.parseInt(await page.locator("#results-count").textContent(), 10) > 0, "El filtro de entorno debe conservar resultados");
}

async function testDetailPages(page, { agents, skills, plugins, mcps }) {
  const routes = [
    `/agent/${encodeURIComponent(agents[0].id)}/`,
    `/skill/${encodeURIComponent(skills[0].id)}/`,
    `/plugin/${encodeURIComponent(plugins[0].id)}/`,
    mcps.length ? `/mcp/${encodeURIComponent(mcps[0].id)}/` : null,
  ].filter(Boolean);
  for (const route of routes) await goto(page, route);
}

async function testDeepNavigation(page, { agents, skills, plugins }) {
  const agent = agents.find((item) => item.id === "apx_code_generator") || agents[0];
  await goto(page, `/agent/${encodeURIComponent(agent.id)}/`);
  await assertInternalLinks(page, ".agent-documentation-tabs a");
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

  await goto(page, `/plugin/${encodeURIComponent(plugins[0].id)}/`);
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
