# Estructura del repositorio

Este documento describe la organización de los recursos relacionados con agentes, skills, plugins, documentación, configuración y validación. No incluye el contenido del site del Marketplace.

## Vista general

```text
.
|-- skills/                         # Skills independientes y reutilizables
|-- plugins/                        # Plugins portables y sus recursos
|-- catalog/                        # Índice y metadatos de publicación
|-- docs/                           # Documentación funcional y de uso
|-- instructions/                   # Instrucciones de los agentes
|-- assets/                         # Imágenes y diagramas compartidos
|-- copilot/                        # Configuración administrada de Copilot
|-- .agents/                        # Marketplace de plugins para codex
|-- .claude/                        # Configuración local de Claude (instrucciones y agentes)
|-- .codex/                         # Agentes adaptados para Codex
|-- .github/                        # Gobierno, automatización y distribución
|   |-- agents/                     # Agentes para GitHub Copilot
|   |-- plugin/                     # Marketplace de plugins para CLI
|   |-- workflows/                  # Automatización y validación
|   |-- scripts/                    # Scripts de utilidad
|   `-- copilot-instructions.md     # Instrucciones de Copilot
`-- .agent-plugins-schemas/         # Esquemas locales de Agent Plugins
```

## Catálogo de activos

### `catalog/assets/`

Esta carpeta sería el índice de los activos publicados en el marketplace de BBVA. No contendría una segunda copia del agente, skill, plugin o MCP: cada manifiesto describiría el activo y apuntaría a su ubicación real dentro del repositorio.

Con los activos actuales, una estructura inicial podría ser:

```text
catalog/
`-- assets/
        |-- agents/
        |   `-- apx-code-generator.yaml
        |-- skills/
        |   `-- ai-team-orchestration.yaml
        |-- plugins/
        |   `-- migrate-agent.yaml
        `-- mcps/
                `-- deployment-api.yaml
```

Los ejemplos siguientes trasladan los valores actuales de `website/data/resource-metadata.json`. Ese fichero indica que sus datos son iniciales y estimados, por lo que los responsables de cada recurso todavía deben validarlos. Cuando un campo no existe para un tipo de activo se muestra como `null` en lugar de inventar un valor.

#### Ejemplo de agente

```yaml
apiVersion: marketplace.bbva/v1alpha1
kind: Agent
metadata:
    id: apx-code-generator
    name: APX Code Generator
    version: 1.0.0
    owner: Equipo APX
    description: Genera código Java y Spring Boot conforme a los patrones BBVA APX.
governance:
    validationStatus: Estimado
    sensitiveDataLevel: Uso Interno
    architecture: APX
    actionLevel: BU
    level: Plata
    sdlcPhases:
        - Construcción
    environments:
        - Copilot
    usageScope: Global
    audience:
        - Equipos APX de desarrollo y arquitectura
    impact:
        minUsers: 51
        maxUsers: 5000
    score: 80
spec:
    entrypoints:
        copilot: .github/agents/apx_code_generator.agent.md
    documentation: docs/agents/apx_code_generator
```

El manifiesto referencia la definición ejecutable existente en `.github/agents/apx_code_generator.agent.md` y su documentación, pero no copia ninguno de esos archivos.

#### Ejemplo de skill

```yaml
apiVersion: marketplace.bbva/v1alpha1
kind: Skill
metadata:
    id: ai-team-orchestration
    name: AI Team Orchestration
    version: 1.0.0
    owner: Equipo GenAI Developer Experience
    description: Coordina planificación, desarrollo y QA mediante agentes especializados.
governance:
    validationStatus: Estimado
    reviewedAt: 2026-09-03
    sensitiveDataLevel: Uso Interno
    architecture: Transversal
    supportedArchitectures:
        - APX
        - ASO
        - LRA
        - LRBA
        - CELLS
        - ADA
        - Python
        - Seguridad
    transversalCapability: Revisión
    actionLevel: Enterprise
    level: Oro
    sdlcPhases:
        - Especificación
        - Análisis
        - Diseño
        - Construcción
        - Testing
        - Documentación
    environments:
        - Copilot
        - Codex
    usageScope: Global
    audience:
        - Equipos de producto, desarrollo, arquitectura y calidad
    impact:
        minUsers: 51
        maxUsers: 5000
    score: 97
    securityRiskScore: 3
    scoreSource: SkillSpector
spec:
    entrypoint: skills/ai-team-orchestration/SKILL.md
    contentRoot: skills/ai-team-orchestration
    documentation: docs/skills/ai-team-orchestration
```

`contentRoot` indica que las referencias y demás archivos internos de la skill forman parte del mismo activo publicable.

#### Ejemplo de plugin

```yaml
apiVersion: marketplace.bbva/v1alpha1
kind: Plugin
metadata:
    id: migrate-agent
    name: Migrate Agent
    version: 1.0.0
    owner: null
    description: Migra plugins entre clientes y proporciona herramientas para crear skills.
governance:
    validationStatus: null
    sensitiveDataLevel: null
    actionLevel: null
    level: null
    environments: []
    score: null
spec:
    manifest: plugins/migrate-agent-plugin/plugin.json
    contentRoot: plugins/migrate-agent-plugin
    author: BBVA
    license: MIT
    distribution:
        copilotMarketplace: .github/plugin/marketplace.json
```

El plugin ya dispone de versión, autor, licencia y descripción en `plugin.json`, pero no tiene una entrada propia en `resource-metadata.json`. Por eso sus campos de gobierno permanecen pendientes; los metadatos de las skills incluidas no deben atribuirse al plugin.

#### Ejemplo de servidor MCP

```yaml
apiVersion: marketplace.bbva/v1alpha1
kind: McpServer
metadata:
    id: deployment-api
    name: Deployment API
    version: null
    owner: null
    description: null
governance:
    validationStatus: null
    sensitiveDataLevel: null
    actionLevel: null
    level: null
    environments: []
    score: null
spec:
    parentPlugin: migrate-agent
    manifest: plugins/migrate-agent-plugin/mcp.json
    serverName: deployment-api
    transport: streamable-http
```

`serverName` identifica la entrada concreta dentro de `mcpServers`; `parentPlugin` deja explícito qué plugin distribuye el servidor. Actualmente `resource-metadata.json` no contiene una sección para MCP, por lo que su versión, propietario, descripción y gobierno están pendientes.

En resumen, `catalog/assets/` respondería a **qué se publica y bajo qué condiciones**, mientras que `.github/agents/`, `skills/` y `plugins/` seguirían conteniendo **lo que se ejecuta**.

## Agentes

### `.github/agents/`

Contiene las definiciones principales de agentes para GitHub Copilot. Los archivos publicables usan el sufijo `.agent.md` y normalmente incluyen frontmatter con el nombre, la descripción, las herramientas disponibles y las instrucciones operativas.

Los agentes se agrupan por finalidad mediante su prefijo:

| Prefijo o nombre | Contenido |
| --- | --- |
| `apx_*` | Generación y soporte para componentes BBVA APX. |
| `aso_*` | Adaptadores, lógica de negocio, configuración, mapeadores y pruebas ASO. |
| `cells_*` | Desarrollo de navegación y servicios para Cells. |
| `lra_*` y `lrba-*` | Construcción de operaciones, clientes, consultas, eventos, bitácoras y pruebas. |
| `security_*` | Revisión de seguridad, recomendaciones y remediación. |
| `python_*` | Asistencia especializada en Python y arquitectura. |
| `doc_generator` | Generación de documentación técnica. |
| `sonar-rules` | Apoyo para reglas y hallazgos de Sonar. |
| `ada_*` y `speckit.*` | Asistentes especializados y flujos basados en especificaciones. |

El archivo `ada_kirby.md` no utiliza el sufijo publicable `.agent.md`; debe considerarse material auxiliar o legado salvo que un consumidor lo use expresamente.

### `.codex/agents/`

Contiene adaptaciones de agentes para Codex en formato TOML. Incluye flujos APX y subagentes de exploración, investigación documental, mapeo de código y revisión de pull requests.

### Extensiones de agentes dentro de plugins

Algunos plugins incorporan variantes específicas por cliente:

```text
plugins/migrate-agent-plugin/
|-- com.github.copilot/
|   |-- agents/
|   `-- rules/
`-- com.openai/
    `-- agents/
```

Estas carpetas complementan el contenido portable del plugin con capacidades propias de GitHub Copilot u OpenAI.

## Skills

### `skills/`

Contiene skills independientes. Cada skill vive en su propia carpeta y su punto de entrada es `SKILL.md`.

```text
skills/
`-- ai-team-orchestration/
    |-- SKILL.md
    `-- references/
```

- `SKILL.md`: metadatos, criterios de activación e instrucciones de ejecución.
- `references/`: conocimiento complementario que la skill carga cuando lo necesita.

### Skills incluidas en plugins

Las skills distribuibles como parte de un plugin se mantienen dentro de `plugins/<plugin>/skills/`:

```text
plugins/
|-- jon-plugin/
|   `-- skills/
|       |-- caveman/
|       `-- make-repo-contribution/
`-- migrate-agent-plugin/
    `-- skills/
        |-- migrate-agent-plugin/
        `-- skill-creator/
```

Cada carpeta de skill puede contener, además de `SKILL.md`, scripts, referencias y activos propios. Estos recursos deben permanecer dentro de la carpeta de la skill para conservar su portabilidad.

## Plugins

### `plugins/`

Almacena paquetes conformes con Agent Plugins. Los plugins se darán de alta manualmente. Actualmente contiene:

| Plugin | Propósito general |
| --- | --- |
| `jon-plugin/` | Agrupa utilidades de comunicación y contribución al repositorio. |
| `migrate-agent-plugin/` | Migra plugins entre clientes y permite crear, evaluar y mejorar skills. |

Estructura habitual:

```text
plugins/<plugin>/
|-- plugin.json                     # Manifiesto, versión y metadatos
|-- README.md                       # Uso y alcance del plugin
|-- skills/                         # Skills portables incluidas
|-- mcp.json                        # Servidores MCP, cuando existen
|-- assets/                         # Recursos propios del plugin
`-- com.<proveedor>/                # Extensiones específicas de cliente
```

- `plugin.json` es el manifiesto principal y debe respetar el esquema Agent Plugins.
- `mcp.json` declara servidores MCP sin incluir credenciales.
- Las rutas declaradas por el manifiesto deben permanecer dentro de la raíz física del plugin.

### Catálogos de distribución

```text
.github/plugin/marketplace.json     # Marketplace para GitHub Copilot CLI
.agents/plugins/marketplace.json    # Catálogo alternativo para otros consumidores
```

Ambos catálogos son mecanismos de distribución distintos. La presencia en uno no sustituye la configuración del otro.

### `.agent-plugins-schemas/`

Contiene copias locales de los esquemas utilizados para validar los manifiestos:

- `plugin.schema.json`: estructura permitida para `plugin.json`.
- `mcp.schema.json`: estructura permitida para `mcp.json`.

## Documentación

### `docs/agents/`

Mantiene la documentación de consumo separada de la definición ejecutable de cada agente. Las carpetas usan el mismo identificador que el agente correspondiente.

```text
docs/agents/<agente>/
|-- README.md                       # Propósito, requisitos y uso
|-- specification.md                # Contrato funcional y restricciones
|-- examples.md                     # Casos de uso representativos
`-- images/                         # Imágenes opcionales
```

Actualmente existe documentación específica para varios agentes APX y un `docs/agents/README.md` con las convenciones generales.

### `docs/skills/`

Contiene documentación ampliada de skills, separada de sus instrucciones ejecutables. Incluye documentación para `ai-team-orchestration` y `skill-creator`.

### `docs/publicacion-activos/`

Documenta el proceso para proponer y publicar agentes, skills, plugins, servidores MCP y otros activos mediante pull requests.

### Otros documentos

| Archivo | Contenido |
| --- | --- |
| `README.md` | Introducción, operación y guía general del repositorio. |
| `agent-plugins-validation.md` | Informe generado por la validación estructural y de seguridad de plugins. |
| `SDLC-CAPACIDADES-SELF-SERVICE.md` | Modelo de capacidades agénticas self-service y su gobierno durante el SDLC. |
| `docs/portal-e2e-test-plan.md` | Plan de pruebas end-to-end del catálogo. |
| `docs/agent-plugins-project.html` | Documento HTML de referencia sobre Agent Plugins. |
| `LICENSE` | Licencia aplicable al repositorio. |

## Configuración e instrucciones

### `instructions/`

Espacio reservado para instrucciones compartidas. Actualmente contiene un `README.md` vacío, por lo que todavía no define reglas adicionales.

### `copilot/managed-settings.json`

Define la configuración administrada de Copilot, incluidos marketplaces, plugins, servidores MCP autorizados o denegados y políticas de sandbox. No debe contener secretos.

### `.github/copilot-instructions.md`

Establece las instrucciones de Copilot aplicables al repositorio, especialmente los criterios de revisión de código, seguridad, pruebas y documentación.

## Automatización y gobierno

### `.github/workflows/`

| Workflow | Responsabilidad |
| --- | --- |
| `validate-agent-plugins.yml` | Valida manifiestos, esquemas, rutas y catálogos de plugins. |
| `skill-security-scan.yml` | Analiza cambios de skills en pull requests. |
| `agent-security-scan.yml` | Ejecuta el análisis de seguridad de agentes. |
| `deploy-website.yml` | Publica el catálogo; se menciona solo por su relación con el ciclo de publicación. |

### `.github/scripts/`

- `validate_agent_plugins.py`: implementa la validación de plugins y manifiestos.
- `skillspector_scan.py`: coordina el análisis de seguridad de skills.
- `update_skill_scores.py`: actualiza los resultados y puntuaciones de seguridad.

### Plantillas de colaboración

- `.github/ISSUE_TEMPLATE/`: formularios para registrar incidencias y solicitudes.
- `.github/pull_request_template.md`: estructura esperada para las descripciones de pull request.

## Recursos compartidos

### `assets/`

Almacena imágenes y diagramas reutilizados por la documentación, como el flujo de actualización de recursos y el proceso de despliegue.

Los activos exclusivos de una skill o plugin deben mantenerse dentro de su propia carpeta; `assets/` se reserva para recursos compartidos a nivel de repositorio.

## Relación entre los componentes

```text
Agente ejecutable  -> .github/agents/ o .codex/agents/
Documentación      -> docs/agents/<agente>/

Skill independiente -> skills/<skill>/
Skill distribuible  -> plugins/<plugin>/skills/<skill>/
Documentación       -> docs/skills/<skill>/

Plugin              -> plugins/<plugin>/plugin.json
Servidor MCP        -> plugins/<plugin>/mcp.json
Distribución        -> .github/plugin/ o .agents/plugins/
Validación          -> .github/workflows/ + .github/scripts/
Configuración       -> copilot/ y extensiones com.<proveedor>/
```

## Contenido fuera de alcance

Este documento omite intencionadamente:

- `website/`: implementación y datos del portal web.
- `specs/`: especificaciones funcionales y técnicas del portal.
- `.git/`: metadatos internos de Git.
- `.venv/`: entorno virtual local de Python.
- `__pycache__/`: archivos temporales generados por Python.