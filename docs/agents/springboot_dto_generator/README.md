# Generador de DTO para Spring Boot

El agente `springboot_dto_generator` crea modelos Java de solicitud y respuesta a partir de contratos documentados y convenciones existentes del proyecto.

## Uso

1. Proporcione el contrato OpenAPI, esquema JSON u otra especificación, y localice el servicio y los DTO existentes.
2. Identifique restricciones, precisión y campos sensibles que no sean evidentes en el contrato.
3. Revise las clases generadas y las pruebas de serialización, deserialización y validación.
4. Compruebe el resultado de la compilación y las pruebas con Maven o Gradle.

Los ejemplos JSON no determinan por sí solos si un campo es obligatorio ni su rango válido. El agente no debe inventar esos requisitos ni exponer datos sensibles en registros o representaciones.
