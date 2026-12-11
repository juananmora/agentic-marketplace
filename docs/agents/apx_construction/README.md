# APX Construction

## Propósito

APX Construction construye e implementa componentes BBVA APX de tipo DTO (`C`), librería (`R`) y transacción (`T`) con Java 17, Maven, Spring y OSGi. Parte de todos los documentos de `input/`, consulta `EXAMPLE/` como referencia y entrega código compilado, probado y alineado con la arquitectura actual.

## Flujo del agente

![Diagrama UML de secuencia del flujo de APX Construction](images/apx-construction-sequence.svg)

Antes de implementar, el agente clasifica la estructura del proyecto y verifica en código fuente todos los métodos DTO que utilizará. Después genera el cambio mínimo, sincroniza pruebas, compila y ejecuta las comprobaciones de cobertura.

## Cuándo utilizarlo

- Construir DTOs, librerías o transacciones dentro de una estructura APX existente.
- Implementar lógica Java, acceso JDBC, configuración Spring/OSGi o XML de transacción.
- Adaptar pruebas unitarias o de integración a un cambio de implementación.
- Completar POMs y dependencias necesarias para que el componente compile.

No debe utilizarse para crear bitácoras, catálogos de errores, manejadores de excepciones como responsabilidad independiente ni pruebas funcionales Cucumber.

## Requisitos previos

- Todos los requisitos, bitácoras, diseños y DDL aplicables están en `input/`.
- Los DTO referenciados disponen de código fuente local verificable; si falta alguno, el agente debe detenerse.
- `EXAMPLE/` contiene patrones compatibles con la arquitectura APX vigente.
- JDK 17+, Maven 3.8+ y dependencias corporativas están disponibles.
- El usuario identifica el componente y aporta criterios de aceptación comprobables.

## Cómo utilizarlo

1. Seleccione `apx_construction` y describa el componente y comportamiento esperado.
2. Indique si el proyecto es una Deployment Unit con `artifact/` o un componente standalone.
3. Proporcione contratos DTO, XML, DDL e integraciones necesarias.
4. Revise la lista de métodos DTO verificados y el plan de archivos antes de la implementación.
5. Compruebe el informe de compilación, pruebas, cobertura y cambios de changelog.

## Resultado esperado

- Estructura APX y POMs consistentes con el proyecto.
- Código Java sin métodos DTO supuestos, JPA, excepciones genéricas, hilos ni estado compartido.
- SQL con esquema y bind variables, compatible con Oracle y PostgreSQL.
- XML de transacción personalizado con todos los campos de entrada y salida.
- Pruebas sincronizadas con arquitectura vigente, todas correctas y cobertura JaCoCo mínima del 80 %.
- `CHANGELOG.md` actualizado por los cambios de código.

## Límites y revisión humana

- El agente no crea bitácoras, catálogos de error ni pruebas funcionales Cucumber.
- No crea transacciones standalone ni una DU completa para un único componente.
- No crea servicios OSGi manualmente, librerías de terceros sin aprobación ni cambios de JVM o sistema operativo.
- Las decisiones de arquitectura, nuevas dependencias y cambios incompatibles requieren revisión humana.

## Seguridad

Debe validar entradas, usar exclusivamente JDBC con bind variables, respetar el acceso de cada UUAA a sus datos y evitar capturas genéricas. Los secretos y datos productivos no pueden aparecer en código, pruebas, logs ni configuración.

## Responsabilidad

El equipo del componente debe revisar contratos, XML, severidades, dependencias y resultados de pruebas antes de integrar el cambio.
