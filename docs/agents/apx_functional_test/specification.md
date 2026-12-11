# Especificación de APX Functional Test

## Identificación

| Campo | Valor |
| --- | --- |
| Identificador | `apx_functional_test` |
| Nombre ejecutable | `apx_functional_test` |
| Arquitectura | BBVA APX |
| Fase SDLC principal | Pruebas funcionales y aceptación |
| Stack | Cucumber BDD, Maven, Backend Testing |
| Resultado principal | Proyecto `acceptance/` aislado y ejecutable |

## Objetivo

El agente debe derivar pruebas funcionales APX de contratos y código reales, con escenarios reproducibles y datos independientes. La eliminación de condiciones de carrera es obligatoria mediante identificadores y tags únicos, verificación previa y limpieza garantizada.

### Vista de componentes

![Diagrama UML de componentes de APX Functional Test](images/apx-functional-test-components.svg)

## Alcance

### Incluido

- Detectar y analizar librerías APX en DU o standalone.
- Usar XML transaccional como fuente de verdad de obligatoriedad, tamaños, tipos y listas.
- Analizar interfaz, DTOs, implementación y salida para derivar escenarios y aserciones.
- Generar Feature, runner, payloads, Data Manager, POM y custom steps solo cuando sean necesarios.
- Aplicar setup/cleanup inline, tags únicos, `@Isolated` y hook `@After`.
- Ejecutar `mvn verify` secuencial y en paralelo con cuatro forks.
- Generar README, `TEST_CASES.csv`, `CHECKLIST.md` e informe.

### Fuera de alcance

- Implementar o modificar lógica de negocio.
- Crear mappers o DTOs.
- Crear pruebas unitarias.
- Crear mocks VBank del patrón ASO.
- Compartir tags o datos mutables entre escenarios.

## Actores

- **Usuario solicitante:** selecciona el componente y confirma patrón de datos.
- **Agente funcional:** analiza, diseña, genera y ejecuta aceptación.
- **Componente APX:** aporta XML, interfaz, DTOs, implementación y respuesta.
- **Backend Testing/Data Manager:** ejecuta pasos y gestiona datos por tags.
- **Equipo revisor:** valida cobertura funcional y aislamiento.

### Casos de uso

![Diagrama UML de casos de uso de APX Functional Test](images/apx-functional-test-use-cases.svg)

## Precondiciones

1. El repositorio contiene una librería objetivo o el usuario la identifica manualmente.
2. El XML de transacción y los contratos relacionados son accesibles.
3. Puede determinarse el tipo SEARCH, CREATE, UPDATE, RETRIEVE o DELETE.
4. Se dispone de URLs y perfil de prueba por configuración segura.
5. Maven puede resolver `backend-testing-runner-all-jdk11` y módulos requeridos.

## Entradas

### Obligatorias

- Librería o transacción objetivo.
- XML transaccional oficial.
- Interfaz, DTOs de entrada/salida e implementación.
- Patrón de tags de Data Manager confirmado por el usuario.

### Recomendadas

- Errores esperados y datos límite.
- Perfil de usuario y cabeceras APX.
- URLs del backend por entorno.
- Restricciones de paralelismo del pipeline.

## Salidas

1. `acceptance/pom.xml` con Backend Testing y Failsafe.
2. `IntegrationTest.java` anotado y custom steps únicamente si son necesarios.
3. Feature `{UUAA}R{CODE}-T{TX}.feature` con escenarios OK y KO.
4. Payloads JSON y `dataManager/dataManagerTags.txt` como array JSON.
5. README, `TEST_CASES.csv`, `CHECKLIST.md` e informe de ejecución.

## Flujo funcional

1. **Detectar componente.** Buscar implementaciones APX; continuar con una, pedir selección entre varias o activar modo manual si no hay ninguna.
2. **Analizar contrato.** Leer XML, interfaz, DTOs, implementación y salida; el XML prevalece ante discrepancias.
3. **Clasificar operación.** SEARCH/CREATE/UPDATE requieren al menos seis casos; RETRIEVE cinco; DELETE cuatro.
4. **Proponer escenarios.** Presentar campos, casos OK/KO y patrón de tags antes de generar.
5. **Crear acceptance.** Generar proyecto Maven independiente, runner y recursos.
6. **Aislar datos.** Asignar ID y tag único por escenario, verificar estado limpio, preparar datos y garantizar cleanup.
7. **Generar pruebas.** Usar Gherkin y pasos predefinidos; añadir custom steps solo para necesidades adicionales.
8. **Ejecutar.** Correr `mvn verify` y `mvn verify -Dfailsafe.forkCount=4`.
9. **Validar y documentar.** Confirmar respuestas, errores, estructura, ausencia de carreras y documentación completa.

## Requisitos funcionales

- **APX-FT-001:** detectar automáticamente una librería en estructura DU o standalone y gestionar los casos cero/varias librerías.
- **APX-FT-002:** analizar XML, interfaz, DTOs, implementación y salida antes de generar escenarios.
- **APX-FT-003:** tratar el XML transaccional como fuente de verdad cuando contradiga anotaciones DTO.
- **APX-FT-004:** generar el mínimo de casos por tipo: seis para SEARCH/CREATE/UPDATE, cinco para RETRIEVE y cuatro para DELETE.
- **APX-FT-005:** presentar al usuario el componente, operación, campos, casos OK/KO y patrón de tags antes de escribir.
- **APX-FT-006:** crear `acceptance/` como proyecto Maven independiente en la raíz.
- **APX-FT-007:** generar Feature, runner, payloads y configuración Backend Testing en las rutas definidas.
- **APX-FT-008:** incluir al menos dos escenarios `@HAPPYPATH_X` y tres `@ERROR_X` conforme a la definición de terminado.
- **APX-FT-009:** incluir `@Isolated`, verificación previa, creación, verificación de disponibilidad y cleanup inline en cada happy path.
- **APX-FT-010:** usar identificadores y tags únicos `{TX-ID}_{scenario}_data`, nunca genéricos ni reutilizados.
- **APX-FT-011:** gestionar datos siempre por tags, con `dataManagerTags.txt` en array JSON y metadatos `_isolated`, `_scenario`, `_description`.
- **APX-FT-012:** usar payloads JSON con variables `$testCase` y estructura coincidente con DTO/XML.
- **APX-FT-013:** preferir pasos Gherkin predefinidos y crear custom steps solo para cabeceras o aserciones necesarias.
- **APX-FT-014:** incluir un hook `@After` que garantice cleanup incluso cuando falle el escenario.
- **APX-FT-015:** ejecutar pruebas secuenciales y paralelas con cuatro forks y comprobar ausencia de condiciones de carrera.
- **APX-FT-016:** validar HTTP 200 en casos OK, errores esperados en KO y estructura de respuesta.
- **APX-FT-017:** generar README, `TEST_CASES.csv` con columnas Setup/Cleanup, `CHECKLIST.md` e informe.
- **APX-FT-018:** no implementar negocio, DTOs, mappers, unit tests ni mocks VBank ASO.

## Restricciones de herramientas

- Limitar escrituras al proyecto `acceptance/` y documentación funcional relacionada.
- No incrustar credenciales, secretos, datos productivos o URLs sensibles.
- No crear custom steps cuando los pasos predefinidos cubran el caso.
- No ejecutar contra producción ni limpiar datos fuera del tag del escenario.

## Tratamiento de errores

- Varias librerías detectadas: solicitar al usuario una selección.
- Ninguna librería detectada: pedir rutas y continuar en modo manual.
- Conflicto XML/DTO: usar XML y registrar la discrepancia.
- Datos previos con el tag del escenario: fallar la precondición antes del setup.
- Fallo durante escenario: ejecutar cleanup mediante `@After` y reportar evidencia.
- Carrera en paralelo: corregir IDs, tags o limpieza y repetir ambas ejecuciones.

## Criterios de aceptación

- `acceptance/` es independiente y resuelve sus dependencias.
- Se cumplen mínimos de escenarios y cobertura OK/KO.
- Cada happy path tiene setup/cleanup inline, `@Isolated` y tag único.
- Data Manager usa tags y array JSON con metadatos requeridos.
- Payloads y aserciones coinciden con XML y DTOs.
- Las ejecuciones secuencial y paralela pasan sin interferencia de datos.
- README, matriz CSV, checklist e informe están completos.
- No se modifica lógica de negocio ni se generan unit tests o DTOs.

## Trazabilidad

| Requisito | Evidencia de aceptación |
| --- | --- |
| `APX-FT-001` a `APX-FT-005` | Informe de detección, análisis y propuesta aprobada |
| `APX-FT-006` a `APX-FT-008` | Árbol de `acceptance/`, POM, runner y Features |
| `APX-FT-009` a `APX-FT-014` | Revisión de tags, Gherkin, payloads, Data Manager y hook |
| `APX-FT-015` y `APX-FT-016` | Resultados secuenciales/paralelos y aserciones HTTP/error |
| `APX-FT-017` | README, CSV, checklist e informe |
| `APX-FT-018` | Diff final limitado a aceptación funcional |

Los requisitos `APX-FT-*` deben referenciarse desde casos, checklist y revisiones futuras.
