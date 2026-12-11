# Ejemplos de AI Team Orchestration

## Cambio pequeño sin planificación formal

```text
Usa ai-team-orchestration para corregir el enlace roto del pie de página.
Localiza la causa, aplica el cambio mínimo y ejecuta la comprobación más cercana.
```

Resultado esperado: Dev realiza el cambio directamente, valida la ruta afectada y resume el resultado. No se crea un plan ni se activa QA independiente.

## Funcionalidad de varios pasos

```text
Usa ai-team-orchestration para añadir exportación CSV al listado de operaciones.
Debe respetar filtros y ordenación, usar UTF-8 y cubrir resultados vacíos.
No cambies el contrato de la API.
```

Resultado esperado: Producer concreta alcance y criterios; Dev identifica el flujo propietario, implementa la exportación y añade pruebas; QA es opcional según el riesgo observado.

## Cambio crítico con QA independiente

```text
Coordina al equipo para migrar la validación de sesiones al nuevo proveedor OAuth.
No debe haber cierres de sesión inesperados ni exposición de tokens.
La compatibilidad con sesiones existentes es obligatoria y quiero QA independiente.
```

Resultado esperado: se crea un plan explícito, se identifican riesgos de seguridad y compatibilidad, Dev implementa y prueba la migración, y QA verifica escenarios de renovación, expiración, revocación y error del proveedor.

## Brainstorm de arquitectura

```text
Usa ai-team-orchestration para debatir dónde almacenar el historial de auditoría.
Compara base de datos relacional, almacenamiento de eventos y servicio gestionado.
Incluye coste, operación, privacidad, consulta y retención. Termina con una recomendación.
```

Resultado esperado: las perspectivas presentan propuestas distintas, debaten al menos dos desacuerdos reales y producen entre tres y cinco opciones refinadas con ventajas, inconvenientes y esfuerzo estimado.

## Adopción de un repositorio existente

```text
Adopta este repositorio con ai-team-orchestration.
Necesito saber cómo se ejecuta, cómo se prueba, qué restricciones tiene y cuál es
el cambio más pequeño con el que podemos validar el flujo de contribución.
```

Resultado esperado: el equipo lee primero las instrucciones y documentación existentes, descubre comandos verificables y crea `PROJECT_BRIEF.md` sólo si el contexto será útil en sesiones posteriores.

## Recuperación de contexto

```text
Retoma el trabajo del panel de métricas. Lee las instrucciones del repositorio,
PROJECT_BRIEF.md y el plan activo. Continúa desde la siguiente acción registrada
y no repitas tareas ya validadas.
```

Resultado esperado: Producer reconstruye el estado desde fuentes durables, confirma bloqueos y decisiones, y entrega a Dev únicamente el trabajo pendiente.

## Petición que requiere aclaración

```text
Haz que el proyecto esté mejor usando todo el equipo.
```

Resultado esperado: Producer no inicia una implementación abierta. Solicita el resultado observable, el área prioritaria y cualquier restricción necesaria para definir criterios de aceptación.
