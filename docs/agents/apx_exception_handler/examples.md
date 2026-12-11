# Ejemplos de uso de APX Exception Handler

## Escenario principal: errores gRPC en una consulta

```text
Analiza ABCDR123 y ABCDT456. La operación es de consulta y llama a un servicio gRPC.

Crea o actualiza el catálogo de ABCD, mapea INVALID_ARGUMENT, NOT_FOUND, FAILED_PRECONDITION e INTERNAL con un switch sobre APXgRPCException, propaga los advices y aplica Severity.ENR en la transacción. Añade pruebas por estado y actualiza README y CHANGELOG.md.
```

Resultado esperado: códigos únicos y documentados, capturas específicas, advice propagado, severidad ENR y pruebas de respuesta nula/código esperado.

## Escenario de borde y seguridad: captura genérica y filtrado interno

```text
Revisa el manejo de errores de una operación de alta. Actualmente captura RuntimeException y devuelve exception.getMessage() al cliente.

Sustituye únicamente las capturas que puedan tiparse con las excepciones APX/JDBC/REST autorizadas, evita filtrar el mensaje interno, usa advices catalogados y aplica Severity.EWR. Si no puede determinarse un tipo concreto, informa el bloqueo; no crees una excepción personalizada.
```

Resultado esperado: desaparece la captura genérica, el cliente recibe un error controlado y no se expone información interna.

## Petición insuficiente y versión mejorada

Petición insuficiente:

```text
Arregla todos los errores.
```

Petición mejorada:

```text
Gestiona los fallos de ABCDR123Impl para la consulta de cliente. Usa las especificaciones de input/, el catálogo existente y el código real para identificar obligatorios, NoResultException, TimeoutException y RestClientException. Propón códigos antes de editar, conserva Severity.ENR en ABCDT456 y crea pruebas de cada escenario. No implementes lógica de negocio ni DTOs.
```

Resultado esperado: la petición inicial requiere componente, operación y fallos esperados; la segunda permite cambios acotados y trazables.
