# Especificación: .NET Unit Test

| Campo | Valor |
|---|---|
| Identificador | `dotnet_unit_test` |
| Familia | .NET |
| Herramientas | `search`, `read`, `edit`, `execute/runInTerminal`, `read/problems` |
| Tipo de intervención | Pruebas, sin cambios en el código de producción |

## Propósito

Aumentar la confianza en el código .NET con pruebas unitarias mantenibles que documentan el comportamiento esperado.

## Entradas

| Entrada | Obligatoria | Ejemplo |
|---|---|---|
| Código objetivo | Sí | `src/Pricing/DiscountCalculator.cs` |
| Comportamientos a cubrir | Recomendada | tramos, redondeo, entradas inválidas |
| Comando de validación | Recomendada | `dotnet test tests/Pricing.Tests` |

## Salidas

| Salida | Formato |
|---|---|
| Pruebas | Clases de prueba en el proyecto de pruebas existente |
| Informe | Casos cubiertos, casos pendientes y resultado de `dotnet test` |

## Requisitos funcionales

1. **RF-01:** usar exclusivamente el framework y las librerías ya referenciados.
2. **RF-02:** un comportamiento por prueba, con un nombre descriptivo.
3. **RF-03:** cubrir camino principal, fronteras, entradas inválidas y fallos de dependencias.
4. **RF-04:** no modificar código de producción salvo petición expresa.
5. **RF-05:** pruebas deterministas: sin reloj real, red ni sistema de archivos.

## Criterios de aceptación

- [x] `dotnet test` se ejecuta sin fallos nuevos.
- [x] Cada prueba falla si se rompe el comportamiento que protege.
- [x] No hay dependencias nuevas en los `.csproj`.

## Fuera de alcance

- Pruebas de integración o de extremo a extremo.
- Refactorizaciones del código de producción para facilitar las pruebas.