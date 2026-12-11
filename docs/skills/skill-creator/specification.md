# Especificación de Skill Creator

## Identificación

| Campo | Valor |
| --- | --- |
| Identificador | `skill-creator` |
| Tipo | Skill de desarrollo y evaluación |
| Entrada principal | Intención, contexto y ejemplos del usuario |
| Salida principal | Skill validada y preparada para distribución |
| Ciclo | Diseñar, evaluar, revisar e iterar |

## Objetivo

La skill debe ayudar a crear o mejorar una skill reutilizable. Debe adaptar el rigor del proceso al tipo de resultado: las salidas verificables requieren casos y aserciones objetivas; las salidas subjetivas priorizan la revisión cualitativa.

## Actores y responsabilidades

- **Usuario:** define el propósito, revisa los casos y aporta feedback.
- **Skill Creator:** estructura la skill, coordina las evaluaciones y aplica mejoras.
- **Ejecutor:** realiza cada prueba con la versión evaluada o con su línea base.
- **Evaluador:** comprueba aserciones y resume diferencias observables.

## Flujo funcional

![Diagrama UML de actividad del proceso de Skill Creator](images/skill-creator-activity.svg)

## Alcance

### Incluido

- Capturar intención, disparadores y formato de salida.
- Diseñar `SKILL.md` y recursos asociados.
- Proponer casos de prueba realistas.
- Comparar ejecuciones con skill y línea base.
- Recoger métricas, evaluación formal y feedback humano.
- Iterar hasta alcanzar los criterios acordados.
- Optimizar la descripción y empaquetar el resultado cuando sea posible.

### Fuera de alcance

- Ejecutar código no revisado con privilegios innecesarios.
- Crear skills engañosas o con comportamiento oculto.
- Sustituir la decisión del usuario en evaluaciones subjetivas.
- Garantizar activación perfecta fuera del conjunto de pruebas observado.

## Entradas

### Obligatorias

- Objetivo que debe resolver la skill.
- Situaciones en las que debe activarse.
- Resultado esperado.

### Recomendadas

- Ejemplos positivos y casos cercanos que no deben activarla.
- Archivos de entrada representativos.
- Restricciones de herramientas, seguridad y compatibilidad.
- Criterios de aceptación medibles.

## Salidas

1. Definición de la skill y recursos necesarios.
2. Casos de evaluación trazables.
3. Resultados separados por iteración y configuración.
4. Métricas y evidencias de cada criterio.
5. Feedback humano conservado para la siguiente revisión.

## Requisitos funcionales

- **SC-001:** capturar el propósito y los disparadores antes de redactar la skill.
- **SC-002:** preservar el nombre de una skill existente durante una mejora.
- **SC-003:** separar instrucciones esenciales y recursos de consulta progresiva.
- **SC-004:** generar entre dos y tres casos iniciales representativos cuando proceda.
- **SC-005:** ejecutar cada caso con la skill y una línea base comparable.
- **SC-006:** guardar resultados, tiempos y evaluación con un esquema estable.
- **SC-007:** mostrar los resultados al usuario antes de aplicar una nueva iteración.
- **SC-008:** generalizar el feedback y evitar cambios ajustados a un único ejemplo.
- **SC-009:** detener el ciclo cuando el usuario esté satisfecho o no haya mejora significativa.
- **SC-010:** impedir contenido malicioso o acciones que contradigan el propósito declarado.

## Tratamiento de errores

- Si falta contexto esencial, solicitarlo antes de crear casos de prueba.
- Si una herramienta no está disponible, adaptar el flujo y declarar la limitación.
- Si una evaluación falla por infraestructura, distinguirlo de un fallo funcional.
- Si el feedback contradice los criterios iniciales, confirmar el nuevo criterio antes de reescribir.

## Criterios de aceptación

- La descripción identifica claramente cuándo debe activarse la skill.
- Las instrucciones producen resultados coherentes en los casos acordados.
- Los recursos incluidos eliminan trabajo repetitivo real.
- Las evaluaciones conservan evidencia y permiten comparar iteraciones.
- El usuario puede revisar los resultados antes de publicar o instalar la skill.
- La revisión de seguridad no identifica comportamiento inesperado.