# 10. Casos de uso

## 1. Diagrama UML de casos de uso

```mermaid
flowchart LR
  USER["Usuario del portal"]
  TECH["Desarrollador / Arquitecto"]
  OWNER["Responsable de producto"]
  CONTRIBUTOR["Contribuidor"]

  subgraph HUB["SDLC Engineering AI"]
    direction TB
    CU01(["CU-01 Explorar catálogo"])
    CU02(["CU-02 Buscar agente"])
    CU03(["CU-03 Consultar skill y seguridad"])
    CU04(["CU-04 Revisar plugin"])
    CU05(["CU-05 Consultar MCP"])
    CU06(["CU-06 Consultar issues"])
    CU07(["CU-07 Analizar cobertura SDLC"])
    CU08(["CU-08 Contribuir recurso"])
  end

  USER --- CU01
  USER --- CU03
  USER --- CU04
  USER --- CU05
  TECH --- CU02
  TECH --- CU07
  OWNER --- CU06
  CONTRIBUTOR --- CU08
```

El rectángulo representa el límite del sistema; los actores quedan fuera y cada óvalo identifica un caso de uso desarrollado en las secciones siguientes.

## 2. Objetivo

Esta sección describe los escenarios principales de uso del portal, desde la exploración inicial hasta la contribución de nuevos recursos y la revisión de estado.

## 3. Casos de uso principales

### CU-01: Explorar el catálogo desde la home

**Actor:** usuario del portal

**Objetivo:** entender qué recursos existen y entrar rápidamente a la sección adecuada.

**Flujo principal:**

1. El usuario accede a la home.
2. Visualiza estadísticas generales y enlaces rápidos.
3. Selecciona una categoría: agentes, skills, plugins o MCP.
4. El sistema le muestra la vista correspondiente.

**Resultado esperado:** el usuario comprende el alcance del catálogo y accede a la información deseada con poco esfuerzo.

### CU-02: Buscar un agente concreto

**Actor:** desarrollador o arquitecto

**Objetivo:** localizar un agente por nombre, entorno o categoría.

**Flujo principal:**

1. El usuario entra en la sección de agentes.
2. Usa búsqueda o filtros por entorno.
3. Selecciona una tarjeta de agente.
4. Visualiza la ficha de detalle con contexto, documentación y estado.

**Resultado esperado:** el usuario encuentra el agente adecuado para su necesidad.

### CU-03: Consultar una skill y su seguridad

**Actor:** usuario técnico

**Objetivo:** revisar una skill, su origen y su estado de seguridad.

**Flujo principal:**

1. El usuario entra en la página de skills.
2. Filtra o busca una skill concreta.
3. Accede a su detalle.
4. Consulta su origen, documentación y evaluación de seguridad.

**Resultado esperado:** el usuario comprende si la skill es aplicable y si presenta riesgos.

### CU-04: Revisar un plugin y sus recursos asociados

**Actor:** usuario de plataforma o equipo de producto

**Objetivo:** entender qué aporta un plugin, qué skills incluye y qué validaciones ha pasado.

**Flujo principal:**

1. El usuario entra en la sección de plugins.
2. Selecciona un plugin concreto.
3. Consulta su descripción, versión, skills incluidas y estado de validación.
4. Accede a MCP o recursos relacionados si aplica.

**Resultado esperado:** el usuario comprende el valor del plugin y su grado de madurez.

### CU-05: Consultar servidores MCP

**Actor:** usuario técnico

**Objetivo:** identificar qué servidores MCP existen y cómo están relacionados con los plugins.

**Flujo principal:**

1. El usuario entra en la sección MCP.
2. Visualiza listado con tipo de transporte y plugin asociado.
3. Accede al origen o detalle si está disponible.

**Resultado esperado:** el usuario puede identificar rápidamente el servidor MCP adecuado para su contexto.

### CU-06: Consultar issues y estado del catálogo

**Actor:** responsable de producto o mantenimiento

**Objetivo:** revisar incidencias abiertas, cerradas y filtros relevantes.

**Flujo principal:**

1. El usuario accede a la página de Issues.
2. Filtra por estado, etiqueta, responsable o milestone.
3. Selecciona una issue para abrirla en GitHub.

**Resultado esperado:** el usuario puede seguir el estado del catálogo y priorizar tareas.

### CU-07: Analizar cobertura SDLC de los agentes

**Actor:** arquitecto o líder técnico

**Objetivo:** comprobar qué agentes cubren cada arquitectura y fase SDLC.

**Flujo principal:**

1. El usuario entra en la matriz SDLC.
2. Aplica filtros por arquitectura, fase, nivel o entorno.
3. Revisa los gaps y la cobertura.
4. Exporta resultados si lo necesita.

**Resultado esperado:** el usuario obtiene una visión clara de la cobertura y de los puntos pendientes.

### CU-08: Contribuir un nuevo recurso

**Actor:** contribuidor del repositorio

**Objetivo:** proponer un nuevo agente, skill, plugin o MCP.

**Flujo principal:**

1. El usuario accede a la CTA de contribución.
2. Selecciona el tipo de recurso que quiere aportar.
3. Revisa las instrucciones y los campos requeridos.
4. Abre la propuesta o issue correspondiente.
5. El equipo valida el contenido y el portal lo incorpora tras la revisión.

**Resultado esperado:** el recurso pasa por un proceso claro de incorporación y validación.

## 4. Casos de uso alternativos

- El usuario entra directamente desde un enlace de detalle a una documentación asociada.
- El usuario utiliza la búsqueda global para encontrar un recurso sin navegar por el menú.
- El usuario necesita comparar dos arquitecturas en la matriz SDLC.
- El usuario encuentra un recurso con estado de validación pendiente y lo usa como señal de revisión.

## 5. Requisitos derivados de los casos de uso

- El portal debe permitir navegación rápida entre vistas.
- Todas las vistas deben ofrecer contexto claro y feedback cuando no haya resultados.
- Las fichas deben incluir suficiente información para tomar una decisión.
- La contribución debe ser guiada y alineada con el proceso de validación del repositorio.
