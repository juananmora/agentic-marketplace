# Resumen de épicas e historias de usuario

Este documento ofrece una vista rápida del backlog funcional. El detalle Scrum, los criterios de aceptación, las pruebas y el Definition of Done se mantienen en el documento de cada épica.

## Significado de los prefijos

- **EP — Épica:** capacidad amplia de producto que agrupa historias relacionadas y persigue un outcome medible.
- **HU — Historia de usuario:** incremento de valor expresado desde la necesidad de un actor y verificable mediante criterios de aceptación y DoD.

## Tabla resumen de épicas

| ID | Épica | Qué es y para qué sirve | Historias | Puntos HU | Prioridad | Entrega | Dependencias |
| --- | --- | --- | ---: | ---: | --- | --- | --- |
| EP-01 | [Catálogo normalizado](epicas/EP-01-catalogo-normalizado.md) | Convierte recursos Git en contratos estables para alimentar navegación, seguridad, gobierno y automatización | HU-01 a HU-03 | 13 | Must | MVP | Ninguna |
| EP-02 | [Exploración del catálogo](epicas/EP-02-exploracion-catalogo.md) | Permite descubrir recursos mediante home, catálogos, búsqueda, filtros y navegación contextual | HU-04 a HU-06 | 13 | Must | MVP | EP-01 |
| EP-03 | [Detalle y documentación](epicas/EP-03-detalle-documentacion.md) | Ayuda a evaluar aplicabilidad, uso, origen, documentación y composición técnica de cada recurso | HU-07 a HU-09 | 13 | Must | MVP / I2 | EP-01, EP-04 |
| EP-04 | [Seguridad y validación visible](epicas/EP-04-seguridad-validacion.md) | Expone confianza, riesgo, gobierno y evidencias sin presentar como seguro lo que no fue evaluado | HU-10 a HU-12 | 11 | Must | MVP | EP-01, EP-07, SP-01, EN-01 |
| EP-05 | [Gobierno y cobertura SDLC](epicas/EP-05-gobierno-sdlc.md) | Permite identificar, comparar y exportar cobertura y gaps por arquitectura y fase SDLC | HU-13 a HU-14 | 13 | Should | I2 / I3 | EP-01 |
| EP-06 | [Issues y contribución](epicas/EP-06-issues-contribucion.md) | Facilita seguimiento y priorización de issues y canaliza contribuciones seguras mediante GitHub | HU-15 a HU-17 | 13 | Must | MVP / I2 | EP-01, EP-07 |
| EP-07 | [Validación y publicación automatizadas](epicas/EP-07-automatizacion-publicacion.md) | Valida, persiste, despliega y conserva evidencias sin publicar datos parciales o redundantes | HU-18 a HU-21 | 24 | Must | MVP / I2 | EP-01, EN-01 a EN-04 |
| **Total** | **7 épicas** | **Alcance funcional completo** | **21 HU** | **100** | No aplica | No aplica | No aplica |

## Tabla resumen de historias de usuario

| ID | Épica | Historia | Qué entrega y para qué sirve | Prioridad | Valor | Puntos | Entrega | Dependencias principales |
| --- | --- | --- | --- | --- | --- | ---: | --- | --- |
| HU-01 | EP-01 | Descubrir recursos automáticamente | Incorpora agentes, skills, plugins y MCP al inventario sin editar manualmente el portal | Must | Alto | 5 | MVP | EN-01, EN-02 |
| HU-02 | EP-01 | Normalizar contratos y relaciones | Produce datos consistentes, reproducibles y con relaciones válidas para todos los consumidores | Must | Alto | 5 | MVP | HU-01, EN-01, SP-03 |
| HU-03 | EP-01 | Exponer metadata de gobierno | Permite conocer versión, owner, arquitectura, fase, audiencia, estado y entorno de un recurso | Must | Alto | 3 | MVP | HU-01, HU-02, SP-03 |
| HU-04 | EP-02 | Orientarse desde la home | Presenta propósito, totales y accesos por categoría para iniciar rápidamente la exploración | Must | Alto | 3 | MVP | HU-01 |
| HU-05 | EP-02 | Explorar catálogos separados | Organiza cada tipo de recurso en un listado coherente con contador, tarjetas y acceso al detalle | Must | Alto | 5 | MVP | HU-04 |
| HU-06 | EP-02 | Buscar, filtrar y ordenar | Reduce resultados mediante controles combinables, accesibles y persistentes | Must | Alto | 5 | MVP | HU-05, EN-04 |
| HU-07 | EP-03 | Evaluar una ficha consistente | Reúne identidad, gobierno, seguridad, origen y relaciones para decidir si un recurso es aplicable | Must | Alto | 5 | MVP | HU-02, HU-03, HU-10 |
| HU-08 | EP-03 | Consultar documentación y ejemplos | Renderiza README, especificaciones y ejemplos de forma navegable y segura | Must | Alto | 3 | MVP | HU-07 |
| HU-09 | EP-03 | Comprender la composición técnica | Expone tools, handoffs, archivos, manifests, transportes y relaciones según el tipo de recurso | Should | Medio | 5 | I2 | HU-02, HU-07 |
| HU-10 | EP-04 | Distinguir confianza, riesgo y gobierno | Evita interpretaciones erróneas diferenciando métricas, escalas y estados no evaluados | Must | Alto | 3 | MVP | SP-01, DT-01 |
| HU-11 | EP-04 | Revisar evidencia trazable | Muestra scanner, versión, fecha, conteos y hallazgos para comprobar el fundamento de una evaluación | Must | Alto | 5 | MVP | HU-10, EN-01, EN-03 |
| HU-12 | EP-04 | Bloquear secretos confirmados | Impide validar o publicar recursos con secretos sin revelar su valor en logs o interfaces | Must | Alto | 3 | MVP | HU-18, EN-03 |
| HU-13 | EP-05 | Analizar la matriz SDLC | Visualiza cobertura y gaps por arquitectura y fase con filtros y acceso a recursos | Should | Alto | 8 | I2 | HU-03, HU-06 |
| HU-14 | EP-05 | Comparar y exportar cobertura | Compara arquitecturas y exporta CSV o PNG respetando los filtros activos | Could | Medio | 5 | I3 | HU-13, EN-04, EN-06 |
| HU-15 | EP-06 | Consultar issues del producto | Permite buscar, filtrar y abrir issues para priorizar mantenimiento y evolución | Must | Alto | 5 | MVP | SP-02 |
| HU-16 | EP-06 | Sincronizar cambios de issues | Mantiene el snapshot de issues actualizado mediante eventos y recuperación manual | Should | Alto | 5 | I2 | HU-15, SP-02, EN-03 |
| HU-17 | EP-06 | Proponer un recurso de forma guiada | Abre un Issue Form validado para recibir propuestas completas y sin secretos | Must | Alto | 3 | MVP | EN-05 |
| HU-18 | EP-07 | Validar recursos en cada ciclo | Ejecuta controles de estructura, metadata, relaciones y seguridad ante cambios y rescaneos | Must | Alto | 8 | MVP | EN-01 a EN-04 |
| HU-19 | EP-07 | Persistir solo cambios materiales | Evita commits, carreras y ejecuciones recursivas cuando solo cambian timestamps | Must | Alto | 5 | MVP | HU-18, SP-03, EN-03 |
| HU-20 | EP-07 | Publicar el último estado válido | Despliega únicamente artefactos completos, reproducibles y vinculados a una revisión | Must | Alto | 8 | MVP | HU-18, HU-19, SP-04 |
| HU-21 | EP-07 | Conservar evidencia de ejecución | Retiene logs, informes, SARIF y artefactos para auditoría y diagnóstico | Should | Medio | 3 | I2 | HU-18 a HU-20 |
| **Total** | **7 épicas** | **21 historias** | **Backlog funcional estimado** | No aplica | No aplica | **100** | No aplica | No aplica |

## Distribución por entrega

| Entrega | Historias | Puntos HU | Resultado esperado |
| --- | --- | ---: | --- |
| MVP | HU-01 a HU-08, HU-10 a HU-12, HU-15, HU-17 a HU-20 | 74 | Catálogo navegable, evaluable y publicado de forma segura |
| Incremento 2 | HU-09, HU-13, HU-16, HU-21 | 21 | Composición técnica, gobierno operativo, sincronización y auditoría |
| Incremento 3 | HU-14 | 5 | Comparación y exportación de cobertura SDLC |
| **Total** | **HU-01 a HU-21** | **100** | **Alcance funcional completo** |

## Lectura junto al trabajo técnico

Los 100 puntos de historias no incluyen los 26 puntos de enablers, los 16 puntos de deuda técnica ni los 9 días de spikes. El resumen de esos elementos está en [Spikes, enablers y deuda técnica](02-spikes-enablers-deuda.md), y su distribución temporal se encuentra en [Roadmap y priorización](01-roadmap-y-priorizacion.md).
