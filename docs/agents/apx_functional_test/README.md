# APX Functional Test

## Propósito

APX Functional Test genera y ejecuta pruebas funcionales Cucumber para librerías y transacciones BBVA APX. Construye un proyecto Maven `acceptance/` independiente, escenarios OK/KO, payloads y datos aislados para que la ejecución secuencial y paralela sea reproducible.

## Flujo del agente

![Diagrama UML de secuencia del flujo de APX Functional Test](images/apx-functional-test-sequence.svg)

El agente detecta la librería, analiza XML, interfaz, DTOs, implementación y salida, presenta los escenarios y el patrón de tags, genera los artefactos de aceptación y valida que no existan carreras en paralelo.

## Cuándo utilizarlo

- Crear un proyecto raíz `acceptance/` para una librería o transacción APX.
- Generar Feature files, JSON de petición y datos de Data Manager.
- Configurar `IntegrationTest` y Backend Testing.
- Ejecutar pruebas Cucumber secuenciales y paralelas.
- Documentar casos en README, `TEST_CASES.csv` y `CHECKLIST.md`.

No debe utilizarse para implementar lógica de negocio, crear DTOs o mappers, generar pruebas unitarias ni mocks VBank del patrón ASO.

## Requisitos previos

- Existe una librería APX identificable o el usuario proporciona su ruta manualmente.
- XML de transacción, interfaz, DTOs, implementación y salida están accesibles.
- El XML contiene el contrato oficial; ante conflicto con DTOs, prevalece el XML.
- Se conoce o confirma el patrón de tags de Data Manager.
- Maven puede resolver Backend Testing y ejecutar `acceptance/`.

## Cómo utilizarlo

1. Seleccione `apx_functional_test` e indique la librería o transacción objetivo.
2. Permita que el agente detecte el componente; si hay varios, seleccione uno.
3. Revise el resumen de operación, campos y casos OK/KO.
4. Confirme el patrón de tag único para cada escenario.
5. Revise las ejecuciones `mvn verify` secuencial y con cuatro forks.

## Resultado esperado

- Proyecto `acceptance/` independiente con POM y runner configurados.
- Feature con mínimo de casos según tipo de operación, al menos dos happy paths y tres errores cuando aplique la definición de terminado.
- Setup, verificación previa y cleanup inline en cada `@HAPPYPATH`, más hook `@After` de respaldo.
- Tags únicos y datos Data Manager en array JSON con metadatos de aislamiento.
- Payloads dirigidos por `$testCase`, sin steps personalizados para casos básicos.
- Ejecución secuencial y paralela correcta, sin carreras, con informe y documentación.

## Límites y revisión humana

- El agente no modifica la lógica de la aplicación ni crea DTOs, mappers o unit tests.
- Los custom steps solo se crean para cabeceras o aserciones que no cubren los pasos predefinidos.
- Si detecta varias librerías, debe pedir selección; si no encuentra ninguna, pasa a modo manual.
- URLs, perfiles y credenciales de entorno deben ser aportados por mecanismos seguros, nunca incrustados.

## Seguridad

Los datos de prueba deben ser sintéticos, aislados y eliminables. Los tags no se reutilizan entre escenarios; el cleanup debe ejecutarse incluso ante fallo. No se incorporan secretos, identificadores reales ni datos productivos en Features o payloads.

## Responsabilidad

El equipo propietario valida que escenarios, datos, URLs y expectativas representen el entorno de aceptación y que la limpieza no afecte información ajena.
