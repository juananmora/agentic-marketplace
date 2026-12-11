# Ejemplos del generador de DTO para Spring Boot

## Contrato de cliente

```text
Implementa CustomerRequest y CustomerResponse según el contrato OpenAPI del repositorio. Mantén los nombres JSON y los objetos anidados. Usa la versión y las convenciones de DTO existentes; añade pruebas de serialización, deserialización y validación.
```

Resultado esperado: modelos compatibles con el contrato y pruebas ejecutadas con el sistema de construcción existente.

## Precisión y datos sensibles

```text
El contrato define amount como decimal exacto y contiene accessToken. Conserva la precisión y evita que el token aparezca en representaciones o registros. Usa únicamente datos ficticios en las pruebas.
```

Resultado esperado: el importe conserva su precisión y las pruebas no exponen el token. La obligatoriedad o los rangos no especificados no se inventan.
