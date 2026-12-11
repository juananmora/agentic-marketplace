# Especificación de APX Construction

## Identificación

| Campo | Valor |
| --- | --- |
| Identificador | `apx_construction` |
| Nombre ejecutable | `apx_construction` |
| Arquitectura | BBVA APX 7.11.8+ |
| Fase SDLC principal | Construcción |
| Stack | Java 17, Maven, Spring, OSGi, JDBC |
| Resultado principal | Componentes APX compilados, probados y documentados |

## Objetivo

El agente debe implementar componentes APX completos desde evidencia local, respetando la estructura real del proyecto y las reglas corporativas. La verificación de métodos DTO es una barrera previa obligatoria: ninguna llamada puede deducirse por convención.

### Vista de componentes

![Diagrama UML de componentes de APX Construction](images/apx-construction-components.svg)

## Alcance

### Incluido

- Leer todos los documentos de `input/` y consultar patrones de `EXAMPLE/`.
- Detectar estructura DU (`artifact/`) o standalone y tipos `C`, `R`, `T`.
- Verificar código fuente completo y firmas de todos los DTO utilizados.
- Crear DTOs, interfaces, clases abstractas, implementaciones y transacciones APX.
- Implementar JDBC con esquema, bind variables y portabilidad Oracle/PostgreSQL.
- Configurar POMs, OSGi y XML Spring conforme al árbol de decisión global.
- Generar XML transaccional con todos los campos Request/Response y DTOs anidados.
- Sincronizar y ejecutar pruebas de arquitectura vigente con JaCoCo.
- Actualizar `CHANGELOG.md` para cada cambio de código.

### Fuera de alcance

- Crear diseño técnico o bitácoras.
- Crear o administrar catálogos de errores o manejadores como producto independiente.
- Crear pruebas funcionales o de aceptación Cucumber.
- Crear transacciones standalone o DUs completas para un solo componente.
- Utilizar JPA, gestionar conexiones manualmente o crear hilos.

## Actores

- **Usuario solicitante:** define el componente, contratos y criterios.
- **Agente APX Construction:** analiza, implementa, compila y prueba.
- **Repositorio APX:** aporta DTOs reales, estructura, configuración y pruebas.
- **Toolchain:** Maven, JaCoCo, H2 y analizadores de calidad.
- **Equipo revisor:** valida arquitectura, seguridad y comportamiento.

### Casos de uso

![Diagrama UML de casos de uso de APX Construction](images/apx-construction-use-cases.svg)

## Precondiciones

1. `input/` contiene toda la documentación aplicable.
2. El código fuente de cada DTO referenciado está disponible.
3. El proyecto permite identificar su estructura y arquitectura de pruebas.
4. JDK 17+, Maven 3.8+ y dependencias APX son resolubles.
5. Se conocen el tipo de operación y los contratos de entrada, salida y error.

## Entradas

### Obligatorias

- Requisitos, bitácora, especificaciones y DDL disponibles en `input/`.
- Identificador `UUAA[TYPE]CODE` y alcance funcional.
- Código fuente real de todos los DTO utilizados.
- Criterios de aceptación y comportamiento de errores.

### Condicionales

- XML de transacción y país para componentes `T`.
- Esquema y sentencias para acceso JDBC.
- Contratos gRPC/proto, REST o CICS cuando existan integraciones.
- Ejemplos de arquitectura actual para pruebas y configuración.

## Salidas

1. Código y estructura Maven del componente solicitado.
2. Configuración POM, Spring y OSGi necesaria.
3. XML de transacción personalizado cuando corresponda.
4. Pruebas sincronizadas y resultados de compilación, ejecución y cobertura.
5. `CHANGELOG.md` actualizado y resumen de decisiones.

## Flujo funcional

1. **Leer y clasificar.** Procesar todo `input/`, consultar `EXAMPLE/` y detectar DU o standalone.
2. **Verificar DTOs.** Localizar cada clase, leerla completa, registrar firmas y cruzarlas con la bitácora. Si falta una fuente, detenerse.
3. **Diseñar estructura.** Determinar módulos, paquetes, POMs y dependencias sin duplicados.
4. **Implementar.** Crear DTOs, librerías o transacciones; mantener librerías sin estado y lógica fuera de interfaces.
5. **Configurar persistencia e integraciones.** Usar JDBC, esquema y bind variables; mapear errores específicos y dependencias Spring/OSGi.
6. **Generar XML transaccional.** Mapear todos los campos, ramas, listas, tipos, tamaños y obligatoriedad.
7. **Sincronizar pruebas.** Actualizar datos, aserciones y pruebas antes de ejecutarlas; usar Spring y H2 para JDBC.
8. **Compilar.** Ejecutar `mvn clean compile -DskipTests` y resolver errores.
9. **Probar.** Ejecutar pruebas, informe JaCoCo y verificación de cobertura mínima del 80 %.
10. **Documentar.** Actualizar README de módulos y `CHANGELOG.md`; informar resultados y límites.

## Requisitos funcionales

- **APX-CON-001:** leer todos los documentos de `input/` y consultar `EXAMPLE/` antes de implementar.
- **APX-CON-002:** clasificar correctamente la estructura DU o standalone y el tipo `C`, `R` o `T`.
- **APX-CON-003:** localizar y leer completamente cada DTO antes de utilizar cualquiera de sus métodos; detenerse si falta la fuente.
- **APX-CON-004:** crear estructura, paquetes, POMs y OSGi conforme a convenciones APX, sin dependencias duplicadas.
- **APX-CON-005:** mantener las librerías sin estado, sin lógica en interfaces y sin variables estáticas compartidas.
- **APX-CON-006:** usar solo JDBC, con esquema y bind variables, compatible con Oracle y PostgreSQL y sin gestión manual de conexiones.
- **APX-CON-007:** limitar cada UUAA al acceso directo a sus propios datos.
- **APX-CON-008:** capturar únicamente las excepciones específicas permitidas y no crear excepciones personalizadas.
- **APX-CON-009:** aplicar `Severity.ENR` a lecturas y `Severity.EWR` a modificaciones.
- **APX-CON-010:** generar el XML transaccional con todos los campos Request/Response, incluidos DTOs anidados y listas.
- **APX-CON-011:** configurar Spring XML según el tipo de dependencia y auditar los archivos `META-INF/spring`.
- **APX-CON-012:** usar pruebas de arquitectura actual con Spring; JDBC debe probarse con H2 real y no con mocks de `jdbcUtils`.
- **APX-CON-013:** sincronizar las pruebas antes de ejecutarlas y alcanzar al menos 80 % de cobertura.
- **APX-CON-014:** compilar antes de probar y corregir todos los errores atribuibles al cambio.
- **APX-CON-015:** no usar imports wildcard, hilos, `@SuppressWarnings`, JPA ni `maven-surefire-plugin` en el POM de Impl.
- **APX-CON-016:** actualizar `CHANGELOG.md` para cada cambio de código.
- **APX-CON-017:** no crear bitácoras, catálogos de errores ni pruebas funcionales Cucumber.

## Restricciones de herramientas

- Leer y buscar DTOs con herramientas del workspace antes de editar.
- No continuar a pruebas si la compilación falla.
- No instalar dependencias de terceros sin aprobación de Arquitectura.
- No realizar cambios de JVM/SO, despliegues ni operaciones destructivas.
- No crear servicios OSGi manualmente; esa operación corresponde al IDE APX.

## Tratamiento de errores

- DTO no disponible: detener la implementación y solicitar su definición.
- Compilación fallida: corregir el cambio y repetir `mvn clean compile -DskipTests`.
- Prueba fallida por el cambio: reparar código o prueba sincronizada y volver a ejecutar.
- Fallo previo ajeno: distinguirlo y conservar evidencia sin ocultarlo.
- Advice en dependencia: detener el procesamiento y propagarlo; no ignorarlo ni limpiarlo sin causa.
- Excepción de integración: capturar solo el tipo permitido y mapearla mediante el modelo APX.

## Criterios de aceptación

- Todas las llamadas DTO coinciden con firmas verificadas en fuente.
- La estructura, paquetes y POMs siguen APX y compilan sin errores.
- SQL usa JDBC, esquema y bind variables y es portable.
- El XML transaccional cubre todos los campos reales del contrato.
- Las pruebas siguen la arquitectura actual, pasan y acreditan cobertura mínima del 80 %.
- No se crean bitácoras, catálogos ni pruebas Cucumber.
- No aparecen patrones prohibidos ni datos sensibles.
- README de módulos y changelog quedan actualizados cuando corresponde.

## Trazabilidad

| Requisito | Evidencia de aceptación |
| --- | --- |
| `APX-CON-001` a `APX-CON-003` | Inventario de fuentes, clasificación y lista de firmas DTO verificadas |
| `APX-CON-004` a `APX-CON-007` | Árbol de módulos, POMs, configuración y revisión SQL |
| `APX-CON-008` y `APX-CON-009` | Casos de error y aserciones de advice/severidad |
| `APX-CON-010` y `APX-CON-011` | Comparación DTO-XML y auditoría Spring/OSGi |
| `APX-CON-012` a `APX-CON-014` | Salidas de compilación, pruebas y JaCoCo |
| `APX-CON-015` a `APX-CON-017` | Búsqueda de patrones prohibidos y diff final acotado |

Los requisitos `APX-CON-*` son identificadores estables para pruebas y revisión.
