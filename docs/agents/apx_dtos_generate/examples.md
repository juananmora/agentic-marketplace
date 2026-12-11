# Ejemplos de uso de APX DTO Generator

## Escenario principal: generar contratos Request y Response

```text
Genera el módulo ABCDC123 desde input/json_Input.json e input/json_Output.json. Lee también todos los Markdown de input/ y la bitácora.

Conserva objetos anidados y arrays, usa BigDecimal para importes, genera enums para valores fijos y marca campos obligatorios con MANDATORY. Incluye getters/setters, Serializable, equals, hashCode y toString; compila, prueba y acredita al menos 80 % de cobertura.
```

Resultado esperado: el agente crea exclusivamente el módulo DTO y demuestra que todos los campos de ambos JSON están representados.

## Escenario de borde y seguridad: datos sensibles y tipo ambiguo

```text
El contrato incluye cardNumber, pin y accessToken. Deben existir como campos del DTO, pero toString() debe representarlos como "***". El campo amount aparece como 10.25 y debe mantener precisión monetaria.

Si no puede determinarse si customerId es Integer o Long, detén ese campo y solicita aclaración. No generes librerías, transacciones ni catálogo de errores.
```

Resultado esperado: el agente usa `BigDecimal`, protege los campos sensibles y no inventa el tipo ambiguo ni amplía el alcance.

## Petición insuficiente y versión mejorada

Petición insuficiente:

```text
Crea los DTOs del cliente.
```

Petición mejorada:

```text
Crea ABCDC123 en artifact/dtos usando los JSON completos de input/. La raíz de entrada será CustomerRequest y la de salida CustomerResponse. Mantén el anidamiento, inicializa listas obligatorias, coloca enums en el subpaquete .enums y usa implementaciones nativas para equals/hashCode. Entrega la matriz campo-origen-clase y ejecuta compilación y pruebas.
```

Resultado esperado: la primera petición requiere contratos, identificador y tipos; la segunda delimita una generación DTO verificable.
