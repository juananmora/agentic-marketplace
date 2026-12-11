# APX Bitácora

## Propósito

APX Bitácora crea y mantiene documentación técnica de componentes BBVA APX. A partir de todos los documentos de `input/`, genera la bitácora del componente, mantiene su catálogo de errores y actualiza `CHANGELOG.md` únicamente cuando la documentación refleja un cambio funcional o técnico de código.

## Flujo del agente

![Diagrama UML de secuencia del flujo de APX Bitácora](images/apx-bitacora-sequence.svg)

El agente identifica la UUAA, el tipo de componente y el alcance funcional antes de escribir. Contrasta las librerías y errores con los ejemplos autorizados, genera documentación trazable y valida Markdown y JSON. No implementa Java.

## Cuándo utilizarlo

- Crear o completar `input/{UUAA}_Bitacora.md` con sus seis secciones obligatorias.
- Crear o actualizar `errors_{UUAA}_type.json` a partir de errores respaldados por los requisitos.
- Documentar en `CHANGELOG.md` un cambio funcional o técnico de código ya descrito.
- Revisar que una bitácora use nombres, librerías y códigos de error autorizados.

No debe utilizarse para implementar lógica de negocio, generar código fuente ni modificar contenido dentro de `EXAMPLE/` u `output/`.

## Requisitos previos

- Disponer de todos los requisitos y diseños relevantes dentro de `input/`.
- Poder identificar la UUAA y el tipo de componente: DTO (`C`), librería (`R`) o transacción (`T`).
- Tener disponibles `EXAMPLE/librerias_APX_bbva.json` y `EXAMPLE/errors_type.json` como referencias controladas.
- Indicar si existe un cambio funcional o técnico de código que justifique actualizar el changelog.
- No incluir secretos, credenciales ni datos productivos en las fuentes.

## Cómo utilizarlo

1. Seleccione el agente `apx_bitacora` en GitHub Copilot.
2. Indique el componente, el objetivo documental y la ubicación del proyecto.
3. Confirme que `input/` contiene todas las fuentes que deben considerarse.
4. Pida al agente que enumere la evidencia utilizada y cualquier dato faltante antes de generar contenido.
5. Revise la bitácora en inglés, las descripciones de error en español y la decisión sobre `CHANGELOG.md`.

## Resultado esperado

- `input/{UUAA}_Bitacora.md` completo, en inglés y con seis secciones obligatorias.
- `errors_{UUAA}_type.json` válido, con códigos coherentes y descripciones en español.
- Referencias exclusivamente a librerías presentes en `EXAMPLE/librerias_APX_bbva.json`.
- `CHANGELOG.md` actualizado solo cuando corresponda y con formato Keep a Changelog.
- Resumen de fuentes consultadas, decisiones y validaciones realizadas.

## Límites y revisión humana

- El agente no implementa Java ni genera otros archivos de código.
- No inventa nombres de librería, códigos de error ni campos ausentes de las fuentes.
- No modifica archivos en `EXAMPLE/` ni `output/`.
- La suficiencia funcional de la documentación y la publicación del catálogo requieren revisión humana.
- Si falta una fuente necesaria o existe una contradicción, el agente debe detener la parte afectada y solicitar aclaración.

## Seguridad

Las bitácoras y catálogos no deben incluir secretos, credenciales, datos productivos ni información sensible innecesaria. El agente debe mantener trazabilidad hacia documentos de entrada y evitar inferencias que puedan convertir datos incompletos en contratos falsos.

## Responsabilidad

El equipo propietario del componente debe revisar la exactitud funcional, los códigos de error y la pertinencia del changelog antes de integrar los documentos generados.
