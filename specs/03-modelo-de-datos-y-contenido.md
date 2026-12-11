# 03. Modelo de datos y contenido

```mermaid
classDiagram
  class Recurso {+id; +type; +name; +description; +sourcePath; +owner; +version; +status }
  class Agente {+agentType; +capabilities; +tools }
  class Skill {+skillFile; +category; +parentPlugin }
  class Plugin {+manifestPath; +includedSkills; +clientExtensions }
  class MCP {+transport; +endpoint; +parentPlugin }
  class EvaluacionSeguridad {+catalogScore; +riskScore; +severity; +findingCount }
  Recurso <|-- Agente
  Recurso <|-- Skill
  Recurso <|-- Plugin
  Recurso <|-- MCP
  Recurso "1" --> "0..1" EvaluacionSeguridad
```

## 1. Modelo conceptual

El sistema debe modelar los siguientes tipos de entidad:

- Recurso
- Agente
- Skill
- Plugin
- Servidor MCP
- Documento
- Metadato de gobierno
- Validación de seguridad
- Taxonomía SDLC

## 2. Entidad Recurso

Campos mínimos:

- `id`: identificador único.
- `type`: tipo de recurso (`agent`, `skill`, `plugin`, `mcp`).
- `name`: nombre visible.
- `description`: descripción breve.
- `sourcePath`: ruta de origen en Git.
- `owner`: responsable o equipo.
- `version`: versión del recurso.
- `environments`: lista de entornos soportados.
- `updatedAt`: fecha de última actualización.
- `status`: estado del recurso (`draft`, `active`, `deprecated`, `experimental`).
- `validationStatus`: estado de validación (`pending`, `passed`, `failed`, `warning`).
- `governanceScore`: puntuación de gobierno de 0 a 100; en el contrato actual se serializa como `score`.

## 3. Entidad Agente

Campos recomendados:

- `agentType`: `copilot` o `codex`.
- `capabilities`: lista de capacidades.
- `tools`: herramientas o integraciones usadas.
- `relatedSkills`: skills asociadas.
- `relatedPlugins`: plugins relacionados.
- `documentationPaths`: rutas de docs asociadas.

## 4. Entidad Skill

Campos recomendados:

- `skillFile`: ruta al archivo `SKILL.md` principal.
- `category`: categoría funcional.
- `parentPlugin`: plugin contenedor, si aplica.
- `dependencies`: dependencias de skill o recursos relacionados.

## 5. Entidad Plugin

Campos recomendados:

- `manifestPath`: ruta a `plugin.json`.
- `mcpPaths`: rutas de servidores MCP asociados.
- `includedSkills`: lista de skills incluidas.
- `clientExtensions`: extensiones de cliente admitidas.
- `validationResults`: resultados de validación.
- `publisher`: organización o equipo.

## 6. Entidad MCP

Campos recomendados:

- `transport`: `stdio`, `sse`, `streamable-http` u otro.
- `endpoint`: URL o comando.
- `parentPlugin`: plugin al que pertenece.
- `securityStatus`: seguridad o riesgo.
- `requiredCapabilities`: capacidades necesarias.

## 7. Entidad Evaluación de seguridad

Campos comunes para agentes, skills, plugins y MCP cuando exista un scanner aplicable:

- `catalogScore`: entero entre 0 y 100; un valor mayor representa mayor confianza para catálogo.
- `riskScore`: entero entre 0 y 100; un valor mayor representa mayor riesgo.
- `severity`: `UNKNOWN`, `LOW`, `MEDIUM`, `HIGH` o `CRITICAL`.
- `validationStatus`: `pending`, `passed`, `failed` o `warning`.
- `findingCount`: número total de hallazgos.
- `findingsBySeverity`: conteo por severidad.
- `findings`: lista de hallazgos con regla, título, severidad, descripción y ruta; no debe contener secretos ni datos sensibles.
- `scanner`: herramienta que produjo el resultado.
- `scannerVersion`: versión o referencia inmutable del scanner.
- `scannedAt`: fecha ISO 8601 del análisis.

`catalogScore` y `riskScore` no son intercambiables ni equivalen al `governanceScore`. La fórmula y los umbrales deben estar versionados junto al scanner. Si no existe evaluación, los scores deben ser `null`, la severidad `UNKNOWN` y el estado `pending`; nunca se debe interpretar la ausencia como resultado seguro.

## 8. Metadatos de gobierno

El sistema debe soportar metadata de gobierno con campos como:

- `architecture`
- `sdlcPhase`
- `transversalCapability`
- `audience`
- `impact`
- `environment`
- `validationLevel`
- `owner`
- `status`

## 9. Campos visibles en la ficha del recurso

Cada ficha debe exponer, como mínimo, los siguientes campos al usuario:

- Nombre del recurso.
- Descripción breve y contexto de uso.
- Tipo de recurso y origen (`Copilot`, `Codex`, `plugin`, `MCP`).
- Propietario o responsable.
- Versión y estado de publicación.
- Entorno o cliente de destino.
- Arquitectura y fase SDLC.
- Impacto o alcance del recurso.
- Estado de validación y seguridad.
- Score de catálogo, score de riesgo, severidad y resumen de vulnerabilidades cuando exista evaluación.
- Fuente y fecha del análisis, diferenciadas de la fecha de actualización funcional.
- Fecha de última actualización.
- Enlaces a documentación, especificación y ejemplos.
- Recursos relacionados.

La información debe presentarse con una jerarquía clara: resumen inicial, detalles técnicos, estado de validación y recursos relacionados.

## 10. Taxonomía SDLC

El sistema debe permitir filtrar recursos por:

- Arquitectura
- Fase SDLC
- Capacidad transversal
- Entorno de despliegue y ejecución

## 11. Fuentes de contenido

El contenido debe obtenerse de:

- Archivos Markdown y TOML del repositorio.
- Manifestos JSON (`plugin.json`, `mcp.json`).
- Datos generados por scripts de transformación.
- Resultados de workflows de validación y seguridad.
- Contratos JSON versionados en `website/data/resource-metadata.json`, `website/data/skill-security.json`, `website/data/plugin-validation.json` y el contrato equivalente para agentes.

## 12. Reglas de normalización

- Los identificadores deben ser estables y legibles.
- Las rutas deben normalizarse a formato Unix.
- Las fechas deben estandarizarse a ISO 8601.
- Los campos vacíos deben tratarse con valores por defecto o estados explícitos.
- La ausencia de metadata debe marcarse como `pending` o `unknown`.
- Los objetos y listas deben ordenarse de forma estable antes de comparar o confirmar cambios automáticos.
- Las marcas temporales de generación o escaneo no deben provocar por sí solas cambios materiales ni commits automáticos.
