# Especificación de APX DTO Generator

## Identificación

| Campo | Valor |
| --- | --- |
| Identificador | `apx_dtos_generate` |
| Nombre ejecutable | `apx_dtos_generate` |
| Arquitectura | BBVA APX |
| Fase SDLC principal | Construcción de contratos de datos |
| Stack | Java 17+, Maven, OSGi |
| Resultado principal | Módulo DTO `{UUAA}C{CODE}` completo y validado |

## Objetivo

El agente debe transformar fielmente los JSON de entrada y salida en DTOs APX sin omitir campos ni introducir lógica. Debe mantener tipos, anidamiento, obligatoriedad y sensibilidad, y demostrar la correspondencia entre contrato y código.

### Vista de componentes

![Diagrama UML de componentes de APX DTO Generator](images/apx-dtos-generate-components.svg)

## Alcance

### Incluido

- Leer todos los documentos `input/*.md`, la bitácora y ambos JSON de contrato.
- Inventariar Request, Response, DTOs anidados y enums antes de escribir.
- Mapear todos los campos con wrappers y tipos Java definidos por el contrato.
- Usar `BigDecimal` para importes que requieran precisión y `List<T>` para arrays.
- Generar clases `Serializable` con campos privados, getters, setters, `equals`, `hashCode` y `toString`.
- Documentar campos obligatorios con `MANDATORY` y ofuscar datos sensibles.
- Generar POM OSGi, README, pruebas unitarias y changelog.
- Compilar y ejecutar pruebas con cobertura mínima del 80 %.

### Fuera de alcance

- Implementar lógica de negocio.
- Crear librerías, implementaciones o transacciones.
- Crear bitácoras, diseño técnico, catálogos o manejadores de excepciones.
- Crear una transacción standalone o una DU completa para un único componente.
- Modificar archivos fuera del módulo DTO designado y `CHANGELOG.md`.

## Actores

- **Usuario solicitante:** aporta el contrato y resuelve ambigüedades.
- **Agente DTO:** analiza, genera y valida clases de datos.
- **Contratos JSON:** fuente de verdad de campos y estructura.
- **Toolchain Maven:** compila, prueba y mide cobertura.
- **Equipo revisor:** confirma fidelidad y tratamiento de datos sensibles.

### Casos de uso

![Diagrama UML de casos de uso de APX DTO Generator](images/apx-dtos-generate-use-cases.svg)

## Precondiciones

1. `input/json_Input.json` y `input/json_Output.json` existen y son JSON válido.
2. Se han leído todos los requisitos de `input/` y `input/{UUAA}_Bitacora.md`.
3. UUAA y código permiten formar `{UUAA}C{CODE}` y `com.bbva.{uuaa}.dto.c{code}`.
4. La obligatoriedad, precisión monetaria y sensibilidad están explícitas o pueden aclararse.
5. La estructura DU o standalone puede detectarse mediante la presencia de `artifact/`.

## Entradas

### Obligatorias

- `input/json_Input.json` para el Request.
- `input/json_Output.json` para el Response.
- Requisitos y bitácora de `input/`.
- UUAA y código de componente.

### Opcionales controladas

- Parámetro `use_commons_builders` para elegir implementaciones nativas o Commons Lang3.
- Reglas explícitas de validación transaccional para `@NotNull`, `@Size` o `@Pattern`.

## Salidas

1. Módulo bajo `artifact/dtos/{UUAA}C{CODE}/` o `{UUAA}C{CODE}/`.
2. Request, Response, DTOs anidados y enums en `.enums`.
3. `pom.xml` OSGi con Maven Bundle Plugin y exclusiones Sonar requeridas.
4. `README.md`, pruebas unitarias y actualización de `CHANGELOG.md`.
5. Matriz de cobertura JSON-campo y resultados de compilación/pruebas.

## Flujo funcional

1. **Leer requisitos y contratos.** Procesar toda la documentación y ambos JSON completos.
2. **Analizar estructura.** Identificar campos, tipos, objetos, arrays, obligatoriedad, sensibilidad y valores fijos.
3. **Planificar clases.** Enumerar Request, Response, DTOs anidados y enums; ordenar de clases básicas a compuestas.
4. **Detectar destino.** Usar `artifact/dtos/` si existe `artifact/`; en otro caso, raíz standalone.
5. **Generar código.** Aplicar paquete, imports explícitos, JavaDoc, `Serializable`, miembros privados y métodos públicos.
6. **Proteger trazas.** Ofuscar password, PIN, token y tarjeta en `toString()`.
7. **Configurar módulo.** Crear POM `bundle`, plugins y las tres propiedades de exclusión.
8. **Probar y documentar.** Crear pruebas, README y changelog.
9. **Validar.** Comparar todos los campos, compilar y ejecutar pruebas con cobertura mínima.

## Requisitos funcionales

- **APX-DTO-001:** leer todos los requisitos, bitácora y JSON de entrada/salida antes de generar.
- **APX-DTO-002:** mapear cada campo de entrada al Request y cada campo de salida al Response sin omisiones.
- **APX-DTO-003:** conservar el nivel de anidamiento y generar una clase por objeto anidado.
- **APX-DTO-004:** usar wrappers en lugar de primitivos, `BigDecimal` para importes precisos y `List<T>` para arrays.
- **APX-DTO-005:** inicializar listas obligatorias con `new ArrayList<>()`.
- **APX-DTO-006:** generar enums de valores fijos en `com.bbva.{uuaa}.dto.c{code}.enums`.
- **APX-DTO-007:** implementar `Serializable`, campos privados, getters/setters, `equals`, `hashCode` y `toString` en cada DTO.
- **APX-DTO-008:** ofuscar contraseñas, PIN, tokens y números de tarjeta con `"***"` en `toString()`.
- **APX-DTO-009:** documentar clases y campos, marcando los obligatorios con `MANDATORY`.
- **APX-DTO-010:** respetar `{UUAA}C{CODE}`, paquetes en minúsculas, clases PascalCase y campos camelCase.
- **APX-DTO-011:** generar POM `bundle` con Maven Bundle Plugin y `sonar.coverage.exclusions`, `sonar.duplication.exclusions`, `sonar.cpd.exclusions`.
- **APX-DTO-012:** evitar imports wildcard y referencias a clases inexistentes.
- **APX-DTO-013:** generar README, actualizar changelog y crear pruebas con cobertura mínima del 80 %.
- **APX-DTO-014:** compilar con `mvn clean compile -DskipTests` y ejecutar `mvn clean test` sin fallos.
- **APX-DTO-015:** no generar lógica de negocio, librerías, transacciones, bitácoras ni manejo de excepciones.

## Restricciones de herramientas

- Modificar únicamente el módulo DTO detectado y `CHANGELOG.md`.
- Validar JSON con un parser, no mediante inferencias textuales.
- No usar imports wildcard ni tipos no resolubles.
- No ejecutar despliegues u operaciones destructivas.

## Tratamiento de errores

- JSON ausente o inválido: detener la generación y solicitar un contrato válido.
- Tipo u obligatoriedad ambiguos: señalar el campo y pedir una decisión; no inventar.
- Campo sensible no protegido: corregir `toString()` antes de entregar.
- Compilación o prueba fallida: reparar el módulo y repetir la comprobación.
- Referencia inexistente: no generar una clase dependiente hasta resolverla.

## Criterios de aceptación

- La matriz JSON-código acredita cobertura del 100 % de campos.
- Se conservan estructura, tipos y obligatoriedad del contrato.
- Todas las clases cumplen el modelo DTO sin lógica de negocio.
- Los datos sensibles quedan ofuscados en trazas.
- POM, paquetes, nombres y enums cumplen las convenciones APX.
- Compilación y pruebas pasan y la cobertura es al menos 80 %.
- El diff no contiene librerías, transacciones, bitácoras ni catálogos de error.

## Trazabilidad

| Requisito | Evidencia de aceptación |
| --- | --- |
| `APX-DTO-001` a `APX-DTO-003` | Inventario de fuentes, clases y matriz de campos |
| `APX-DTO-004` a `APX-DTO-006` | Revisión de tipos, listas, anidamiento y enums |
| `APX-DTO-007` a `APX-DTO-009` | Pruebas de métodos y revisión de JavaDoc/toString |
| `APX-DTO-010` a `APX-DTO-012` | Inspección de nombres, paquetes, POM e imports |
| `APX-DTO-013` y `APX-DTO-014` | README, changelog, compilación, pruebas y JaCoCo |
| `APX-DTO-015` | Diff final limitado al alcance DTO |

Los identificadores `APX-DTO-*` deben usarse en revisión y pruebas de aceptación del generador.
