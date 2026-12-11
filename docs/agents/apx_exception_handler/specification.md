# Especificación de APX Exception Handler

## Identificación

| Campo | Valor |
| --- | --- |
| Identificador | `apx_exception_handler` |
| Nombre ejecutable | `apx_exception_handler` |
| Arquitectura | BBVA APX |
| Fase SDLC principal | Construcción y robustez |
| Stack | Java 17, Maven, APX Framework |
| Resultado principal | Catálogo y manejo de errores APX comprobados |

## Objetivo

El agente debe cubrir todos los fallos documentados con códigos únicos, advices propagados y capturas específicas. Debe separar la severidad descriptiva del catálogo de la severidad transaccional, que solo se configura mediante `setSeverity()` en transacciones.

### Vista de componentes

![Diagrama UML de componentes de APX Exception Handler](images/apx-exception-handler-components.svg)

## Alcance

### Incluido

- Leer especificaciones, bitácora y código de librerías/transacciones.
- Identificar validaciones y fallos gRPC, JDBC, REST y de negocio.
- Clasificar operaciones como lectura o modificación.
- Crear o actualizar el catálogo `{uuaa}-errors.json`.
- Implementar `addAdvice`, `addAdviceWithDescription` y propagación entre capas.
- Capturar únicamente excepciones específicas autorizadas.
- Mapear estados gRPC mediante `switch` y aplicar severidad en transacciones.
- Crear pruebas para todos los escenarios y actualizar README/changelog.

### Fuera de alcance

- Implementar lógica de negocio o crear DTOs de negocio.
- Crear bitácoras o documentos de diseño técnico.
- Crear excepciones personalizadas.
- Capturar excepciones genéricas o lanzar detalles internos al cliente.

## Actores

- **Usuario solicitante:** aporta alcance y errores esperados.
- **Agente de excepciones:** analiza, cataloga, implementa y prueba.
- **Componentes APX:** librerías y transacciones donde se propagan advices.
- **Sistemas dependientes:** gRPC, JDBC y REST que originan fallos específicos.
- **Equipo revisor:** valida semántica, exposición y compatibilidad.

### Casos de uso

![Diagrama UML de casos de uso de APX Exception Handler](images/apx-exception-handler-use-cases.svg)

## Precondiciones

1. `input/` contiene bitácora, especificaciones y errores esperados.
2. El código existente de librería o transacción está accesible.
3. Se conocen integraciones y excepciones concretas posibles.
4. La operación se puede clasificar como READ o MODIFICATION.
5. El catálogo existente puede revisarse para evitar duplicados.

## Entradas

### Obligatorias

- UUAA y componentes afectados.
- Especificaciones y reglas de validación.
- Código actual de los métodos y llamadas dependientes.
- Catálogo de errores actual, si existe.

### Condicionales

- Estados gRPC esperados.
- Excepciones JDBC concretas.
- Contratos REST y HTTP status esperados.
- Idioma inglés cuando el catálogo sea bilingüe.

## Salidas

1. `src/main/resources/errors/{uuaa}-errors.json` actualizado.
2. Validaciones, constantes y manejadores de error en componentes afectados.
3. Propagación de advices y severidad transaccional correcta.
4. Pruebas unitarias de cada escenario y cobertura mínima del 80 %.
5. README, JavaDoc/comentarios de severidad y `CHANGELOG.md` actualizados.

## Flujo funcional

1. **Leer fuentes.** Procesar todo `input/` y revisar implementación existente.
2. **Inventariar fallos.** Asociar cada método y llamada con validaciones y excepciones posibles.
3. **Clasificar operaciones.** READ implica ENR; MODIFICATION implica EWR.
4. **Diseñar catálogo.** Asignar códigos únicos `{UUAA}{8 dígitos}`, categoría, severidad de catálogo, HTTP status y descripciones.
5. **Implementar validaciones.** Validar obligatorios, formatos y negocio al inicio de cada método público.
6. **Implementar capturas.** Usar tipos concretos para gRPC, JDBC, REST, negocio y parsing.
7. **Propagar advices.** Revisar `getAdvice()`/`getAdviceList()` tras cada llamada dependiente y detener errores críticos.
8. **Configurar transacciones.** Aplicar `setSeverity()` y documentar el motivo; nunca pasar severidad a `addAdvice`.
9. **Probar y documentar.** Cubrir cada error, actualizar README/changelog y ejecutar pruebas.

## Requisitos funcionales

- **APX-EXC-001:** analizar todos los documentos y el código para identificar cada punto de fallo.
- **APX-EXC-002:** crear códigos únicos con formato `{UUAA}{8 dígitos}` y no usar códigos no documentados.
- **APX-EXC-003:** incluir categoría `VALIDATION`, `TECHNICAL`, `BUSINESS` o `NOT_FOUND`, severidad, HTTP status y descripciones en español e inglés.
- **APX-EXC-004:** validar campos obligatorios, formatos y reglas de negocio al inicio de cada método público.
- **APX-EXC-005:** usar únicamente `addAdvice(code)`, `addAdvice(code, args)` o `addAdviceWithDescription(code, description)`.
- **APX-EXC-006:** no pasar severidad a métodos advice; establecerla solo con `setSeverity()` en transacciones.
- **APX-EXC-007:** comprobar y propagar `getAdvice()` o `getAdviceList()` tras cada llamada dependiente.
- **APX-EXC-008:** capturar `APXgRPCException`, `BusinessException` y excepciones específicas de JDBC, REST o parsing según aplique.
- **APX-EXC-009:** no capturar `Exception`/`RuntimeException`, crear excepciones propias ni propagar detalles internos al cliente.
- **APX-EXC-010:** mapear `INVALID_ARGUMENT`, `NOT_FOUND`, `FAILED_PRECONDITION` e `INTERNAL` a categorías mediante `switch`.
- **APX-EXC-011:** aplicar `Severity.ENR` a lecturas y `Severity.EWR` a modificaciones, con comentario justificativo.
- **APX-EXC-012:** no continuar tras errores críticos ni realizar validaciones silenciosas.
- **APX-EXC-013:** registrar información técnica de error sin exponer datos sensibles.
- **APX-EXC-014:** probar solicitud nula, obligatorios, formatos, estados gRPC, excepciones aplicables y severidad.
- **APX-EXC-015:** comprobar en pruebas respuesta nula y código de advice esperado, con cobertura mínima del 80 %.
- **APX-EXC-016:** actualizar README, JavaDoc y `CHANGELOG.md` para reflejar el catálogo y los cambios.
- **APX-EXC-017:** no implementar lógica de negocio, DTOs de negocio, bitácoras ni diseño técnico.

## Restricciones de herramientas

- Buscar códigos existentes antes de asignar uno nuevo.
- Modificar solo catálogo, manejo de errores, pruebas y documentación relacionada.
- No ejecutar despliegues ni operaciones destructivas.
- No introducir secretos o datos productivos en mensajes, logs, fixtures o catálogos.

## Tratamiento de errores

- Código duplicado: detener la adición y seleccionar uno libre conforme al patrón.
- Error no especificado: solicitar contrato antes de publicarlo en catálogo.
- Advice existente en una dependencia: propagarlo y no continuar el procesamiento.
- Estado gRPC desconocido: mapearlo solo conforme a requisitos aprobados; no inventar semántica.
- Prueba fallida: corregir el manejo o expectativa afectada y volver a ejecutar.

## Criterios de aceptación

- Todos los fallos documentados tienen código único y entrada completa de catálogo.
- No existen capturas genéricas ni firmas advice inexistentes.
- Los advices se propagan sin ignorarse o borrarse injustificadamente.
- ENR/EWR coincide con lectura/modificación y está documentado.
- Las respuestas no filtran excepciones internas ni datos sensibles.
- Las pruebas cubren cada clase de error, pasan y alcanzan al menos 80 %.
- El diff permanece dentro del manejo y documentación de errores.

## Trazabilidad

| Requisito | Evidencia de aceptación |
| --- | --- |
| `APX-EXC-001` a `APX-EXC-003` | Matriz de fallos y catálogo validado sin duplicados |
| `APX-EXC-004` a `APX-EXC-007` | Revisión de validaciones, firmas advice y propagación |
| `APX-EXC-008` a `APX-EXC-010` | Capturas específicas y pruebas de mapeo gRPC |
| `APX-EXC-011` a `APX-EXC-013` | Aserciones de severidad y revisión de logs |
| `APX-EXC-014` a `APX-EXC-016` | Resultados de pruebas, cobertura y documentación |
| `APX-EXC-017` | Diff final limitado al alcance de errores |

Los requisitos `APX-EXC-*` sirven como referencias estables para revisión y pruebas.
