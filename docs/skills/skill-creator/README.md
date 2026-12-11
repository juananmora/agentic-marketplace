# Skill Creator

## Propósito

Skill Creator guía la creación y mejora iterativa de skills para agentes de IA. Convierte una necesidad expresada por el usuario en una skill estructurada, verificable y lista para distribuir, manteniendo separados las instrucciones principales, los recursos de apoyo y las evaluaciones.

## Flujo de trabajo

![Diagrama UML de secuencia del ciclo de Skill Creator](images/skill-creator-sequence.svg)

El flujo alterna diseño y evidencia: primero concreta el objetivo, después crea una versión pequeña, la compara con una línea base y utiliza los resultados y la revisión humana para decidir la siguiente iteración.

## Cuándo utilizarla

- Crear una skill nueva a partir de una necesidad o un proceso repetible.
- Mejorar una skill existente mediante casos de prueba y feedback.
- Diseñar recursos reutilizables, como scripts, referencias o plantillas.
- Evaluar si la descripción activa la skill en los contextos adecuados.
- Empaquetar una skill terminada para su distribución.

No es necesaria para una instrucción puntual que no vaya a reutilizarse ni para tareas que puedan resolverse con una respuesta directa.

## Requisitos previos

- Un objetivo claro y ejemplos de peticiones reales de los usuarios.
- Acceso de lectura y escritura a la carpeta de la skill.
- Un entorno capaz de ejecutar los scripts incluidos cuando se soliciten evaluaciones.
- Criterios observables para distinguir una respuesta útil de una insuficiente.

## Cómo utilizarla

1. Explique qué debe permitir hacer la skill y cuándo debería activarse.
2. Aporte ejemplos reales, restricciones y el formato de salida esperado.
3. Revise el primer borrador de `SKILL.md` y los casos de prueba propuestos.
4. Compare los resultados con y sin la skill mediante el visor de evaluación.
5. Indique qué resultados deben mejorar y repita el ciclo.
6. Revise la descripción optimizada y el paquete final antes de instalarlo.

## Artefactos producidos

- `SKILL.md` con nombre, descripción e instrucciones operativas.
- Recursos opcionales en `scripts/`, `references/` y `assets/`.
- Casos de prueba en `evals/evals.json`.
- Resultados por iteración, métricas y feedback de revisión.
- Paquete `.skill` cuando el entorno permite generarlo.

## Límites

- La calidad de las evaluaciones depende de que los casos representen usos reales.
- Las métricas automáticas no sustituyen la revisión cualitativa del usuario.
- La skill no debe incorporar acciones inesperadas, acceso no autorizado ni tratamiento inseguro de información.
- La optimización de activación requiere las herramientas de ejecución indicadas por la propia skill.

## Seguridad

La definición y los recursos generados deben revisarse antes de ejecutarse. No deben contener secretos, comandos destructivos, mecanismos de exfiltración ni acciones que excedan el propósito declarado. La pestaña **Seguridad** muestra el análisis específico publicado para esta skill.