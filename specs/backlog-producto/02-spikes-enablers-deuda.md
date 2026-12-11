# Spikes, enablers y deuda técnica

## 1. Cómo se relacionan con las historias

```mermaid
flowchart LR
  RISK["Riesgo o incertidumbre"] --> SP["Spike"]
  SP --> DECISION["Decisión / ADR"]
  DECISION --> HU["Historia lista"]

  PLATFORM["Necesidad transversal"] --> EN["Enabler"]
  EN --> HU

  DEBT["Deuda técnica"] --> DT["Trabajo de reducción"]
  DT --> QUALITY["Menor riesgo operativo"]
  QUALITY --> HU
```

## 2. Tabla resumen de elementos técnicos

| ID | Tipo | Nombre | Qué es y para qué sirve | Esfuerzo | Relación principal |
| --- | --- | --- | --- | ---: | --- |
| SP-01 | Spike | Modelo de scoring y agregación | Investigación para acordar fórmulas, umbrales, versiones y agregación de `catalogScore`, `riskScore` y severidad | 3 días | Habilita HU-10, HU-11 y HU-19 |
| SP-02 | Spike | Sincronización de Issues | Investigación para definir cómo obtener, validar y actualizar issues en un portal estático sin exponer datos privados | 2 días | Habilita HU-15 y HU-16 |
| SP-03 | Spike | Semántica de fechas | Investigación para separar cambios funcionales, generación y escaneo y calcular un `updatedAt` reproducible | 1 día | Habilita HU-02, HU-03 y HU-19 |
| SP-04 | Spike | Publicación y rollback | Prueba de concepto para encadenar workflows, evitar recursión y recuperar el último artefacto válido | 3 días | Habilita HU-19 y HU-20 |
| EN-01 | Enabler | Esquemas JSON versionados | Contratos comunes que permiten validar metadata y resultados de seguridad de todos los recursos | 5 puntos | Base de HU-01 a HU-03, HU-10, HU-11 y HU-18 a HU-20 |
| EN-02 | Enabler | Corpus de fixtures | Conjunto reutilizable de recursos válidos, incompletos, inválidos y peligrosos para probar el sistema | 3 puntos | Soporta generación, UI, seguridad y automatización |
| EN-03 | Enabler | Base segura de workflows | Configuración común de permisos mínimos, concurrencia, escritura aislada y protección antirrecursión | 5 puntos | Base de HU-12, HU-16 y HU-18 a HU-21 |
| EN-04 | Enabler | Harness de calidad | Infraestructura para ejecutar pruebas unitarias, integración, UI, accesibilidad, responsive y workflows | 8 puntos | Soporta todas las historias |
| EN-05 | Enabler | GitHub Issue Form | Formulario validado para recibir propuestas completas sin almacenar secretos en el portal | 2 puntos | Habilita HU-17 |
| EN-06 | Enabler | Exportación documental | Automatización para generar y verificar diagramas en formatos PNG y SVG | 3 puntos | Habilita HU-14 y documentación de producto |
| DT-01 | Deuda técnica | Nombre del score de gobierno | Elimina la ambigüedad entre `governanceScore` y el campo genérico `score` | 3 puntos | Desbloquea HU-10 y reduce errores de interpretación |
| DT-02 | Deuda técnica | Contrato de seguridad de agentes | Unifica la representación de seguridad de agentes con el contrato común del catálogo | 5 puntos | Reduce divergencias en HU-11 y HU-18 |
| DT-03 | Deuda técnica | Datos técnicos no confiables | Incorpora validación, allowlist, redacción y renderizado seguro de endpoints, comandos y hallazgos | 5 puntos | Protege HU-08, HU-09 y HU-11 |
| DT-04 | Deuda técnica | Objetivos no medibles | Convierte rendimiento, frescura y retención en SLO y umbrales verificables | 3 puntos | Permite aceptar y operar el producto objetivamente |

### Significado de los prefijos

- **SP — Spike:** investigación limitada en tiempo para resolver una incertidumbre y tomar una decisión.
- **EN — Enabler:** capacidad técnica necesaria para poder entregar una o varias historias de usuario.
- **DT — Deuda técnica:** trabajo para reducir un riesgo, ambigüedad o limitación interna existente.

## 3. Spikes

### SP-01 · Modelo de scoring y agregación

**Pregunta:** ¿cómo se calculan y versionan `catalogScore`, `riskScore`, severidad y el estado agregado de plugins?  
**Hipótesis:** fórmulas separadas, versionadas y con precedencia explícita evitan conclusiones contradictorias.  
**Timebox recomendado:** 3 días.  
**Salida:** ADR con fórmula, umbrales, precedencia, ejemplos y estrategia de migración.  
**Habilita:** HU-10, HU-11 y HU-19.  
**Trazabilidad:** [Modelo de datos, sección 7](../03-modelo-de-datos-y-contenido.md), [Workflows de GitHub Actions, sección 2.3](../06-workflows-github-actions.md), CA-07 a CA-09.

**Actividades:** comparar contratos actuales; definir escalas y casos límite; simular agregación de plugins; revisar con Seguridad y Producto.  
**Criterios de aceptación:** el ADR resuelve fórmula, redondeo, umbrales, versión, ausencia de evaluación y agregación; incluye ejemplos válidos e inválidos.  
**DoD:** decisión aprobada por Product Owner y Seguridad; ADR versionado; historias consumidoras y EN-01 actualizados; preguntas no resueltas convertidas en nuevos items.

### SP-02 · Sincronización de Issues

**Pregunta:** ¿cómo se sincronizan issues de forma fiable en un portal estático y repositorio privado?  
**Hipótesis:** un snapshot validado, generado por eventos y recuperable manualmente satisface frescura sin exponer una API en el navegador.  
**Timebox recomendado:** 2 días.  
**Salida:** diseño de snapshot, eventos, autenticación, límites, reintentos y datos permitidos.  
**Habilita:** HU-15 y HU-16.  
**Trazabilidad:** [Workflows de GitHub Actions, sección 2.6](../06-workflows-github-actions.md), [Secciones y formularios, sección 8](../09-secciones-y-formularios-de-la-web.md), CA-13 y CP-10.

**Actividades:** evaluar eventos GitHub, permisos, rate limits, campos permitidos, caché, reintentos y repositorios privados.  
**Criterios de aceptación:** la propuesta define disparadores, SLA, autenticación, modelo de snapshot, fallos y recuperación manual.  
**DoD:** diseño aprobado por Producto y Seguridad; prueba mínima consulta un issue sin filtrar datos prohibidos; HU-15 y HU-16 quedan refinadas.

### SP-03 · Semántica de fechas

**Pregunta:** ¿cómo se calcula `updatedAt` funcional sin que un escaneo modifique artificialmente la fecha?  
**Hipótesis:** derivar la fecha del último cambio funcional en Git y separar `scannedAt` produce salidas reproducibles.  
**Timebox recomendado:** 1 día.  
**Salida:** regla reproducible y casos de prueba.  
**Habilita:** HU-02, HU-03 y HU-19.  
**Trazabilidad:** [Requisitos funcionales, sección 6](../02-requisitos-funcionales.md), [Modelo de datos, sección 12](../03-modelo-de-datos-y-contenido.md), CA-09 y CP-06.

**Actividades:** inventariar fuentes de fecha; definir precedencia; probar cambios funcionales, timestamps y renombres.  
**Criterios de aceptación:** la regla distingue actualización funcional, generación y escaneo y ofrece casos reproducibles.  
**DoD:** regla registrada; casos de prueba acordados; HU-02, HU-03 y HU-19 actualizadas; no queda ambigüedad sobre zonas horarias.

### SP-04 · Publicación y rollback en GitHub Pages

**Pregunta:** ¿qué encadenamiento evita recursión y permite recuperar el último artefacto válido?  
**Hipótesis:** separar análisis, persistencia y despliegue con un evento explícito permite idempotencia y rollback.  
**Timebox recomendado:** 3 días.  
**Salida:** prueba de concepto con `workflow_run`, `workflow_call` o dispatch, condición de parada y rollback.  
**Habilita:** HU-19 y HU-20.  
**Trazabilidad:** [Workflows de GitHub Actions, secciones 2.4 a 2.7](../06-workflows-github-actions.md), CA-11, CA-12 y CA-14.

**Actividades:** comparar `workflow_run`, `workflow_call` y dispatch; probar base path, concurrencia, fallo intermedio y rollback.  
**Criterios de aceptación:** la prueba de concepto publica un artefacto válido, no recurre y recupera la revisión anterior tras un fallo simulado.  
**DoD:** alternativa seleccionada mediante ADR; evidencia de PoC adjunta; permisos revisados; HU-19 y HU-20 quedan listas para estimación final.

## 4. Enablers

### EN-01 · Esquemas JSON versionados

**Capacidad:** validar contratos de metadata y seguridad para todos los tipos.  
**Consumidores:** HU-01 a HU-03, HU-10, HU-11 y HU-18 a HU-20.  
**Estimación inicial:** 5 puntos.  
**Aceptación:** schemas declaran versión, campos, enumeraciones y nulabilidad; fixtures válidos pasan e inválidos fallan en CI.  
**Pruebas:** validación positiva, negativa, compatibilidad y migración de versión.  
**DoD:** schemas publicados, integrados en generador y CI, documentados y consumidos por al menos HU-01 y HU-18.

### EN-02 · Corpus de fixtures

**Capacidad:** disponer de datos repetibles para todos los estados relevantes.  
**Consumidores:** HU-01 a HU-03, HU-06 a HU-12 y HU-18 a HU-20.  
**Estimación inicial:** 3 puntos.  
**Aceptación:** incluye los cuatro tipos y estados válido, incompleto, inválido, experimental, obsoleto, no evaluado y con secreto canario.  
**Pruebas:** carga automática de cada fixture y resultado esperado documentado.  
**DoD:** corpus versionado, sin secretos reales, usado por CI y con guía para añadir nuevos casos.

### EN-03 · Base segura de workflows

**Capacidad:** proporcionar permisos mínimos, concurrencia y persistencia aislada.  
**Consumidores:** HU-12, HU-16 y HU-18 a HU-21.  
**Estimación inicial:** 5 puntos.  
**Aceptación:** análisis solo lee; escritura está aislada; concurrencia y antirrecursión están configuradas; acciones están fijadas.  
**Pruebas:** permisos, ejecución concurrente, commit automático y fallo de persistencia.  
**DoD:** revisión de seguridad aprobada; escenarios críticos ejecutados; permisos documentados; consumido por HU-18 y HU-19.

### EN-04 · Harness de calidad

**Capacidad:** ejecutar pruebas unitarias, integración, UI, accesibilidad, responsive y workflows.  
**Consumidores:** todas las historias.  
**Estimación inicial:** 8 puntos.  
**Aceptación:** cada suite produce resultado y evidencia; los fallos bloqueantes impiden merge; ejecución local y CI están documentadas.  
**Pruebas:** prueba canario de cada suite y reporte de cobertura aplicable.  
**DoD:** comandos reproducibles, pipeline verde, artefactos legibles y al menos una historia funcional cubierta de extremo a extremo.

### EN-05 · GitHub Issue Form

**Capacidad:** recoger propuestas completas y seguras en GitHub.  
**Consumidores:** HU-17.  
**Estimación inicial:** 2 puntos.  
**Aceptación:** valida campos obligatorios, incluye confirmación de no secretos y enlaza la guía de contribución.  
**Pruebas:** envío válido, validación incompleta, accesibilidad y enlace posterior a PR.  
**DoD:** formulario activo, textos aprobados, prueba de creación superada y HU-17 puede consumirlo.

### EN-06 · Exportación documental

**Capacidad:** generar versiones PNG y SVG verificadas de los diagramas.  
**Consumidores:** Product Owner, arquitectura y HU-14.  
**Estimación inicial:** 3 puntos.  
**Aceptación:** los diagramas requeridos se exportan sin recortes, con dimensiones, tipografía y contraste acordados.  
**Pruebas:** validación SVG, dimensiones PNG, inspección visual y referencias de origen.  
**DoD:** exportación reproducible, índice actualizado, formatos verificados y artefactos disponibles en el canal acordado.

## 5. Deuda técnica

### DT-01 · Nombre del score de gobierno

**Problema:** `governanceScore` se serializa como `score`.  
**Impacto y riesgo:** UI y consumidores pueden confundir gobierno con confianza o riesgo.  
**Prioridad:** High. **Estimación inicial:** 3 puntos.  
**Solución esperada:** adoptar un nombre inequívoco o una capa de compatibilidad versionada.  
**Aceptación:** contrato, generador y UI usan la misma semántica; la migración no rompe datos existentes.  
**DoD:** tests de compatibilidad pasan; documentación actualizada; búsqueda del nombre ambiguo no encuentra usos activos no justificados.

### DT-02 · Contrato de seguridad de agentes

**Problema:** `agent-security.json` no está alineado definitivamente con el contrato común.  
**Impacto y riesgo:** scanners e interfaces pueden divergir por tipo.  
**Prioridad:** High. **Estimación inicial:** 5 puntos.  
**Solución esperada:** contrato único o especialización formalmente versionada.  
**Aceptación:** agentes representan scanner, score, severidad, hallazgos y estados ausentes sin adaptaciones ad hoc.  
**DoD:** decisión registrada; schema y migración implementados; fixtures y consumidores pasan CI.

### DT-03 · Datos técnicos no confiables

**Problema:** endpoints, comandos y hallazgos pueden contener datos sensibles o contenido inyectable.  
**Impacto y riesgo:** exposición de secretos, XSS o instrucciones inseguras en el portal.  
**Prioridad:** High. **Estimación inicial:** 5 puntos.  
**Solución esperada:** validación, allowlist, redacción y renderizado seguro comunes.  
**Aceptación:** payloads hostiles no se ejecutan; secretos canario se redactan; protocolos y campos permitidos quedan documentados.  
**DoD:** suite negativa pasa; revisión de seguridad aprobada; HU-08, HU-09 y HU-11 consumen la protección.

### DT-04 · Objetivos no medibles

**Problema:** rendimiento, frescura y retención se expresan con términos cualitativos.  
**Impacto y riesgo:** historias no pueden aceptarse objetivamente ni alertarse en operación.  
**Prioridad:** Medium. **Estimación inicial:** 3 puntos.  
**Solución esperada:** SLO y periodos de retención con método y entorno de medida.  
**Aceptación:** Producto y operación acuerdan objetivos para carga, generación, sincronización, disponibilidad y retención.  
**DoD:** objetivos versionados; pruebas o mediciones integradas; historias afectadas referencian los umbrales.

## 6. Regla de cierre

- Un spike se cierra con una decisión registrada, no con código exploratorio sin conclusión.
- Un enabler se cierra cuando al menos una historia consumidora puede demostrarlo.
- La deuda técnica se cierra con una reducción de riesgo observable y una prueba de no regresión.
- Todo elemento debe cumplir también el DoD global definido en [Modelo y convenciones](00-modelo-y-convenciones.md).
