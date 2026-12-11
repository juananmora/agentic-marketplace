# .NET Unit Test

> Añade pruebas unitarias .NET con el framework que ya ha elegido el proyecto (xUnit, NUnit o MSTest), centradas en el comportamiento, los errores y los límites, sin acoplarse a detalles de implementación.

## Cuándo usarlo

| Situación | Encaje | Alternativa recomendada |
|---|---|---|
| Cubrir lógica de dominio o servicios sin pruebas | Ideal | — |
| Reproducir un bug con una prueba que falle antes del arreglo | Ideal | — |
| Probar endpoints con base de datos real | No | `dotnet_functional_test_generator` |
| Implementar la lógica que se va a probar | No | `dotnet_business_logic_generator` |

## Cómo invocarlo

```text
Añade pruebas unitarias para DiscountCalculator en src/Pricing. Cubre los
tramos de descuento, importes negativos y el redondeo. Usa el framework y la
librería de mocks que ya tenga el proyecto y ejecuta dotnet test.
```

## Cómo trabaja

1. **Detecta el stack de pruebas** leyendo los `.csproj`: framework, librería de aserciones y de mocks.
2. **Lee el código objetivo** y enumera comportamientos observables, errores y casos límite.
3. **Escribe pruebas** con nombres que describen el comportamiento y la estructura *Arrange, Act, Assert*.
4. **Ejecuta** `dotnet test` sobre el proyecto de pruebas afectado.
5. **Informa** de qué se cubre, qué queda fuera y el resultado real.

## Matriz de cobertura típica

| Tipo de caso | Ejemplo |
|---|---|
| Camino principal | Pedido de 120 € aplica un 10 % |
| Frontera | Exactamente 100 € aplica el tramo superior |
| Entrada inválida | Importe negativo lanza `ArgumentOutOfRangeException` |
| Dependencia que falla | El repositorio lanza una excepción y se propaga envuelta |

> **Sin acoplamiento:** las pruebas verifican resultados y efectos observables, no llamadas internas privadas ni el orden de ejecución.

## Agentes relacionados

- `dotnet_business_logic_generator`: implementa la lógica que estas pruebas protegen.
- `dotnet_functional_test_generator`: pruebas de integración contra endpoints y persistencia.