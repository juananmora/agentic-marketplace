# SDLC Engineering AI

[![Deploy Website to GitHub Pages](https://bbvatest.ghe.com/gsd-genai-lab-enablement/.github-private/actions/workflows/deploy-website.yml/badge.svg?branch=main)](https://bbvatest.ghe.com/gsd-genai-lab-enablement/.github-private/actions/workflows/deploy-website.yml)
[![Validate Agent Plugins](https://bbvatest.ghe.com/gsd-genai-lab-enablement/.github-private/actions/workflows/validate-agent-plugins.yml/badge.svg)](https://bbvatest.ghe.com/gsd-genai-lab-enablement/.github-private/actions/workflows/validate-agent-plugins.yml)
[![Skill Security Scan](https://bbvatest.ghe.com/gsd-genai-lab-enablement/.github-private/actions/workflows/skill-security-scan.yml/badge.svg)](https://bbvatest.ghe.com/gsd-genai-lab-enablement/.github-private/actions/workflows/skill-security-scan.yml)

Repositorio corporativo para crear, validar, distribuir y consultar recursos de ingeniería asistida por IA. Reúne agentes para distintos clientes, plugins conformes con [Agent Plugins Specification v1.0.0](https://agent-plugins.org/specification), skills portables, servidores y configuraciones MCP, automatizaciones de seguridad, conocimiento de ingeniería y un catálogo web estático.

El catálogo **SDLC Engineering AI** se genera desde este repositorio. En su estado actual consolida 43 agentes a partir de 38 definiciones para Copilot y 9 para Codex, 1 instrucción, 5 skills, 2 plugins y 1 servidor MCP; las cifras se recalculan en cada ejecución de `npm run data`.

> **Importante:** Agent Plugins estandariza el **contenido portable del paquete**, pero no estandariza marketplaces, registros, instalación, actualización ni interfaz de usuario. Esas operaciones dependen de cada cliente. Los agentes personalizados también son específicos de cada cliente.

## Novedades incorporadas

## Especificación de requisitos

Se ha preparado un paquete de especificación para reconstruir o evolucionar el portal desde cero. El punto de entrada es [specs/README.md](specs/README.md) y cubre alcance, requisitos funcionales, modelo de datos, experiencia de usuario, seguridad, workflows de GitHub Actions, proceso de publicación y criterios de aceptación.

### Agentes para Copilot y Codex

El catálogo ya descubre dos formatos de agente y consolida bajo una misma ficha las implementaciones que comparten identificador:

- `.github/agents/*.agent.md` contiene las 38 definiciones para GitHub Copilot.
- `.codex/agents/*.toml` incorpora 9 definiciones para Codex: cuatro flujos APX (`bitacora`, `construction`, `dtos-generate` y `functional-test`) y cinco subagentes especializados en exploración web, mapeo de código, investigación documental, análisis de pull requests y revisión.
- El generador identifica entorno, formato de origen, modelo, esfuerzo de razonamiento, sandbox y servidores MCP declarados. El portal muestra las plataformas disponibles y ofrece la instalación adecuada para cada cliente.
- Seis agentes APX cuentan con documentación de uso, especificación, ejemplos y diagramas en `docs/agents/`: Bitácora, Code Generator, Construction, DTO Generator, Exception Handler y Functional Test.

### Evaluación y mejora de skills

El plugin `migrate-agent` incluye ahora `skill-creator`, una capacidad completa para crear, validar, evaluar, comparar y empaquetar skills. Su flujo de evaluación permite:

1. Ejecutar en paralelo la skill candidata y una baseline con los mismos casos.
2. Evaluar expectativas mediante un grader y realizar una comparación A/B ciega para reducir sesgos.
3. Analizar por qué ganó una variante y convertir el resultado en mejoras accionables.
4. Agregar varias ejecuciones con media, desviación, mínimo y máximo de tasa de éxito, tiempo y tokens.
5. Revisar salidas cualitativas y benchmarks cuantitativos en un visor HTML.

El repositorio contiene el motor y los esquemas de comparación, pero no publica todavía un benchmark numérico como resultado oficial. Consulte la [documentación de Skill Creator](docs/skills/skill-creator/README.md) y su [implementación portable](plugins/migrate-agent-plugin/skills/skill-creator/SKILL.md).

### Resultado de la comparación de plugins

La comparación automatizada disponible mide **conformidad estructural y de seguridad con Agent Plugins v1.0.0**; no pretende medir qué plugin ofrece mejores respuestas. El último análisis registró 2 plugins, 4 skills distribuidas dentro de plugins y 1 servidor MCP, con **0 errores y 0 advertencias**:

| Plugin | Skills | MCP | Extensión de cliente | Resultado |
| --- | ---: | :---: | --- | :---: |
| `jon-plugin` | 2 | No | `com.github.bbva` | Conforme |
| `migrate-agent` | 2 | Sí | `com.github.copilot` | Conforme |

Los controles cubren esquema y manifiesto, Semantic Versioning, namespaces, estructura de skills, seguridad MCP, contención de rutas y enlaces, patrones de secretos y coherencia con el marketplace. El contenido interno de las instrucciones de cada skill se evalúa por separado con SkillSpector. El detalle está en [agent-plugins-validation.md](agent-plugins-validation.md) y en [website/data/plugin-validation.json](website/data/plugin-validation.json); cada ficha de plugin también dispone de una pestaña **Análisis** en el portal.

### Portal, seguridad y gobierno

- El portal incorpora filtros por entorno Copilot/Codex, fichas con múltiples fuentes, instalación por cliente, documentación navegable de agentes y skills, previsualización HTML y una matriz SDLC con logos de plataforma.
- SkillSpector analiza cambios de skills en pull requests, bloquea riesgos HIGH o CRITICAL y ejecuta un escaneo diario que actualiza el score de seguridad del catálogo.
- La validación de plugins genera un informe Markdown, datos JSON para el portal y controles reproducibles en GitHub Actions.
- El modelo propuesto de [capacidades self-service agénticas](SDLC-CAPACIDADES-SELF-SERVICE.md) añade estados de madurez, expediente auditable, evaluaciones versionadas, gates de pull request y release, evidencias y operación durante todo el ciclo de vida.

## Mapa del repositorio

| Directorio | Responsabilidad |
| --- | --- |
| `.github/agents/` | Agentes del catálogo. Solo los archivos terminados en `.agent.md` se publican. |
| `plugins/` | Paquetes Agent Plugins: manifiestos, skills, MCP y extensiones de cliente. |
| `.github/plugin/marketplace.json` | Marketplace de plugins para GitHub Copilot CLI. |
| `.github/workflows/` | Validación de plugins, análisis de seguridad de skills y despliegue del sitio. |
| `.github/scripts/` | Validadores de esquemas Agent Plugins y automatización de SkillSpector. |
| `copilot/managed-settings.json` | Configuración administrada de Copilot, marketplaces, plugins, MCP y sandbox. |
| `website/` | Catálogo Astro + Starlight, Learning Hub, generador de datos y auditoría de accesibilidad. |
| `docs/` | Documentación de referencia del proyecto. |
| `docs/publicacion-activos/` | Guía para promover agentes, skills, plugins, MCP y futuros activos desde repositorios de origen mediante pull request. |
| `assets/` | Recursos estáticos compartidos. |
| `.agents/` | Catálogo alternativo para consumidores que usen ese formato. |

## Operación del repositorio

### Flujo de actualización del portal

El portal no se edita a mano para dar de alta recursos. La fuente de verdad está en los directorios de contenido y en los JSON de configuración; durante la compilación, `website/scripts/generate-data.mjs` los descubre, valida y transforma en los ficheros que consume Astro.

![Flujo de actualización de agentes, skills, plugins y servidores MCP hasta su integración en main](assets/portal-resource-update-flow.svg)

#### Archivos que debe tocar cada alta

| Recurso | Definición y descubrimiento | Propiedades del catálogo | Configuración adicional |
| --- | --- | --- | --- |
| Agente | `.github/agents/<id>.agent.md` | `website/data/resource-metadata.json`, clave `agents.<id>` | Documentación opcional en `docs/agents/<id>/` |
| Skill | `plugins/<plugin>/skills/<id>/SKILL.md` o `skills/<id>/SKILL.md` | `website/data/resource-metadata.json`, clave con la ruta completa del directorio | Sus scripts, referencias y activos permanecen dentro de la skill |
| Plugin | `plugins/<plugin>/plugin.json` | La versión y propiedades públicas proceden de `plugin.json` | `.github/plugin/marketplace.json` si se distribuye mediante Copilot CLI |
| MCP | `plugins/<plugin>/mcp.json`, dentro de `mcpServers` | Datos técnicos procedentes de `mcp.json`; metadatos opcionales bajo `mcps.<plugin>-<servidor>` | `copilot/managed-settings.json` cuando deba autorizarse en un entorno administrado |

Para agentes y skills, la entrada de `resource-metadata.json` no sustituye a la definición: la complementa con versión, arquitectura, fase SDLC, audiencia, propietario, alcance, impacto, estado de validación y score. La clave debe coincidir exactamente con el identificador que calcula el generador. Los plugins mantienen su versión en `plugin.json`; si aparecen en el marketplace, ambas versiones deben mantenerse alineadas.

#### Proceso de publicación, paso a paso

1. **Crear o actualizar el recurso.** Respete la ruta y el nombre esperados: el generador solo descubre agentes terminados en `.agent.md`, skills cuyo archivo principal se llama `SKILL.md`, plugins con `plugin.json` y servidores declarados en un `mcp.json` bajo `plugins/`.
2. **Actualizar las propiedades.** Añada o modifique la entrada correspondiente en `website/data/resource-metadata.json` para agentes y skills. Use una versión Semantic Versioning y valores existentes en `website/data/sdlc-taxonomy.json`. Si necesita una arquitectura, fase o capacidad nueva, incorpórela primero a esa taxonomía.
3. **Actualizar la distribución, cuando corresponda.** Añada el plugin a `.github/plugin/marketplace.json` solo si se ofrecerá mediante el marketplace de Copilot CLI. Para un MCP administrado, revise también las listas de permitidos, denegados y la política de sandbox de `copilot/managed-settings.json`. No almacene credenciales en ninguno de estos ficheros.
4. **Validar en local.** Desde `website/`, ejecute `npm ci` la primera vez, `npm run data` para comprobar descubrimiento y metadatos, y `npm run build` para construir el portal completo. Los resultados de `website/public/data/`, `website/public/repository/` y `website/dist/` son generados: no se editan ni se versionan manualmente.
5. **Abrir el pull request.** La revisión debe incluir las definiciones y sus propiedades. Si cambia contenido bajo `plugins/**/skills/**`, `skill-security-scan.yml` ejecuta SkillSpector, publica el informe en el PR y bloquea la integración cuando encuentra riesgo HIGH o CRITICAL.
6. **Validar plugins.** `validate-agent-plugins.yml` comprueba `plugin.json`, `mcp.json` y `.github/plugin/marketplace.json` contra Agent Plugins 1.0.0. Actualmente se ejecuta de lunes a viernes a las 07:00 UTC o manualmente desde Actions; por tanto, debe lanzarse manualmente antes de integrar un cambio de plugin o MCP cuando se necesite validación inmediata.
7. **Integrar en `main`.** Un merge o push inicia `deploy-website.yml`. La Action obtiene el historial Git, instala Node.js 22, regenera los datos, sincroniza las issues, construye Astro, sube `website/dist` como artefacto de Pages y lo despliega.
8. **Comprobar la publicación.** Verifique que los jobs `build` y `deploy` finalizaron correctamente y abra la ficha del recurso en GitHub Pages. Una definición mal nombrada puede no descubrirse; una propiedad inválida detiene `npm run data`; y un fallo de Astro detiene el despliegue antes de publicar.

![Despliegue del portal desde el repositorio, pasando por GitHub Actions, hasta GitHub Pages](assets/portal-pages-deployment.svg)

El escaneo completo `skill-security-scan-all.yml` se ejecuta diariamente a las 06:00 UTC o bajo demanda. Actualiza `website/data/skill-security.json` y los scores de seguridad en `resource-metadata.json`; si genera cambios, los confirma en la rama principal. Al terminar correctamente, activa de forma explícita un nuevo despliegue de Pages, porque los pushes realizados con `GITHUB_TOKEN` normalmente no encadenan otros workflows.

### Sitio y despliegue

El sitio de `website/` analiza `agents/`, `plugins/` y, si existe, `skills/`. El generador produce los JSON en `website/public/data/` y copias navegables de fuentes en `website/public/repository/`; ambos directorios son generados y no se versionan.

Se requiere Node.js 22 o superior:

```powershell
Set-Location website
npm ci
npm run data
npm run dev
```

```powershell
npm run build   # Regenera datos y crea website/dist
npm run preview # Sirve la compilación local
npm run a11y    # Ejecuta la auditoría axe-core + Playwright
```

En Windows, el script de build gestiona automáticamente las directivas que bloquean los binarios de `esbuild` y Pagefind dentro de `node_modules`. Al hacer push a `main`, `deploy-website.yml` vuelve a generar los datos, construye el sitio con Node 22 y publica `website/dist` en GitHub Pages.

### Issues del proyecto

La página `/issues/` muestra las incidencias del repositorio y permite filtrarlas por texto, estado, etiqueta, responsable y milestone. Los enlaces abren la issue original en GitHub Enterprise y **Nueva issue** usa los formularios definidos en `.github/ISSUE_TEMPLATE/`.

El navegador nunca accede a la API privada. `deploy-website.yml` solicita permiso de solo lectura sobre issues y ejecuta `npm run issues` con `GITHUB_TOKEN` antes de construir el sitio. El script pagina la API de GitHub Enterprise, excluye pull requests y genera `website/public/data/issues.json`. El despliegue se vuelve a ejecutar cuando cambia una issue; en local, si no están disponibles `GITHUB_TOKEN`, `GITHUB_API_URL` y `GITHUB_REPOSITORY`, conserva el último JSON sin fallar.

### Añadir un agente

1. Cree `agents/<identificador>.agent.md`; el sufijo es obligatorio para su descubrimiento en el catálogo.
2. Declare `name` y `description` en el frontmatter. `tools`, `model` y `handoffs` son opcionales.
3. Añada `agents.<identificador>` en `website/data/resource-metadata.json` y asigne una versión Semantic Versioning.
4. Añada las instrucciones operativas después del frontmatter.
5. Ejecute `npm run data` y `npm run build` desde `website/`.

```markdown
---
name: Mi agente
description: Explica cuándo se debe usar este agente.
tools: ['read', 'search']
---

Instrucciones operativas del agente.
```

El directorio raíz `agents/` publica el agente en el catálogo. Si debe distribuirse dentro de un plugin, use además la extensión y ruta que documente el cliente de destino; no agregue un campo superior `agents` a `plugin.json` porque el esquema Agent Plugins 1.0.0 es cerrado.

### Documentar un agente

La definición ejecutable permanece en `agents/<identificador>.agent.md`. La documentación para consumidores se mantiene separada bajo el mismo identificador:

```text
docs/agents/<identificador>/
  README.md
  specification.md
  examples.md
  images/
```

- `README.md` contiene propósito, audiencia, requisitos, uso, resultados, límites, seguridad y soporte.
- `specification.md` define el contrato funcional, entradas, salidas, flujo, restricciones y criterios de aceptación.
- `examples.md` contiene escenarios representativos con datos sintéticos o anonimizados.
- `images/` es opcional y almacena recursos utilizados por esos documentos.

El catálogo crea una página estable para cada agente y muestra el contenido disponible en las pestañas **Documentación**, **Especificación** y **Ejemplos**. Si falta un archivo, la página indica que está pendiente. Consulte `docs/agents/README.md` para las convenciones completas.

### Añadir una skill

1. Para una skill portable, cree `plugins/<plugin>/skills/<nombre>/SKILL.md`.
2. Declare `name` y `description` en el frontmatter; `name` debe coincidir con el directorio.
3. Añada la ruta completa de la skill en `website/data/resource-metadata.json` y asigne una versión Semantic Versioning.
4. Mantenga scripts, referencias y activos dentro del directorio de la skill.
5. Ejecute `npm run data` y `npm run build` desde `website/`.

```text
plugins/mi-plugin/
  skills/
    revisar-codigo/
      SKILL.md
      references/
        criterios.md
```

El generador también incorpora `SKILL.md` bajo un directorio raíz `skills/` si se crea para recursos independientes. Para distribución portable, use la estructura de `skills/` dentro del plugin. Los cambios en `plugins/**/skills/**` se analizan en pull requests con SkillSpector; hallazgos HIGH o CRITICAL bloquean el workflow.

### Añadir un plugin

1. Cree `plugins/<nombre>/plugin.json` con el esquema Agent Plugins 1.0.0.
2. Añada skills bajo `skills/`, MCP en `mcp.json` y extensiones de cliente solo cuando estén documentadas por ese cliente.
3. Mantenga todas las rutas dentro de la raíz física del plugin.
4. Ejecute `npm run data` y `npm run build` desde `website/`.
5. Para distribuirlo con GitHub Copilot CLI, añada su entrada y versión en `.github/plugin/marketplace.json`.

```json
{
  "$schema": "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
  "name": "mi-plugin",
  "version": "1.0.0",
  "description": "Descripción breve del plugin.",
  "author": { "name": "BBVA" },
  "license": "MIT"
}
```

El workflow `validate-agent-plugins.yml` valida los manifiestos de `plugins/`, los MCP y el marketplace oficial contra los esquemas 1.0.0. `.agents/plugins/marketplace.json` es un catálogo alternativo y no sustituye a `.github/plugin/marketplace.json` para Copilot CLI.

### Añadir un servidor MCP

1. Cree o actualice `plugins/<plugin>/mcp.json`.
2. Use el esquema oficial y declare el servidor bajo `mcpServers`.
3. No incluya secretos en el manifiesto; use el mecanismo de configuración de credenciales admitido por el cliente de destino.
4. Ejecute `npm run data` para incorporarlo al catálogo y `npm run build` para validarlo junto al sitio.

```json
{
  "$schema": "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
  "mcpServers": {
    "mi-servicio": {
      "type": "streamable-http",
      "url": "https://example.com/mcp"
    }
  }
}
```

Revise `copilot/managed-settings.json` antes de habilitar un MCP en un entorno administrado: contiene las listas de permitidos y denegados, además de la política de sandbox.

### Completar los metadatos de gobierno

Los datos auxiliares de agentes y skills se mantienen en `website/data/resource-metadata.json`. No deben añadirse al frontmatter porque describen gobierno, alcance e impacto del catálogo, no el comportamiento ejecutable del recurso.

Todos los agentes y skills deben tener una `version` válida según Semantic Versioning (`MAJOR.MINOR.PATCH`). La versión se muestra como etiqueta en los listados y en la ficha de detalle. El valor de `defaults.version` sirve como ejemplo heredado para los recursos que todavía no tengan una versión específica; sobrescríbalo en cada entrada cuando se conozca su ciclo de publicación real.

```json
{
  "defaults": {
    "version": "1.0.0"
  },
  "agents": {
    "mi_agente": {
      "version": "1.1.0"
    }
  },
  "skills": {
    "plugins/mi-plugin/skills/mi-skill": {
      "version": "2.0.0"
    }
  }
}
```

Incremente `PATCH` para correcciones compatibles, `MINOR` para funcionalidad compatible y `MAJOR` para cambios incompatibles.

### Taxonomía SDLC

`website/data/sdlc-taxonomy.json` es la fuente única para las arquitecturas, fases y capacidades transversales. Tanto la generación de datos como la página `/sdlc/` consumen este archivo; no duplique estas listas en el código.

```json
{
  "architectures": [
    { "key": "APX", "name": "APX", "includeInMatrix": true },
    { "key": "Seguridad", "name": "Seguridad", "includeInMatrix": false }
  ],
  "phases": ["Análisis", "Diseño", "Construcción", "Testing", "Documentación"],
  "transversalCapabilities": ["Revisión", "Recomendaciones", "Remediación", "Calidad Sonar"]
}
```

- `architectures[].key` es el valor estable utilizado por los metadatos.
- `architectures[].name` es la etiqueta visible en la matriz y los filtros.
- `includeInMatrix: true` crea una fila de arquitectura de producto en la matriz SDLC.
- `includeInMatrix: false` registra una categoría auxiliar sin crear una fila de producto.
- El orden de `phases` determina el orden de las columnas de la matriz.
- `transversalCapabilities` determina las columnas de la matriz de seguridad y calidad.

Para añadir la fase `Especificación`, incorpórela en la posición deseada:

```json
"phases": ["Análisis", "Especificación", "Diseño", "Construcción", "Testing", "Documentación"]
```

Para añadir una arquitectura de producto nueva:

```json
{ "key": "NUEVA_ARQ", "name": "Nueva arquitectura", "includeInMatrix": true }
```

Una vez registrada, la nueva fase o arquitectura se incorpora automáticamente a la matriz, filtros, métricas, comparador y exportaciones.

### Alta de un agente

1. Cree `agents/<identificador>.agent.md` con la definición ejecutable del agente.
2. Añada `agents.<identificador>` en `website/data/resource-metadata.json`.
3. Use una arquitectura y una fase registradas en `website/data/sdlc-taxonomy.json`.
4. Ejecute `npm run data` y `npm run build` desde `website/`.

El identificador de metadatos debe coincidir con el nombre del archivo sin `.agent.md`. Los agentes se descubren automáticamente, pero cada agente debe declarar exactamente una fase primaria. `architecture` es la fuente autoritativa; no se infiere del nombre del archivo.

- Para un agente, use como clave el nombre del archivo sin `.agent.md`: `apx_code_generator`.
- Para una skill, use su ruta completa sin `SKILL.md`: `plugins/jon-plugin/skills/caveman`.
- `usageScope` hereda `Global` y `sensitiveDataLevel` hereda `Uso Interno` cuando no se sobrescriben.
- `supportedArchitectures` declara las arquitecturas cubiertas por un agente transversal.
- `transversalCapability` clasifica su función con un valor registrado en la taxonomía.
- `owner` identifica al equipo responsable. `validationStatus` admite `Estimado`, `Validado` o `Revisión requerida`.
- `reviewedAt` usa el formato ISO `YYYY-MM-DD`; manténgalo en `null` mientras la estimación no haya sido revisada.
- `lastUpdated` admite una fecha ISO como respaldo manual. El catálogo usa automáticamente la fecha del último commit Git del archivo o directorio y solo recurre a este valor cuando el recurso todavía no tiene historial.
- Los campos pendientes usan `null` o una lista vacía. La ficha los muestra como `Pendiente`.
- `score` debe ser un número entre 0 y 100.
- `impact` debe contener enteros `minUsers` y `maxUsers`, con el máximo mayor o igual que el mínimo.

```json
{
  "agents": {
    "apx_code_generator": {
      "version": "1.0.0",
      "actionLevel": "Enterprise",
      "level": "Plata",
      "sdlcPhases": ["Construcción"],
      "environments": ["Copilot"],
      "usageScope": "Global",
      "audience": ["Equipos APX de desarrollo y arquitectura"],
      "impact": { "minUsers": 51, "maxUsers": 5000 },
      "sensitiveDataLevel": "Uso Interno",
      "architecture": "APX",
      "owner": "Equipo APX",
      "validationStatus": "Estimado",
      "reviewedAt": null,
      "score": 80
    }
  }
}
```

Para un agente transversal, `architecture` identifica su categoría de gobierno y `supportedArchitectures` declara únicamente las arquitecturas que soporta de forma explícita:

```json
{
  "agents": {
    "security_reviewer": {
      "architecture": "Seguridad",
      "sdlcPhases": ["Análisis"],
      "transversalCapability": "Revisión",
      "supportedArchitectures": ["APX", "ASO", "CELLS"]
    }
  }
}
```

`npm run data` valida las taxonomías y combina estos valores con todos los agentes y skills. La generación se detiene si encuentra:

- un agente o skill sin una versión Semantic Versioning válida;
- una arquitectura, fase o capacidad transversal no registrada;
- un agente sin fase primaria o con más de una;
- un `score` fuera del rango de 0 a 100;
- una fecha `reviewedAt` distinta de `YYYY-MM-DD`;
- un rango `impact` inválido;
- un valor de gobierno fuera de su catálogo permitido.

La página `/sdlc/` cruza `architecture` con la fase primaria declarada en `sdlcPhases` y permite filtrar por arquitectura, fase, nivel y entorno. Conserva todas las fases registradas aunque alguna no tenga agentes para mostrar los gaps reales; también muestra scores, compara dos arquitecturas y exporta la vista activa como CSV o PNG. Una segunda matriz cruza `supportedArchitectures` con `transversalCapability` para mostrar la cobertura explícita de seguridad y calidad sin atribuir soporte no documentado.

El workflow `skill-security-scan-all.yml` mantiene automáticamente el score de las skills. SkillSpector produce un riesgo de `0–100`, donde un valor mayor implica más riesgo; el catálogo lo convierte a una valoración de seguridad de `0–100`, donde un valor mayor es mejor:

```text
score del catálogo = 100 - riesgo de SkillSpector
```

La actualización conserva además `securityRiskScore` y `scoreSource` en la entrada de la skill. Si todos los escaneos terminan correctamente y algún valor cambia, la Action crea un commit en la rama principal. El workflow de despliegue escucha la finalización del escaneo y vuelve a publicar el sitio, ya que un push realizado con `GITHUB_TOKEN` no inicia normalmente otros workflows. La rama debe permitir escrituras de GitHub Actions o proporcionar una excepción equivalente en sus reglas de protección.

## Estándar portable frente a integración de cliente

| Capa | Contenido | Compatibilidad |
| --- | --- | --- |
| Agent Plugins v1 | `plugin.json`, `skills/` y `mcp.json` | Portable entre clientes compatibles |
| Agent Skills | Formato y contenido de cada `SKILL.md` | Portable entre clientes que soporten Agent Skills |
| Extensiones de cliente | Datos bajo `extensions` y directorios con dominio inverso | Solo clientes que implementen ese espacio de nombres |
| Agentes, hooks, comandos, LSP y UI | Formatos definidos por cada cliente | No portables en Agent Plugins v1 |
| Marketplace e instalación | Catálogos, comandos, políticas y fuentes | Específicos de cada cliente |

Por tanto, crear una skill o un servidor MCP permite reutilizar el componente entre Copilot, Codex, Cursor y otros clientes compatibles. Crear un **agente personalizado** no tiene todavía un formato portable en Agent Plugins v1: debe añadirse según el formato de cada cliente y, cuando sea posible, acompañarse de una skill equivalente para conservar una base portable.

## Inicio rápido

### Crear un plugin nuevo

1. Cree `plugins/mi-plugin/plugin.json`.
2. Añada al menos una habilidad en `plugins/mi-plugin/skills/mi-habilidad/SKILL.md`.
3. Opcionalmente, añada servidores MCP en `plugins/mi-plugin/mcp.json`.
4. Pruebe el plugin directamente desde su ruta.
5. Para distribuirlo con Copilot CLI, añádalo a [.github/plugin/marketplace.json](.github/plugin/marketplace.json) y publique el repositorio Git.

### Instalar este plugin directamente con Copilot CLI

Desde la raíz del repositorio:

```powershell
copilot plugin install ./plugins/migrate-agent-plugin
copilot plugin list
```

También puede instalar un plugin alojado en un subdirectorio de GitHub:

```powershell
copilot plugin install OWNER/REPO:plugins/migrate-agent-plugin
```

### Instalarlo desde este marketplace con Copilot CLI

Para probar el marketplace localmente desde la raíz del repositorio:

```powershell
copilot plugin marketplace add .
copilot plugin marketplace browse bbva-plugins
copilot plugin install migrate-agent@bbva-plugins
```

Cuando el repositorio esté publicado en GitHub o GitHub Enterprise:

```powershell
copilot plugin marketplace add OWNER/REPO
copilot plugin marketplace browse bbva-plugins
copilot plugin install migrate-agent@bbva-plugins
```

### Instalarlo en Visual Studio Code

Se requiere una versión de VS Code compatible con Agent Plugins y la opción `chat.plugins.enabled` activada.

**Desde un marketplace:**

1. Añada el repositorio del marketplace a `chat.plugins.marketplaces`:

   ```json
   "chat.plugins.marketplaces": [
     "OWNER/REPO"
   ]
   ```

2. Abra la vista **Extensions** con `Ctrl+Shift+X`.
3. Busque `@agentPlugins`.
4. Seleccione `migrate-agent` y pulse **Install**.

**Directamente desde Git:**

1. Abra la paleta de comandos con `Ctrl+Shift+P`.
2. Ejecute **Chat: Install Plugin From Source**.
3. Introduzca la URL del repositorio Git que contiene el plugin.

**Desde un directorio local:**

```json
"chat.pluginLocations": {
  "C:/ruta/agent-plugins-example/plugins/migrate-agent-plugin": true
}
```

## Índice

- [1. Qué es Agent Plugins](#1-qué-es-agent-plugins)
- [2. Qué pertenece al estándar y qué no](#2-qué-pertenece-al-estándar-y-qué-no)
- [3. Anatomía de un plugin](#3-anatomía-de-un-plugin)
- [4. Crear un plugin nuevo paso a paso](#4-crear-un-plugin-nuevo-paso-a-paso)
- [4.1 Añadir un agente específico de cliente](#41-añadir-un-agente-específico-de-cliente)
- [5. Añadir servidores MCP](#5-añadir-servidores-mcp)
- [6. Añadir capacidades específicas de cliente](#6-añadir-capacidades-específicas-de-cliente)
- [7. Validar y probar el plugin](#7-validar-y-probar-el-plugin)
- [8. Crear un marketplace](#8-crear-un-marketplace)
- [9. Distribuir el marketplace](#9-distribuir-el-marketplace)
- [10. Instalar, actualizar y desinstalar](#10-instalar-actualizar-y-desinstalar)
- [11. Recursos incluidos en este repositorio](#11-recursos-incluidos-en-este-repositorio)
- [12. Estructura del repositorio](#12-estructura-del-repositorio)
- [13. Lista de comprobación](#13-lista-de-comprobación)
- [14. Documentación oficial](#14-documentación-oficial)

## 1. Qué es Agent Plugins

Agent Plugins es un estándar abierto y neutral respecto al proveedor para empaquetar componentes reutilizables que amplían asistentes de IA.

Un **plugin** es un directorio autocontenido. Su raíz contiene obligatoriamente `plugin.json` y puede contener componentes portables en ubicaciones fijas.

La versión publicada actual es **1.0.0**. El contrato normativo está en el repositorio oficial [agentplugins/agent-plugins-spec](https://github.com/agentplugins/agent-plugins-spec) y en su [especificación versionada](https://github.com/agentplugins/agent-plugins-spec/blob/main/spec/1.0.0.md).

### Objetivos del estándar

- Usar el mismo paquete en distintos clientes compatibles.
- Eliminar rutas de descubrimiento configurables para los componentes portables.
- Validar el manifiesto mediante un esquema cerrado y versionado.
- Aislar fallos: una habilidad o servidor MCP inválido no debe inutilizar otros componentes válidos.
- Permitir extensiones específicas de cliente sin convertirlas en capacidades portables.

### Flujo de carga de un cliente compatible

1. Determina la raíz física del plugin.
2. Busca `plugin.json` exactamente en esa raíz.
3. Selecciona las reglas locales mediante `$schema` y valida el manifiesto.
4. Descubre las habilidades en `skills/`.
5. Descubre MCP en `mcp.json`, si el cliente soporta MCP.
6. Aplica únicamente los espacios de nombres de extensión que implemente.
7. Ignora componentes y extensiones no soportados.

## 2. Qué pertenece al estándar y qué no

### Núcleo portable de Agent Plugins v1

| Elemento | Ubicación | Portable |
| --- | --- | :---: |
| Manifiesto | `plugin.json` | Sí |
| Agent Skills | `skills/<nombre>/SKILL.md` | Sí |
| Servidores MCP | `mcp.json` | Sí |
| Datos de extensión | `extensions` en `plugin.json` | Solo para el cliente propietario |
| Archivos de extensión | `<dominio-inverso>/` | Solo para el cliente propietario |

### Fuera del estándar portable v1

Los siguientes elementos no son tipos de componente Agent Plugins v1:

- agentes personalizados;
- comandos o slash commands;
- hooks;
- servidores LSP;
- interfaces de usuario;
- mecanismos de autenticación y secretos;
- permisos, sandbox y confianza;
- marketplaces y registros;
- instalación, actualización y desinstalación;
- formato de archivo de distribución.

Un cliente puede soportarlos mediante su formato heredado, reglas aditivas o una extensión propia. No deben presentarse como capacidades portables.

## 3. Anatomía de un plugin

Un paquete completo puede tener esta estructura:

```text
mi-plugin/
├── plugin.json
├── skills/
│   └── revisar-codigo/
│       ├── SKILL.md
│       ├── scripts/
│       ├── references/
│       └── assets/
├── mcp.json
├── bin/
│   └── servidor
├── config/
│   └── settings.json
├── com.example.client/
│   └── hooks/
├── LICENSE
└── CHANGELOG.md
```

Solo `plugin.json` es obligatorio. `skills/` y `mcp.json` pueden omitirse sin invalidar el plugin.

### Reglas de contención

- Todo archivo consumido desde el paquete debe resolver dentro de la raíz física del plugin.
- Una ruta definida como relativa al plugin debe comenzar por `./`.
- No se deben usar `..`, symlinks, junctions o reparse points para escapar de la raíz.
- El paquete debe ser autocontenido: al instalarse puede copiarse a una caché distinta del repositorio original.

## 4. Crear un plugin nuevo paso a paso

### Paso 1: crear la estructura mínima

```text
plugins/
└── mi-plugin/
    ├── plugin.json
    └── skills/
        └── saludar/
            └── SKILL.md
```

En este repositorio, cada plugin se guarda bajo `plugins/`. Esta es una convención del repositorio, no una obligación del estándar.

### Paso 2: crear `plugin.json`

Ejemplo completo:

```json
{
  "$schema": "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
  "name": "mi-plugin",
  "version": "1.0.0",
  "description": "Plugin de ejemplo con una habilidad portable.",
  "author": {
    "name": "BBVA",
    "email": "equipo@example.com",
    "url": "https://example.com"
  },
  "homepage": "https://example.com/mi-plugin",
  "repository": "https://github.com/owner/repo",
  "license": "MIT",
  "keywords": ["agent-plugins", "bbva", "skills"]
}
```

#### Campos admitidos

| Campo | Obligatorio | Descripción |
| --- | :---: | --- |
| `$schema` | Sí | Identificador canónico de la versión del estándar. |
| `name` | Sí | Identificador del plugin. |
| `version` | No | Se recomienda Semantic Versioning. |
| `description` | No | Descripción breve. |
| `author` | No | Solo admite `name`, `email` y `url`. |
| `homepage` | No | Página de documentación. |
| `repository` | No | Repositorio de código fuente. |
| `license` | No | Se recomienda un identificador SPDX. |
| `keywords` | No | Etiquetas de búsqueda. |
| `extensions` | No | Datos específicos de cliente por dominio inverso. |

El esquema es cerrado. No añada al nivel superior `skills`, `agents`, `commands`, `hooks`, `mcpServers` o `lspServers` cuando use el esquema de Agent Plugins v1.

#### Reglas de `name`

- Entre 1 y 64 caracteres.
- Solo `a-z`, `0-9`, guion y punto.
- Debe comenzar y terminar con un carácter alfanumérico.
- No puede contener `--` ni `..`.

Ejemplos válidos: `mi-plugin`, `bbva.tools`, `plugin2`.

### Paso 3: crear una habilidad

Cree `skills/saludar/SKILL.md`:

```markdown
---
name: saludar
description: Saluda al usuario y ofrece ayuda. Úsala cuando el usuario inicie una conversación o solicite orientación.
---

Saluda al usuario de forma breve y pregunta en qué tarea necesita ayuda.
```

Reglas principales:

- La habilidad debe estar en un hijo inmediato de `skills/`.
- El archivo debe llamarse exactamente `SKILL.md`.
- El `name` del frontmatter debe coincidir con el directorio.
- El formato completo lo define [Agent Skills](https://agentskills.io/specification), no Agent Plugins.
- El cliente no busca habilidades recursivamente bajo niveles más profundos.
- Una habilidad inválida se omite sin invalidar las demás.

### Paso 4: añadir recursos de la habilidad

```text
skills/saludar/
├── SKILL.md
├── scripts/
│   └── preparar-contexto.ps1
├── references/
│   └── estilo.md
└── assets/
    └── plantilla.txt
```

Las referencias deben usar rutas relativas a la habilidad y permanecer dentro de ella. No dependa de archivos externos al paquete.

### Paso 5: asignar una versión

Se recomienda Semantic Versioning:

- `MAJOR`: cambio incompatible.
- `MINOR`: nueva funcionalidad compatible.
- `PATCH`: corrección compatible.

Si declara `version`, increméntela antes de publicar cambios. Los clientes pueden usarla para detectar actualizaciones y decidir si reutilizan una copia almacenada en caché.

### 4.1 Añadir un agente específico de cliente

Agent Plugins v1 **no define un formato portable para agentes personalizados**. Un agente suele incluir una persona, instrucciones, modelo y herramientas, pero su archivo y descubrimiento dependen del cliente. Para mantener compatibilidad multiplataforma:

1. Exprese el flujo reutilizable como una skill portable en `skills/<nombre>/SKILL.md`.
2. Añada, si lo necesita, una representación de agente para cada cliente objetivo.
3. Pruebe por separado Copilot, Codex, Cursor, Claude, Kiro y cualquier otro cliente soportado.
4. No añada `agents` como campo superior de `plugin.json`; el esquema Agent Plugins v1 es cerrado.

Ejemplo conceptual:

```text
plugins/security-reviewer-plugin/
├── plugin.json
├── skills/
│   └── security-review/
│       └── SKILL.md                 # Núcleo portable
├── agents/
│   └── security-reviewer.agent.md   # Formato de GitHub Copilot
└── com.example.cursor/
    └── ...                          # Solo si Cursor documenta esta extensión
```

#### Agente para GitHub Copilot

En un plugin compatible con el cargador de GitHub Copilot, cree un archivo en `agents/`:

```markdown
---
name: Security Reviewer
description: Revisa cambios para identificar vulnerabilidades y configuraciones inseguras.
tools: ['search/codebase', 'search/usages', 'read/readFile', 'read/problems']
---

Revisa los cambios desde una perspectiva de seguridad.

1. Identifica entradas y límites de confianza.
2. Busca secretos, inyección, autorización incorrecta y rutas inseguras.
3. Prioriza los hallazgos y propone correcciones verificables.
```

Si se incorpora al plugin existente, la estructura sería:

```text
plugins/migrate-agent-plugin/
├── plugin.json
├── com.github.copilot/
│   └── agents/
│       └── apx_code_generator.agent.md
└── skills/
```

El agente se distribuye con el mismo plugin, por lo que no necesita otra entrada del marketplace. Debe incrementarse la versión antes de publicar una actualización.

#### Agentes para Codex, Cursor y otros clientes

No debe suponerse que estos clientes leen `agents/*.agent.md` ni que interpretan el mismo frontmatter. Hay que seguir la documentación de cada cliente y elegir una de estas estrategias:

- usar una extensión de dominio inverso que el cliente publique oficialmente;
- conservar los archivos específicos en un paquete adaptador para ese cliente;
- distribuir solo la skill y MCP portables cuando el cliente no admita agentes empaquetados;
- generar los distintos formatos desde una fuente común para evitar divergencias.

No invente espacios de nombres como `com.vendor.client` y espere que un cliente los cargue. El cliente propietario debe documentar el espacio de nombres, las rutas y su semántica.

#### Publicar el agente como plugin independiente

Si el agente debe instalarse, versionarse o autorizarse por separado, cree otro directorio con su propio `plugin.json`, una skill portable y los adaptadores de cliente necesarios. Después añada una nueva entrada a [.github/plugin/marketplace.json](.github/plugin/marketplace.json):

```json
{
  "name": "security-reviewer",
  "source": "plugins/security-reviewer-plugin",
  "description": "Skill portable y adaptadores para revisión de seguridad.",
  "version": "1.0.0"
}
```

La instalación mediante marketplace sigue siendo específica del cliente; el contenido portable del nuevo paquete puede reutilizarse en cualquier implementación compatible con Agent Plugins v1.

## 5. Añadir servidores MCP

MCP es opcional. Su configuración portable se guarda exclusivamente en `mcp.json` en la raíz del plugin. No se declara inline en `plugin.json`.

### Servidor local `stdio`

```json
{
  "$schema": "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
  "mcpServers": {
    "validador-local": {
      "type": "stdio",
      "command": "./bin/validator",
      "args": ["--config", "${PLUGIN_ROOT}/config/settings.json"],
      "env": {
        "DATA_DIR": "${PLUGIN_DATA}/validator"
      },
      "cwd": "${PLUGIN_ROOT}"
    }
  }
}
```

- `command` es un único token ejecutable, nunca una línea de shell.
- Un ejecutable incluido en el paquete debe usar una ruta que comience por `./`.
- Si se omite `cwd`, el cliente usa la raíz del plugin.
- `${PLUGIN_ROOT}` referencia archivos de solo lectura incluidos en el paquete.
- `${PLUGIN_DATA}` referencia datos persistentes y escribibles gestionados por el cliente.
- Los marcadores solo se expanden en `args`, valores de `env` y `cwd`; no en `command`.
- El plugin no puede sobrescribir las variables reservadas `PLUGIN_ROOT` y `PLUGIN_DATA`.

### Servidor remoto

```json
{
  "$schema": "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
  "mcpServers": {
    "api-remota": {
      "type": "streamable-http",
      "url": "https://api.example.com/mcp",
      "headers": {
        "X-Tenant": "public-tenant"
      }
    }
  }
}
```

Transportes admitidos:

| Transporte | Estado | Campos obligatorios |
| --- | --- | --- |
| `stdio` | Actual | `type`, `command` |
| `streamable-http` | Actual | `type`, `url` |
| `sse` | Legado y opcional para clientes | `type`, `url` |

Las URL remotas no locales deben usar HTTPS. No incluya tokens, contraseñas ni credenciales en `headers` o `env`. Agent Plugins v1 no define OAuth ni referencias portables a secretos; la autenticación es responsabilidad del cliente.

La versión del esquema de `mcp.json` debe coincidir con la versión del esquema de `plugin.json`.

## 6. Añadir capacidades específicas de cliente

Utilice `extensions` cuando un cliente publique y documente un espacio de nombres propio:

```json
{
  "$schema": "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
  "name": "mi-plugin",
  "extensions": {
    "com.example.client": {
      "settingDefinedByThatClient": true
    }
  }
}
```

Los archivos de esa extensión se guardan en un directorio superior con el mismo nombre:

```text
mi-plugin/
├── plugin.json
├── skills/
└── com.example.client/
    ├── agents/
    └── hooks/
```

Reglas:

- El espacio de nombres usa dominio inverso.
- Debe pertenecer al cliente que lo define.
- No invente un espacio de nombres esperando que un cliente lo cargue.
- Los clientes que no lo implementan lo ignoran sin validar su contenido.
- Una extensión no convierte agentes, hooks o LSP en componentes portables.

En el plugin de este repositorio, `com.github.copilot` identifica la extensión específica de GitHub Copilot. La compatibilidad portable garantizada procede de `skills/` y `mcp.json`; la carga de [apx_code_generator-jon](plugins/migrate-agent-plugin/com.github.copilot/agents/apx_code_generator.agent.md) depende del soporte del cliente. Otros clientes pueden ignorar esta extensión.

## 7. Validar y probar el plugin

No basta con comprobar que el JSON se puede abrir. Deben validarse por separado el manifiesto, las habilidades, MCP y cada cliente objetivo.

### Validación del manifiesto

Compruebe:

- que `plugin.json` es JSON válido y está en la raíz;
- que `$schema` es `https://agent-plugins.org/schemas/1.0.0/plugin.schema.json`;
- que solo contiene los campos superiores admitidos;
- que `name` cumple sus restricciones;
- que `author` solo contiene `name`, `email` y `url`;
- que todas las rutas permanecen dentro del paquete.

Esquema oficial: [plugin.schema.json](https://agent-plugins.org/schemas/1.0.0/plugin.schema.json).

### Validación de MCP

Esquema oficial: [mcp.schema.json](https://agent-plugins.org/schemas/1.0.0/mcp.schema.json).

En este repositorio, `mcp.json` declara el servidor remoto `deployment-api` mediante transporte `streamable-http`. La URL de ejemplo no contiene credenciales; un cliente debe resolver cualquier autenticación fuera del paquete.

Compruebe cada servidor de forma independiente, el transporte, las rutas, HTTPS y la ausencia de secretos.

### Prueba directa con Copilot CLI

```powershell
copilot plugin install ./plugins/mi-plugin
copilot plugin list
copilot plugin disable mi-plugin
copilot plugin enable mi-plugin
copilot plugin uninstall mi-plugin
```

También se admiten instalaciones directas desde:

```powershell
copilot plugin install OWNER/REPO
copilot plugin install OWNER/REPO:PATH/TO/PLUGIN
copilot plugin install https://host.example.com/owner/repo.git
copilot plugin install C:/ruta/mi-plugin
```

### Prueba local en VS Code

Registre el directorio sin publicarlo:

```json
"chat.pluginLocations": {
  "C:/ruta/mi-plugin": true
}
```

Después compruebe:

- que el plugin aparece en **Agent Plugins - Installed**;
- que la habilidad aparece en **Chat: Configure Skills**;
- que los MCP aparecen en **MCP: List Servers**;
- que deshabilitar el plugin retira sus componentes;
- que los scripts y ejecutables funcionan desde la ubicación instalada, no solo desde el repositorio fuente.

## 8. Crear un marketplace

Un marketplace es un catálogo específico del cliente. **No forma parte de Agent Plugins v1.** GitHub Copilot CLI admite un catálogo llamado `marketplace.json` en `.github/plugin/` y también reconoce `.claude-plugin/` por compatibilidad.

Este repositorio usa [.github/plugin/marketplace.json](.github/plugin/marketplace.json):

```json
{
  "name": "bbva-plugins",
  "metadata": {
    "description": "Community-driven collection of BBVA Copilot plugins, agents, prompts, and skills",
    "version": "1.0.0"
  },
  "owner": {
    "name": "bbva",
    "email": "copilot@bbva.com"
  },
  "plugins": [
    {
      "name": "migrate-agent",
      "source": "plugins/migrate-agent-plugin",
      "description": "Interactive BBVA Copilot Migrate Agent",
      "version": "1.0.0"
    }
  ]
}
```

### Campos principales

| Campo | Obligatorio | Descripción |
| --- | :---: | --- |
| `name` | Sí | Identificador único del marketplace. |
| `owner` | Sí | Propietario; `name` obligatorio y `email` opcional. |
| `plugins` | Sí | Lista de plugins disponibles. |
| `metadata` | No | Descripción, versión y raíz opcional de plugins. |

Cada entrada de `plugins` necesita al menos:

- `name`: nombre público usado durante la instalación;
- `source`: ruta o fuente desde la que se obtiene el paquete.

Puede añadir `description`, `version`, `author`, `homepage`, `repository`, `license`, `keywords`, `category` y `tags`.

### Añadir un plugin nuevo al marketplace

Después de crear `plugins/mi-plugin/`, añada:

```json
{
  "name": "mi-plugin",
  "source": "plugins/mi-plugin",
  "description": "Descripción visible en el catálogo.",
  "version": "1.0.0"
}
```

La ruta se resuelve desde la raíz del repositorio del marketplace. Copilot CLI acepta tanto `plugins/mi-plugin` como `./plugins/mi-plugin`.

Mantenga el nombre y la versión alineados con `plugin.json`. Si cambia el contenido y conserva una versión fija, un cliente puede seguir usando su copia en caché.

### Fuentes remotas

Un marketplace también puede apuntar a otro repositorio:

```json
{
  "name": "mi-plugin",
  "source": {
    "source": "github",
    "repo": "owner/plugin-repo",
    "ref": "v1.0.0",
    "sha": "0123456789abcdef0123456789abcdef01234567",
    "path": "plugins/mi-plugin"
  }
}
```

Use un SHA completo para instalaciones reproducibles que no cambien si se mueve una rama o etiqueta.

### Sobre `.agents/plugins/marketplace.json`

[.agents/plugins/marketplace.json](.agents/plugins/marketplace.json) contiene un catálogo/política local específico del entorno de este repositorio. No es el manifiesto portable de Agent Plugins ni el catálogo canónico que Copilot CLI busca para registrar este marketplace. La distribución documentada aquí utiliza [.github/plugin/marketplace.json](.github/plugin/marketplace.json).

## 9. Distribuir el marketplace

### Opción A: repositorio Git con marketplace y plugins

Es la opción usada por este proyecto:

```text
repositorio/
├── .github/plugin/marketplace.json
└── plugins/
    ├── plugin-a/
    └── plugin-b/
```

Proceso:

1. Valide todos los plugins localmente.
2. Añada cada plugin al catálogo.
3. Actualice versiones.
4. Haga commit y publique el repositorio en GitHub, GitHub Enterprise, GitLab u otro servidor Git compatible.
5. Comparta la referencia `OWNER/REPO` o la URL Git.
6. Los consumidores registran el marketplace y eligen qué plugin instalar.

Para repositorios privados, el usuario y el cliente necesitan credenciales Git con permiso de lectura. No almacene tokens en el marketplace.

### Opción B: repositorio independiente por plugin

Publique el plugin en la raíz de su propio repositorio:

```text
mi-plugin-repo/
├── plugin.json
├── skills/
└── mcp.json
```

Los usuarios pueden instalarlo directamente:

```powershell
copilot plugin install OWNER/MI-PLUGIN-REPO
```

Un marketplace separado puede referenciarlo mediante una fuente GitHub o URL.

### Opción C: monorepo con subdirectorios

Este repositorio es un monorepo. Un usuario puede omitir el marketplace e instalar directamente el subdirectorio:

```powershell
copilot plugin install OWNER/REPO:plugins/migrate-agent-plugin
```

### Límites del estándar

Agent Plugins no exige ZIP, npm, PyPI, OCI ni un registro central. Si un cliente admite esas fuentes, su formato y seguridad son específicos de ese cliente. La unidad portable sigue siendo el directorio del plugin una vez instalado.

## 10. Instalar, actualizar y desinstalar

### GitHub Copilot CLI

#### Registrar y explorar un marketplace

```powershell
copilot plugin marketplace add OWNER/REPO
copilot plugin marketplace list
copilot plugin marketplace browse bbva-plugins
```

Para un servidor Git distinto de GitHub.com:

```powershell
copilot plugin marketplace add https://host.example.com/owner/repo.git
```

Para pruebas locales:

```powershell
copilot plugin marketplace add C:/ruta/agent-plugins-example
```

#### Instalar y gestionar plugins

```powershell
copilot plugin install migrate-agent@bbva-plugins
copilot plugin list
copilot plugin disable migrate-agent
copilot plugin enable migrate-agent
copilot plugin update migrate-agent
copilot plugin uninstall migrate-agent
```

#### Actualizar o quitar el marketplace

```powershell
copilot plugin marketplace update bbva-plugins
copilot plugin marketplace remove bbva-plugins
```

Si todavía hay plugins instalados, la eliminación del marketplace puede rechazarse. Use `--force` únicamente si también desea desinstalar sus plugins.

Copilot CLI guarda normalmente plugins instalados desde marketplace bajo `~/.copilot/installed-plugins/<marketplace>/<plugin>/` y plugins directos bajo `~/.copilot/installed-plugins/_direct/`.

### Visual Studio Code

#### Configurar marketplaces

En la configuración de usuario:

```json
"chat.plugins.marketplaces": [
  "OWNER/REPO",
  "https://host.example.com/owner/repo.git",
  "file:///C:/ruta/agent-plugins-example"
]
```

VS Code admite referencias públicas `owner/repo`, URL Git HTTPS, URL SSH/SCP y URI `file:///`. Para repositorios privados usa las credenciales Git disponibles.

#### Descubrir e instalar

1. Abra **Extensions**.
2. Busque `@agentPlugins`.
3. Revise el marketplace y el contenido del plugin.
4. Pulse **Install**.
5. Gestione el estado desde **Agent Plugins - Installed** o desde el engranaje de Chat > **Plugins**.

#### Actualizar

Ejecute **Extensions: Check for Extension Updates**. VS Code también puede comprobar actualizaciones automáticamente si `extensions.autoUpdate` está permitido y activado.

#### Desinstalar

En **Agent Plugins - Installed**, abra el menú contextual del plugin y seleccione **Uninstall**.

### Recomendación para un workspace

Un proyecto puede recomendar un marketplace y sus plugins mediante `.github/copilot/settings.json`:

```json
{
  "extraKnownMarketplaces": {
    "bbva-plugins": {
      "source": {
        "source": "github",
        "repo": "OWNER/REPO"
      }
    }
  },
  "enabledPlugins": {
    "migrate-agent@bbva-plugins": true
  }
}
```

Esto es configuración de GitHub Copilot, no parte del estándar Agent Plugins.

## 11. Recursos incluidos en este repositorio

El repositorio contiene agentes en `agents/` y dos paquetes de plugin en `plugins/`. El generador del catálogo publica los agentes terminados en `.agent.md`, las skills `SKILL.md` encontradas bajo `plugins/` y los servidores declarados en `mcp.json`.

### `migrate-agent`

`migrate-agent` ayuda a migrar plugins de Claude, Copilot, Codex, Cursor, Kiro, VS Code y otros clientes al núcleo portable Agent Plugins v1 sin retirar antes el comportamiento específico de plataforma.

| Recurso | Función |
| --- | --- |
| [Manifiesto](plugins/migrate-agent-plugin/plugin.json) | Identidad, versión, autor y extensiones específicas. |
| [Skill](plugins/migrate-agent-plugin/skills/migrate-agent-plugin/SKILL.md) | Flujo portable de inventario, clasificación, migración y validación. |
| [MCP](plugins/migrate-agent-plugin/mcp.json) | Ejemplo de servidor MCP remoto mediante `streamable-http`. |
| [Guía de migración](plugins/migrate-agent-plugin/skills/migrate-agent-plugin/references/migration-guide.md) | Mapeo de artefactos heredados al formato correcto. |
| [Lista de validación](plugins/migrate-agent-plugin/skills/migrate-agent-plugin/references/validation-checklist.md) | Controles previos a la entrega. |

La estrategia de migración es aditiva:

1. Inventariar manifiestos, skills, MCP, hooks, agentes, comandos, LSP, UI y distribución.
2. Crear el núcleo portable sin borrar el paquete existente.
3. Conservar capacidades no portables en extensiones documentadas o paquetes de compatibilidad.
4. Probar por separado cada cliente.
5. Retirar formatos antiguos solo cuando exista un reemplazo verificado.

### `jon-plugin`

`jon-plugin` es un segundo paquete de referencia con skills y una extensión específica de cliente. Sirve para mostrar cómo mantener los componentes portables bajo `skills/` y aislar las capacidades no portables en un espacio de nombres de extensión.

## 12. Estructura del repositorio

```text
bbva-copilot-hub/
├── .agents/
│   └── plugins/marketplace.json
├── .github/
│   ├── plugin/marketplace.json
│   ├── scripts/
│   │   ├── skillspector_scan.py
│   │   └── validate_agent_plugins.py
│   └── workflows/
│       ├── deploy-website.yml
│       ├── skill-security-scan.yml
│       └── validate-agent-plugins.yml
├── agents/
│   └── *.agent.md
├── assets/
├── copilot/
│   └── managed-settings.json
├── docs/
├── plugins/
│   ├── jon-plugin/
│   │   ├── plugin.json
│   │   └── skills/
│   └── migrate-agent-plugin/
│       ├── plugin.json
│       ├── mcp.json
│       ├── com.github.copilot/
│       └── skills/
├── website/
│   ├── scripts/generate-data.mjs
│   ├── src/
│   ├── public/
│   └── package.json
├── LICENSE
└── README.md
```

## 13. Lista de comprobación

### Creación

- [ ] Existe un único `plugin.json` en la raíz del plugin.
- [ ] `$schema` apunta a Agent Plugins v1.0.0.
- [ ] `name` cumple las restricciones.
- [ ] El manifiesto no contiene campos superiores no portables.
- [ ] Cada habilidad es un hijo inmediato de `skills/`.
- [ ] Cada `SKILL.md` cumple Agent Skills y su nombre coincide con el directorio.
- [ ] `mcp.json`, si existe, usa la misma versión de esquema.
- [ ] No existen secretos en el paquete.
- [ ] Ninguna ruta escapa de la raíz.

### Pruebas

- [ ] El plugin se instala directamente desde una ruta local.
- [ ] Las habilidades se descubren y activan.
- [ ] Cada servidor MCP inicia o conecta correctamente.
- [ ] El plugin funciona desde la caché de instalación.
- [ ] Deshabilitarlo retira todos sus componentes.
- [ ] Se han probado todos los clientes declarados.

### Distribución

- [ ] El plugin tiene una versión de publicación nueva.
- [ ] El marketplace contiene `name`, `owner` y `plugins`.
- [ ] La entrada usa un nombre único y una fuente válida.
- [ ] La ruta o repositorio fuente contiene el paquete completo.
- [ ] La versión del catálogo no contradice la del plugin.
- [ ] El marketplace puede registrarse desde una máquina limpia.
- [ ] El plugin puede instalarse, actualizarse y desinstalarse.
- [ ] Los usuarios reciben instrucciones de confianza y permisos.

## 14. Documentación oficial

### Agent Plugins

- [Repositorio oficial](https://github.com/agentplugins/agent-plugins-spec)
- [Especificación Agent Plugins v1.0.0](https://github.com/agentplugins/agent-plugins-spec/blob/main/spec/1.0.0.md)
- [Crear un Agent Plugin](https://agent-plugins.org/plugin-authors)
- [Manifiesto](https://agent-plugins.org/plugin-authors/manifest)
- [Skills](https://agent-plugins.org/plugin-authors/skills)
- [MCP](https://agent-plugins.org/plugin-authors/mcp-servers)
- [Extensiones de cliente](https://agent-plugins.org/plugin-authors/client-extensions)
- [Esquema de plugin](https://agent-plugins.org/schemas/1.0.0/plugin.schema.json)
- [Esquema de MCP](https://agent-plugins.org/schemas/1.0.0/mcp.schema.json)

### Clientes y distribución

- [Agent plugins en VS Code](https://code.visualstudio.com/docs/agent-customization/agent-plugins)
- [Referencia de plugins de GitHub Copilot CLI](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference)
- [Buscar e instalar plugins con Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-finding-installing)
- [Agent Skills](https://agentskills.io/specification)
- [Model Context Protocol](https://modelcontextprotocol.io/specification)

## Licencia

Este proyecto se distribuye bajo la [licencia MIT](LICENSE).
