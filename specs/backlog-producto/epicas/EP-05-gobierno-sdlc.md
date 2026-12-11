# EP-05 · Gobierno y cobertura SDLC

## Objetivo

Analizar cobertura del catálogo por arquitectura, fase, capacidad y entorno.

**Outcome:** arquitectura y producto identifican cobertura y gaps mediante una vista filtrable.  
**Prioridad:** Should.  
**Entrega:** Incrementos 2 y 3.  
**Dependencias:** EP-01.

**Hipótesis de valor:** si la metadata se transforma en una matriz comparable, arquitectura podrá priorizar inversiones según gaps reales y no según inventarios manuales.  
**Métricas de éxito:** 100 % de recursos gobernados ubicados; cálculos reproducibles; 0 divergencias entre vista y exportación; gaps accesibles sin depender del color.  
**Alcance:** matriz arquitectura-fase, filtros, gaps, comparación y exportación.  
**Fuera de alcance:** asignación automática de presupuesto y predicción de demanda.  
**Riesgos:** metadata incompleta, porcentajes engañosos, exportaciones inconsistentes y taxonomía cambiante.

## HU-13 · Analizar la matriz SDLC

**Como** arquitecto  
**Quiero** una matriz arquitectura por fase  
**Para** identificar cobertura y gaps del catálogo.

- Prioridad: Should.
- Entrega: Incremento 2.
- Estado: Borrador.
- Valor de negocio: Alto.
- Estimación inicial: 8 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-03 y HU-06.
- Trazabilidad: CU-07; CA-04, CA-05; CP-01; [Modelo de datos, sección 10](../../03-modelo-de-datos-y-contenido.md); [Secciones y formularios, sección 9](../../09-secciones-y-formularios-de-la-web.md).

Criterios de aceptación:

1. La matriz muestra arquitecturas, fases, recursos asociados, porcentajes y leyenda.
2. Los filtros recalculan celdas, totales y panel transversal a partir del mismo conjunto.
3. Los gaps son identificables por texto o icono además de color.
4. Cada recurso de la matriz permite acceder a su ficha.

**Pruebas:** CP-01; fixtures de cobertura total y parcial; recálculo de filtros; accesibilidad; navegación a ficha.  
**Fuera de alcance:** recomendación automática del recurso que debe cubrir un gap.  
**DoD específico:** fórmula de cobertura aprobada; totales y filtros automatizados; estado de metadata incompleta visible; Arquitectura acepta la matriz con un dataset representativo.

## HU-14 · Comparar y exportar cobertura

**Como** líder técnico  
**Quiero** comparar arquitecturas y exportar el resultado  
**Para** compartir decisiones de inversión y priorización.

- Prioridad: Could.
- Entrega: Incremento 3.
- Estado: Borrador.
- Valor de negocio: Medio.
- Estimación inicial: 5 puntos.
- Responsable: por asignar en Sprint Planning.
- Dependencias: HU-13, EN-04 y EN-06.
- Trazabilidad: CU-07 y flujos alternativos; CA-04; [Secciones y formularios, secciones 9.3 y 9.4](../../09-secciones-y-formularios-de-la-web.md).

Criterios de aceptación:

1. La comparación presenta métricas equivalentes para las arquitecturas seleccionadas.
2. El modo “solo gaps” excluye celdas cubiertas sin alterar los totales de referencia.
3. La exportación CSV contiene los datos filtrados con encabezados estables.
4. La exportación PNG refleja filtros, leyenda y fecha de generación sin recortar contenido.

**Pruebas:** comparación de fixtures; CSV parseable; snapshot de PNG; modo solo gaps; responsive.  
**Fuera de alcance:** edición del gráfico exportado y formatos distintos de CSV o PNG.  
**DoD específico:** exportaciones reproducen exactamente el filtro activo; CSV cumple contrato; PNG no presenta recortes; Arquitectura acepta una comparación real.

## Criterio de cierre de la épica

- Los cálculos de matriz, comparación y exportación usan la misma fuente normalizada.
- Los resultados pueden reproducirse con fixtures de cobertura completa y parcial.
- HU-13 y HU-14 cumplen su DoD y las métricas quedan evidenciadas.
- Arquitectura y Product Owner aceptan interpretación, comparación y exportación.
