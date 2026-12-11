# Equipo base y roles

## 1. Objetivo

Definir el equipo de producto y desarrollo necesario para entregar y operar SDLC Engineering AI con calidad, seguridad y una velocidad sostenible.

La composición propuesta soporta el forecast de **24-30 puntos por sprint de dos semanas**. Esa velocidad es una hipótesis inicial y debe sustituirse por la media real del equipo después de los dos primeros sprints.

## 2. Equipo base recomendado

| Rol | Personas | Dedicación | Responsabilidad principal | Capacidades clave |
| --- | ---: | ---: | --- | --- |
| Product Owner | 1 | 100 % | Maximizar valor, ordenar backlog, aclarar alcance y aceptar incrementos | Producto, priorización, stakeholders, métricas y dominio |
| Scrum Master / Delivery Lead | 1 | 50 % | Facilitar Scrum, eliminar impedimentos y proteger el flujo del equipo | Facilitación, métricas de flujo, gestión de riesgos y mejora continua |
| Tech Lead / Full-stack Senior | 1 | 100 % | Guiar arquitectura, decisiones técnicas, calidad e integración | Astro/TypeScript, arquitectura web, GitHub, revisión de código y mentoring |
| Frontend Engineer | 1 | 100 % | Construir experiencia, navegación, visualización y accesibilidad | Astro/Starlight, TypeScript, CSS, responsive, WCAG y pruebas UI |
| Platform / Data Engineer | 1 | 100 % | Implementar descubrimiento, normalización, contratos y sincronización | Node.js, JSON Schema, Git, APIs de GitHub y procesamiento de datos |
| DevSecOps Engineer | 1 | 100 % | Implementar workflows, escaneos, despliegue, permisos y observabilidad | GitHub Actions, Pages, supply chain, secretos, SARIF y automatización |
| QA Automation Engineer / SDET | 1 | 100 % | Diseñar estrategia de pruebas y automatizar evidencia del DoD | Unitarias, integración, Playwright, accesibilidad, contratos y CI |
| Product Designer / UX | 1 | 50 % | Diseñar recorridos, interacción, visualización y pruebas de usabilidad | UX, diseño visual, accesibilidad, prototipos y design system |
| **Total base** | **8 personas** | **7 FTE** | **Squad multidisciplinar estable** | **Producto, diseño, ingeniería, seguridad operativa y calidad** |

## 3. Especialistas compartidos

No necesitan dedicación completa, pero deben reservar capacidad y tiempos de respuesta desde el inicio.

| Rol compartido | Dedicación orientativa | Participación necesaria | Decisiones o entregables |
| --- | ---: | --- | --- |
| Application Security Specialist | 20-30 % | SP-01, EN-03, DT-03, HU-10 a HU-12 y revisiones de release | Modelo de riesgo, controles, threat model y aprobación de hallazgos bloqueantes |
| Enterprise / Solution Architect | 10-20 % | Contratos, integración GitHub, modelo SDLC y cambios arquitectónicos | ADR, límites del sistema, interoperabilidad y gobierno técnico |
| Content Designer / Technical Writer | 20 % desde Sprint 3 | Taxonomía, fichas, documentación y contribución | Lenguaje consistente, guías, ejemplos y calidad editorial |
| Legal / Compliance / Data Privacy | Bajo demanda | Datos de issues, telemetría, retención y publicación | Reglas de privacidad, retención y uso permitido de datos |
| Platform Owner / GitHub Administrator | Bajo demanda | Permisos, environments, Pages, tokens y protección de ramas | Configuración organizativa y accesos con privilegio mínimo |

## 4. Responsabilidad por área

| Área | Responsable directo | Apoyo principal |
| --- | --- | --- |
| Visión, outcomes y prioridades | Product Owner | Stakeholders, UX y Tech Lead |
| Refinamiento y Sprint Goal | Product Owner | Todo el squad; Scrum Master facilita |
| Arquitectura y contratos | Tech Lead | Platform Engineer, DevSecOps y Arquitectura |
| Experiencia y accesibilidad | Product Designer / UX | Frontend y QA |
| Generación y modelo de datos | Platform / Data Engineer | Tech Lead y QA |
| Portal y componentes visuales | Frontend Engineer | UX, Tech Lead y QA |
| CI/CD, publicación y observabilidad | DevSecOps Engineer | Tech Lead, Platform y Seguridad |
| Estrategia y evidencia de pruebas | QA Automation Engineer | Todos los roles de ingeniería |
| Seguridad de aplicación | DevSecOps Engineer | Application Security y Tech Lead |
| Aceptación funcional | Product Owner | QA, UX y stakeholders afectados |
| Operación del producto | DevSecOps Engineer | Product Owner, QA y Platform Owner |

## 5. Matriz RACI ligera

**R:** ejecuta. **A:** responde por el resultado. **C:** participa en la decisión. **I:** recibe información.

| Actividad | PO | SM | TL | FE | Data | DevSecOps | QA | UX | AppSec |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Visión y priorización | A/R | C | C | I | I | I | C | C | I |
| Refinamiento de historias | A | R | R | C | C | C | C | C | C |
| Arquitectura y ADR | C | I | A/R | C | R | R | C | C | C |
| Diseño de experiencia | A | I | C | R | I | I | C | A/R | I |
| Contratos y generación de datos | C | I | A | C | R | C | C | I | C |
| Implementación del portal | C | I | A | R | C | C | C | R | I |
| Seguridad y threat modeling | I | I | C | C | C | R | C | I | A/R |
| Automatización y despliegue | I | I | A | C | C | R | C | I | C |
| Estrategia y ejecución de pruebas | C | I | C | C | C | C | A/R | C | C |
| Aceptación del incremento | A/R | C | C | I | I | I | R | C | C |
| Go / No-Go de release | A | C | R | I | I | R | R | C | C |

## 6. Participación en eventos Scrum

| Evento | Participantes | Resultado esperado |
| --- | --- | --- |
| Sprint Planning | Squad completo | Sprint Goal, capacidad, historias seleccionadas y riesgos visibles |
| Daily Scrum | Equipo de desarrollo; PO disponible | Plan diario y bloqueos; no es un reporte de estado al PO |
| Backlog Refinement | PO, TL, QA, UX e ingeniería necesaria | Historias que cumplen DoR, dependencias y estimaciones consensuadas |
| Sprint Review | Squad, stakeholders y especialistas relevantes | Incremento demostrado, feedback y aceptación o ajuste del backlog |
| Retrospective | Squad estable | Una o dos acciones de mejora con responsable y seguimiento |
| Security Review | TL, DevSecOps, QA y AppSec | Riesgos, excepciones y evidencia antes de hitos de publicación |

## 7. Cobertura por fase del roadmap

| Fase | Refuerzo recomendado | Motivo |
| --- | --- | --- |
| Sprints 1-2 · Fundaciones | Data, DevSecOps, Tech Lead, QA y AppSec | Resolver contratos, seguridad, fixtures y pipeline antes de escalar UI |
| Sprints 3-4 · Producto integrado | Frontend, UX, QA y DevSecOps | Publicar recorridos completos con seguridad visible y accesibilidad |
| Sprint 5 · MVP | Todo el squad y stakeholders | Estabilización, aceptación, issues, contribución y salida del MVP |
| Sprints 6-7 · Gobierno | Data, Frontend, UX y Arquitectura | Matriz SDLC, comparación, exportación y observabilidad |
| Operación | PO, DevSecOps, QA y soporte de ingeniería | Métricas, vulnerabilidades, incidencias, contenido y mejora continua |

## 8. Equipo mínimo si existe restricción presupuestaria

Se puede operar temporalmente con **5 personas y 5 FTE**, combinando responsabilidades:

| Rol combinado | Dedicación |
| --- | ---: |
| Product Owner | 100 % |
| Tech Lead + Platform / Data | 100 % |
| Frontend + UX técnico | 100 % |
| DevSecOps + soporte AppSec | 100 % |
| QA Automation + Scrum Master | 50 % QA y 50 % facilitación |

Este escenario reduce paralelismo y aumenta riesgo de dependencia en personas clave. El roadmap debe recalcularse con una velocidad inicial de **15-20 puntos por sprint**, lo que sitúa el MVP aproximadamente entre 7 y 9 sprints y el alcance completo entre 9 y 11 sprints.

No se recomienda combinar Product Owner con Tech Lead ni eliminar QA, UX o revisión de seguridad: esas combinaciones debilitan la independencia de aceptación y el DoD.

## 9. Implicaciones para coste y capacidad

El coste de equipo por sprint `C` utilizado en el roadmap debe incluir:

- dedicación del equipo base;
- prorrateo de especialistas compartidos;
- licencias, infraestructura y herramientas;
- guardias o soporte cuando formen parte del alcance;
- capacidad reservada para ceremonias, incidencias y mejora continua.

La incorporación de más personas no incrementa inmediatamente la velocidad. Durante los primeros sprints puede reducirla por onboarding y coordinación. La planificación debe usar la velocidad observada, no una regla de puntos por persona.

## 10. Acuerdos operativos del equipo

1. El Product Owner mantiene un único backlog ordenado y disponible.
2. El equipo estima de forma conjunta; ninguna función impone puntos individualmente.
3. Cada historia conserva un responsable de entrega, aunque varias disciplinas participen.
4. QA, seguridad, accesibilidad y documentación forman parte del DoD, no son fases posteriores.
5. Ningún especialista compartido debe convertirse en una aprobación tardía; participa desde refinamiento.
6. El equipo limita trabajo en curso y prioriza terminar historias antes de iniciar otras.
7. La composición debe permanecer estable al menos tres sprints para obtener una velocidad útil.
8. Product Owner y equipo revisan roadmap, coste y alcance después de cada Sprint Review.
