# Chrome DevTools MCP

Da al asistente acceso a las herramientas de desarrollo de Chrome: trazas de rendimiento, peticiones de red, mensajes de consola y auditorías Lighthouse. Sirve para diagnosticar páginas lentas o errores que solo aparecen en el navegador.

| Dato | Valor |
|---|---|
| Transporte | stdio local |
| Comando | `npx -y chrome-devtools-mcp@latest` |
| Requisitos | Node.js y Google Chrome |
| Mantenido por | Equipo de Chrome DevTools |

## Qué puedes pedirle

- Medir el LCP de una página y explicar qué lo retrasa.
- Listar las peticiones de red que fallan al cargar una vista.
- Leer los errores de consola tras una acción concreta.
- Ejecutar una auditoría Lighthouse y priorizar las mejoras.

## Configuración

```json
{
  "servers": {
    "chrome-devtools": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@latest"]
    }
  }
}
```

## Ejemplos

```text
Graba una traza de rendimiento de la home y dime las tres causas principales del tiempo de carga.
```

```text
Abre el catálogo de agentes, aplica un filtro y muéstrame cualquier error de consola o petición fallida.
```
