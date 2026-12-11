# Backlog de producto — SDLC Engineering AI

**Versión:** 1.0.0  
**Fecha:** 2026-08-27  
**Responsable:** Product Owner  
**Fuente:** especificaciones funcionales y técnicas de `specs/`

## Propósito

Esta carpeta convierte las especificaciones del producto en un backlog trazable y priorizable. Contiene épicas, historias de usuario, spikes, enablers y deuda técnica. No sustituye a GitHub Issues: define la fuente funcional desde la que pueden crearse y mantenerse.

## Vista ejecutiva

```mermaid
flowchart TD
  PRODUCT["SDLC Engineering AI"] --> DATA["Datos · EP-01"]
  PRODUCT --> EXPERIENCE["Experiencia · EP-02 y EP-03"]
  PRODUCT --> TRUST["Confianza · EP-04 y EP-05"]
  PRODUCT --> COLLAB["Colaboración · EP-06"]
  PRODUCT --> AUTOMATION["Automatización · EP-07"]

  DATA --> EXPERIENCE
  DATA --> TRUST
  DATA --> AUTOMATION
  AUTOMATION --> TRUST
```

## Tablero visual del producto

- [Versión vectorial SVG](tablero-producto.svg): preparada para documentación y presentaciones.
- [Versión PNG](tablero-producto.png): imagen de 2400 × 1600 píxeles.
- [Vista ejecutiva editable en FigJam](https://www.figma.com/board/Ll4h1zXLZfgQNzNMTwVHPJ): mapa de producto, épicas, entrega, equipo y DoD.

El lienzo se regenera con `node specs/backlog-producto/generate-tablero-producto.mjs`.

## Épicas

| ID | Épica | Outcome principal | Prioridad | Entrega objetivo |
| --- | --- | --- | --- | --- |
| EP-01 | [Catálogo normalizado](epicas/EP-01-catalogo-normalizado.md) | Todos los recursos disponen de identidad, metadata y relaciones consistentes | Must | MVP |
| EP-02 | [Exploración del catálogo](epicas/EP-02-exploracion-catalogo.md) | El usuario encuentra recursos mediante navegación, búsqueda y filtros | Must | MVP |
| EP-03 | [Detalle y documentación](epicas/EP-03-detalle-documentacion.md) | El usuario puede evaluar aplicabilidad, origen y uso de cada recurso | Must | MVP / I2 |
| EP-04 | [Seguridad y validación visible](epicas/EP-04-seguridad-validacion.md) | La evidencia de confianza y riesgo se interpreta sin ambigüedad | Must | MVP |
| EP-05 | [Gobierno y cobertura SDLC](epicas/EP-05-gobierno-sdlc.md) | Arquitectura identifica cobertura y gaps por fase | Should | I2 / I3 |
| EP-06 | [Issues y contribución](epicas/EP-06-issues-contribucion.md) | Producto y contribuidores colaboran mediante GitHub | Must | MVP / I2 |
| EP-07 | [Validación y publicación automatizadas](epicas/EP-07-automatizacion-publicacion.md) | Solo se publican datos completos, válidos y trazables | Must | MVP / I2 |

## Documentos de gestión

- [Modelo y convenciones](00-modelo-y-convenciones.md)
- [Roadmap y priorización](01-roadmap-y-priorizacion.md)
- [Spikes, enablers y deuda técnica](02-spikes-enablers-deuda.md)
- [Matriz de trazabilidad](03-matriz-trazabilidad.md)
- [Resumen de épicas e historias de usuario](04-resumen-epicas-historias.md)
- [Equipo base y roles](05-equipo-y-roles.md)

## Totales iniciales

- 7 épicas.
- 21 historias de usuario.
- 4 spikes.
- 6 enablers.
- 4 elementos de deuda técnica.

## Reglas de mantenimiento

1. Toda historia debe pertenecer a una única épica.
2. Toda historia debe enlazar una fuente en `specs/` y al menos un criterio `CA-*` propio o heredado.
3. Los spikes responden una pregunta y producen una decisión; no entregan valor de usuario por sí solos.
4. Los enablers habilitan historias y deben tener un consumidor identificado.
5. Un cambio en alcance, criterios o prioridad debe actualizar este backlog y su trazabilidad.
6. Los elementos completados deben conservar su ID para mantener el historial.
