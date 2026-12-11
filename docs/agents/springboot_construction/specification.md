# Especificación: Spring Boot Construction

| Campo | Valor |
|---|---|
| Identificador | `springboot_construction` |
| Familia | Spring Boot |
| Herramientas | `search`, `read`, `edit`, `execute/runInTerminal`, `read/problems` |
| Tipo de intervención | Implementación con cambios en el repositorio |

## Propósito

Construir servicios Spring Boot a partir de requisitos aprobados, integrando configuración, API, persistencia, validación y pruebas según la arquitectura existente.

## Entradas

| Entrada | Obligatoria | Ejemplo |
|---|---|---|
| Objetivo funcional | Sí | «Alta de pedidos con validación de stock» |
| Fuente del requisito | Sí | `docs/specs/orders.md`, contrato OpenAPI, historia de usuario |
| Restricciones | Recomendada | «No modificar el esquema de `customers`» |
| Validación esperada | Recomendada | `./mvnw test`, `./gradlew check` |

## Salidas

| Salida | Formato |
|---|---|
| Cambios de código | Archivos Java en los paquetes existentes |
| Pruebas | JUnit con las utilidades ya presentes en el proyecto |
| Informe final | Archivos, decisiones, comandos y resultados verificados |

## Requisitos funcionales

1. **RF-01:** mantener el comportamiento y las interfaces que no formen parte del cambio.
2. **RF-02:** basar cada decisión en evidencia del repositorio; no asumir productos ni convenciones no verificadas.
3. **RF-03:** validar entradas y devolver errores explícitos y coherentes con el contrato existente.
4. **RF-04:** cubrir flujos principales y bordes relevantes con pruebas del proyecto.
5. **RF-05:** informar limitaciones sin afirmar verificaciones que no se realizaron.

## Requisitos no funcionales

- **Seguridad:** sin secretos en código, configuración ni registros.
- **Compatibilidad:** sin cambios de versión de Java, Spring Boot o dependencias salvo petición expresa.
- **Trazabilidad:** cada cambio se justifica con la fuente del requisito.

## Criterios de aceptación

- [x] La construcción y las pruebas del proyecto se ejecutan sin errores nuevos.
- [x] Los endpoints nuevos respetan el contrato indicado.
- [x] Las entradas inválidas producen errores controlados.
- [x] El informe enumera archivos, decisiones y resultados reales.

## Fuera de alcance

- Sustituir tecnología o arquitectura sin una petición expresa y un plan de compatibilidad.
- Cambios no relacionados, dependencias innecesarias o contratos inventados.

## Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| Requisito ambiguo | El agente se detiene y formula preguntas concretas |
| Romper un contrato público | Se comprueban los consumidores y las pruebas existentes antes de cambiar |
| Fuga de datos sensibles en registros | Revisión explícita de logs y `toString` en el código nuevo |