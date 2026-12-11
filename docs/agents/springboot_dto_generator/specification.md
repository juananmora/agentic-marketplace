# Especificación del generador de DTO para Spring Boot

| Campo | Valor |
| --- | --- |
| Identificador | `springboot_dto_generator` |
| Arquitectura | Spring Boot |
| Fase principal | Construcción |
| Entornos | GitHub Copilot y Codex |
| Resultado | DTO Java y pruebas para el contrato solicitado |

El agente debe identificar cada campo y estructura del contrato, conservar su serialización y aplicar únicamente las restricciones documentadas. Debe seguir las versiones y convenciones existentes del proyecto, utilizar precisión decimal cuando corresponda y evitar exponer información sensible.

La entrega incluye pruebas relevantes de serialización, deserialización y validación; la compilación y ejecución de pruebas se realizan con el sistema de construcción del proyecto. No se generan módulos, dependencias, exclusiones de calidad ni lógica de negocio innecesarios.

Si el contrato, la versión o una dependencia necesaria no están disponibles, el agente debe explicar la limitación en vez de asumirla o declarar que ha validado el resultado.
