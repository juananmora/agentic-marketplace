# EP-03 · Detalle y documentación

## Objetivo

Permitir que el usuario evalúe el uso, origen, relaciones y documentación de cada recurso.

**Outcome:** todas las fichas presentan una estructura consistente y señalan información ausente.  
**Prioridad:** Must.  
**Entrega:** MVP e Incremento 2.  
**Dependencias:** EP-01 y EP-04.

**Hipótesis de valor:** si cada ficha combina identidad, composición, documentación y evidencia, el usuario podrá decidir la aplicabilidad de un recurso sin inspeccionar manualmente el repositorio.  
**Métricas de éxito:** 100 % de tipos con plantilla de detalle; 100 % de campos ausentes señalados; 0 enlaces internos rotos; documentación accesible por teclado.  
**Alcance:** ficha común, documentación renderizada y composición específica por tipo.  
**Fuera de alcance:** editor de documentación y ejecución del recurso.  
**Riesgos:** Markdown inseguro, enlaces obsoletos, campos heterogéneos y exposición de comandos o endpoints.

## HU-07 · Evaluar una ficha consistente

**Como** usuario técnico  
**Quiero** una ficha consistente para cada recurso  
**Para** decidir si resulta aplicable a mi necesidad.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Refinamiento.
- Valor de negocio: Alto.
- Estimación inicial: 5 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-02, HU-03 y HU-10.
- Trazabilidad: CU-02 a CU-05; CA-05, CA-08; CP-01 a CP-03, CP-07; [Requisitos funcionales, sección 3](../../02-requisitos-funcionales.md); [Modelo de datos, sección 9](../../03-modelo-de-datos-y-contenido.md); [Secciones y formularios, sección 10](../../09-secciones-y-formularios-de-la-web.md).

Criterios de aceptación:

1. La ficha muestra identidad, versión, owner, entorno, gobierno, fechas, validación, seguridad, origen y relaciones aplicables.
2. Los valores ausentes se etiquetan como pendientes o no evaluados, nunca como resultados positivos.
3. Los enlaces internos, al repositorio y a documentación válida son operables.
4. El orden visual y los encabezados son consistentes entre tipos sin ocultar sus campos específicos.

**Pruebas:** CP-01 a CP-03 y CP-07; UI por tipo; enlaces; accesibilidad semántica; campos ausentes.  
**Fuera de alcance:** editar metadata desde la ficha.  
**DoD específico:** cuatro plantillas de detalle aceptadas; estados pendiente y no evaluado demostrados; enlaces verificados; contraste y jerarquía superan la revisión de accesibilidad.

## HU-08 · Consultar documentación y ejemplos

**Como** usuario  
**Quiero** consultar README, especificación y ejemplos  
**Para** comprender cómo utilizar el recurso.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Refinamiento.
- Valor de negocio: Alto.
- Estimación inicial: 3 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-07.
- Trazabilidad: CU-02, CU-03; CA-05; CP-02; [Requisitos funcionales, sección 4](../../02-requisitos-funcionales.md); [Secciones y formularios, sección 11](../../09-secciones-y-formularios-de-la-web.md).

Criterios de aceptación:

1. El Markdown permitido se renderiza con una jerarquía de encabezados y enlaces navegables.
2. Cada documento disponible se puede abrir desde la ficha sin exponer rutas inválidas.
3. La ausencia de un documento se muestra como pendiente y no elimina las demás secciones.
4. El contenido no confiable se sanea antes de representarse.

**Pruebas:** CP-02; renderizado Markdown; enlaces y encabezados; payloads HTML inseguros; documento ausente.  
**Fuera de alcance:** edición WYSIWYG y previsualización de cambios no publicados.  
**DoD específico:** lista de Markdown permitido documentada; pruebas de saneamiento pasan; documentos y ausencias se navegan con teclado; no hay ejecución de scripts embebidos.

## HU-09 · Comprender la composición técnica

**Como** usuario de plataforma  
**Quiero** ver la composición específica de cada tipo de recurso  
**Para** anticipar sus dependencias e integración.

- Prioridad: Should.
- Entrega: Incremento 2.
- Estado: Borrador.
- Valor de negocio: Medio.
- Estimación inicial: 5 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-02 y HU-07.
- Trazabilidad: CU-02 a CU-05; CA-05, CA-06; CP-03; [Requisitos funcionales, secciones 3.2 a 3.5](../../02-requisitos-funcionales.md).

Criterios de aceptación:

1. Un agente muestra tools, handoffs y MCP relacionados.
2. Una skill muestra archivos, origen y recursos asociados.
3. Un plugin muestra manifest, skills, MCP y extensiones declaradas.
4. Un MCP muestra transporte, endpoint o comando permitido y plugin padre; cualquier dato sensible queda redactado.

**Pruebas:** CP-03; integración de relaciones por tipo; referencias ausentes; redacción de endpoint y comando.  
**Fuera de alcance:** invocar tools, MCP o extensiones desde el portal.  
**DoD específico:** composición validada para los cuatro tipos; relaciones navegan a IDs existentes; datos sensibles quedan redactados; DT-03 está resuelta o mitigada.

## Criterio de cierre de la épica

- Todos los tipos muestran ficha, documentación y composición sin perder accesibilidad.
- Las ausencias y errores de contenido quedan explícitos y no bloquean información válida.
- HU-07 y HU-08 están hechas para MVP; HU-09 está hecha para cerrar la épica completa.
- El Product Owner acepta la decisión de aplicabilidad con fixtures representativos.
