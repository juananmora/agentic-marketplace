# Casos de uso

Ejemplos ilustrativos con React y TypeScript; el agente usa el framework detectado en el repositorio.

## Pantalla de detalle

```text
Crea la pantalla de detalle de pedido en /orders/:id. Muestra número, estado,
líneas y total. Usa los componentes Card y Badge existentes y contempla los
estados de carga, error y pedido inexistente.
```

```tsx
export function OrderDetail({ order }: { order: Order }) {
  return (
    <article aria-labelledby="order-title">
      <h1 id="order-title">Pedido {order.number}</h1>
      <Badge tone={statusTone(order.status)}>{statusLabel(order.status)}</Badge>
      <OrderLines lines={order.lines} />
      <p className="total">Total: {formatCurrency(order.total)}</p>
    </article>
  );
}
```

```text
Informe final
- Nuevos: OrderDetailPage.tsx, OrderDetail.tsx, OrderLines.tsx
- Ruta /orders/:id registrada en el enrutador existente
- npm run lint → OK · npm test → 8 passed · npm run build → OK
```

## Corregir accesibilidad

```text
El menú lateral no se puede usar con teclado y el foco no se ve. Corrígelo
sin cambiar el diseño visual.
```

**Resultado esperado.** Los elementos clicables pasan a ser `button` o `a`, se añade un foco visible con los tokens del sistema y se gestiona `aria-expanded` en los submenús.

## Formulario con validación

```text
Añade el formulario de dirección de envío con validación en cliente y
mensajes de error asociados a cada campo.
```

> **Detalle clave:** cada error se asocia a su campo con `aria-describedby` y, al enviar con errores, el foco se mueve al primer campo inválido.