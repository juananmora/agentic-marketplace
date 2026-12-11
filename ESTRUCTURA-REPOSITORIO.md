# Estructura del repositorio

## Vista general

El repositorio contiene las definiciones de agentes y skills, los plugins que las distribuyen, la documentación fuente y el portal estático. Los datos del catálogo se generan desde esos recursos; `website/public/data/`, `website/public/repository/` y `website/dist/` son salidas de build y no se editan manualmente.

```text
repository-root/
├── .github/
│   ├── agents/                 # Agentes de GitHub Copilot
│   ├── workflows/              # Validación, seguridad y publicación
│   └── plugin/                 # Marketplace de plugins de Copilot CLI
├── .codex/agents/              # Agentes compatibles con Codex
├── plugins/                    # Plugins, skills y configuraciones MCP
├── skills/                     # Skills portables fuera de plugins
├── docs/                       # Documentación de recursos y del portal
├── website/
│   ├── data/                   # Taxonomía, metadatos e informes fuente
│   ├── scripts/                # Generación de datos, build y pruebas
│   └── src/                    # Portal Astro y componentes
├── copilot/                    # Configuración administrada de Copilot
└── assets/                     # Diagramas y recursos compartidos
```

## Agentes

- `.github/agents/*.agent.md` contiene agentes para GitHub Copilot.
- `.codex/agents/*.toml` contiene las variantes compatibles con Codex.
- Los recursos que comparten identificador se agrupan en una ficha; las fuentes concretas se conservan por separado.
- Los roles tecnológicos del catálogo cubren Spring Boot, .NET, frontend, batch y Python. Las instrucciones deben basarse en la evidencia y las convenciones del proyecto donde se utilicen.
- Las extensiones de cliente incluidas en `plugins/` se mantienen dentro del paquete que las declara.

## Skills

Las skills portables se encuentran en `skills/` o dentro de `plugins/<plugin>/skills/`. Cada una se define mediante `SKILL.md` y puede incluir scripts, referencias y recursos propios. Sus dependencias y rutas deben permanecer dentro del paquete.

La documentación ampliada se mantiene en `docs/skills/`; las instrucciones ejecutables de la skill siguen siendo la fuente de verdad.

## Plugins y marketplaces

- `plugins/<plugin>/plugin.json` declara el nombre, versión y extensiones del plugin.
- `plugins/<plugin>/mcp.json` declara los servidores MCP cuando corresponde.
- `plugins/<plugin>/skills/` contiene skills empaquetadas con el plugin.
- `.github/plugin/marketplace.json` registra los plugins disponibles mediante Copilot CLI.
- `.agents/plugins/marketplace.json` es una configuración local alternativa; no sustituye al manifiesto portable del plugin.

La validación de plugins utiliza los esquemas de Agent Plugins y se ejecuta mediante GitHub Actions.

## Metadatos y taxonomía

- `website/data/resource-metadata.json` contiene versiones y atributos del catálogo. Los valores desconocidos deben permanecer vacíos; no se deben inventar propietarios, impacto o puntuaciones.
- `website/data/sdlc-taxonomy.json` define arquitecturas tecnológicas, fases del ciclo de vida y capacidades transversales.
- `website/data/skill-security.json` contiene el último informe de análisis de skills cuando existe.
- `website/data/plugin-validation.json` conserva el informe generado por el validador de plugins.

Al añadir una arquitectura o fase, actualiza primero la taxonomía y los metadatos relacionados. Cada agente debe tener exactamente una fase SDLC principal.

## Portal y publicación

`website/` contiene el portal Astro/Starlight. `website/scripts/generate-data.mjs` descubre los recursos, comprueba los metadatos y genera el catálogo y las copias públicas de las fuentes.

El workflow `.github/workflows/deploy-website.yml` instala dependencias, genera los datos, sincroniza issues, construye el sitio, ejecuta las pruebas E2E y publica `website/dist` en GitHub Pages. El sitio usa la ruta de proyecto `/agentic-marketplace/`.

Pruebas locales:

```powershell
Set-Location website
npm ci
npm run data
npm run build
npm run e2e
npm run a11y
```

## Automatización y colaboración

- `.github/workflows/` contiene validación de plugins, análisis de seguridad de skills y despliegue.
- `.github/scripts/` contiene herramientas locales de validación y análisis.
- `.github/ISSUE_TEMPLATE/` define los formularios de contribución.
- `copilot/managed-settings.json` contiene la configuración de Copilot administrada por el repositorio; no debe incluir secretos.
- `specs/` conserva requisitos y planificación del portal.

Los cambios de recursos y del sitio deben actualizar únicamente las fuentes; los artefactos generados se crean durante la build.
