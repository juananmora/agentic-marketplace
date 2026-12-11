# EP-06 · Issues y contribución

## Objetivo

Dar seguimiento al catálogo y canalizar propuestas mediante GitHub sin almacenar secretos en el portal.

**Outcome:** Product Owner y contribuidores consultan, priorizan y proponen trabajo mediante un flujo trazable.  
**Prioridad:** Must.  
**Entrega:** MVP e Incremento 2.  
**Dependencias:** EP-01 y EP-07.

**Hipótesis de valor:** si mantenimiento y contribución convergen en GitHub con formularios y snapshots fiables, el producto podrá priorizar trabajo sin duplicar herramientas ni datos.  
**Métricas de éxito:** snapshot dentro del SLA acordado; 100 % de items enlazan a GitHub; 0 datos privados no autorizados; 100 % de propuestas con campos obligatorios.  
**Alcance:** consulta y filtrado de issues, sincronización y formulario de contribución.  
**Fuera de alcance:** edición de issues desde el portal y almacenamiento de propuestas.  
**Riesgos:** rate limits, permisos excesivos, snapshots obsoletos y envío accidental de secretos.

## HU-15 · Consultar issues del producto

**Como** Product Owner  
**Quiero** consultar issues desde el portal  
**Para** priorizar mantenimiento y evolución del catálogo.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Bloqueada por SP-02.
- Valor de negocio: Alto.
- Estimación inicial: 5 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: SP-02.
- Trazabilidad: CU-06; CA-13; CP-10; [Requisitos funcionales, sección 2.1](../../02-requisitos-funcionales.md); [Secciones y formularios, sección 8](../../09-secciones-y-formularios-de-la-web.md).

Criterios de aceptación:

1. La vista muestra totales y los campos de issue definidos en la especificación.
2. Búsqueda y filtros por estado, etiqueta, responsable y milestone pueden combinarse.
3. Cada elemento abre el issue original en GitHub.
4. Cuando la sincronización falla, se comunica la antigüedad o indisponibilidad del snapshot.

**Pruebas:** CP-10; snapshot disponible, antiguo y fallido; filtros combinados; enlaces; permisos.  
**Fuera de alcance:** modificar estado, etiquetas o asignación desde el portal.  
**DoD específico:** contrato de snapshot validado; filtros automatizados; fecha de sincronización visible; Product Owner acepta los campos y estados de error.

## HU-16 · Sincronizar cambios de issues

**Como** Product Owner  
**Quiero** que los cambios de issues se reflejen automáticamente  
**Para** evitar tomar decisiones con información obsoleta.

- Prioridad: Should.
- Entrega: Incremento 2.
- Estado: Bloqueada por SP-02.
- Valor de negocio: Alto.
- Estimación inicial: 5 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-15, SP-02 y EN-03.
- Trazabilidad: CU-06; CA-13; CP-10; [Workflows de GitHub Actions, sección 2.6](../../06-workflows-github-actions.md).

Criterios de aceptación:

1. Crear, editar o cerrar un issue provoca la actualización del snapshot por un evento explícito.
2. Existe una ejecución manual para recuperar sincronizaciones fallidas.
3. El portal publica el nuevo snapshot solo tras validarlo y construirlo correctamente.
4. La autenticación usa permisos mínimos y no publica datos no autorizados de repositorios privados.

**Pruebas:** CP-10 completo; eventos crear-editar-cerrar; ejecución manual; fallo API; autorización y rate limit.  
**Fuera de alcance:** sincronización bidireccional portal-GitHub.  
**DoD específico:** eventos y recuperación manual demostrados; permisos revisados; datos privados filtrados; SLA de actualización medido y aceptado.

## HU-17 · Proponer un recurso de forma guiada

**Como** contribuidor  
**Quiero** una propuesta guiada  
**Para** aportar un recurso con la información necesaria desde el inicio.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Refinamiento.
- Valor de negocio: Alto.
- Estimación inicial: 3 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: EN-05.
- Trazabilidad: CU-08; CA-06, CA-10; CP-01, CP-09; [Secciones y formularios, sección 12](../../09-secciones-y-formularios-de-la-web.md).

Criterios de aceptación:

1. El CTA abre un GitHub Issue Form con todos los campos obligatorios definidos.
2. El formulario exige confirmar que la propuesta no contiene secretos ni credenciales.
3. El portal no almacena localmente el contenido introducido en el formulario.
4. La issue permite enlazar el cambio o pull request posterior y conservar trazabilidad.

**Pruebas:** envío válido e incompleto; confirmación de secretos; enlaces hacia issue y PR; accesibilidad del formulario.  
**Fuera de alcance:** aprobar automáticamente una contribución o crear el recurso desde el formulario.  
**DoD específico:** Issue Form desplegado y validado; campos y textos aceptados por Product Owner y Seguridad; guía de contribución enlazada; trazabilidad a PR demostrada.

## Criterio de cierre de la épica

- Los issues visibles respetan permisos y vigencia de datos.
- Una contribución puede seguirse desde propuesta hasta cambio sin copiar secretos al portal.
- HU-15 y HU-17 están hechas para MVP; HU-16 está hecha para cerrar la épica completa.
- Product Owner acepta la gestión integrada con GitHub.
