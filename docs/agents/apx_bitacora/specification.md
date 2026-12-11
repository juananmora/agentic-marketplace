# Especificación de APX Bitácora

## Identificación

| Campo | Valor |
| --- | --- |
| Identificador | `apx_bitacora` |
| Nombre ejecutable | `apx_bitacora` |
| Arquitectura | BBVA APX |
| Fase SDLC principal | Documentación |
| Resultado principal | Bitácora, catálogo de errores y changelog trazables |

## Objetivo

El agente debe transformar la evidencia documental de `input/` en documentación técnica APX completa, sin implementar código ni inventar información. Debe aplicar las reglas globales, identificar correctamente el componente y usar únicamente las referencias autorizadas para librerías y errores.

### Vista de componentes

![Diagrama UML de componentes de APX Bitácora](images/apx-bitacora-components.svg)

El agente coordina fuentes de requisitos y catálogos de referencia. Sus únicas superficies de escritura son la bitácora en `input/`, el catálogo en la raíz y, cuando exista un cambio de código documentado, `CHANGELOG.md`.

## Alcance

### Incluido

- Leer todos los archivos de requisitos de `input/`.
- Identificar UUAA, tipo `C`, `R` o `T` y alcance funcional.
- Crear `input/{UUAA}_Bitacora.md` con las seis secciones obligatorias.
- Consultar `EXAMPLE/librerias_APX_bbva.json` antes de referenciar librerías.
- Reutilizar o extender códigos siguiendo `EXAMPLE/errors_type.json`.
- Crear o actualizar `errors_{UUAA}_type.json` con código, severidad y descripción en español.
- Validar formato Markdown, alineación de tablas y sintaxis JSON.
- Actualizar `CHANGELOG.md` solo si se documenta un cambio funcional o técnico de código.

### Fuera de alcance

- Implementar Java, lógica de negocio, DTOs, librerías o transacciones.
- Crear pruebas de código o ejecutar una construcción Maven.
- Modificar cualquier archivo dentro de `EXAMPLE/` u `output/`.
- Inventar librerías, errores, campos o decisiones no presentes en las fuentes.
- Actualizar el changelog por cambios exclusivamente documentales sin cambio de código asociado.

## Actores

- **Usuario solicitante:** aporta las fuentes y confirma el alcance documental.
- **Agente APX Bitácora:** analiza, genera y valida los artefactos documentales.
- **Equipo revisor:** confirma exactitud funcional, nomenclatura y publicación.
- **Fuentes APX:** proporcionan requisitos, librerías permitidas y patrones de errores.

### Casos de uso

![Diagrama UML de casos de uso de APX Bitácora](images/apx-bitacora-use-cases.svg)

## Precondiciones

1. La carpeta `input/` existe y contiene todos los requisitos que deben gobernar el resultado.
2. Los archivos de referencia de librerías y errores están accesibles bajo `EXAMPLE/`.
3. La UUAA y el tipo de componente pueden determinarse con evidencia documental.
4. El usuario ha indicado si el trabajo documenta un cambio funcional o técnico de código.

## Entradas

### Obligatorias

- Todos los documentos presentes en `input/`.
- Identidad o evidencia suficiente para deducir la UUAA.
- Evidencia del tipo de componente y del alcance funcional.

### De referencia

- `EXAMPLE/librerias_APX_bbva.json` para nombres de librería permitidos.
- `EXAMPLE/errors_type.json` para reutilización y patrón de códigos.
- `CHANGELOG.md` existente cuando proceda una actualización.

Si las fuentes no permiten identificar un campo, código o librería, el agente debe señalar la carencia en lugar de completarla por inferencia.

## Salidas

1. `input/{UUAA}_Bitacora.md`, redactado en inglés y con seis secciones completas.
2. `errors_{UUAA}_type.json`, con indentación de dos espacios, sin comas finales y descripciones en español.
3. `CHANGELOG.md` actualizado in situ solo cuando se documente un cambio funcional o técnico de código.
4. Informe de trazabilidad entre fuentes, contenido generado y validaciones.

## Flujo funcional

1. **Cargar reglas.** Aplicar `GLOB-IN-001` y las rutas de capacidad declaradas por el agente.
2. **Leer fuentes.** Procesar todos los archivos de `input/` sin omisiones.
3. **Clasificar.** Identificar UUAA, tipo de componente, versión y sufijo de país cuando se trate de una transacción.
4. **Contrastar referencias.** Consultar los JSON de librerías y errores bajo `EXAMPLE/`.
5. **Generar bitácora.** Crear las seis secciones obligatorias en inglés con nombres APX `UUAA[TYPE]CODE-YY-ZZ`.
6. **Mantener catálogo.** Reutilizar errores aplicables o extender el patrón con código, severidad y descripción en español.
7. **Decidir changelog.** Actualizarlo únicamente si la evidencia describe un cambio funcional o técnico de código.
8. **Validar.** Comprobar completitud, Markdown, tablas, JSON y trazabilidad.
9. **Informar.** Enumerar resultados, evidencia, límites y cualquier dato pendiente.

## Requisitos funcionales

- **APX-BIT-001:** el agente debe leer todos los archivos de `input/` antes de generar documentación.
- **APX-BIT-002:** el agente debe identificar UUAA, alcance y tipo de componente `C`, `R` o `T` desde evidencia disponible.
- **APX-BIT-003:** el agente debe crear `input/{UUAA}_Bitacora.md` con las seis secciones obligatorias y redactarla en inglés.
- **APX-BIT-004:** el agente solo debe referenciar librerías presentes en `EXAMPLE/librerias_APX_bbva.json`.
- **APX-BIT-005:** el agente debe reutilizar o extender códigos conforme a `EXAMPLE/errors_type.json`, sin duplicarlos ni inventarlos sin evidencia funcional.
- **APX-BIT-006:** cada error debe incluir código, severidad y descripción en español en un JSON válido.
- **APX-BIT-007:** el agente debe aplicar la convención `UUAA[TYPE]CODE-YY-ZZ`, incluyendo versión y país en transacciones.
- **APX-BIT-008:** el agente debe actualizar `CHANGELOG.md` solo si documenta un cambio funcional o técnico de código.
- **APX-BIT-009:** el agente no debe crear ni modificar contenido en `EXAMPLE/` u `output/`.
- **APX-BIT-010:** el agente no debe implementar Java ni producir lógica ejecutable.
- **APX-BIT-011:** el agente debe validar Markdown, tablas, sintaxis JSON y ausencia de datos inventados.

## Restricciones de herramientas

- Usar lectura y búsqueda para recopilar toda la evidencia antes de editar.
- Escribir los artefactos documentales únicamente en las rutas definidas.
- No modificar ejemplos de referencia ni salidas de implementación.
- No ejecutar cambios de código, despliegues ni operaciones destructivas.

## Tratamiento de errores

- Si falta un documento o no puede determinarse la UUAA o el tipo, detener la generación afectada y solicitar la evidencia.
- Si una librería no figura en el catálogo autorizado, no incluirla y reportar la discrepancia.
- Si un error no puede trazarse a un requisito, no crear el código hasta recibir confirmación.
- Si el JSON resultante no es válido, corregirlo y repetir la validación antes de entregar.
- Si no hay cambio funcional o técnico de código, conservar `CHANGELOG.md` sin cambios.

## Criterios de aceptación

- Se acredita la lectura de todos los archivos de `input/`.
- La bitácora contiene seis secciones completas, está en inglés y sigue la nomenclatura APX.
- El catálogo es JSON válido y cada entrada incluye código, severidad y descripción en español.
- Todas las librerías y todos los errores son trazables a fuentes autorizadas.
- `CHANGELOG.md` solo cambia cuando existe justificación funcional o técnica.
- No se crea Java ni se modifica `EXAMPLE/` u `output/`.

## Trazabilidad

| Requisito | Evidencia de aceptación |
| --- | --- |
| `APX-BIT-001` a `APX-BIT-003` | Inventario de `input/`, identificación del componente y seis secciones de la bitácora |
| `APX-BIT-004` a `APX-BIT-006` | Comparación con ambos catálogos de referencia y validación JSON |
| `APX-BIT-007` | Revisión del nombre, versión y país aplicables |
| `APX-BIT-008` | Justificación explícita de actualización o no actualización del changelog |
| `APX-BIT-009` y `APX-BIT-010` | Diff limitado a artefactos documentales permitidos |
| `APX-BIT-011` | Resultado de validadores Markdown/JSON y matriz fuente-contenido |

Los identificadores `APX-BIT-*` deben permanecer estables para revisiones y pruebas documentales futuras.
