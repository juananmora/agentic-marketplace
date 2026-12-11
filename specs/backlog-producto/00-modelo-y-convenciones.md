# Modelo y convenciones del backlog

## 1. Jerarquía de trabajo

```mermaid
flowchart TD
  OUTCOME["Outcome de producto"] --> EP["Épica · EP-##"]
  EP --> HU["Historia de usuario · HU-##"]
  HU --> TASK["Tarea técnica o de diseño"]
  HU --> TEST["Caso de prueba · CP-##"]

  QUESTION["Incertidumbre"] --> SP["Spike · SP-##"]
  SP -. "decisión" .-> EP

  CAPABILITY["Capacidad técnica"] --> EN["Enabler · EN-##"]
  EN -. "habilita" .-> HU

  DEBT["Riesgo interno"] --> DT["Deuda técnica · DT-##"]
  DT -. "reduce riesgo" .-> EP
```

### Tipos de elemento

| Tipo | Pregunta que responde | Resultado esperado |
| --- | --- | --- |
| Outcome | ¿Qué cambia para el usuario o negocio? | Métrica o comportamiento observable |
| Épica | ¿Qué capacidad amplia debemos entregar? | Conjunto coherente de historias |
| Historia de usuario | ¿Quién necesita qué y para qué? | Incremento de valor verificable |
| Spike | ¿Qué debemos aprender antes de decidir? | ADR, prueba de concepto o recomendación |
| Enabler | ¿Qué capacidad técnica habilita valor posterior? | Plataforma, contrato o harness reusable |
| Deuda técnica | ¿Qué riesgo interno debemos reducir? | Simplificación o robustez demostrable |
| Tarea | ¿Qué trabajo concreto ejecuta el equipo? | Cambio pequeño, asignable y estimable |

### Campos Scrum obligatorios

| Elemento | Campos mínimos |
| --- | --- |
| Épica | objetivo, hipótesis de valor, outcome, métrica, alcance, exclusiones, dependencias, riesgos, historias y DoD |
| Historia | narrativa, valor, prioridad, entrega, estado, estimación, dependencias, criterios de aceptación, pruebas, exclusiones y DoD |
| Spike | pregunta, hipótesis, timebox, actividades, salida, decisión, consumidores y DoD |
| Enabler | capacidad, consumidores, alcance técnico, aceptación, pruebas y DoD |
| Deuda técnica | problema, impacto, riesgo, solución esperada, aceptación, pruebas y DoD |

Los responsables se asignan al planificar el sprint. Las estimaciones iniciales son orientativas y el equipo debe confirmarlas durante el refinamiento.

## 2. Identificadores

- `EP-##`: épica.
- `HU-##`: historia de usuario, única en todo el producto.
- `SP-##`: spike de investigación.
- `EN-##`: enabler técnico.
- `DT-##`: deuda técnica.
- `CA-##`: criterio de aceptación de producto.
- `CP-##`: caso de prueba de la especificación.
- `CU-##`: caso de uso.

Los IDs no se reutilizan aunque un elemento se cancele.

## 3. Estados

```mermaid
stateDiagram-v2
  [*] --> Borrador
  Borrador --> Refinamiento: objetivo y actor claros
  Refinamiento --> Lista: cumple Definition of Ready
  Lista --> EnCurso: entra en sprint
  EnCurso --> EnRevision: implementación terminada
  EnRevision --> Hecha: criterios y pruebas superados
  EnRevision --> EnCurso: cambios requeridos
  Refinamiento --> Bloqueada: dependencia o decisión pendiente
  Bloqueada --> Refinamiento: impedimento resuelto
  Borrador --> Cancelada: fuera de alcance
  Lista --> Cancelada: cambio de prioridad
  Hecha --> [*]
  Cancelada --> [*]
```

## 4. Definition of Ready

Una historia está `Lista` cuando:

- identifica actor, necesidad y valor;
- pertenece a una épica y tiene prioridad;
- enlaza las secciones de especificación y casos de uso aplicables;
- contiene criterios de aceptación verificables;
- declara dependencias, exclusiones y riesgos conocidos;
- dispone de datos, diseño o decisión técnica suficiente;
- puede completarse dentro de un sprint o se ha dividido.

## 5. Definition of Done

### 5.1 DoD global del incremento

Todo incremento está `Hecho` cuando:

- todos sus criterios de aceptación están demostrados;
- las pruebas acordadas pasan en CI;
- accesibilidad, seguridad y responsive se validan cuando aplican;
- la documentación y contratos de datos están actualizados;
- no introduce secretos ni datos parciales;
- el cambio está desplegado o disponible en el entorno acordado;
- la evidencia queda enlazada desde el issue o pull request.

### 5.2 DoD de una épica

Una épica está `Hecha` cuando:

- todas las historias Must están `Hechas` y las historias aplazadas están justificadas;
- el outcome y sus métricas disponen de evidencia;
- no quedan riesgos bloqueantes ni dependencias críticas abiertas;
- la trazabilidad entre especificación, historias, criterios y pruebas está actualizada;
- Product Owner acepta el incremento integrado.

### 5.3 DoD de una historia

Una historia está `Hecha` cuando cumple el DoD global y, además:

- todos sus escenarios Given/When/Then están automatizados o cuentan con evidencia manual justificada;
- no quedan defectos bloqueantes o importantes asociados;
- el Product Owner acepta el comportamiento en el entorno acordado;
- sus métricas, eventos o logs no exponen información sensible.

### 5.4 DoD de trabajo técnico

- **Spike:** la pregunta está respondida, la evidencia queda registrada, existe una decisión y el backlog consumidor está actualizado.
- **Enabler:** la capacidad está integrada, probada y consumida al menos por una historia objetivo.
- **Deuda técnica:** el riesgo se reduce de forma medible, existe prueba de no regresión y se actualiza la documentación afectada.

## 6. Plantilla de historia

```markdown
### HU-## · Título

**Como** [actor]  
**Quiero** [capacidad]  
**Para** [valor]

- Prioridad: Must / Should / Could / Won't
- Entrega: MVP / I2 / I3
- Estado: Borrador / Refinamiento / Lista / En curso / En revisión / Hecha
- Valor de negocio: Alto / Medio / Bajo
- Estimación inicial: 1 / 2 / 3 / 5 / 8 puntos
- Responsable: por asignar en Sprint Planning
- Dependencias: IDs o “Ninguna”
- Trazabilidad: SPEC, CU, CA y CP

Criterios de aceptación:
1. Dado ..., cuando ..., entonces ...
2. Dado ..., cuando ..., entonces ...

Pruebas:
- Unitarias / integración / UI / workflow / manuales.

Fuera de alcance:
- ...

Definition of Done específica:
- ...
- ...
```

## 7. Estimación y planificación

- La escala recomendada es Fibonacci: 1, 2, 3, 5 y 8 puntos.
- Una historia estimada por encima de 8 puntos debe dividirse antes de entrar en sprint.
- Los puntos expresan complejidad, incertidumbre y esfuerzo relativo; no equivalen a días.
- Los spikes se estiman mediante timebox y no mediante puntos de entrega.
- La capacidad y velocidad pertenecen al equipo y no se fijan en esta especificación.

## 8. Relación entre requisitos y entrega

```mermaid
flowchart LR
  SPEC["Especificación"] --> CU["Caso de uso"]
  CU --> EP["Épica"]
  EP --> HU["Historia"]
  HU --> CA["Criterios de aceptación"]
  CA --> CP["Pruebas"]
  CP --> EVIDENCE["Evidencia en PR / CI / portal"]
```
