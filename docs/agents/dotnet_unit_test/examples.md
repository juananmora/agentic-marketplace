# Casos de uso

Ejemplos ilustrativos; el agente adapta la sintaxis al framework detectado en el repositorio.

## Cubrir una calculadora de descuentos

```text
Añade pruebas unitarias para DiscountCalculator. Cubre los tramos, la
frontera de 100 €, los importes negativos y el redondeo a dos decimales.
```

```csharp
[Theory]
[InlineData(99.99, 0)]
[InlineData(100.00, 10)]
[InlineData(250.00, 25)]
public void Calculate_AppliesTierDiscount(decimal amount, decimal expected)
{
    var calculator = new DiscountCalculator();

    var discount = calculator.Calculate(amount);

    Assert.Equal(expected, discount);
}

[Fact]
public void Calculate_RejectsNegativeAmounts()
{
    var calculator = new DiscountCalculator();

    Assert.Throws<ArgumentOutOfRangeException>(() => calculator.Calculate(-1m));
}
```

```text
Informe final
- Nuevo: tests/Pricing.Tests/DiscountCalculatorTests.cs (6 casos)
- dotnet test tests/Pricing.Tests → Correctas: 6, Con error: 0
- Pendiente: el redondeo con monedas sin decimales no está especificado
```

## Reproducir un bug antes de arreglarlo

```text
Los pedidos con 0 unidades se están aceptando. Escribe primero una prueba
que reproduzca el fallo en OrderValidator; no cambies todavía el código.
```

**Resultado esperado.** Una prueba que falla con el código actual, junto con la explicación del motivo. El arreglo queda para el agente de lógica de negocio o para la persona desarrolladora.

## Servicio con dependencias

```text
Prueba OrderService.PlaceAsync usando la librería de mocks del proyecto.
Cubre stock insuficiente y fallo del repositorio.
```

> **Determinismo:** si el servicio usa la hora actual, el agente utiliza la abstracción que ya exista en el proyecto (por ejemplo, `TimeProvider`) en lugar de depender del reloj real.