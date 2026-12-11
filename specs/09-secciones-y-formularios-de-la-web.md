# 09. Secciones de la web, formularios y campos requeridos

## 1. Objetivo de esta sección

Esta especificación recoge todas las secciones visibles actualmente en la web y define los requisitos de contenido, formularios y campos que debe cumplir cada una. El objetivo es asegurar que la experiencia del portal sea completa, consistente y alineada con el catálogo real del repositorio.

## 2. Secciones obligatorias de la web

El portal debe incluir, como mínimo, las siguientes secciones:

```mermaid
flowchart TD
  A["Inicio"] --> B["Agentes"]
  A --> C["Skills"]
  A --> D["Plugins"]
  A --> E["MCP"]
  A --> F["Issues"]
  A --> G["SDLC"]
  B --> H["Detalle de agente"]
  C --> I["Detalle de skill"]
  D --> J["Detalle de plugin"]
  E --> K["Detalle de MCP"]
  F --> L["Detalle de issue"]
  G --> M["Comparación y exportación"]
```

- Inicio o landing.
- Catálogo de agentes.
- Catálogo de skills.
- Catálogo de plugins.
- Catálogo de servidores MCP.
- Página de Issues.
- Página de matriz SDLC y gobierno.
- Páginas de detalle de recurso.
- Páginas de documentación asociada a agentes y skills.

## 3. Requisitos de la página de inicio

### 3.1 Propósito

La página de inicio debe presentar una visión general del portal y permitir al usuario entrar rápidamente a las secciones principales.

### 3.2 Secciones que debe incluir

- Hero principal con título y descripción del catálogo.
- Estadísticas de recursos disponibles: agentes, plugins, skills y MCPs.
- Bloque de exploración rápida con enlaces a cada catálogo.
- Bloque de recomendaciones o recursos destacados, si está disponible.
- CTA o enlace de contribución para incentivar la incorporación de nuevos recursos.

### 3.3 Campos y elementos requeridos

- Título del portal.
- Descripción de valor del catálogo.
- Número total por tipo de recurso.
- Enlaces a cada catálogo principal.
- Texto explicativo de cada opción.
- Imágenes o ilustraciones de apoyo, si aplica.

## 4. Requisitos del catálogo de agentes

### 4.1 Propósito

La web debe permitir al usuario descubrir agentes por nombre, entorno y estado de actualización.

### 4.2 Secciones que debe incluir

- Encabezado de sección con descripción.
- Contador de resultados.
- Bloque de filtros y ordenación.
- Listado de tarjetas de agentes.
- CTA de contribución.

### 4.3 Campos requeridos en cada tarjeta

- Nombre del agente.
- Descripción breve.
- Entorno de ejecución (`Copilot`, `Codex` o ambos).
- Propietario o responsable, si está disponible.
- Versión o estado de publicación.
- Fecha de última actualización.
- Acceso a detalle del agente.

### 4.4 Campos de filtro requeridos

- Búsqueda por texto.
- Entorno.
- Arquitectura.
- Fase SDLC.
- Owner.
- Estado de validación o seguridad.
- Ordenación por nombre o actualización reciente.

## 5. Requisitos del catálogo de skills

### 5.1 Propósito

La web debe permitir detectar skills reutilizables, entender su origen y comprobar su estado de seguridad.

### 5.2 Secciones que debe incluir

- Encabezado de sección.
- Contador de resultados.
- Bloque de filtros y ordenación.
- Listado de skills.
- CTA de contribución.

### 5.3 Campos requeridos en cada tarjeta

- Nombre de la skill.
- Descripción breve.
- Origen de la skill (raíz o plugin).
- Relación con plugin o recurso contenedor.
- Estado de seguridad o riesgo, si aplica.
- Score de catálogo y score de riesgo, diferenciados visual y textualmente.
- Número de hallazgos y severidad máxima, si aplica.
- Fecha de actualización, si aplica.
- Acceso a detalle.

### 5.4 Campos de filtro requeridos

- Búsqueda por texto.
- Plugin o recurso contenedor.
- Categoría.
- Severidad o estado de seguridad.
- Ordenación por nombre o actualización reciente.

## 6. Requisitos del catálogo de plugins

### 6.1 Propósito

La web debe permitir ver plugins, entender cómo se instalan y comprender qué capacidades incluyen.

### 6.2 Secciones que debe incluir

- Encabezado de sección.
- Bloque de acceso o instalación del marketplace.
- Contador de resultados.
- Bloque de filtros y ordenación.
- Listado de plugins.
- CTA de contribución.

### 6.3 Campos requeridos en cada tarjeta

- Nombre del plugin.
- Descripción breve.
- Versión.
- Estado de validación.
- Resumen de controles y hallazgos de seguridad.
- Skills incluidas.
- Relación con MCP, si aplica.
- Enlace a detalle.

### 6.4 Campos de filtro requeridos

- Búsqueda por texto.
- Etiqueta o categoría.
- Estado de validación.
- Tipo de extensión.
- Presencia de MCP.
- Ordenación por nombre o actualización reciente.

## 7. Requisitos del catálogo de servidores MCP

### 7.1 Propósito

La web debe permitir identificar qué servidores MCP existen, para qué plugin están asociados y qué tipo de transporte usan.

### 7.2 Secciones que debe incluir

- Encabezado de sección.
- Listado de servidores MCP.
- CTA de contribución.

### 7.3 Campos requeridos en cada elemento

- Nombre del servidor.
- Descripción breve.
- Tipo de transporte.
- Plugin asociado.
- Enlace al código fuente o origen.

### 7.4 Campos de filtro requeridos

- Búsqueda por nombre o transporte.
- Plugin padre.
- Estado de validación o seguridad.

## 8. Requisitos de la página de Issues

### 8.1 Propósito

La web debe actuar como vista de seguimiento de incidencias y peticiones del catálogo.

### 8.2 Secciones que debe incluir

- Resumen de issues abiertas, cerradas y totales.
- Acciones rápidas para ver issues en GitHub o crear una nueva issue.
- Bloque de filtros.
- Listado de issues.

### 8.3 Campos requeridos en cada issue

- Número de issue.
- Título.
- Estado (`open` o `closed`).
- Autor.
- Fecha de actualización.
- Etiquetas.
- Responsable o assignees.
- Milestone, si aplica.
- Número de comentarios.
- Enlace externo a la issue.

### 8.4 Formulario o filtros requeridos

- Búsqueda libre por texto.
- Filtro por estado.
- Filtro por etiqueta.
- Filtro por responsable.
- Filtro por milestone.

## 9. Requisitos de la página de matriz SDLC

### 9.1 Propósito

La web debe permitir analizar la cobertura de agentes por arquitectura y fase SDLC.

### 9.2 Secciones que debe incluir

- Resumen de cobertura general.
- Filtros de análisis.
- Matriz de arquitectura × fase.
- Panel transversal de seguridad y calidad.
- Vista de journey por arquitectura.
- Comparador entre arquitecturas.
- Acciones de exportación.

### 9.3 Campos y elementos requeridos

- Número de arquitecturas.
- Número de fases SDLC.
- Número de agentes mapeados.
- Porcentaje de cobertura.
- Filtros por arquitectura, fase, nivel y entorno.
- Opción para ver solo gaps.
- Leyenda visual de cobertura.
- Exportación a CSV y PNG.

### 9.4 Requisitos funcionales

- Los filtros deben recalcular la matriz en tiempo real.
- Los gaps deben marcarse visualmente.
- La comparación entre arquitecturas debe mostrar métricas resumidas.

## 10. Requisitos de las páginas de detalle de recurso

### 10.1 Propósito

Cada recurso debe tener una ficha con información suficiente para comprender su uso, contexto y estado.

### 10.2 Secciones que debe incluir

- Resumen del recurso.
- Información de gobierno y validación.
- Documentación disponible.
- Recursos relacionados.
- Acciones o enlaces de navegación.

### 10.3 Campos requeridos en la ficha

- Nombre.
- Descripción.
- Tipo de recurso.
- Origen o entorno.
- Propietario.
- Versión.
- Estado de validación y seguridad.
- Score de catálogo, score de riesgo, severidad y número de hallazgos cuando exista evaluación.
- Scanner y fecha del último análisis.
- Arquitectura y SDLC.
- Fecha de actualización.
- Enlaces a documentación.
- Enlaces a recursos relacionados.

## 11. Requisitos de las páginas de documentación asociada

### 11.1 Propósito

La web debe ofrecer documentación separada para agentes y skills cuando exista.

### 11.2 Secciones que debe incluir

- Página de inicio de documentación.
- Sección de README.
- Sección de specification.
- Sección de examples.
- Navegación entre secciones.

### 11.3 Campos o contenidos requeridos

- Título del recurso.
- Resumen de la documentación.
- Contenido Markdown renderizado.
- Enlaces a secciones relacionadas.

## 12. Requisitos de formularios y entradas

```mermaid
flowchart TD
  A["Usuario entra a contribución"] --> B["Selecciona tipo de recurso"]
  B --> C["Completa campos de ayuda"]
  C --> D["Envía propuesta"]
  D --> E["Revisión y validación"]
```

### 12.1 Canal de contribución

El portal no debe almacenar directamente propuestas ni credenciales. La contribución debe abrir un GitHub Issue Form o una plantilla equivalente en el repositorio, con campos prerrellenados cuando sea posible. El portal debe incluir:

- Botón o CTA de contribución.
- Enlace externo al repositorio o a creación de issue.
- Campos informativos de ayuda para el usuario.

### 12.2 Campos de ayuda y guía de contribución

- Tipo de recurso a aportar.
- Nombre y descripción breve del recurso.
- Owner o equipo responsable.
- Entornos soportados.
- Arquitectura, fase SDLC y audiencia.
- Ruta o ubicación esperada del recurso.
- Enlace al repositorio.
- Instrucciones de uso y validación.
- Texto explicativo del proceso de contribución.
- Confirmación explícita de que la propuesta no contiene secretos ni credenciales.

Los campos obligatorios deben validarse en el Issue Form. La propuesta debe enlazar al pull request o cambio de contenido posterior, pero no debe permitir que el usuario introduzca secretos, tokens o credenciales.

## 13. Requisitos de contenido mínimo por sección

Cada sección debe cumplir estos requisitos mínimos:

- Tener un título claro.
- Tener una descripción o contexto explicativo.
- Mostrar datos concretos del recurso o del catálogo.
- Permitir navegación o acción posterior.
- Dar feedback cuando no haya resultados.
- Ser accesible y responsive.
