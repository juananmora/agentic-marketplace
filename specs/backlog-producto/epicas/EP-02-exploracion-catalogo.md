# EP-02 · Exploración del catálogo

## Objetivo

Facilitar navegación, búsqueda y filtrado por tipo de recurso sin perder el contexto del usuario.

**Outcome:** el usuario localiza recursos relevantes y puede continuar hacia su detalle.  
**Prioridad:** Must.  
**Entrega:** MVP.  
**Dependencias:** EP-01.

**Hipótesis de valor:** si el catálogo ofrece rutas claras y filtros persistentes, los usuarios localizarán recursos adecuados con menos navegación y sin conocer la estructura del repositorio.  
**Métricas de éxito:** 100 % de secciones principales accesibles desde la home; recorrido home-detalle en un máximo de tres interacciones; 0 pérdidas de filtros al regresar; navegación por teclado completa.  
**Alcance:** home, catálogos por tipo, tarjetas, navegación contextual, búsqueda, filtros y ordenación.  
**Fuera de alcance:** búsqueda global entre tipos y recomendaciones personalizadas.  
**Riesgos:** taxonomías inconsistentes, filtros sin resultados, degradación móvil y pérdida de estado.

## HU-04 · Orientarse desde la home

**Como** usuario del portal  
**Quiero** una home resumida por categorías  
**Para** elegir rápidamente qué catálogo explorar.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Refinamiento.
- Valor de negocio: Alto.
- Estimación inicial: 3 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-01.
- Trazabilidad: CU-01; CA-03; CP-04; [Requisitos funcionales, sección 2.2](../../02-requisitos-funcionales.md); [Secciones y formularios, sección 3](../../09-secciones-y-formularios-de-la-web.md).

Criterios de aceptación:

1. La home muestra propósito, totales y accesos a agentes, skills, plugins, MCP, SDLC y documentación.
2. Cada total coincide con los datos generados y conduce al catálogo correspondiente.
3. Si una fuente no está disponible, se muestra un estado informativo sin inventar un total.
4. La navegación principal es operable con teclado y en viewport móvil.

**Pruebas:** CP-04; UI de totales y enlaces; accesibilidad por teclado; visual responsive.  
**Fuera de alcance:** destacados o recomendaciones sin reglas aprobadas.  
**DoD específico:** totales contrastados con fixtures; enlaces principales verificados; estados de carga, vacío y error demostrados; revisión móvil y de teclado aceptada.

## HU-05 · Explorar catálogos separados

**Como** usuario  
**Quiero** catálogos separados por tipo de recurso  
**Para** entender el contexto de lo que estoy explorando.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Refinamiento.
- Valor de negocio: Alto.
- Estimación inicial: 5 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-04.
- Trazabilidad: CU-01 a CU-05; CA-03, CA-05; [Requisitos funcionales, sección 2](../../02-requisitos-funcionales.md); [Experiencia de usuario, secciones 3 a 5](../../04-experiencia-de-usuario-y-diseno.md); [Secciones y formularios, secciones 4 a 7](../../09-secciones-y-formularios-de-la-web.md).

Criterios de aceptación:

1. Cada catálogo contiene únicamente recursos de su tipo y muestra un contador consistente.
2. Las tarjetas presentan los campos obligatorios definidos para el tipo y un acceso inequívoco al detalle.
3. Un catálogo sin resultados muestra un estado vacío útil, no una pantalla rota.
4. El breadcrumb permite regresar al catálogo y conserva el contexto disponible.

**Pruebas:** UI para los cuatro catálogos; navegación con breadcrumb; estados vacío y error; responsive.  
**Fuera de alcance:** comparación entre recursos de tipos diferentes.  
**DoD específico:** cada tipo dispone de listado probado; tarjetas cumplen su contrato; navegación contextual conserva el origen; no existen errores críticos de accesibilidad.

## HU-06 · Buscar, filtrar y ordenar

**Como** usuario  
**Quiero** combinar búsqueda, filtros y ordenación  
**Para** reducir el catálogo a resultados relevantes.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Refinamiento.
- Valor de negocio: Alto.
- Estimación inicial: 5 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-05 y EN-04.
- Trazabilidad: CU-02 a CU-05; CA-04; CP-01, CP-02, CP-05; [Requisitos funcionales, sección 7](../../02-requisitos-funcionales.md); [Experiencia de usuario, secciones 3, 7 y 8](../../04-experiencia-de-usuario-y-diseno.md); [Secciones y formularios, secciones 4 a 8](../../09-secciones-y-formularios-de-la-web.md).

Criterios de aceptación:

1. Los filtros definidos por catálogo se pueden combinar y actualizar resultados sin recarga completa.
2. La búsqueda prioriza coincidencias en nombre y descripción y comunica cero resultados.
3. El orden seleccionado y los filtros permanecen al entrar en una ficha y volver.
4. Todos los controles tienen nombre accesible, foco visible y uso correcto en móvil y teclado.

**Pruebas:** CP-01, CP-02 y CP-05; combinatoria de filtros; búsqueda sin resultados; persistencia de estado; accesibilidad de controles.  
**Fuera de alcance:** búsqueda semántica, tolerancia fonética y preferencias entre sesiones.  
**DoD específico:** filtros documentados por catálogo; combinaciones críticas automatizadas; URL o estado de navegación reproducible; rendimiento cumple el objetivo acordado.

## Criterio de cierre de la épica

- Los recorridos home-catálogo-detalle-regreso funcionan para los cuatro tipos.
- Búsqueda y filtros cumplen CP-01, CP-02 y CP-05.
- HU-04 a HU-06 cumplen su DoD y el Product Owner acepta el recorrido principal.
- Las métricas de navegación y accesibilidad disponen de evidencia.
