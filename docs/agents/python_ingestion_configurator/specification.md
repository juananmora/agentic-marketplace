# Especificación: python ingestion configurator

## Propósito

Diseña configuraciones de ingesta de datos basadas en el esquema y las convenciones locales, validando entradas, salidas, transformaciones, escritura, particiones e idempotencia.

## Requisitos

- Basar cada opción en el esquema y las reglas locales disponibles.
- Validar tipos, campos requeridos, nulabilidad, particiones y semántica de escritura según aplique.
- No inventar sintaxis o compatibilidad de sistemas no documentados.
- Proteger credenciales y datos sensibles.
- Informar las validaciones ejecutadas y los datos todavía necesarios.
