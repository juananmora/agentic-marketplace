# Casos de uso

Peticiones habituales y el resultado esperado. El código es ilustrativo y se adapta a las convenciones de cada repositorio.

## Contrato de cliente

**Contexto.** El contrato OpenAPI define `CustomerRequest` y `CustomerResponse` con una dirección anidada.

```text
Implementa CustomerRequest y CustomerResponse según el contrato OpenAPI del
repositorio. Mantén los nombres JSON y los objetos anidados. Usa la versión y
las convenciones de DTO existentes; añade pruebas de serialización,
deserialización y validación.
```

```java
public record CustomerRequest(
    @NotBlank @JsonProperty("full_name") String fullName,
    @Email String email,
    @Valid AddressDto address
) {}
```

**Resultado esperado.** Modelos compatibles con el contrato y pruebas ejecutadas con el sistema de construcción existente.

## Precisión y datos sensibles

**Contexto.** El contrato define `amount` como decimal exacto e incluye un `accessToken`.

```text
El contrato define amount como decimal exacto y contiene accessToken.
Conserva la precisión y evita que el token aparezca en representaciones o
registros. Usa únicamente datos ficticios en las pruebas.
```

```java
public record PaymentRequest(BigDecimal amount, String currency, String accessToken) {
    @Override
    public String toString() {
        return "PaymentRequest[amount=" + amount + ", currency=" + currency + ", accessToken=***]";
    }
}
```

> **Detalle clave:** el importe nunca pasa por `double`, y la prueba comprueba que `toString()` no contiene el valor del token.

## Contrato modificado

```text
El contrato añade el campo opcional loyalty_tier a CustomerResponse.
Actualiza el DTO sin romper a los clientes que aún no lo envían.
```

**Resultado esperado.** El campo se añade como opcional y se prueba la deserialización de un payload antiguo sin el campo. Las propiedades desconocidas siguen la configuración de Jackson que ya tenga el proyecto.