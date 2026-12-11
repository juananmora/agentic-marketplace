# Ejemplos de uso de APX Functional Test

## Escenario principal: aceptación de una operación CREATE

```text
Genera las pruebas funcionales Cucumber para ABCDR123 y la transacción ABCDT456-01-ES. Usa el XML como contrato oficial y clasifica la operación como CREATE.

Propón seis o más casos, incluidos dos happy paths y tres errores. Usa tags como ABCDT456_happypath1_data, setup/cleanup inline, @Isolated y hook @After. Genera acceptance/, payloads $testCase, Data Manager, README, TEST_CASES.csv y CHECKLIST.md. Ejecuta secuencial y con forkCount=4.
```

Resultado esperado: proyecto de aceptación ejecutable, escenarios suficientes y datos independientes sin interferencias en paralelo.

## Escenario de borde y seguridad: tag compartido y dato real

```text
El Feature actual reutiliza user_data en tres escenarios y contiene un número de tarjeta real en un payload.

Sustituye los datos por valores sintéticos, asigna un tag único por escenario, verifica estado limpio antes del setup y garantiza cleanup inline y con @After. Ejecuta en paralelo para comprobar que no existen carreras. No modifiques la lógica de negocio ni crees unit tests.
```

Resultado esperado: ningún dato real permanece, cada escenario controla solo sus datos y la ejecución paralela no presenta colisiones.

## Petición insuficiente y versión mejorada

Petición insuficiente:

```text
Haz pruebas Cucumber para APX.
```

Petición mejorada:

```text
Genera aceptación para la operación RETRIEVE de ABCDR123, asociada a ABCDT456-01-ES. Analiza XML, interfaz, DTOs, implementación y salida; si discrepan, usa el XML. Propón al menos cinco casos y confirma conmigo el patrón ABCDT456_{scenario}_data antes de escribir. Usa pasos predefinidos y crea custom steps solo si faltan aserciones. Valida ejecución secuencial y paralela.
```

Resultado esperado: la petición inicial requiere componente, operación, contratos y patrón de tags; la mejorada permite generar pruebas reproducibles y delimitadas.
