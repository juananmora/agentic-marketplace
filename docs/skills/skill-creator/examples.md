# Ejemplos de uso de Skill Creator

## Crear una skill desde cero

```text
Quiero una skill que revise contratos OpenAPI antes de publicar una API.
Debe detectar cambios incompatibles, operaciones sin códigos de error y ejemplos
que no validen contra el esquema. El resultado debe ser un informe Markdown con
hallazgos bloqueantes, importantes y sugerencias.
```

Resultado esperado: Skill Creator concreta los disparadores, propone casos positivos y negativos, crea una estructura mínima y presenta resultados comparables antes de empaquetarla.

## Mejorar una skill existente

```text
La skill de notas de versión funciona para cambios pequeños, pero omite migraciones
y cambios incompatibles. Usa los ejemplos que hay en evals/, añade esos dos casos
y compara la versión actual con una revisión mejorada.
```

Resultado esperado: se conserva el nombre original, se toma una línea base, se amplían los casos sin sobreajustar las instrucciones y se muestran diferencias verificables entre ambas versiones.

## Crear una skill con recursos reutilizables

```text
Necesito una skill que convierta inventarios CSV en diagramas de dependencias.
Todos los casos terminan normalizando las mismas columnas. Incluye un script para
esa normalización y una referencia con el esquema de entrada permitido.
```

Resultado esperado: la lógica determinista se mueve a `scripts/`, el esquema se documenta en `references/` y `SKILL.md` explica cuándo cargar y ejecutar cada recurso.

## Optimizar la activación

```text
La skill se activa cuando pido cualquier diagrama, aunque solo debería hacerlo
para dependencias entre servicios. Crea casos difíciles de activación y no activación,
revísalos conmigo y optimiza la descripción sin cambiar el propósito.
```

Resultado esperado: se prepara un conjunto equilibrado de consultas cercanas, se valida con el usuario y se selecciona la descripción con mejor resultado sobre datos reservados.

## Petición insuficiente

Petición que requiere aclaración:

```text
Hazme una skill mejor.
```

Skill Creator debe preguntar qué tarea resuelve, quién la usará, cuándo debe activarse y cómo se reconocerá un resultado correcto antes de generar archivos o evaluaciones.