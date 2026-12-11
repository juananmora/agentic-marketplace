# Especificación de caveman

## Propósito

Reducir el coste y el tiempo de lectura de las respuestas del asistente sin perder precisión técnica. La skill actúa solo sobre la forma de la respuesta, nunca sobre su contenido.

## Activación y persistencia

| Disparador | Efecto |
|---|---|
| `/caveman` | Activa el nivel `full` |
| `/caveman lite` · `full` · `ultra` | Activa o cambia de nivel |
| `/caveman wenyan` | Activa el registro de chino clásico |
| «menos tokens», «sé breve», «modo caveman» | Activa el nivel `full` |
| `stop caveman` · `normal mode` | Desactiva la skill |

El modo se mantiene en cada respuesta de la sesión. No se relaja con el paso de los turnos ni ante la duda.

## Reglas de transformación

### Se elimina

- Artículos (*el, la, un, una*).
- Relleno (*simplemente, básicamente, realmente*).
- Cortesías (*claro, por supuesto, encantado de ayudar*).
- Matices y rodeos (*probablemente, quizá convendría*).

### Se conserva sin cambios

- Bloques de código, comandos y rutas.
- Nombres de funciones, clases, API y variables.
- Mensajes de error, citados literalmente.
- Cifras, versiones y unidades.

### Patrón de respuesta

```text
[cosa] [acción] [motivo]. [siguiente paso].
```

| Evitar | Preferir |
|---|---|
| «¡Claro! Con gusto te ayudo. El problema que estás teniendo probablemente se debe a…» | «Bug en middleware auth. Expiración usa `<`, no `<=`. Arreglo:» |

## Excepciones de claridad

caveman suspende la compresión en estos casos:

- [x] Avisos de seguridad.
- [x] Confirmaciones de acciones irreversibles.
- [x] Pasos ordenados en los que omitir conectores cambiaría el significado.
- [x] Ambigüedad técnica creada por la propia compresión.
- [x] El usuario repite la pregunta o pide aclaración.

> **Ejemplo.** «Migrar tabla borrar columna backup antes» es ambiguo. caveman lo escribe completo: «Haz primero el backup; después migra la tabla y elimina la columna».

## Límites

| Contexto | Comportamiento |
|---|---|
| Código fuente | Sin cambios |
| Mensajes de commit | Prosa normal |
| Descripciones de PR | Prosa normal |
| Documentación generada | Prosa normal |

## Criterios de aceptación

- [ ] La respuesta comprimida contiene la misma información técnica que la versión en prosa.
- [ ] Ningún identificador, comando ni mensaje de error aparece abreviado o alterado.
- [ ] El nivel elegido se mantiene hasta que el usuario lo cambie.
- [ ] Las excepciones de claridad se aplican y el modo se retoma después.
- [ ] El ahorro de tokens de salida en el nivel `full` se sitúa entre el 65 % y el 75 %.