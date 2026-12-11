# Especificación: python data quality configurator

## Propósito

Diseña configuraciones de calidad de datos a partir de esquemas y reglas documentadas en el proyecto; valida tipos, nulos, rangos, unicidad y manejo de errores sin inventar sintaxis de herramientas.

## Requisitos

- Basar cada opción en el esquema y las reglas locales disponibles.
- Validar tipos, campos requeridos, nulabilidad, particiones y semántica de escritura según aplique.
- No inventar sintaxis o compatibilidad de sistemas no documentados.
- Proteger credenciales y datos sensibles.
- Informar las validaciones ejecutadas y los datos todavía necesarios.
