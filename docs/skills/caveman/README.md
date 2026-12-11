# caveman

Modo de comunicación ultracomprimido. El modelo responde con frases mínimas, sin artículos, relleno ni cortesías, y conserva intacto todo el contenido técnico: código, comandos, nombres de API y mensajes de error. En sesiones largas reduce entre un 65 % y un 75 % los tokens de salida.

| Dato | Valor |
|---|---|
| Plugin | `jon-plugin` |
| Entornos | GitHub Copilot y Codex |
| Nivel por defecto | `full` |
| Persistencia | Toda la sesión, hasta `stop caveman` o `normal mode` |
| Ahorro típico | 65–75 % de tokens de salida |

## Cuándo usarla

- Sesiones largas de depuración en las que solo interesan el diagnóstico y el arreglo.
- Equipos que trabajan con cuotas de tokens o con modelos de pago por uso.
- Revisiones rápidas de código en las que el detalle técnico importa más que la redacción.
- Usuarios avanzados que ya conocen el contexto y no necesitan explicaciones.

> **No la uses** para documentación destinada a terceros, mensajes de commit, descripciones de PR ni formación. En esos casos la skill escribe en prosa normal de forma automática.

## Cómo activarla

```text
/caveman              # nivel full (por defecto)
/caveman lite         # compresión ligera, frases completas
/caveman ultra        # compresión extrema, abreviaturas y flechas
stop caveman          # vuelve a la prosa normal
```

También se activa al pedir «menos tokens», «sé breve» o «modo caveman».

## Niveles de intensidad

| Nivel | Qué cambia | Ideal para |
|---|---|---|
| `lite` | Quita relleno y matices; mantiene artículos y frases completas | Conversaciones con negocio o perfiles mixtos |
| `full` | Quita artículos, admite fragmentos y sinónimos cortos | Desarrollo diario |
| `ultra` | Abrevia (DB, auth, fn, req), usa flechas para la causalidad | Depuración intensiva |
| `wenyan-*` | Registro de chino clásico con tres grados de compresión | Experimentación y máximo ahorro |

## Antes y después

Pregunta: *«¿Por qué mi componente React se vuelve a renderizar?»*

> **Prosa normal.** Tu componente se vuelve a renderizar porque creas una nueva referencia de objeto en cada render. Envolverlo en `useMemo` soluciona el problema.

> **full.** Nueva ref de objeto en cada render. Prop objeto inline = nueva ref = re-render. Envuelve en `useMemo`.

> **ultra.** Obj inline → nueva ref → re-render. `useMemo`.

## Regla de claridad automática

caveman vuelve temporalmente a la prosa completa cuando la compresión podría causar errores:

1. Avisos de seguridad.
2. Confirmaciones de acciones irreversibles, como borrados o migraciones.
3. Secuencias de varios pasos en las que el orden importa.
4. Preguntas repetidas o peticiones de aclaración.

Cuando la parte delicada queda clara, retoma el modo comprimido.

## Documentación relacionada

- [Especificación](specification.md): contrato de comportamiento, reglas y límites.
- [Ejemplos](examples.md): casos reales de uso con cada nivel.