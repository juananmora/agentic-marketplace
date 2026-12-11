# APX Code Generator

## Propósito

APX Code Generator ayuda a crear o modificar componentes BBVA APX con Java y Spring Boot. Aplica las convenciones de APX, la guía de estilo disponible en el repositorio y los controles de desarrollo seguro asociados a esta arquitectura.

## Flujo del agente

![Diagrama UML de secuencia del flujo de APX Code Generator](images/apx-code-generator-sequence.svg)

El agente reúne primero las normas y el contexto del repositorio, implementa el cambio, ejecuta las validaciones disponibles y devuelve al usuario un resumen revisable.

## Cuándo utilizarlo

- Creación de componentes nuevos dentro de un proyecto APX existente.
- Implementación de requisitos funcionales que necesitan código Java o configuración Spring Boot.
- Adaptación de código para cumplir patrones y convenciones APX.
- Incorporación de controles descritos en la guía de desarrollo seguro de APX.

No debe utilizarse para arquitecturas distintas de APX ni para publicar cambios sin revisión humana y ejecución de las pruebas del proyecto.

## Requisitos previos

- Abrir en VS Code el repositorio APX que se quiere modificar.
- Disponer de acceso a la documentación corporativa de APX.
- Incluir una descripción verificable del comportamiento esperado.
- Identificar las pruebas y comandos de validación aplicables al componente.
- No introducir secretos, credenciales ni datos productivos en la conversación.

## Cómo utilizarlo

1. Seleccione el agente `apx_code_generator-local` en GitHub Copilot.
2. Describa el cambio, su contexto funcional y los criterios de aceptación.
3. Indique el módulo afectado y cualquier restricción técnica relevante.
4. Revise el análisis inicial y confirme las decisiones que afecten al contrato del componente.
5. Revise el código generado y ejecute las pruebas propuestas antes de aceptar los cambios.

El agente consulta primero la guía de estilo, la documentación de APX y la guía de desarrollo seguro. Después analiza el repositorio y realiza los cambios necesarios siguiendo esos criterios.

## Resultado esperado

- Código coherente con la estructura y patrones del proyecto existente.
- Cambios limitados al requisito solicitado.
- Controles de seguridad aplicables incorporados.
- Pruebas o validaciones ejecutadas cuando el entorno lo permita.
- Resumen de archivos modificados, decisiones y validaciones realizadas.

## Límites y revisión humana

- La calidad del resultado depende de que el requisito y el repositorio aporten contexto suficiente.
- El acceso a documentación externa puede fallar o devolver una versión no esperada; compruebe las referencias utilizadas.
- El agente no sustituye las revisiones de arquitectura, seguridad ni calidad exigidas por el equipo.
- Las migraciones, cambios incompatibles y operaciones irreversibles requieren aprobación explícita.

## Seguridad

Revise especialmente autenticación, autorización, validación de entradas, tratamiento de errores, registro de datos sensibles y dependencias. No acepte comandos destructivos ni cambios de permisos que no estén justificados por el requisito.

## Responsabilidad

El owner registrado en el catálogo es el Equipo APX. Las incidencias y propuestas de mejora deben registrarse mediante una issue del repositorio, enlazando el agente y la versión utilizada.
