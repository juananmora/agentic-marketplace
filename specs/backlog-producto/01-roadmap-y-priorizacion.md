# Roadmap y priorización

## 1. Dependencias entre épicas

```mermaid
flowchart LR
  EP01["EP-01 Catálogo normalizado"] --> EP02["EP-02 Exploración"]
  EP01 --> EP03["EP-03 Detalle y documentación"]
  EP01 --> EP04["EP-04 Seguridad visible"]
  EP01 --> EP05["EP-05 Gobierno SDLC"]
  EP01 --> EP06["EP-06 Issues y contribución"]
  EP01 --> EP07["EP-07 Automatización"]
  EP07 --> EP04
  EP04 --> EP03
  EP06 --> EP07
```

La dependencia expresa la capacidad mínima necesaria, no obliga a cerrar una épica completa antes de empezar otra. Se recomienda entregar cortes verticales pequeños.

## 2. Entregas sugeridas

### MVP · Descubrir, evaluar y publicar

**Objetivo:** disponer de un catálogo navegable y seguro, alimentado desde Git y publicado de forma reproducible.

- EP-01: HU-01, HU-02 y HU-03.
- EP-02: HU-04, HU-05 y HU-06.
- EP-03: HU-07 y HU-08.
- EP-04: HU-10, HU-11 y HU-12.
- EP-06: HU-15 y HU-17.
- EP-07: HU-18, HU-19 y HU-20.
- Enablers: EN-01 a EN-05.

**Criterio de salida:** CA-01 a CA-12 y CA-14 demostrados; no se exige aún comparación avanzada SDLC.

### Incremento 2 · Gobierno operativo

**Objetivo:** ampliar composición técnica, cobertura SDLC, sincronización viva y observabilidad.

- EP-03: HU-09.
- EP-05: HU-13.
- EP-06: HU-16.
- EP-07: HU-21.
- Spikes: SP-01, SP-02 y SP-03 si no se resolvieron en MVP.

**Criterio de salida:** CA-13 y CP-07, CP-08 y CP-10 demostrados.

### Incremento 3 · Análisis y madurez

**Objetivo:** incorporar comparación y exportación, cerrar deuda técnica y establecer objetivos medibles.

- EP-05: HU-14.
- EN-06: diagramas exportables.
- DT-01 a DT-04.
- SP-04 si la publicación no quedó resuelta antes.

## 3. Story map

```mermaid
flowchart TB
  subgraph JOURNEY["Recorrido del usuario"]
    DISCOVER["Descubrir"] --> ASSESS["Evaluar"] --> GOVERN["Gobernar"] --> CONTRIBUTE["Contribuir"] --> PUBLISH["Publicar"]
  end

  DISCOVER --> H1["HU-04 Home"]
  DISCOVER --> H2["HU-05 Catálogos"]
  DISCOVER --> H3["HU-06 Buscar y filtrar"]
  ASSESS --> H4["HU-07 Ficha"]
  ASSESS --> H5["HU-10 Scores"]
  ASSESS --> H6["HU-11 Evidencia"]
  GOVERN --> H7["HU-13 Matriz SDLC"]
  GOVERN --> H8["HU-15 Issues"]
  CONTRIBUTE --> H9["HU-17 Propuesta guiada"]
  PUBLISH --> H10["HU-18 Validar"]
  PUBLISH --> H11["HU-19 Persistir"]
  PUBLISH --> H12["HU-20 Desplegar"]
```

## 4. Priorización MoSCoW

| Prioridad | Interpretación en este producto |
| --- | --- |
| Must | Necesario para que el producto sea seguro, usable o publicable |
| Should | Valor alto que admite una entrega posterior sin invalidar el MVP |
| Could | Mejora útil condicionada a capacidad y evidencia de valor |
| Won't now | Fuera de alcance actual; se conserva para evitar expectativas ambiguas |

### Won't now

- Ejecución interactiva de agentes desde el portal.
- Ejecución de modelos o APIs de terceros.
- Almacenamiento de secretos o credenciales.
- Marketplace alternativo al cliente objetivo.
- Búsqueda global entre todos los tipos hasta validar su necesidad; las búsquedas por catálogo sí están incluidas.

## 5. Indicadores de producto propuestos

Estos indicadores requieren baseline y objetivo acordados durante refinamiento:

- porcentaje de recursos con metadata mínima completa;
- porcentaje de recursos con evaluación de seguridad vigente;
- tiempo mediano para localizar un recurso desde la home;
- porcentaje de búsquedas con acceso posterior a una ficha;
- tiempo desde un cambio material hasta su publicación;
- número de despliegues o commits redundantes;
- cobertura de arquitecturas y fases SDLC;
- porcentaje de contribuciones aceptadas sin re-trabajo de estructura.

## 6. Base de estimación del roadmap

Este roadmap es un **forecast**, no un compromiso cerrado. Debe recalibrarse al terminar cada sprint con la velocidad real del equipo.

### Supuestos

- Duración del sprint: 2 semanas laborables.
- Inicio propuesto: lunes 31 de agosto de 2026.
- Equipo de referencia: squad base de 8 personas y 7 FTE definido en [Equipo base y roles](05-equipo-y-roles.md).
- Velocidad de referencia: 24-30 puntos por sprint; valor de planificación: 28 puntos.
- Capacidad reservada: 15 % para soporte, ceremonias, incidencias y trabajo no planificado.
- Las 21 historias suman 100 puntos.
- Los 6 enablers suman 26 puntos y las 4 deudas técnicas suman 16 puntos.
- Alcance estimado total: 142 puntos y 9 días-persona de spikes.
- Los spikes consumen capacidad, pero no se convierten artificialmente a puntos.
- Las estimaciones incluyen desarrollo, revisión, pruebas, documentación y cumplimiento del DoD.

## 7. Roadmap por sprints

| Sprint | Fechas | Objetivo del sprint | Items previstos | Puntos | Hito |
| --- | --- | --- | --- | ---: | --- |
| Sprint 1 | 31 ago-11 sep 2026 | Resolver incertidumbres y establecer contratos seguros | SP-01 a SP-04; EN-01, EN-02, EN-03; DT-01 | 16 + 9 días de spike | Decisiones y base técnica listas |
| Sprint 2 | 14-25 sep 2026 | Generar un catálogo normalizado y verificable | EN-04, EN-05; HU-01, HU-02, HU-03; DT-02 | 28 | Datos base y harness disponibles |
| Sprint 3 | 28 sep-9 oct 2026 | Validar, persistir y publicar de forma segura | HU-10, HU-18, HU-19, HU-20; DT-03 | 29 | Primer portal publicable |
| Sprint 4 | 12-23 oct 2026 | Hacer visible el catálogo, detalle y evidencia | HU-04, HU-05, HU-07, HU-08, HU-11, HU-12 | 24 | Recorrido principal integrado |
| Sprint 5 | 26 oct-6 nov 2026 | Completar descubrimiento, issues y contribución | HU-06, HU-09, HU-15, HU-17 | 18 | **MVP aceptable**; HU-09 adelanta I2 |
| Sprint 6 | 9-20 nov 2026 | Incorporar gobierno operativo y observabilidad | HU-13, HU-16, HU-21; DT-04 | 19 | **Incremento 2** |
| Sprint 7 | 23 nov-4 dic 2026 | Comparar y exportar cobertura | HU-14, EN-06 | 8 | **Incremento 3 y alcance completo** |

### Lectura del forecast

- **MVP:** 5 sprints, aproximadamente 10 semanas, disponible el 6 de noviembre de 2026.
- **Alcance completo:** 7 sprints, aproximadamente 14 semanas, disponible el 4 de diciembre de 2026.
- **Escenario acelerado:** 6 sprints si la velocidad sostenible supera 28 puntos y HU-13, HU-14 y EN-06 pueden ejecutarse en paralelo sin degradar el DoD.
- **Escenario conservador:** 8 sprints si la velocidad queda por debajo de 24 puntos o los spikes obligan a revisar contratos y arquitectura.

El Sprint 1 contiene pocos puntos porque reserva capacidad explícita para los cuatro spikes. Los Sprints 5 a 7 conservan margen para aceptación, defectos y estabilización de releases.

## 8. Coste relativo de las historias

Los puntos permiten estimar coste relativo, pero no coste económico por sí solos. Con una velocidad de 28 puntos, un coste total de equipo por sprint igual a `C`, puntos de la historia `P_HU` y coste de la historia `C_HU`:

$$
C_{HU} = \frac{P_{HU}}{28} \times C
$$

| Tamaño | Historias | Fracción de un sprint | Ejemplo si `C = 30.000 €` |
| ---: | --- | ---: | ---: |
| 3 puntos | HU-03, HU-04, HU-08, HU-10, HU-12, HU-17, HU-21 | 0,107 | 3.214 € |
| 5 puntos | HU-01, HU-02, HU-05, HU-06, HU-07, HU-09, HU-11, HU-14, HU-15, HU-16, HU-19 | 0,179 | 5.357 € |
| 8 puntos | HU-13, HU-18, HU-20 | 0,286 | 8.571 € |

Este reparto es útil para presupuestación, pero el coste real del producto incluye también spikes, enablers, deuda, ceremonias y capacidad reservada. Si `B_MVP` es el presupuesto del MVP y `B_TOTAL` el del alcance completo:

$$
B_{MVP} = 5 \times C
$$

$$
B_{TOTAL} = 7 \times C
$$

| Coste del equipo por sprint | MVP, 5 sprints | Alcance completo, 7 sprints |
| ---: | ---: | ---: |
| 20.000 € | 100.000 € | 140.000 € |
| 30.000 € | 150.000 € | 210.000 € |
| 40.000 € | 200.000 € | 280.000 € |

## 9. Reglas de seguimiento

1. Confirmar estimaciones y capacidad en el Sprint Planning; no llenar el sprint por encima de la velocidad sostenible.
2. Medir velocidad solo con elementos que cumplen íntegramente su DoD.
3. Recalcular las fechas con el promedio de los últimos tres sprints, nunca con un único sprint.
4. No iniciar una historia bloqueada por un spike, contrato o dependencia sin resolver.
5. Mantener un máximo de dos historias activas por persona y priorizar terminar antes de comenzar.
6. Proteger el hito MVP: los elementos Should o Could salen primero si aparece desviación.
7. Revisar alcance, coste y fecha con Product Owner al final de cada sprint.

## 10. Riesgos del forecast

| Riesgo | Efecto posible | Mitigación |
| --- | --- | --- |
| No existe velocidad histórica | Variación de uno o dos sprints | Recalibrar tras Sprint 2 |
| SP-01 o SP-04 cambia la arquitectura | Reestimación de seguridad o publicación | Resolver ambos en Sprint 1 |
| Dependencias concentradas en HU-18 a HU-20 | Retraso del primer despliegue | Limitar WIP y validar verticalmente en Sprint 3 |
| Disponibilidad compartida de Seguridad, UX o QA | Esperas en aceptación y DoD | Reservar revisiones desde Sprint Planning |
| Issues privados o límites de API | Retraso de HU-15 y HU-16 | Probar permisos y snapshot en SP-02 |
| Estimaciones incluyen demasiado alcance | Historias que cruzan sprint | Dividir cualquier item que supere 8 puntos al refinar |
