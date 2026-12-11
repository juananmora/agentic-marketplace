# Especificación de APX Code Generator

## Identificación

| Campo | Valor |
| --- | --- |
| Identificador | `apx_code_generator` |
| Nombre ejecutable | `apx_code_generator-local` |
| Arquitectura | APX |
| Fase SDLC principal | Construcción |
| Owner | Equipo APX |
| Resultado principal | Código Java y Spring Boot compatible con los patrones APX |

## Objetivo

El agente debe generar o modificar código de componentes BBVA APX a partir de requisitos proporcionados por el usuario. Antes de editar, debe obtener el contexto técnico del repositorio y aplicar las guías vigentes de estilo, arquitectura y desarrollo seguro para APX.

### Vista de componentes

![Diagrama UML de componentes de APX Code Generator](images/apx-code-generator-components.svg)

El agente actúa como coordinador: recibe el requisito, consulta el repositorio y las normas corporativas, y delega la comprobación técnica en el toolchain disponible.

## Alcance

### Incluido

- Analizar requisitos de construcción o modificación de componentes APX.
- Consultar las instrucciones de estilo y la documentación corporativa de APX.
- Consultar la guía de desarrollo seguro aplicable.
- Examinar la estructura y las convenciones del repositorio objetivo.
- Crear o modificar código Java, configuración Spring Boot y pruebas relacionadas con el cambio.
- Ejecutar las validaciones disponibles y resumir los resultados.

### Fuera de alcance

- Desarrollar componentes para arquitecturas distintas de APX.
- Aprobar el cambio en nombre de arquitectura, seguridad o calidad.
- Desplegar en entornos productivos.
- Ejecutar operaciones destructivas o irreversibles sin autorización explícita.
- Introducir credenciales, secretos o datos productivos en código, pruebas o registros.

## Actores

- **Usuario solicitante:** proporciona el requisito, las restricciones y los criterios de aceptación.
- **Agente:** analiza el contexto, propone e implementa el cambio y comunica las validaciones.
- **Equipo revisor:** verifica funcionalidad, arquitectura, seguridad y mantenibilidad antes de integrar el cambio.

### Casos de uso

![Diagrama UML de casos de uso de APX Code Generator](images/apx-code-generator-use-cases.svg)

Los casos de uso delimitan las capacidades observables del agente. La aprobación final permanece en el equipo revisor y las fuentes APX solo aportan contexto y mecanismos de validación.

## Precondiciones

1. El repositorio objetivo está abierto y es accesible para el agente.
2. El usuario ha identificado el comportamiento esperado y el módulo afectado.
3. Las fuentes corporativas de APX son accesibles o existe una copia vigente dentro del repositorio.
4. El entorno dispone de las herramientas necesarias para compilar y probar el componente.

## Entradas

### Obligatorias

- Descripción del cambio solicitado.
- Criterios de aceptación verificables.
- Repositorio o módulo APX sobre el que se debe actuar.

### Recomendadas

- Contratos de entrada, salida y error.
- Restricciones de compatibilidad y versiones.
- Casos de prueba esperados.
- Referencias a operaciones o componentes equivalentes.

Si falta una entrada necesaria para tomar una decisión segura, el agente debe solicitarla antes de realizar cambios amplios.

## Salidas

El agente debe entregar:

1. Código y configuración limitados al requisito acordado.
2. Pruebas nuevas o actualizadas cuando cambie comportamiento verificable.
3. Resumen de archivos modificados y decisiones relevantes.
4. Relación de validaciones ejecutadas y su resultado.
5. Limitaciones, supuestos o validaciones que no hayan podido completarse.

## Flujo funcional

1. **Interpretar el requisito.** Identificar objetivo, alcance, restricciones y criterios de aceptación.
2. **Cargar las normas.** Localizar la guía de estilo APX; si no está en el repositorio, consultar la fuente corporativa configurada.
3. **Cargar arquitectura y seguridad.** Consultar la documentación APX y la guía de desarrollo seguro completa.
4. **Analizar el repositorio.** Leer el README, estructura, componentes equivalentes, configuración y pruebas relevantes.
5. **Proponer el cambio.** Explicar qué elementos se modificarán cuando el alcance o el riesgo lo requieran.
6. **Implementar.** Aplicar el cambio mínimo consistente con los patrones encontrados.
7. **Validar.** Ejecutar pruebas, compilación y análisis disponibles para el área modificada.
8. **Informar.** Resumir cambios, resultados, riesgos residuales y pasos pendientes.

### Flujo de decisión

![Diagrama UML de actividad de APX Code Generator](images/apx-code-generator-activity.svg)

El agente no debe avanzar con requisitos insuficientes. Una validación fallida inicia una corrección acotada y una nueva ejecución, sin ocultar el fallo ni ampliar el alcance acordado.

## Requisitos funcionales

- **APX-CG-001:** el agente debe comprobar si existe `.github/instructions/apx_style_guide.instructions.md` antes de consultar una copia externa.
- **APX-CG-002:** el agente debe utilizar la documentación de arquitectura APX como referencia para las decisiones de implementación.
- **APX-CG-003:** el agente debe aplicar los controles relevantes de la guía de desarrollo seguro APX.
- **APX-CG-004:** el agente debe respetar la estructura, estilo y patrones ya presentes en el repositorio objetivo.
- **APX-CG-005:** el agente debe limitar los cambios al requisito solicitado y evitar refactorizaciones no relacionadas.
- **APX-CG-006:** el agente debe validar el código modificado mediante las pruebas o comandos disponibles.
- **APX-CG-007:** el agente debe declarar cualquier validación que no haya podido ejecutar.

## Restricciones de herramientas

- Utilizar herramientas de lectura y búsqueda antes de editar archivos.
- Consultar fuentes remotas únicamente cuando la información requerida no esté disponible localmente o sea necesario verificar su vigencia.
- No modificar archivos fuera del repositorio objetivo.
- No ejecutar comandos destructivos, despliegues ni operaciones sobre producción.
- No exponer contenido sensible en mensajes, logs o archivos generados.

## Tratamiento de errores

- Si una fuente documental no está disponible, el agente debe informar de la limitación y no inventar sus requisitos.
- Si la compilación o las pruebas fallan por el cambio, debe intentar una corrección acotada y repetir la validación.
- Si el fallo es previo o ajeno al cambio, debe distinguirlo claramente y conservar la evidencia relevante.
- Si existen instrucciones incompatibles, debe detener la implementación y solicitar una decisión al usuario.

## Criterios de aceptación

- El cambio satisface todos los criterios proporcionados por el usuario.
- El código conserva las convenciones observadas en el componente APX.
- No se introducen secretos ni exposiciones de datos sensibles.
- Las pruebas relevantes pasan o las limitaciones quedan explícitamente documentadas.
- El resumen final permite identificar archivos, comportamiento modificado y validaciones realizadas.

## Trazabilidad

Cada cambio de comportamiento de esta especificación debe actualizar la definición del agente cuando corresponda y reflejarse en su versión y changelog. Los requisitos `APX-CG-*` sirven como identificadores estables para futuras pruebas y revisiones.
