# Casos de uso

Tres peticiones reales y lo que cabe esperar del agente. Los fragmentos de código y los informes son ilustrativos: el resultado concreto depende de las convenciones de cada repositorio.

## Nuevo endpoint REST con persistencia

**Contexto.** Un servicio de pedidos con Spring Boot 3, JPA y PostgreSQL necesita un alta de pedidos. El requisito está en `docs/specs/orders.md`.

```text
Implementa POST /api/orders según docs/specs/orders.md. Reutiliza
CustomerRepository, valida que la cantidad sea positiva y devuelve 201 con
la cabecera Location. Añade pruebas de servicio y @WebMvcTest.
```

**Qué hace el agente**

1. Lee el requisito, el controlador más cercano y las pruebas existentes para copiar sus convenciones.
2. Crea `OrderController`, `OrderService` y `OrderRepository` en los paquetes existentes.
3. Añade las pruebas y ejecuta `./mvnw test`.

```java
@PostMapping("/api/orders")
public ResponseEntity<OrderResponse> create(@Valid @RequestBody CreateOrderRequest request) {
    OrderResponse created = orderService.create(request);
    URI location = URI.create("/api/orders/" + created.id());
    return ResponseEntity.created(location).body(created);
}
```

```text
Informe final
- Nuevos: OrderController, OrderService, OrderRepository, CreateOrderRequest
- Pruebas: OrderServiceTest (4), OrderControllerTest (3)
- ./mvnw test → BUILD SUCCESS
- Sin cambios en dependencias ni en el esquema de customers
```

## Ampliar una entidad existente

**Contexto.** Hay que añadir la fecha de entrega estimada a los pedidos sin romper a los consumidores actuales.

```text
Añade estimatedDeliveryDate a Order. Debe ser opcional en la respuesta y no
puede romper a los clientes actuales. Usa la herramienta de migraciones que
ya tenga el proyecto.
```

**Resultado esperado.** Una migración nueva con la herramienta detectada (por ejemplo, Flyway), el campo nullable en la entidad y en el DTO de salida, y pruebas que verifican que las respuestas anteriores siguen siendo válidas.

> **Por qué importa:** el agente detecta la herramienta de migraciones en el repositorio en lugar de suponerla, y mantiene el campo como opcional para preservar la compatibilidad.

## Cuando falta información

```text
Crea el servicio de facturación.
```

El agente no inventa el dominio. Responde con preguntas concretas antes de tocar código:

```text
Necesito confirmar antes de implementar:
1. ¿Dónde está el requisito o contrato de facturación?
2. ¿La factura se persiste en este servicio o se delega en otro sistema?
3. ¿Qué validaciones o comandos de prueba deben pasar?
```