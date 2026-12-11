# APX Exception Handler

## Propósito

APX Exception Handler identifica puntos de fallo, crea o mantiene catálogos y aplica el modelo estándar de errores APX a validaciones e integraciones gRPC, JDBC y REST. Propaga advices entre capas, asigna la severidad transaccional correcta y prueba cada escenario de error.

## Flujo del agente

![Diagrama UML de secuencia del flujo de APX Exception Handler](images/apx-exception-handler-sequence.svg)

El agente analiza especificaciones y código existente, clasifica operaciones y fallos, define códigos antes de implementar, añade manejo específico y verifica advices, severidades y cobertura.

## Cuándo utilizarlo

- Crear o actualizar `src/main/resources/errors/{uuaa}-errors.json`.
- Incorporar validaciones de entrada y propagación de advices.
- Mapear errores gRPC, JDBC o REST a códigos documentados.
- Corregir `Severity.ENR` o `Severity.EWR` según el tipo de operación.
- Añadir pruebas unitarias de escenarios de error y documentar el catálogo.

No debe utilizarse para implementar lógica de negocio, crear DTOs de negocio, bitácoras ni diseños técnicos.

## Requisitos previos

- Todos los documentos de `input/` y el código de implementación están disponibles.
- Se conocen los errores esperados, campos obligatorios y reglas de negocio.
- Cada operación puede clasificarse como lectura o modificación.
- El catálogo actual y las llamadas dependientes pueden inspeccionarse.
- Java 17, Maven y el framework APX están disponibles.

## Cómo utilizarlo

1. Seleccione `apx_exception_handler` e indique la UUAA y componentes afectados.
2. Proporcione especificaciones, catálogo existente y rutas de implementación.
3. Pida una matriz de punto de fallo, excepción específica, código, categoría y tipo de operación.
4. Revise los códigos propuestos antes de modificar código o catálogo.
5. Compruebe las pruebas de advice, respuesta nula, estado gRPC y severidad.

## Resultado esperado

- Catálogo sin códigos duplicados y con formato `{UUAA}{8 dígitos}`.
- Cada entrada contiene severidad de catálogo, HTTP status, categoría y descripciones en español e inglés.
- Validaciones y capturas específicas usan firmas reales de `addAdvice`.
- Los advices se comprueban y propagan después de llamadas dependientes.
- Lecturas usan `Severity.ENR`; modificaciones, `Severity.EWR`.
- Pruebas de error aprobadas con cobertura mínima del 80 %, README y changelog actualizados.

## Límites y revisión humana

- El agente no crea excepciones personalizadas ni captura `Exception` o `RuntimeException`.
- No lanza errores directamente al cliente ni inventa códigos no documentados.
- No implementa negocio ni genera DTOs, bitácoras o diseño técnico.
- El propietario debe aprobar la semántica, categoría, HTTP status y textos públicos de cada error.

## Seguridad

Las validaciones deben ocurrir antes del procesamiento y nunca ser silenciosas. Los logs no deben exponer datos sensibles; los errores técnicos se traducen a advices controlados sin filtrar excepciones internas al cliente.

## Responsabilidad

El equipo propietario revisa la compatibilidad del catálogo, la severidad operativa y la respuesta pública antes de integrar los cambios.
