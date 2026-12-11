# Spring Boot DTO Generator

> Genera y valida DTO Java para los contratos de servicios Spring Boot, conservando nombres JSON, tipos, nulabilidad y precisión.

## Cuándo usarlo

| Situación | Encaje | Alternativa recomendada |
|---|---|---|
| Crear request y response desde un contrato OpenAPI | Ideal | — |
| Alinear DTO existentes con un contrato que ha cambiado | Ideal | — |
| Construir el servicio completo alrededor de los DTO | Parcial | `springboot_construction` |
| Definir el contrato desde cero | No | `springboot_project_specifier` |

## Cómo invocarlo

```text
Genera los DTO de entrada y salida para /customers según api/openapi.yaml.
Usa records si el proyecto ya los usa, conserva los nombres JSON y añade
pruebas de serialización y validación.
```

## Cómo trabaja

1. **Lee el contrato** y localiza los DTO existentes para respetar su estilo (records, Lombok o clases).
2. **Mapea los tipos** con precisión: `decimal` a `BigDecimal`, fechas a `java.time`, enumeraciones cerradas.
3. **Aplica validaciones** solo cuando el contrato las define (`required`, `minLength`, `pattern`).
4. **Protege datos sensibles:** excluye tokens y credenciales de `toString` y de los registros.
5. **Prueba** la serialización, la deserialización y la validación con datos ficticios.

## Correspondencia de tipos

| OpenAPI | Java |
|---|---|
| `string` + `format: date-time` | `OffsetDateTime` |
| `number` + `format: decimal` | `BigDecimal` |
| `integer` + `format: int64` | `Long` |
| `array` de objetos | `List<NestedDto>` |
| `enum` | `enum` Java con `@JsonValue` si el valor JSON difiere |

> **Regla de oro:** la obligatoriedad, los rangos y los formatos que el contrato no especifica no se inventan.

## Agentes relacionados

- `springboot_construction`: integra los DTO en controlador, servicio y persistencia.
- `springboot_exception_handler`: traduce los errores de validación al contrato HTTP.