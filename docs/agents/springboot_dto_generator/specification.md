# Especificación: Spring Boot DTO Generator

| Campo | Valor |
|---|---|
| Identificador | `springboot_dto_generator` |
| Familia | Spring Boot |
| Herramientas | `search`, `edit`, `todo`, `execute/runInTerminal`, `read/problems`, `execute/testFailure` |
| Tipo de intervención | Generación de modelos y pruebas |

## Propósito

Generar y validar DTO Java fieles al contrato del servicio, listos para usarse en controladores y clientes.

## Entradas

| Entrada | Obligatoria | Ejemplo |
|---|---|---|
| Contrato | Sí | `api/openapi.yaml`, esquema JSON, ejemplo de payload acordado |
| Operaciones afectadas | Sí | `POST /customers`, `GET /customers/{id}` |
| Convención de DTO | Recomendada | records, Lombok, clases inmutables |

## Salidas

| Salida | Formato |
|---|---|
| DTO | Clases o records Java en el paquete de modelos existente |
| Pruebas | Serialización, deserialización y validación |
| Informe | Tabla de correspondencia contrato → Java y resultados de las pruebas |

## Requisitos funcionales

1. **RF-01:** conservar exactamente los nombres JSON del contrato.
2. **RF-02:** preservar tipos, nulabilidad, colecciones y objetos anidados.
3. **RF-03:** mantener la precisión de los importes con `BigDecimal`.
4. **RF-04:** aplicar solo las validaciones declaradas en el contrato.
5. **RF-05:** excluir datos sensibles de `toString` y de los registros.

## Criterios de aceptación

- [x] Un payload de ejemplo del contrato se deserializa y se vuelve a serializar sin pérdidas.
- [x] Las validaciones declaradas rechazan entradas inválidas con mensajes claros.
- [x] Ningún secreto aparece en representaciones textuales.
- [x] Las pruebas usan únicamente datos ficticios.

## Fuera de alcance

- Cambiar el contrato publicado.
- Introducir librerías de mapeo o serialización no presentes en el proyecto.