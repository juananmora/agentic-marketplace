# EP-04 · Seguridad y validación visible

## Objetivo

Presentar evidencia de seguridad, calidad y gobierno sin generar falsas garantías.

**Outcome:** scores, hallazgos, procedencia y ausencia de evaluación se interpretan inequívocamente.  
**Prioridad:** Must.  
**Entrega:** MVP.  
**Dependencias:** EP-01, EP-07, SP-01 y EN-01.

**Hipótesis de valor:** si el portal separa riesgo, confianza y gobierno y muestra evidencia trazable, los consumidores evitarán interpretar ausencia de evaluación como seguridad.  
**Métricas de éxito:** 100 % de métricas con nombre y escala; 100 % de recursos no evaluados identificados; 0 secretos en salidas; coincidencia total entre scanner, JSON y UI.  
**Alcance:** semántica de scores, estados no evaluados, evidencia, hallazgos y bloqueo de secretos.  
**Fuera de alcance:** remediación automática y certificación formal del recurso.  
**Riesgos:** falsa sensación de seguridad, fórmulas inconsistentes, scanners mutables y fuga de hallazgos sensibles.

## HU-10 · Distinguir confianza, riesgo y gobierno

**Como** consumidor  
**Quiero** distinguir las métricas de confianza, riesgo y gobierno  
**Para** no interpretar incorrectamente la aptitud de un recurso.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Bloqueada por SP-01 y DT-01.
- Valor de negocio: Alto.
- Estimación inicial: 3 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: SP-01 y DT-01.
- Trazabilidad: CU-03, CU-04; CA-05, CA-08; CP-02, CP-07; [Modelo de datos, sección 7](../../03-modelo-de-datos-y-contenido.md); [Experiencia de usuario, sección 5](../../04-experiencia-de-usuario-y-diseno.md).

Criterios de aceptación:

1. `catalogScore`, `riskScore` y score de gobierno tienen nombres, escalas y ayudas diferenciadas.
2. La severidad se comunica mediante texto e iconografía, no solo color.
3. Sin evaluación se muestra “No evaluado” y valores `null`, `UNKNOWN` o `pending` según el contrato.
4. La UI no transforma ausencia de hallazgos, ausencia de scanner o error de análisis en estado seguro.

**Pruebas:** CP-02 y CP-07; unitarias de estados; UI de escalas y severidad; accesibilidad sin color.  
**Fuera de alcance:** comparar scores de scanners con metodologías distintas.  
**DoD específico:** ADR de scoring aprobado; etiquetas y ayudas aceptadas por Product Owner y Seguridad; estados desconocido, pendiente y error automatizados; DT-01 cerrada o con compatibilidad explícita.

## HU-11 · Revisar evidencia trazable

**Como** responsable de seguridad  
**Quiero** revisar la evidencia de cada evaluación  
**Para** verificar su vigencia y fundamento.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Refinamiento.
- Valor de negocio: Alto.
- Estimación inicial: 5 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-10, EN-01 y EN-03.
- Trazabilidad: CU-03, CU-04; CA-07, CA-08; CP-07; [Modelo de datos, sección 7](../../03-modelo-de-datos-y-contenido.md); [Requisitos no funcionales y seguridad, secciones 4 y 6](../../05-requisitos-no-funcionales-y-seguridad.md); [Workflows de GitHub Actions, sección 2.3](../../06-workflows-github-actions.md).

Criterios de aceptación:

1. La evaluación muestra scanner, versión inmutable, fecha, resumen y conteos por severidad.
2. Cada hallazgo publicado identifica regla y ubicación permitida sin incluir valores sensibles.
3. Informe, JSON y portal representan el mismo resultado material.
4. Una evaluación antigua o fallida se identifica explícitamente y no reemplaza un estado válido sin explicación.

**Pruebas:** CP-07; reconciliación scanner-JSON-UI; evaluación antigua y fallida; redacción de hallazgos.  
**Fuera de alcance:** gestión de excepciones de riesgo desde el portal.  
**DoD específico:** versión del scanner fijada; evidencia reconciliada automáticamente; retención acordada; Seguridad acepta el nivel de detalle publicado.

## HU-12 · Bloquear secretos confirmados

**Como** responsable de publicación  
**Quiero** bloquear recursos que contengan secretos confirmados  
**Para** evitar su exposición en repositorio, artefactos o portal.

- Prioridad: Must.
- Entrega: MVP.
- Estado: Refinamiento.
- Valor de negocio: Alto.
- Estimación inicial: 3 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-18 y EN-03.
- Trazabilidad: CU-08; CA-10, CA-14; CP-09; [Requisitos no funcionales y seguridad, sección 4.1](../../05-requisitos-no-funcionales-y-seguridad.md); [Workflows de GitHub Actions, sección 4](../../06-workflows-github-actions.md).

Criterios de aceptación:

1. Un secreto de prueba confirmado bloquea validación y publicación.
2. El diagnóstico expone regla y ruta suficiente para corregir, pero nunca el valor secreto.
3. Logs, artefactos, comentarios y UI permanecen libres del valor detectado.
4. Tras retirar el secreto, la nueva ejecución puede validar sin conservarlo en salidas derivadas.

**Pruebas:** CP-09; secreto canario; búsqueda del valor en logs, artefactos y build; recuperación posterior.  
**Fuera de alcance:** rotación automática de un secreto real.  
**DoD específico:** prueba canario bloquea CI y publicación; valor ausente en todas las salidas; guía de remediación documentada; Seguridad acepta la evidencia.

## Criterio de cierre de la épica

- Las tres dimensiones de scoring tienen semántica aprobada y versionada.
- Las pruebas demuestran que un secreto no llega a ninguna salida publicable.
- HU-10 a HU-12 cumplen su DoD sin hallazgos bloqueantes.
- Product Owner y Seguridad aceptan la representación y evidencia integrada.
