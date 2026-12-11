# Especificación de requisitos — BBVA Copilot Hub

**Versión:** 1.1.0  
**Fecha de revisión:** 2026-08-27  
**Estado:** base funcional y técnica revisada

## Propósito

Este documento define la especificación funcional, técnica, visual y operativa para construir y mantener un portal de recursos de IA para BBVA. El objetivo es permitir descubrir, navegar, validar y publicar agentes, skills, plugins, servidores MCP y documentación relacionada, manteniendo el contenido centralizado en GitHub y generando un catálogo web estático con soporte para Copilot y Codex.

## Alcance del sistema

El sistema debe:

```mermaid
flowchart LR
  A["Repositorio Git"] --> B["Generador de datos"]
  B --> C["Metadata y JSON de catálogo"]
  C --> D["Portal Astro"]
  D --> E["Home"]
  D --> F["Catálogos"]
  D --> G["Detalle de recursos"]
  D --> H["Issues y SDLC"]
```

- Centralizar definiciones de recursos de IA en un repositorio Git.
- Descubrir recursos automáticamente desde estructuras de carpetas y manifiestos.
- Generar un catálogo navegable y un portal de detalle.
- Mostrar información de gobierno, versión, entorno, estado de validación y seguridad.
- Publicar el sitio estáticamente en GitHub Pages.
- Integrar validaciones automáticas mediante GitHub Actions.
- Soportar la evolución incremental de recursos nuevos y cambios de contenido.

## Tipos de recurso soportados

- Agentes de Copilot (`agents/*.agent.md`)
- Agentes de Codex (`.codex/agents/*.toml`)
- Skills (`skills/**/SKILL.md` y `plugins/**/skills/**/SKILL.md`)
- Plugins (`plugins/*/plugin.json`)
- Servidores MCP (`plugins/*/mcp.json`)
- Documentación operativa y técnica de agentes/skills/plugins
- Metadata de gobierno y taxonomía SDLC

## Principios de diseño

- El contenido ejecutable debe vivir en Git como fuente de verdad.
- El portal debe ser generativo: no debe depender de edición manual de páginas estáticas.
- La navegación debe ser consistente entre listados, detalle y documentación.
- La experiencia debe ser usable por desarrolladores, arquitectos, seguridad y equipos de producto.
- Debe existir separación entre contenido portable y contenido específico del cliente.
- Los cambios deben quedar trazados con Git, validaciones automáticas y evidencias públicas.

## Convenciones de la especificación

- Los términos `debe` y `no debe` expresan requisitos obligatorios; `puede` expresa comportamiento opcional.
- Los scores de gobierno, catálogo y riesgo son magnitudes distintas y deben etiquetarse sin ambigüedad.
- La ausencia de un análisis de seguridad se representa como `pending` o `unknown`, nunca como un resultado satisfactorio.
- Los criterios `CA-*` y pruebas `CP-*` de esta especificación proporcionan trazabilidad hacia los casos de uso `CU-*`.

## Imágenes de diagramas

Las versiones PNG para documentos y SVG editables de todos los diagramas se publican en `specs/diagrams/`, junto con un índice que identifica su documento de origen.

## Backlog de producto

El [backlog de producto](backlog-producto/README.md) transforma esta especificación en épicas, historias de usuario, spikes, enablers y deuda técnica priorizados. Incluye convenciones de trabajo, roadmap, diagramas de relación y trazabilidad desde requisitos y casos de uso hasta criterios y pruebas.

## Estructura de documentos de esta especificación

- [01-alcance-y-objetivos.md](01-alcance-y-objetivos.md)
- [02-requisitos-funcionales.md](02-requisitos-funcionales.md)
- [03-modelo-de-datos-y-contenido.md](03-modelo-de-datos-y-contenido.md)
- [04-experiencia-de-usuario-y-diseno.md](04-experiencia-de-usuario-y-diseno.md)
- [05-requisitos-no-funcionales-y-seguridad.md](05-requisitos-no-funcionales-y-seguridad.md)
- [06-workflows-github-actions.md](06-workflows-github-actions.md)
- [07-carga-y-publicacion-de-recursos.md](07-carga-y-publicacion-de-recursos.md)
- [08-criterios-de-aceptacion-y-pruebas.md](08-criterios-de-aceptacion-y-pruebas.md)
- [09-secciones-y-formularios-de-la-web.md](09-secciones-y-formularios-de-la-web.md)
- [10-casos-de-uso.md](10-casos-de-uso.md)
