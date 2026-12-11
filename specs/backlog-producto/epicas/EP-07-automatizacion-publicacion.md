# EP-07 · Validación y publicación automatizadas

## Objetivo

Garantizar generación, controles, persistencia y despliegues reproducibles.

**Outcome:** solo se publican datos completos y validados, sin commits o ejecuciones redundantes.  
**Prioridad:** Must.  
**Entrega:** MVP e Incremento 2.  
**Dependencias:** EP-01, EN-01 a EN-04.

**Hipótesis de valor:** si cada cambio se valida, persiste y publica mediante etapas idempotentes y trazables, el portal ofrecerá el último estado válido sin intervención manual ni ruido de commits.  
**Métricas de éxito:** 0 publicaciones parciales; 0 commits en ejecuciones sin cambios materiales; 100 % de despliegues trazables; recuperación documentada dentro del objetivo acordado.  
**Alcance:** disparadores, validación, persistencia material, despliegue, evidencias y retención.  
**Fuera de alcance:** despliegues a destinos distintos de GitHub Pages en la versión actual.  
**Riesgos:** recursión, carreras, permisos de escritura, dependencias no reproducibles y pérdida del último artefacto válido.

## HU-18 · Validar recursos en cada ciclo

**Como** mantenedor  
**Quiero** validar recursos ante cambios, rescaneos y ejecuciones programadas  
**Para** impedir contenido inválido o inseguro.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Refinamiento.
- Valor de negocio: Alto.
- Estimación inicial: 8 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: EN-01 a EN-04.
- Trazabilidad: CU-08; CA-06, CA-07; CP-03, CP-09; [Workflows de GitHub Actions, secciones 2.1 a 2.3 y 2.8](../../06-workflows-github-actions.md).

Criterios de aceptación:

1. La ejecución valida estructura, manifiestos, metadata, relaciones y seguridad aplicables.
2. Un fallo identifica recurso, regla y etapa con información suficiente para corregirlo.
3. Existen disparadores por cambio relevante, ejecución manual y programación.
4. Los jobs de análisis operan con `contents: read` y dependencias fijadas a versiones aprobadas.

**Pruebas:** CP-03 y CP-09; matriz de disparadores; manifiesto inválido; permisos; versiones fijadas.  
**Fuera de alcance:** autorreparar recursos que no cumplen.  
**DoD específico:** todos los tipos atraviesan validación; fallos son accionables; disparadores están probados; revisión de permisos y dependencias aprobada.

## HU-19 · Persistir solo cambios materiales

**Como** mantenedor  
**Quiero** persistir únicamente cambios materiales  
**Para** evitar ruido, carreras y recursión en la automatización.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Refinamiento.
- Valor de negocio: Alto.
- Estimación inicial: 5 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-18, SP-03 y EN-03.
- Trazabilidad: CA-07 a CA-09, CA-12; CP-06, CP-07; [Workflows de GitHub Actions, secciones 2.3 y 2.4](../../06-workflows-github-actions.md).

Criterios de aceptación:

1. Dos ejecuciones con la misma entrada no crean commit ni despliegue adicional.
2. Cambios de score, hallazgo, severidad, estado, contrato o scanner sí se consideran materiales.
3. Cambios exclusivos de `scannedAt` o `generatedAt` no provocan commit.
4. El job de persistencia tiene escritura aislada, concurrencia controlada y condición antirrecursión.

**Pruebas:** CP-06 y CP-07; timestamp-only; cambio material; ejecuciones concurrentes; commit automático.  
**Fuera de alcance:** agrupar cambios manuales no relacionados en el commit automático.  
**DoD específico:** segunda ejecución no cambia Git; todos los campos materiales acordados disparan persistencia; antirrecursión y concurrencia demostradas; historial de commit es mínimo y explicable.

## HU-20 · Publicar el último estado válido

**Como** usuario  
**Quiero** que el portal publicado refleje el último estado válido  
**Para** confiar en que no contiene datos parciales.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Bloqueada por SP-04.
- Valor de negocio: Alto.
- Estimación inicial: 8 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-18, HU-19 y SP-04.
- Trazabilidad: CA-11 a CA-14; CP-04, CP-08, CP-10; [Workflows de GitHub Actions, secciones 2.5 a 2.7](../../06-workflows-github-actions.md); [Carga y publicación, secciones 6 y 7](../../07-carga-y-publicacion-de-recursos.md).

Criterios de aceptación:

1. Cambios materiales de contenido, seguridad o issues encadenan una publicación explícita.
2. La instalación usa Node 22 y `npm ci` con lockfile reproducible.
3. Un fallo de persistencia, generación o build impide publicar un artefacto parcial.
4. El artefacto desplegado permite identificar la revisión y fuente de datos que lo generó.

**Pruebas:** CP-04, CP-08 y CP-10; build Node 22 con `npm ci`; fallos por etapa; despliegue y rollback.  
**Fuera de alcance:** despliegue multientorno o blue-green.  
**DoD específico:** artefacto reproducible publicado; fallos no alteran Pages; revisión visible; rollback probado; Product Owner acepta el último estado válido.

## HU-21 · Conservar evidencia de ejecución

**Como** auditor  
**Quiero** evidencias de cada ejecución  
**Para** investigar fallos y demostrar los controles aplicados.

- Prioridad: Should.
- Entrega: Incremento 2.
- Estado: Borrador.
- Valor de negocio: Medio.
- Estimación inicial: 3 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-18 a HU-20.
- Trazabilidad: CA-06 a CA-08, CA-14; CP-08; [Requisitos no funcionales y seguridad, sección 6](../../05-requisitos-no-funcionales-y-seguridad.md); [Workflows de GitHub Actions, secciones 3 y 5](../../06-workflows-github-actions.md).

Criterios de aceptación:

1. Los logs identifican cada etapa sin exponer secretos.
2. Los resultados incluyen recurso, scanner, fecha y resumen normalizado.
3. Se conservan informes, SARIF cuando aplique y artefacto estático durante el periodo configurado.
4. Una ejecución fallida conserva evidencia diagnóstica aunque no publique contenido.

**Pruebas:** CP-08; ejecución exitosa y fallida; expiración de artefactos; búsqueda de secretos; correlación revisión-evidencia.  
**Fuera de alcance:** SIEM o dashboard operativo externo.  
**DoD específico:** política de retención aprobada; artefactos recuperables; logs redactados; auditor puede reconstruir una ejecución desde la revisión publicada.

## Criterio de cierre de la épica

- Una ejecución repetida es idempotente.
- Un fallo en cualquier control evita la publicación parcial.
- La revisión publicada puede rastrearse hasta sus validaciones y artefactos.
- HU-18 a HU-20 están hechas para MVP; HU-21 está hecha para cerrar la épica completa.
- Product Owner y mantenimiento aceptan despliegue, rollback y evidencia.
