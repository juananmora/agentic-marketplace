# Instrucciones para revisión de código con Copilotss

## Objetivo
Realizar revisiones de código enfocadas en calidad, seguridad y mantenibilidad antes de aprobar cambios.

## Alcance de la revisión
- Revisar únicamente los archivos modificados en el PR.
- Entender el contexto funcional del cambio antes de comentar.
- Si el PR carece de descripción o contexto funcional suficiente, reportar como hallazgo **Bloqueante** solicitando que el autor complete la descripción antes de continuar la revisión.
- Priorizar hallazgos que afecten comportamiento, seguridad o estabilidad.

## Qué debe validar Copilot
1. **Corrección funcional**
   - La lógica implementada cumple el objetivo del cambio.
   - No se introducen regresiones evidentes.
2. **Seguridad**
   - No se exponen secretos (tokens, claves, credenciales).
   - No se agregan patrones inseguros de entrada/salida de datos.
3. **Calidad de código**
   - Código legible, consistente y sin duplicidad innecesaria.
   - Manejo de errores adecuado en rutas críticas.
4. **Pruebas**
   - Todo cambio que modifique lógica de negocio, manejo de errores o flujos de datos debe incluir pruebas unitarias o de integración, o una justificación explícita documentada en el PR.
   - Las pruebas cubren casos principales y bordes importantes.
5. **Documentación**
   - Se actualiza la documentación cuando el cambio afecta uso, configuración o comportamiento.

## Cómo reportar hallazgos
- Clasificar cada comentario como: **Bloqueante**, **Importante** o **Sugerencia**.
- Incluir siempre:
  - Qué problema se detectó.
  - Dónde ocurre (archivo/línea).
  - Impacto esperado.
  - Recomendación concreta.

## Criterios de aprobación
- Sin hallazgos bloqueantes abiertos.
- Riesgos importantes mitigados o aceptados explícitamente por el autor del PR mediante un comentario en el PR que justifique la decisión.
- Cambios consistentes con estándares del repositorio.
