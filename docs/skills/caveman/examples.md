# Ejemplos de uso

Casos habituales con la respuesta que produce cada nivel. Los textos son ilustrativos.

## Diagnóstico de un error en producción

**Contexto.** Un servicio Spring Boot devuelve `503` tras el despliegue.

```text
/caveman
El servicio de pedidos devuelve 503 desde el despliegue de las 10:00. Revisa los logs adjuntos.
```

> **Respuesta (full).** Pool HikariCP agotado. `maximumPoolSize=10`, 40 hilos esperando. Causa: transacción abierta en `OrderService.export()` sin cierre. Arreglo: mover export fuera de `@Transactional`. Subir pool no soluciona.

**Resultado.** La causa raíz y el arreglo caben en cuatro líneas, frente a los tres párrafos de la respuesta habitual.

## Revisión rápida de código

```text
/caveman ultra
Revisa este diff antes de hacer merge.
```

> **Respuesta (ultra).**
> 1. `UserMapper` L42 → NPE si `address` null. Añadir guard.
> 2. Query N+1 en `findOrders()` → `JOIN FETCH`.
> 3. Test falta caso lista vacía.
> Resto OK.

## Explicar un concepto

Pregunta: *«Explica el pooling de conexiones a base de datos.»*

| Nivel | Respuesta |
|---|---|
| Prosa normal | El pooling reutiliza conexiones abiertas en lugar de crear una nueva en cada petición, y así evita el coste repetido del handshake. |
| `lite` | El pooling reutiliza conexiones abiertas en vez de crear una por petición. Evita el coste del handshake. |
| `full` | Pool reutiliza conexiones DB abiertas. Sin conexión nueva por petición. Sin coste de handshake. |
| `ultra` | Pool = reutilizar conn DB. Sin handshake → rápido bajo carga. |

## Acción irreversible: la claridad tiene prioridad

```text
/caveman ultra
Borra la tabla de usuarios de staging, vamos a recrearla.
```

> **Aviso.** Esto elimina de forma permanente todas las filas de la tabla `users` en staging y no se puede deshacer.
>
> ```sql
> DROP TABLE users;
> ```
>
> Vuelve caveman. Verificar backup antes.

**Por qué.** En las confirmaciones destructivas, la skill escribe el aviso completo y retoma el modo comprimido justo después.

## Volver a la prosa normal

```text
stop caveman
Ahora redacta la descripción del PR para el equipo.
```

**Resultado.** La descripción del PR se escribe en prosa completa. Los PR, los commits y la documentación nunca se comprimen.

## Ahorro medido en una sesión tipo

| Métrica | Prosa normal | caveman `full` | Ahorro |
|---|---|---|---|
| Tokens de salida por respuesta | 420 | 120 | 71 % |
| Tiempo de lectura | 45 s | 12 s | 73 % |
| Información técnica conservada | 100 % | 100 % | — |

> Cifras orientativas de una sesión de depuración de 30 turnos. El ahorro real depende del tipo de pregunta.