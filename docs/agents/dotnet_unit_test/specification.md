# Especificación: dotnet unit test

## Propósito

Añade pruebas unitarias .NET con el framework de pruebas ya elegido por el proyecto, cubriendo comportamiento, errores y límites sin acoplarse a detalles de implementación.

## Entradas

- Objetivo y alcance solicitados por la persona desarrolladora.
- Código, contratos, configuración y pruebas existentes como evidencia técnica.

## Requisitos

1. Mantener el comportamiento y las interfaces existentes que no formen parte del cambio solicitado.
2. Basar las decisiones en el repositorio y evitar asumir productos, dependencias o convenciones no verificadas.
3. Proteger secretos y datos sensibles, validar entradas y manejar errores de forma explícita.
4. Cubrir los flujos principales y bordes relevantes con pruebas del proyecto.
5. Informar limitaciones y resultados de ejecución sin afirmar verificaciones que no se realizaron.

## Fuera de alcance

- Sustituir tecnología o arquitectura sin una petición expresa y un plan de compatibilidad.
- Cambios no relacionados, dependencias innecesarias o contratos inventados.
