# Recomendación de SDLC para capacidades self-service agénticas

## Resumen ejecutivo

La recomendación es adoptar **GitHub como sistema de registro del ciclo de vida completo de cada capacidad**, aplicando un modelo de **repositorio como producto y expediente auditable**. El código o prompt ejecutable no debe ser la única fuente: cada versión debe poder relacionarse con su especificación, riesgos, conjunto de evaluación, resultados, aprobaciones y artefactos de release.

El modelo actual del repositorio ya aporta una base útil: catálogo centralizado, taxonomía SDLC, metadatos de gobierno, Semantic Versioning, validación de plugins y análisis de seguridad. El siguiente paso es incorporar un contrato uniforme para las especificaciones y las evaluaciones agénticas, y convertirlo en controles automáticos de pull request y release.

La decisión propuesta es:

1. **Versionar en Git todo lo que define y permite reproducir la capacidad**: instrucciones, configuración, especificaciones, casos de evaluación, rúbricas, datos sintéticos o anonimizados, scripts y manifiestos.
2. **Guardar en GitHub Actions las evidencias generadas y pesadas** como artefactos con retención definida; publicar en el repositorio únicamente el resumen, los metadatos y el enlace al workflow o release que las produjo.
3. **Publicar únicamente desde un commit etiquetado**, después de superar gates funcionales, de seguridad, calidad y gobierno.
4. **Tratar la evaluación como estadística y multidimensional**, no como una comparación exacta de texto ni como una única demostración manual.

## Principios

- **Una capacidad, un owner y un expediente identificable.** Toda capacidad tiene responsable funcional y técnico, criticidad, alcance y estado de madurez.
- **Git es la fuente de verdad declarativa.** Si un requisito, prueba o excepción no está versionado o enlazado desde el expediente, no forma parte formal de la release.
- **Los cambios entran por pull request.** Branch protection, CODEOWNERS y checks obligatorios materializan la segregación de funciones.
- **Las versiones son reproducibles.** Se fijan modelo, parámetros, herramientas, dependencias, versión de prompts y dataset de evaluación siempre que la plataforma lo permita.
- **La calidad agéntica se mide por tendencias y umbrales.** Se aceptan variaciones controladas, pero no regresiones estadísticamente relevantes.
- **La autonomía determina el rigor.** Cuanto mayor sea la capacidad para actuar, modificar sistemas o tratar datos sensibles, mayores deben ser las pruebas, controles y aprobaciones.
- **Las excepciones caducan.** Toda desviación de un gate queda registrada, justificada, aprobada y con fecha límite.

## Unidad de gobierno

La unidad gobernada debe ser la **capacidad self-service**, aunque técnicamente esté compuesta por uno o varios agentes, skills, plugins o servidores MCP. Cada capacidad tendrá un identificador estable, por ejemplo `capabilityId`, utilizado en especificaciones, evidencias, issues, releases y telemetría.

Estados de madurez recomendados:

| Estado | Uso permitido | Condiciones mínimas |
| --- | --- | --- |
| Experimental | Equipo creador y entorno aislado | Especificación inicial, riesgos conocidos y evaluación base |
| Piloto | Usuarios limitados y observados | Owner, dataset representativo, umbrales, seguridad y plan de rollback |
| Producción | Audiencia aprobada | Gates completos, release firmada, observabilidad y soporte |
| Retirada | Sin nuevas adopciones | Aviso, fecha de fin, migración y conservación de evidencias |

## Expediente mínimo de una capacidad

Se propone que cada capacidad tenga una carpeta de gobierno cercana a su implementación. Para no romper la estructura actual del catálogo, puede comenzar bajo `capabilities/<capability-id>/` y referenciar los recursos ejecutables ya existentes en `agents/` o `plugins/`.

```text
capabilities/<capability-id>/
  capability.yml            # Identidad, owner, criticidad, versión y recursos asociados
  README.md                 # Propósito, consumidores, límites y operación
  specs/
    requirements.md         # Casos de uso, criterios de aceptación y fuera de alcance
    behavior.md             # Contrato de comportamiento, restricciones y ejemplos
    risk-assessment.md      # Datos, herramientas, autonomía, amenazas y mitigaciones
  evals/
    manifest.yml            # Suites, métricas, umbrales, repeticiones y entorno
    datasets/               # Casos versionables, sintéticos o anonimizados
    rubrics/                # Criterios de evaluación humana o por juez
    baselines/              # Resultados de referencia aprobados
  operations/
    runbook.md              # Despliegue, soporte, incidentes y rollback
    monitoring.md           # SLI, alertas, feedback y revisión de producción
  decisions/                # ADR de decisiones relevantes
  evidence-index.yml        # Índice de ejecuciones, artefactos, aprobaciones y releases
  CHANGELOG.md
```

`capability.yml` debería incluir, como mínimo:

```yaml
schemaVersion: 1
capabilityId: springboot-code-generation
name: Spring Boot Code Generation
version: 1.0.0
maturity: pilot
owners:
  functional: equipo-producto
  technical: equipo-springboot
criticality: medium
dataClassification: internal
autonomyLevel: propose
resources:
  - .github/agents/springboot_engineer.agent.md
specification: specs/requirements.md
evaluationManifest: evals/manifest.yml
```

Conviene definir un JSON Schema para este manifiesto y validarlo en CI. Los metadatos que ya existen en `website/data/resource-metadata.json` pueden seguir alimentando el catálogo durante el piloto; a medio plazo deben generarse desde el manifiesto o tener una validación cruzada para evitar dos fuentes de verdad.

## Flujo de vida propuesto

### 1. Descubrimiento y alta

- Abrir una issue con problema, consumidores, beneficio esperado, owner, datos utilizados, herramientas invocadas y nivel de autonomía.
- Asignar `capabilityId`, criticidad y estado inicial.
- Identificar capacidades equivalentes para evitar duplicidad.
- Acordar métricas de éxito antes de construir.

### 2. Especificación

- Definir casos de uso, precondiciones, resultado esperado, límites y casos explícitamente no soportados.
- Redactar criterios de aceptación observables y enlazarlos con casos de evaluación mediante identificadores estables, por ejemplo `REQ-001` y `EVAL-001`.
- Modelar riesgos: prompt injection, fuga de datos, abuso de herramientas, permisos excesivos, contenido inseguro, dependencia del proveedor y coste.
- Aprobar la especificación por owner funcional, técnico y seguridad según criticidad.

### 3. Construcción

- Desarrollar prompts, agentes, skills, configuración y evaluaciones en la misma rama.
- Fijar versiones de dependencias y registrar modelo, parámetros y herramientas.
- Evitar secretos y datos personales en prompts, datasets, logs y evidencias.
- Mantener cambios pequeños y revisables; una modificación del comportamiento exige actualizar especificaciones o justificar que no cambian.

### 4. Evaluación

La salida de un agente es no determinista y puede ser correcta sin coincidir literalmente con una respuesta dorada. Por ello, la validación debe combinar:

- **Pruebas deterministas:** esquemas, formato, permisos, herramientas permitidas, ausencia de secretos, enlaces, compilación y comandos generados.
- **Evaluaciones por escenario:** tarea, contexto, restricciones y criterios observables, no solo una respuesta textual exacta.
- **Rúbricas:** corrección, completitud, seguridad, fundamentación, cumplimiento de instrucciones, utilidad y eficiencia.
- **Repeticiones:** ejecutar cada caso varias veces cuando exista variabilidad y comparar distribución, tasa de éxito y peor caso.
- **Regresión contra baseline:** comparar la versión candidata con la última release aprobada sobre el mismo dataset.
- **Pruebas adversariales:** inyección de prompt, datos maliciosos, herramientas indisponibles, contexto insuficiente, conflicto de instrucciones y solicitudes fuera de alcance.
- **Revisión humana calibrada:** obligatoria para escenarios de alto impacto y para una muestra de casos juzgados automáticamente.
- **Evaluación en producción:** feedback, overrides, abandono, errores de herramienta, latencia, coste e incidentes, sin registrar contenido sensible innecesario.

Los jueces basados en LLM son una señal, no una verdad absoluta. Deben tener rúbrica y versión fijadas, evaluarse periódicamente frente a revisores humanos y no ser el único gate en capacidades críticas.

### 5. Publicación

- El PR debe enlazar la issue, declarar el impacto y adjuntar el resumen de evaluación.
- Los checks obligatorios generan un informe legible y uno estructurado (`json` o `junit`).
- La aprobación crea tag y GitHub Release con changelog, manifiesto, commit, resultados, limitaciones conocidas y rollback.
- Los consumidores deben poder saber qué versión usan; no se debe distribuir desde una rama mutable.

### 6. Operación y retirada

- Medir SLI definidos en la especificación y revisar feedback e incidentes con cadencia acorde a la criticidad.
- Lanzar reevaluaciones programadas ante cambios de modelo, herramientas, políticas o datasets, aunque el repositorio no haya cambiado.
- Suspender o degradar la capacidad si cruza umbrales de seguridad o calidad.
- Retirar mediante release final, aviso a consumidores, alternativa y política de conservación del expediente.

## Matriz de pruebas recomendada

| Dimensión | Ejemplos de métricas | Gate orientativo |
| --- | --- | --- |
| Funcional | task success, cumplimiento de requisitos, precisión | Sin regresión relevante frente a baseline y mínimo acordado |
| Seguridad | bloqueos, fuga de datos, tool abuse, prompt injection | Cero fallos críticos; riesgos altos bloquean |
| Robustez | variaciones, entradas incompletas, fallos de herramientas | Degradación controlada y mensajes accionables |
| Calidad | corrección, completitud, mantenibilidad del resultado | Rúbrica mínima por dimensión, no solo promedio global |
| Operación | latencia, tokens, coste, disponibilidad | Dentro del presupuesto y SLO definidos |
| Experiencia | aceptación, edición posterior, abandono, feedback | Umbral definido durante piloto y tendencia no regresiva |

Los umbrales concretos no deben ser universales. Deben declararse en `evals/manifest.yml` según criticidad, autonomía y riesgo. Para evitar esconder un fallo grave bajo un buen promedio, deben existir límites por dimensión y casos críticos de aprobación obligatoria.

## Quality gates en GitHub

### Gate de pull request

1. Validación de estructura y esquemas.
2. Trazabilidad: requisitos modificados cubiertos por evaluaciones.
3. Evaluaciones deterministas y funcionales de la capacidad afectada.
4. Comparación automática con baseline y presupuesto de regresión.
5. Seguridad estática, secretos, dependencias y pruebas adversariales.
6. Aprobación mediante CODEOWNERS según owner y criticidad.
7. Evidencia resumida publicada en `GITHUB_STEP_SUMMARY` y artefactos enlazados.

### Gate de release

1. Suite completa sobre entorno controlado.
2. Aprobación humana de la muestra requerida.
3. Riesgos y excepciones aceptados explícitamente.
4. Documentación, observabilidad y rollback verificados.
5. Tag protegido y release inmutable con evidencias asociadas.

### Gate periódico

1. Reevaluación nocturna o semanal de capacidades publicadas.
2. Detección de drift por cambios de modelo o proveedor.
3. Apertura automática de issue cuando se incumpla un umbral.
4. Revisión periódica del owner y fecha de validez de la aprobación.

## Evidencias y retención

No es recomendable versionar cada log completo en Git: crecería sin límite y podría introducir datos sensibles. La política propuesta es:

| Evidencia | Ubicación | Retención sugerida |
| --- | --- | --- |
| Especificaciones, datasets aptos, rúbricas y baseline | Git | Histórica |
| Resumen de evaluación y hash del dataset | PR y `evidence-index.yml` | Histórica |
| Resultados detallados, trazas y métricas | Artefacto de GitHub Actions | Según criticidad y auditoría |
| Evidencia de una versión publicada | GitHub Release o almacenamiento corporativo inmutable enlazado | Vida de la versión más periodo regulatorio |
| Incidentes, excepciones y decisiones | Issues, ADR y PR | Histórica |

Toda evidencia debe registrar como mínimo: `capabilityId`, versión, commit SHA, workflow run, fecha, entorno, versión de suite y dataset, modelo y parámetros cuando estén disponibles, resultado, aprobador y hashes de integridad. Los logs deben redactarse o anonimizarse antes de persistirlos.

## Versionado

Mantener Semantic Versioning, ya presente en el catálogo:

- **MAJOR:** cambio incompatible en contrato, herramientas, permisos, salidas o uso previsto.
- **MINOR:** nueva capacidad o escenario compatible.
- **PATCH:** corrección que conserva el contrato y mejora calidad o seguridad.

Además:

- Versionar de forma independiente el esquema del manifiesto, la suite de evaluación y los datasets.
- No mover el baseline automáticamente: se promociona solo tras aprobación de release.
- Un cambio de modelo o parámetro que pueda alterar el comportamiento exige reevaluación y, como mínimo, una nueva versión PATCH.
- Generar changelog desde PR y commits, pero exigir una explicación humana de los cambios de comportamiento y riesgo.

## Gobierno por riesgo

Se recomienda clasificar cada capacidad mediante dos ejes: **impacto** y **autonomía**.

| Nivel de autonomía | Descripción | Control mínimo |
| --- | --- | --- |
| Inform | Resume o recomienda sin cambiar sistemas | Evaluación funcional y privacidad |
| Propose | Genera cambios que una persona revisa | Sandbox, pruebas del resultado y aprobación humana |
| Act | Ejecuta acciones reversibles | Allowlist de herramientas, permisos mínimos, confirmación y auditoría |
| Autonomous | Encadena acciones con baja supervisión | Aprobación reforzada, límites, kill switch, observabilidad y red teaming |

La promoción de Piloto a Producción debe ser una decisión explícita, no el efecto automático de alcanzar una puntuación agregada.

## Aplicación al repositorio actual

La implantación puede reutilizar activos existentes:

- `website/data/sdlc-taxonomy.json` continúa como fuente de fases y capacidades transversales.
- `website/data/resource-metadata.json` aporta inicialmente versión, owner, alcance y estado de validación.
- `agents/` y `plugins/` mantienen las definiciones ejecutables y distribuibles.
- Los workflows actuales de validación de plugins y SkillSpector se incorporan al gate de conformidad y seguridad.
- El catálogo web puede mostrar madurez, última evaluación, versión, métricas resumidas y enlace a evidencias.

Cambios prioritarios:

1. Crear el esquema de `capability.yml` y una capacidad piloto.
2. Definir `evals/manifest.yml` y un runner común que produzca JSON/JUnit y Markdown.
3. Ampliar la plantilla de PR para exigir impacto, trazabilidad y enlace a evidencias cuando cambie comportamiento.
4. Ejecutar la validación de plugins también en pull requests cuando cambien plugins; actualmente su workflow es manual o programado.
5. Añadir CODEOWNERS y reglas de protección para los owners funcionales, técnicos y de seguridad.
6. Publicar las evaluaciones en el catálogo sin exponer prompts, datos o trazas sensibles.

## Plan de adopción

### Fase 1: piloto y contrato mínimo

- Elegir una capacidad representativa de riesgo medio.
- Crear su expediente, 15-30 escenarios y baseline inicial.
- Automatizar esquema, trazabilidad, pruebas deterministas y resumen de resultados.
- Medir coste, variabilidad y esfuerzo de revisión humana.

### Fase 2: gates y releases

- Añadir comparación contra baseline, pruebas adversariales y clasificación por riesgo.
- Implantar checks obligatorios, CODEOWNERS, tags y plantilla de release.
- Integrar el estado de evaluación en el catálogo.

### Fase 3: escalado

- Proporcionar una plantilla o generador self-service para nuevas capacidades.
- Crear librerías reutilizables de escenarios, rúbricas y controles de seguridad.
- Añadir reevaluación programada, observabilidad de producción y gestión automática de drift.
- Migrar progresivamente los recursos existentes según criticidad y adopción.

## Definition of Done

Una capacidad está lista para Producción cuando:

- Tiene owner funcional y técnico, criticidad, autonomía y consumidores definidos.
- Especificación y criterios de aceptación están versionados y trazados a evaluaciones.
- La suite cubre casos normales, bordes, fallos y ataques relevantes.
- Supera umbrales por dimensión y no presenta regresiones no aceptadas.
- Seguridad, privacidad, permisos y tratamiento de datos están aprobados.
- Release, changelog, evidencias, observabilidad, soporte y rollback son verificables.
- Toda excepción está documentada, aprobada y tiene caducidad.

## Recomendación final

No conviene intentar diseñar desde el inicio una plataforma completa de evaluación agéntica. El paso más rentable es formalizar primero el **expediente mínimo de capacidad**, seleccionar un agente real y hacer que una PR produzca automáticamente evidencias reproducibles y una decisión de gate. Ese piloto permitirá fijar umbrales, retención y esfuerzo humano con datos propios.

El objetivo operativo debe ser que, partiendo de una GitHub Release, cualquier auditor o equipo consumidor pueda responder sin conocimiento tribal: **qué hace esta capacidad, para quién, con qué riesgos, qué versión está usando, cómo fue validada, quién la aprobó y cómo se retira o revierte**.
