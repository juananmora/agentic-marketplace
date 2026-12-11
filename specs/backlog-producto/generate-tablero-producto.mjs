import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const outputBase = path.join(here, "tablero-producto");

const colors = {
  paper: "#f5f5f5",
  paper2: "#ececec",
  ink: "#2d3142",
  muted: "#4f5d75",
  soft: "#7a8399",
  rule: "#bfc0c0",
  accent: "#eb6c36",
  accentTint: "#fceee8",
  link: "#2e5aa8",
  white: "#ffffff",
};

const esc = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

function lines(items, x, y, options = {}) {
  const {
    className = "body",
    lineHeight = 20,
    anchor = "start",
    weight = 400,
  } = options;
  const spans = items.map((item, index) => `<tspan x="${x}" dy="${index ? lineHeight : 0}">${esc(item)}</tspan>`).join("");
  return `<text class="${className}" x="${x}" y="${y}" text-anchor="${anchor}" font-weight="${weight}">${spans}</text>`;
}

function frame(x, y, width, height, eyebrow, title, subtitle = "") {
  return `<g>
    <rect class="frame" x="${x}" y="${y}" width="${width}" height="${height}" rx="8"/>
    <text class="eyebrow" x="${x + 24}" y="${y + 28}">${esc(eyebrow.toUpperCase())}</text>
    <text class="frame-title" x="${x + 24}" y="${y + 60}">${esc(title)}</text>
    ${subtitle ? `<text class="small" x="${x + 24}" y="${y + 84}">${esc(subtitle)}</text>` : ""}
  </g>`;
}

function card(x, y, dimensions, tag, title, detail = [], options = {}) {
  const [width, height] = dimensions;
  const { focal = false, dashed = false, compact = false } = options;
  const className = `card${focal ? " focal" : ""}${dashed ? " dashed" : ""}`;
  const tagWidth = Math.max(48, Math.ceil(tag.length * 7 / 4) * 4 + 16);
  const titleY = compact ? y + 48 : y + 52;
  const detailY = compact ? y + 68 : y + 76;
  return `<g>
    <rect class="${className}" x="${x}" y="${y}" width="${width}" height="${height}" rx="${compact ? 4 : 8}"/>
    <rect class="tag-box" x="${x + 12}" y="${y + 12}" width="${tagWidth}" height="20" rx="4"/>
    <text class="tag" x="${x + 12 + tagWidth / 2}" y="${y + 26}" text-anchor="middle">${esc(tag.toUpperCase())}</text>
    <text class="card-title" x="${x + 12}" y="${titleY}">${esc(title)}</text>
    ${lines(detail, x + 12, detailY, { className: "small", lineHeight: 18 })}
  </g>`;
}

function metric(x, y, width, value, label, focal = false) {
  return `<g>
    <rect class="metric${focal ? " focal" : ""}" x="${x}" y="${y}" width="${width}" height="64" rx="8"/>
    <text class="metric-value" x="${x + 16}" y="${y + 28}">${esc(value)}</text>
    <text class="small" x="${x + 16}" y="${y + 48}">${esc(label)}</text>
  </g>`;
}

function connector(pathData, options = {}) {
  const { accent = false, dashed = false } = options;
  return `<path class="connector${accent ? " accent" : ""}${dashed ? " dashed" : ""}" d="${pathData}"/>`;
}

const epics = [
  ["EP-01", "Catálogo normalizado", "13 SP · HU-01 a HU-03", ["Descubrir recursos", "Normalizar contratos", "Metadata de gobierno"]],
  ["EP-02", "Exploración", "13 SP · HU-04 a HU-06", ["Home y categorías", "Catálogos separados", "Buscar y filtrar"]],
  ["EP-03", "Detalle y documentación", "13 SP · HU-07 a HU-09", ["Ficha consistente", "Documentación segura", "Composición técnica"]],
  ["EP-04", "Seguridad visible", "11 SP · HU-10 a HU-12", ["Scores inequívocos", "Evidencia trazable", "Bloqueo de secretos"]],
  ["EP-05", "Gobierno SDLC", "13 SP · HU-13 a HU-14", ["Matriz de cobertura", "Comparar y exportar"]],
  ["EP-06", "Issues y contribución", "13 SP · HU-15 a HU-17", ["Consultar issues", "Sincronizar cambios", "Propuesta guiada"]],
  ["EP-07", "Automatización", "24 SP · HU-18 a HU-21", ["Validar recursos", "Persistir cambios", "Publicar y auditar"]],
];

const epicCards = epics.map((epic, index) => {
  const column = index % 2;
  const row = Math.floor(index / 2);
  return card(784 + column * 416, 280 + row * 160, [392, 136], epic[0], epic[1], [epic[2], ...epic[3]], { dashed: epic[0] === "EP-05" });
}).join("\n");

const pipelineNodes = [
  [88, "Git", "fuente"],
  [208, "Normalizar", "datos"],
  [328, "Validar", "control"],
  [448, "Publicar", "Pages"],
  [568, "Decidir", "valor"],
];
const pipelineConnectors = pipelineNodes.slice(0, -1).map((item, index) => connector(`M ${item[0] + 96} 796 H ${pipelineNodes[index + 1][0] - 8}`)).join("\n");
const pipelineCards = pipelineNodes.map((item, index) => card(item[0], 744, [96, 104], `0${index + 1}`, item[1], [item[2]], { compact: true, focal: index === 3 })).join("\n");

const team = [
  ["PO", "Producto", "1 FTE"], ["SM", "Delivery", "0,5 FTE"],
  ["TL", "Tech Lead", "1 FTE"], ["FE", "Frontend", "1 FTE"],
  ["DATA", "Platform/Data", "1 FTE"], ["SEC", "DevSecOps", "1 FTE"],
  ["QA", "QA Automation", "1 FTE"], ["UX", "Product Design", "0,5 FTE"],
];
const teamCards = team.map((item, index) => {
  const column = index % 2;
  const row = Math.floor(index / 2);
  return card(88 + column * 312, 1132 + row * 84, [288, 68], item[0], item[1], [item[2]], { compact: true });
}).join("\n");

const sprints = [
  ["S1", "Fundaciones", "16 SP + spikes"], ["S2", "Catálogo", "28 SP"],
  ["S3", "Publicación", "29 SP"], ["S4", "Experiencia", "24 SP"],
  ["S5", "MVP", "18 SP"], ["S6", "Gobierno", "19 SP"],
  ["S7", "Cierre", "8 SP"],
];
const sprintRows = sprints.map((item, index) => {
  const y = 284 + index * 44;
  const width = 128 + Number.parseInt(item[2], 10) * 12;
  return `<g>
    <text class="tag" x="1696" y="${y + 18}">${item[0]}</text>
    <rect class="bar${item[0] === "S5" ? " focal" : ""}" x="1740" y="${y}" width="${width}" height="32" rx="4"/>
    <text class="bar-label" x="1752" y="${y + 21}">${esc(item[1])} · ${esc(item[2])}</text>
  </g>`;
}).join("\n");

const releaseColumns = [
  ["DESCUBRIR", ["HU-04 Home", "HU-05 Catálogos", "HU-06 Filtros"]],
  ["EVALUAR", ["HU-07 Ficha", "HU-10 Scores", "HU-11 Evidencia"]],
  ["GOBERNAR", ["HU-13 SDLC", "HU-15 Issues"]],
  ["CONTRIBUIR", ["HU-17 Propuesta", "HU-16 Sync"]],
  ["PUBLICAR", ["HU-18 Validar", "HU-19 Persistir", "HU-20 Deploy"]],
];
const releaseMap = releaseColumns.map((column, index) => {
  const x = 784 + index * 164;
  const stories = column[1].map((story, storyIndex) => `<rect class="story" x="${x}" y="${1164 + storyIndex * 64}" width="144" height="48" rx="4"/><text class="story-text" x="${x + 12}" y="${1192 + storyIndex * 64}">${esc(story)}</text>`).join("\n");
  return `<text class="tag" x="${x}" y="1140">${column[0]}</text>${stories}`;
}).join("\n");

const svg = `<svg id="canvas" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2400 1600" width="2400" height="1600" role="img" aria-labelledby="board-title board-desc">
  <title id="board-title">SDLC Engineering AI · Tablero integral de producto</title>
  <desc id="board-desc">Lienzo general del producto con visión, actores, flujo, épicas, historias, releases, roadmap, equipo, trabajo técnico, calidad, métricas y riesgos.</desc>
  <defs>
    <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="${colors.ink}" opacity="0.08"/></pattern>
    <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${colors.muted}"/></marker>
    <marker id="arrow-accent" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="${colors.accent}"/></marker>
    <style>
      .board-title{font:400 40px Georgia,serif;fill:${colors.ink}} .board-subtitle{font:400 16px 'Segoe UI',sans-serif;fill:${colors.muted}}
      .frame{fill:${colors.white};stroke:${colors.rule};stroke-width:1}.eyebrow,.tag{font:600 12px Consolas,monospace;letter-spacing:1.2px;fill:${colors.muted}}
      .frame-title{font:600 24px 'Segoe UI',sans-serif;fill:${colors.ink}}.body{font:400 16px 'Segoe UI',sans-serif;fill:${colors.ink}}
      .small{font:400 12px 'Segoe UI',sans-serif;fill:${colors.muted}}.card-title{font:600 16px 'Segoe UI',sans-serif;fill:${colors.ink}}
      .card{fill:${colors.white};stroke:${colors.ink};stroke-width:1}.card.focal,.metric.focal,.bar.focal{fill:${colors.accentTint};stroke:${colors.accent};stroke-width:1.2}
      .card.dashed{fill:${colors.paper};stroke:${colors.muted};stroke-dasharray:4 4}.tag-box{fill:none;stroke:${colors.rule};stroke-width:1}
      .metric{fill:${colors.white};stroke:${colors.rule};stroke-width:1}.metric-value{font:600 24px Georgia,serif;fill:${colors.ink}}
      .connector{fill:none;stroke:${colors.muted};stroke-width:1.5;marker-end:url(#arrow)}.connector.accent{stroke:${colors.accent};marker-end:url(#arrow-accent)}.connector.dashed{stroke-dasharray:5 4}
      .bar{fill:${colors.paper2};stroke:${colors.rule};stroke-width:1}.bar-label{font:600 12px 'Segoe UI',sans-serif;fill:${colors.ink}}
      .story{fill:${colors.white};stroke:${colors.muted};stroke-width:1}.story-text{font:600 12px 'Segoe UI',sans-serif;fill:${colors.ink}}
      .lane{fill:${colors.paper};stroke:${colors.rule};stroke-width:1}.cut{stroke:${colors.accent};stroke-width:2}
    </style>
  </defs>
  <rect width="2400" height="1600" fill="${colors.paper}"/>
  <rect width="2400" height="1600" fill="url(#dots)"/>

  <text class="eyebrow" x="64" y="52">PRODUCT DISCOVERY BOARD · 27 AGO 2026</text>
  <text class="board-title" x="64" y="100">SDLC Engineering AI · Tablero integral de producto</text>
  <text class="board-subtitle" x="64" y="132">Del repositorio Git a un catálogo confiable, gobernado y publicable</text>
  ${metric(1272, 64, 176, "7", "épicas")}
  ${metric(1464, 64, 176, "21", "historias")}
  ${metric(1656, 64, 176, "100", "puntos HU")}
  ${metric(1848, 64, 176, "7", "sprints")}
  ${metric(2040, 64, 296, "MVP · 06 NOV", "forecast base", true)}

  ${frame(64, 176, 664, 300, "01 · North star", "Visión y outcomes", "Una fuente Git que se convierte en catálogo verificable")}
  ${card(88, 284, [288, 152], "PROPÓSITO", "Descubrir y decidir", ["Encontrar recursos de IA", "con contexto suficiente", "para adoptarlos con confianza."], { focal: true })}
  ${card(400, 284, [304, 152], "OUTCOMES", "Valor observable", ["Cobertura sin inventario manual", "Riesgo visible y trazable", "Publicación reproducible"])}

  ${frame(64, 508, 664, 480, "02 · Sistema", "Actores y flujo de valor", "El producto conecta contribución, evidencia y decisión")}
  ${card(88, 616, [136, 88], "ACTOR", "Usuario", ["descubre"])}
  ${card(240, 616, [136, 88], "ACTOR", "Dev / Arq", ["evalúa"])}
  ${card(392, 616, [136, 88], "ACTOR", "PO", ["prioriza"])}
  ${card(544, 616, [136, 88], "ACTOR", "Contributor", ["propone"])}
  ${pipelineConnectors}
  ${pipelineCards}
  ${lines(["FUENTE", "CONTRATO", "EVIDENCIA", "EXPERIENCIA", "OUTCOME"], 88, 892, { className: "tag", lineHeight: 20 })}

  ${frame(64, 1020, 664, 500, "03 · Organización", "Equipo base · 8 personas / 7 FTE", "Squad estable con AppSec y Arquitectura compartidos")}
  ${teamCards}
  ${lines(["Compartidos: AppSec 20-30 % · Arquitectura 10-20 % · Contenido 20 %", "Velocidad inicial: 24-30 SP/sprint · recalibrar después de Sprint 2"], 88, 1484, { className: "small", lineHeight: 18 })}

  ${frame(760, 176, 880, 812, "04 · Backlog", "Mapa de épicas", "21 historias · 100 SP · Must primero")}
  ${epicCards}

  ${frame(760, 1020, 880, 500, "05 · Story map", "Recorrido y cortes de release", "Narrativa de izquierda a derecha · prioridad de arriba abajo")}
  <rect class="lane" x="784" y="1092" width="832" height="48" rx="4"/>
  ${releaseMap}
  <line class="cut" x1="784" y1="1360" x2="1616" y2="1360"/>
  <rect x="1472" y="1348" width="144" height="24" rx="4" fill="${colors.paper}"/>
  <text class="tag" x="1544" y="1365" text-anchor="middle" fill="${colors.accent}">CORTE MVP</text>
  <text class="small" x="784" y="1400">MVP · 74 SP de historias · catálogo navegable, seguro y publicable</text>
  <text class="small" x="784" y="1428">I2 · 21 SP · composición, SDLC, sincronización y auditoría</text>
  <text class="small" x="784" y="1456">I3 · 5 SP · comparación y exportación de cobertura</text>

  ${frame(1672, 176, 664, 460, "06 · Forecast", "Roadmap · 7 sprints / 14 semanas", "31 ago-4 dic 2026 · velocidad objetivo 28 SP")}
  ${sprintRows}
  <text class="small" x="1696" y="604">MVP al cierre de S5 · escenario acelerado: 6 sprints</text>

  ${frame(1672, 668, 664, 400, "07 · Trabajo técnico", "Spikes, enablers y deuda", "Decidir primero · habilitar después · reducir riesgo siempre")}
  ${card(1696, 776, [192, 236], "4 SPIKES", "9 días", ["SP-01 Scoring", "SP-02 Issues", "SP-03 Fechas", "SP-04 Rollback"])}
  ${card(1908, 776, [192, 236], "6 ENABLERS", "26 puntos", ["Schemas y fixtures", "Workflows seguros", "Harness de calidad", "Forms y exportación"])}
  ${card(2120, 776, [192, 236], "4 DEUDAS", "16 puntos", ["Score de gobierno", "Contrato agentes", "Datos no confiables", "SLO medibles"], { dashed: true })}

  ${frame(1672, 1100, 320, 420, "08 · Calidad", "DoD integrado", "Hecho significa evidencia")}
  ${lines(["Criterios demostrados", "Pruebas verdes en CI", "Accesibilidad y responsive", "Seguridad sin secretos", "Documentación actualizada", "Desplegado y trazable", "Aceptado por Product Owner"], 1696, 1216, { className: "body", lineHeight: 36 })}

  ${frame(2016, 1100, 320, 420, "09 · Gobierno", "Métricas y riesgos", "Revisar cada Sprint Review")}
  ${lines(["MÉTRICAS", "Cobertura de metadata", "Evaluación vigente", "Tiempo hasta publicación", "Commits redundantes = 0", "", "RIESGOS", "Velocidad sin histórico", "Dependencias de seguridad", "Permisos y API de Issues"], 2040, 1212, { className: "small", lineHeight: 28 })}

  <line x1="64" y1="1560" x2="2336" y2="1560" stroke="${colors.rule}"/>
  <text class="tag" x="64" y="1584">LECTURA: PRODUCTO → BACKLOG → ENTREGA → EVIDENCIA</text>
  <text class="small" x="2336" y="1584" text-anchor="end">Fuente: specs/backlog-producto · versión 1.0</text>
</svg>`;

const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>SDLC Engineering AI · Tablero integral de producto</title>
  <style>
    *{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#e7e7e7;font-family:'Segoe UI',sans-serif}
    #viewport{width:100%;height:100%;overflow:hidden;cursor:grab;touch-action:none}#viewport.dragging{cursor:grabbing}
    #board-wrap{width:2400px;height:1600px;transform-origin:0 0;will-change:transform}svg{display:block;width:2400px;height:1600px}
    .toolbar{position:fixed;z-index:2;right:16px;top:16px;display:flex;gap:4px;padding:4px;background:#fff;border:1px solid #bfc0c0;border-radius:8px}
    button{width:40px;height:40px;border:0;background:#fff;color:#2d3142;font:600 18px 'Segoe UI',sans-serif;cursor:pointer;border-radius:4px}button:hover,button:focus-visible{background:#ececec;outline:2px solid #2e5aa8;outline-offset:-2px}
    .hint{position:fixed;z-index:2;left:16px;bottom:16px;padding:8px 12px;background:#fff;border:1px solid #bfc0c0;border-radius:4px;color:#4f5d75;font-size:12px}
  </style>
</head>
<body>
  <div class="toolbar" aria-label="Controles del lienzo"><button id="zoom-out" title="Alejar" aria-label="Alejar">−</button><button id="reset" title="Ajustar" aria-label="Ajustar">⌂</button><button id="zoom-in" title="Acercar" aria-label="Acercar">+</button></div>
  <div id="viewport"><div id="board-wrap">${svg}</div></div>
  <div class="hint">Arrastrar para mover · rueda para zoom</div>
  <script>
    const viewport=document.querySelector('#viewport');const board=document.querySelector('#board-wrap');let scale=0.5,x=0,y=0,drag=false,lastX=0,lastY=0;
    const render=()=>{board.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')'};
    const fit=()=>{scale=Math.min(innerWidth/2400,innerHeight/1600)*0.94;x=(innerWidth-2400*scale)/2;y=(innerHeight-1600*scale)/2;render()};
    const zoom=(factor,cx=innerWidth/2,cy=innerHeight/2)=>{const next=Math.max(0.25,Math.min(2,scale*factor));x=cx-(cx-x)*(next/scale);y=cy-(cy-y)*(next/scale);scale=next;render()};
    viewport.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;lastY=e.clientY;viewport.classList.add('dragging');viewport.setPointerCapture(e.pointerId)});
    viewport.addEventListener('pointermove',e=>{if(!drag)return;x+=e.clientX-lastX;y+=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;render()});
    viewport.addEventListener('pointerup',()=>{drag=false;viewport.classList.remove('dragging')});
    viewport.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY<0?1.1:0.9,e.clientX,e.clientY)},{passive:false});
    document.querySelector('#zoom-in').onclick=()=>zoom(1.2);document.querySelector('#zoom-out').onclick=()=>zoom(0.8);document.querySelector('#reset').onclick=fit;
    addEventListener('resize',fit);fit();
  </script>
</body>
</html>`;

fs.writeFileSync(`${outputBase}.html`, html, "utf8");
fs.writeFileSync(`${outputBase}.svg`, `<?xml version="1.0" encoding="UTF-8"?>\n${svg}\n`, "utf8");

const playwrightUrl = pathToFileURL(path.join(root, "website", "node_modules", "playwright", "index.mjs")).href;
const { chromium } = await import(playwrightUrl);
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 2400, height: 1600 }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html><body style="margin:0">${svg}</body></html>`);
  await page.locator("#canvas").screenshot({ path: `${outputBase}.png`, omitBackground: true });
} finally {
  await browser.close();
}

console.log("Generated tablero-producto.html, tablero-producto.svg and tablero-producto.png (2400 x 1600).");