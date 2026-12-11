# Matriz de trazabilidad del backlog

## 1. Épicas e historias

| Épica | Historias | Casos de uso | Criterios principales | Especificaciones fuente |
| --- | --- | --- | --- | --- |
| EP-01 Catálogo normalizado | HU-01 a HU-03 | CU-07, CU-08 | CA-01, CA-02, CA-09 | [Requisitos funcionales](../02-requisitos-funcionales.md), secciones 1, 5 y 6; [Modelo de datos](../03-modelo-de-datos-y-contenido.md); [Carga y publicación](../07-carga-y-publicacion-de-recursos.md), secciones 1 a 5 |
| EP-02 Exploración | HU-04 a HU-06 | CU-01 a CU-05 | CA-03 a CA-05 | [Requisitos funcionales](../02-requisitos-funcionales.md), secciones 2 y 7; [Experiencia de usuario](../04-experiencia-de-usuario-y-diseno.md); [Secciones y formularios](../09-secciones-y-formularios-de-la-web.md), secciones 3 a 7 |
| EP-03 Detalle y documentación | HU-07 a HU-09 | CU-02 a CU-05 | CA-05, CA-06, CA-08 | [Requisitos funcionales](../02-requisitos-funcionales.md), secciones 3 y 4; [Modelo de datos](../03-modelo-de-datos-y-contenido.md), sección 9; [Secciones y formularios](../09-secciones-y-formularios-de-la-web.md), secciones 10 y 11 |
| EP-04 Seguridad y validación | HU-10 a HU-12 | CU-03, CU-04, CU-08 | CA-05, CA-07, CA-08, CA-10, CA-14 | [Modelo de datos](../03-modelo-de-datos-y-contenido.md), sección 7; [Experiencia de usuario](../04-experiencia-de-usuario-y-diseno.md), sección 5; [Seguridad](../05-requisitos-no-funcionales-y-seguridad.md), sección 4; [Workflows](../06-workflows-github-actions.md), sección 2.3 |
| EP-05 Gobierno SDLC | HU-13 a HU-14 | CU-07 | CA-04, CA-05 | [Requisitos funcionales](../02-requisitos-funcionales.md), sección 6; [Modelo de datos](../03-modelo-de-datos-y-contenido.md), secciones 8 a 10; [Secciones y formularios](../09-secciones-y-formularios-de-la-web.md), sección 9 |
| EP-06 Issues y contribución | HU-15 a HU-17 | CU-06, CU-08 | CA-01, CA-06, CA-10, CA-13 | [Workflows](../06-workflows-github-actions.md), sección 2.6; [Carga y publicación](../07-carga-y-publicacion-de-recursos.md); [Secciones y formularios](../09-secciones-y-formularios-de-la-web.md), secciones 8 y 12 |
| EP-07 Automatización | HU-18 a HU-21 | CU-08 | CA-06 a CA-14 | [Seguridad](../05-requisitos-no-funcionales-y-seguridad.md); [Workflows](../06-workflows-github-actions.md); [Carga y publicación](../07-carga-y-publicacion-de-recursos.md), secciones 6 y 7 |

## 2. Cobertura de casos de uso

```mermaid
flowchart LR
  CU01["CU-01"] --> EP02["EP-02"]
  CU02["CU-02"] --> EP02
  CU02 --> EP03["EP-03"]
  CU03["CU-03"] --> EP03
  CU03 --> EP04["EP-04"]
  CU04["CU-04"] --> EP03
  CU04 --> EP04
  CU05["CU-05"] --> EP02
  CU05 --> EP03
  CU06["CU-06"] --> EP06["EP-06"]
  CU07["CU-07"] --> EP01["EP-01"]
  CU07 --> EP05["EP-05"]
  CU08["CU-08"] --> EP01
  CU08 --> EP06
  CU08 --> EP07["EP-07"]
```

## 3. Control de cobertura

Antes de aprobar un cambio del backlog se debe comprobar:

- ninguna historia carece de épica;
- ningún caso de uso queda sin historia;
- todo criterio `CA-*` está cubierto por una historia y una prueba;
- los spikes enlazan historias bloqueadas o decisiones pendientes;
- los enablers identifican historias consumidoras;
- los elementos fuera de alcance no aparecen como comprometidos en una entrega.

## 4. Criterios no asignados

En la versión inicial no quedan criterios `CA-01` a `CA-14` sin cobertura. La relación detallada se mantiene dentro de cada archivo de épica.
