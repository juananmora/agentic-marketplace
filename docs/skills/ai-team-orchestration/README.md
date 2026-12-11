# AI Team Orchestration

La skill `ai-team-orchestration` ayuda a organizar trabajo de desarrollo con tres roles estables: planificación y coordinación, implementación, y QA opcional. Ajusta el proceso al tamaño y al riesgo del cambio para evitar ceremonias innecesarias.

## Cuándo usarla

- Al iniciar o adoptar un proyecto.
- Para planificar cambios de varios pasos o que afectan a varios módulos.
- Cuando conviene contrastar una decisión mediante perspectivas diferentes.
- Para coordinar implementación, validación y entrega.
- Cuando hace falta conservar contexto entre sesiones.

## Ejemplo de uso

Solicita la coordinación del equipo indicando el resultado esperado y las restricciones relevantes:

```text
Usa la skill ai-team-orchestration para añadir exportación CSV al panel.

Criterios de aceptación:
- Respeta los filtros activos.
- Exporta las columnas visibles en UTF-8.
- Incluye pruebas del flujo principal y de resultados vacíos.
- No cambies la API pública existente.
```

Para una decisión que requiere alternativas, pide un brainstorm explícito:

```text
Usa la skill ai-team-orchestration para debatir cómo almacenar el historial de auditoría.
Compara al menos tres opciones, señala riesgos de seguridad y termina con una recomendación.
```

## Flujo esperado

1. `ai-team-producer` concreta alcance, criterios de aceptación y exclusiones.
2. `ai-team-dev` implementa el cambio, ejecuta las comprobaciones y prepara la entrega.
3. `ai-team-qa` valida de forma independiente cuando el riesgo lo justifica.
4. El equipo registra decisiones y siguientes pasos si el trabajo continúa en otra sesión.

La definición completa y sus plantillas están disponibles en la pestaña **Descripción** de la skill.
