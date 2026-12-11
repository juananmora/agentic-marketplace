# 02. Requisitos funcionales

```mermaid
flowchart TD
  A["Usuario"] --> B["Navegar catálogo"]
  B --> C["Filtrar recursos"]
  B --> D["Abrir detalle"]
  B --> E["Consultar documentación"]
```

## 1. Requisitos de inventario y descubrimiento

### 1.1 Descubrimiento de agentes

El sistema debe descubrir automáticamente:

- Agentes Copilot definidos en `agents/*.agent.md`.
- Agentes Codex definidos en `.codex/agents/*.toml`.

Debe identificar:

- Identificador único del recurso.
- Título visible.
- Descripción resumida.
- Entorno de ejecución (`Copilot`, `Codex` o ambos).
- Ruta de origen.
- Última fecha de modificación.
- Metadata de gobierno, si existe.
- Estado de validación y evaluación de seguridad, si existe.

### 1.2 Descubrimiento de skills

El sistema debe descubrir skills desde:

- `skills/**/SKILL.md`
- `plugins/**/skills/**/SKILL.md`

Debe identificar:

- Nombre de la skill.
- Ruta del directorio.
- Archivo `SKILL.md` principal.
- Recursos asociados.
- Documentación opcional.
- Score de catálogo, score de riesgo, severidad y hallazgos de seguridad, si están disponibles.

### 1.3 Descubrimiento de plugins

El sistema debe descubrir plugins desde directorios con `plugin.json`.

Debe identificar:

- Nombre del plugin.
- Versión.
- Descripción.
- Ruta del directorio.
- Skills incluidas.
- Extensiones de cliente.
- MCP asociado.
- Estado de validación.
- Resumen de controles, vulnerabilidades y hallazgos.

### 1.4 Descubrimiento de servidores MCP

El sistema debe descubrir MCP declarados en `mcp.json` dentro de plugins.

Debe identificar:

- Nombre del servidor.
- Tipo de transporte.
- URL o comando.
- Estado de validación y seguridad.
- Relación con el plugin padre.

## 2. Requisitos de navegación

### 2.1 Requisitos de navegación por opción

El usuario debe poder navegar por el portal mediante un menú claro y rutas consistentes. Cada opción del menú debe mostrar siempre una intención de navegación explícita y un resultado comprensible:

- Inicio: debe mostrar una vista resumida del catálogo, los recursos más relevantes y enlaces rápidos a agentes, skills, plugins y MCP.
- Agentes: debe mostrar una lista de agentes con búsqueda, filtros y acceso a la ficha de detalle.
- Skills: debe mostrar una lista de skills con contexto de origen, seguridad y relación con plugins o agentes.
- Plugins: debe mostrar los plugins disponibles con estado de validación, versión y recursos relacionados.
- MCP: debe mostrar los servidores MCP y su relación con los plugins que los exponen.
- SDLC y gobierno: debe mostrar la matriz de capacidades, fases y arquitecturas para orientar la clasificación del recurso.
- Issues: debe mostrar el estado de incidencias del repositorio y permitir filtrar por estado y responsable.

En toda navegación, el sistema debe indicar claramente dónde se encuentra el usuario mediante un breadcrumb o indicador de contexto.

### 2.2 Página principal

La landing debe:

- Mostrar un resumen del catálogo y del propósito del repositorio.
- Destacar recursos más relevantes o recientemente actualizados.
- Linkar a secciones de agentes, skills, plugins, MCP, SDLC y documentación.
- Mostrar mensajes de estado si faltan datos o si la generación no ha terminado.

### 2.3 Listado de agentes

Debe existir una vista de listado con:

- Búsqueda por texto.
- Filtros por arquitectura, fase SDLC, entorno, owner y estado.
- Tarjetas con título, descripción, entorno, versión, owner, fecha actualizada y estado de validación o seguridad.
- Enlace a detalle completo del agente.

### 2.4 Listado de skills

Debe existir una vista con:

- Búsqueda por texto.
- Filtros por plugin, seguridad y categoría.
- Tarjetas con nombre, descripción, plugin asociado, `catalogScore`, `riskScore` y severidad.
- Enlace a detalle de skill.

### 2.5 Listado de plugins

Debe existir una vista con:

- Búsqueda por texto.
- Filtros por validación, tipo de extensión y presencia de MCP.
- Tarjetas con nombre, versión, descripción, estado y resumen de hallazgos.
- Enlace a detalle del plugin.

### 2.6 Listado de MCP

Debe existir una vista con:

- Búsqueda por nombre o transporte.
- Filtros por plugin padre o seguridad.
- Tarjetas con transporte, URL/command y estado.

## 3. Requisitos de detalle de recurso

### 3.1 Plantilla de detalle común

Cada recurso debe disponer de una página de detalle con:

- Título del recurso.
- Descripción.
- Tipo de recurso.
- Versión.
- Entornos soportados.
- Owner y estado de validación.
- Score de catálogo, score de riesgo, severidad y fecha del último análisis cuando estén disponibles.
- Fecha de última actualización.
- Enlaces a documentación, especificación y ejemplos, si existen.
- Enlaces a recursos relacionados.

### 3.2 Detalle de agente

Debe mostrar:

- Origen del agente (`Copilot` o `Codex`).
- Ruta del archivo fuente.
- Documentación y especificación asociadas.
- Recursos relacionados con el mismo identificador o arquitectura.
- Modelos, herramientas, handoffs y servidores MCP si existen.
- Evaluación de seguridad, vulnerabilidades y procedencia del resultado, si existe.

### 3.3 Detalle de skill

Debe mostrar:

- Origen de la skill (raíz o plugin).
- Ruta del directorio y archivo principal.
- Archivos asociados y activos.
- Documentación y referencias.
- Score de catálogo, score de riesgo, severidad y desglose de hallazgos.
- Scanner, versión o categoría del análisis y fecha del último escaneo.
- Relación con el plugin o repositorio que la contiene.

### 3.4 Detalle de plugin

Debe mostrar:

- Manifesto del plugin y versión.
- Skills contenidas.
- Servidores MCP asociados.
- Extensiones de cliente.
- Resultado de validación.
- Controles ejecutados, vulnerabilidades y hallazgos agregados de sus componentes.
- Estado de marketplace, si aplica.

### 3.5 Detalle de MCP

Debe mostrar:

- Tipo de transporte.
- Endpoint o comando.
- Relación con el plugin.
- Validación y seguridad.
- Recomendaciones de uso.

## 4. Requisitos de documentación y ejemplos

El portal debe admitir documentación separada por recurso:

- `README.md`
- `specification.md`
- `examples.md`

Si un recurso carece de alguno de estos archivos, la UI debe indicar claramente que esa sección está pendiente.

## 5. Requisitos de carga de nuevos recursos

Cuando se añada un nuevo recurso al repositorio:

- Debe detectarse automáticamente al ejecutar el generador de datos.
- Debe añadirse al inventario sin intervención manual.
- Debe mostrarse en el listado y, si tiene metadatos, en detalle.
- Si el recurso no tiene metadata gobernanza, debe mostrarse como pendiente o con valores por defecto.

## 6. Requisitos de versionado y gobierno

- Toda entrada de recurso debe declarar una versión Semantic Versioning válida o heredar una versión por defecto marcada explícitamente como estimada.
- Debe existir un campo de owner, arquitectura, fase SDLC, audiencia y estado de validación.
- La ficha debe mostrar el estado de gobierno del recurso.
- La fecha de actualización funcional debe derivarse del último cambio del recurso o su documentación; la fecha de escaneo debe conservarse por separado y no debe alterar por sí sola la fecha funcional.

## 7. Requisitos de búsqueda y filtrado

La búsqueda debe ser compatible con:

- Texto libre.
- Filtros combinados.
- Búsquedas por arquitectura, entorno, owner, validación y seguridad.
- Relevancia básica por coincidencia de nombre y descripción.
