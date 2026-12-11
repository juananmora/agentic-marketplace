# Spring Boot Construction

> Construye servicios Spring Boot completos a partir de requisitos aprobados (API, persistencia, validación, configuración y pruebas) respetando la arquitectura que ya existe en el repositorio.

## Cuándo usarlo

| Situación | Encaje | Alternativa recomendada |
|---|---|---|
| Nuevo endpoint o servicio con requisitos aprobados | Ideal | — |
| Añadir una entidad y su ciclo CRUD a un servicio existente | Ideal | — |
| Generar solo los DTO a partir de un contrato OpenAPI | Parcial | `springboot_dto_generator` |
| Requisitos todavía abiertos o ambiguos | No | `springboot_project_specifier` |
| Diseñar el contrato de errores HTTP | Parcial | `springboot_exception_handler` |

## Cómo invocarlo

Selecciona **springboot_construction** en el selector de agentes de Copilot Chat y describe el objetivo, la fuente del requisito y lo que debe validarse:

```text
Implementa el endpoint POST /orders según docs/specs/orders.md.
Reutiliza OrderService y el repositorio JPA existentes, valida la entrada
y añade pruebas de servicio y de capa web. Ejecuta ./mvnw test al terminar.
```

## Cómo trabaja

1. **Inspecciona** el `pom.xml` o `build.gradle`, la estructura de paquetes, la configuración y las pruebas existentes.
2. **Delimita** el alcance con evidencia del repositorio: qué capas se tocan y qué contratos deben mantenerse.
3. **Implementa** controlador, servicio, persistencia y DTO siguiendo los patrones ya presentes.
4. **Valida** entradas y errores; no registra secretos ni datos personales.
5. **Prueba** con el framework del proyecto y ejecuta la construcción.
6. **Informa** de los archivos cambiados, las decisiones tomadas y el resultado real de cada comando.

## Qué entrega

| Entregable | Detalle |
|---|---|
| Código | Controlador, servicio, repositorio y DTO en los paquetes existentes |
| Pruebas | Unitarias del servicio y de slice web (`@WebMvcTest`) o de integración, según lo que ya use el proyecto |
| Configuración | Solo las propiedades necesarias, sin secretos ni valores de entorno reales |
| Informe | Archivos modificados, decisiones y comandos ejecutados con su resultado |

## Para obtener el mejor resultado

- Enlaza el requisito, la historia o el contrato que define el comportamiento.
- Indica qué no debe cambiar: endpoints públicos, esquemas de base de datos, versiones.
- Pide explícitamente las validaciones que esperas ver ejecutadas.

> **Importante:** el agente no inventa contratos, tablas ni dependencias. Si falta información imprescindible, se detiene y la pide en lugar de suponerla.

## Agentes relacionados

- `springboot_project_specifier`: convierte una necesidad en requisitos verificables antes de construir.
- `springboot_dto_generator`: modelos de entrada y salida a partir del contrato.
- `springboot_functional_test`: escenarios funcionales sobre el servicio ya construido.