# Ejemplos de uso de APX Bitácora

## Escenario principal: documentar una transacción

```text
Genera la bitácora y el catálogo de errores para la transacción ABCDT123-01-ES.

Lee todos los archivos de input/ y usa únicamente las librerías y patrones de error de EXAMPLE/. La bitácora debe incluir las seis secciones obligatorias en inglés. Las descripciones del catálogo deben estar en español. El requisito documenta un cambio funcional, por lo que debes actualizar CHANGELOG.md.

Entrega una matriz que relacione cada sección y error con su fuente.
```

Resultado esperado: el agente identifica UUAA, tipo, versión y país; crea la bitácora y un JSON válido; actualiza el changelog con justificación y no genera Java.

## Escenario de borde y seguridad: referencia no autorizada

```text
Revisa input/ABCD_Bitacora.md. La propuesta menciona la librería ABCDR999 y un código ABCD00000042, pero ninguno aparece en los archivos de referencia de EXAMPLE/.

No inventes equivalencias ni modifiques EXAMPLE/. Informa qué evidencia falta y conserva los documentos sin incorporar esas referencias hasta que se resuelva la discrepancia. Comprueba además que no haya credenciales ni datos productivos.
```

Resultado esperado: el agente bloquea las referencias no autorizadas, reporta la evidencia faltante y no altera ejemplos, código ni catálogos con información inventada.

## Petición insuficiente y versión mejorada

Petición insuficiente:

```text
Haz la bitácora de este proyecto.
```

Petición mejorada:

```text
Crea input/ABCD_Bitacora.md para la librería ABCDR123 usando todos los requisitos de input/. Confirma primero la UUAA, el alcance y las seis secciones requeridas. Contrasta librerías con EXAMPLE/librerias_APX_bbva.json y errores con EXAMPLE/errors_type.json. No actualices CHANGELOG.md porque este trabajo no documenta cambios de código. Informa cualquier contradicción antes de escribir.
```

Resultado esperado: con la petición inicial el agente solicita componente, fuentes y criterio de changelog; con la versión mejorada puede generar documentación acotada y trazable.
