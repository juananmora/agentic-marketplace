# Especificación de AI Team Orchestration

## Identificación

| Campo | Valor |
| --- | --- |
| Identificador | `ai-team-orchestration` |
| Tipo | Skill de coordinación de desarrollo |
| Entrada principal | Objetivo, contexto, restricciones y criterios de aceptación |
| Salida principal | Trabajo planificado, implementado y verificado de forma proporcional |
| Roles | Producer, Dev y QA opcional |

## Objetivo

La skill debe coordinar un equipo ligero de agentes para convertir una petición de desarrollo en un resultado verificable. Debe adaptar el proceso al riesgo y al tamaño del cambio, preservar las políticas del repositorio y mantener contexto durable sólo cuando aporte valor.

## Actores y responsabilidades

- **Usuario:** define el resultado esperado, las restricciones y las prioridades.
- **Producer:** aclara alcance, criterios de aceptación, exclusiones y estrategia de entrega.
- **Dev:** implementa la solución mínima completa, ejecuta comprobaciones y prepara la entrega.
- **QA:** realiza validación independiente cuando el riesgo o la incertidumbre lo justifican.

## Alcance

### Incluido

- Descubrir instrucciones, arquitectura, stack y comandos reales del repositorio.
- Dimensionar planificación, revisión y QA según el riesgo.
- Coordinar implementación y validación sin duplicar responsabilidades.
- Facilitar brainstorms con perspectivas diferenciadas cuando exista una decisión abierta.
- Registrar decisiones, bloqueos y siguientes pasos para recuperar contexto.
- Preparar una entrega con resumen, evidencia de pruebas y limitaciones conocidas.

### Fuera de alcance

- Sustituir permisos, revisiones obligatorias o protecciones de rama.
- Ejecutar cambios destructivos o privilegiados sin autorización.
- Imponer documentos o ceremonias a cambios pequeños y evidentes.
- Inventar comandos, arquitectura o requisitos no comprobados.
- Garantizar la calidad de una entrega que no haya podido validarse.

## Entradas

### Obligatorias

- Resultado observable que se desea conseguir.
- Repositorio o contexto de trabajo.

### Recomendadas

- Criterios de aceptación.
- Restricciones técnicas, de seguridad y compatibilidad.
- Exclusiones explícitas.
- Comandos de prueba conocidos.
- Nivel de riesgo o fecha objetivo.

## Salidas

1. Alcance y estrategia de trabajo proporcionales a la petición.
2. Implementación coherente con las convenciones del repositorio.
3. Evidencia de las comprobaciones ejecutadas.
4. Hallazgos de QA cuando se haya requerido validación independiente.
5. Estado y siguiente acción registrados cuando el trabajo continúe.

## Requisitos funcionales

- **ATO-001:** leer las instrucciones aplicables del repositorio antes de modificar código.
- **ATO-002:** identificar el resultado, las restricciones y los criterios de aceptación antes de planificar trabajo sustancial.
- **ATO-003:** permitir ejecución directa de cambios pequeños sin crear planificación innecesaria.
- **ATO-004:** asignar al Producer la coordinación y al Dev la implementación.
- **ATO-005:** activar QA sólo cuando aporte evidencia independiente relevante.
- **ATO-006:** ejecutar comprobaciones enfocadas después de los cambios y comunicar sus resultados.
- **ATO-007:** preservar cambios ajenos y solicitar confirmación antes de acciones destructivas.
- **ATO-008:** usar las políticas y protecciones reales del repositorio para gobernar la entrega.
- **ATO-009:** registrar decisiones materiales, bloqueos y siguiente acción en trabajos largos o interrumpidos.
- **ATO-010:** producir debate real entre perspectivas cuando se solicite un brainstorm.

## Reglas de decisión

| Situación | Respuesta esperada |
| --- | --- |
| Cambio pequeño y localizado | Dev implementa y valida directamente |
| Cambio de varios pasos | Producer crea un plan breve y coordina a Dev |
| Cambio transversal o de alto riesgo | Plan explícito, revisión y QA independiente |
| Decisión con alternativas relevantes | Brainstorm con desacuerdos y recomendación final |
| Sesión larga o interrumpida | Actualizar contexto durable y siguiente acción |

## Tratamiento de errores

- Si faltan datos esenciales, solicitar únicamente la aclaración bloqueante.
- Si un comando falla por infraestructura, separarlo de un defecto funcional y documentar la limitación.
- Si la validación contradice la hipótesis inicial, revisar el punto de control más cercano antes de ampliar el alcance.
- Si los roles proponen soluciones incompatibles, el Producer debe resolverlas según criterios de aceptación, riesgo y políticas del repositorio.
- Si no existe un mecanismo durable de contexto, entregar un resumen autocontenido con el estado actual.

## Criterios de aceptación

- El proceso elegido es proporcional al tamaño y riesgo del trabajo.
- Cada rol mantiene responsabilidades claras y no duplica tareas sin motivo.
- La implementación respeta las convenciones e instrucciones existentes.
- Las verificaciones ejecutadas pueden relacionarse con los criterios de aceptación.
- Los riesgos, limitaciones y bloqueos quedan explícitos.
- Un trabajo interrumpido puede retomarse desde la siguiente acción registrada.
