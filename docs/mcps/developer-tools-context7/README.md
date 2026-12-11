# Context7 MCP

Aporta documentación actualizada y fragmentos de código de miles de librerías en el momento de la consulta. Evita que el asistente use APIs obsoletas o inventadas al trabajar con versiones recientes de frameworks.

| Dato | Valor |
|---|---|
| Transporte | HTTP remoto |
| Endpoint | `https://mcp.context7.com/mcp` |
| Autenticación | Opcional, con clave de API para límites mayores |
| Mantenido por | Upstash |

## Qué puedes pedirle

- Consultar la API actual de una librería antes de usarla.
- Comparar cómo cambia una configuración entre dos versiones.
- Obtener ejemplos oficiales de una función concreta.

## Configuración

```json
{
  "servers": {
    "context7": {
      "type": "http",
      "url": "https://mcp.context7.com/mcp"
    }
  }
}
```

## Ejemplos

```text
Usa context7 para ver cómo se configura el base path en Astro 5 y aplícalo al proyecto.
```

```text
Con la documentación de Spring Boot 3.4, explica cómo activar las virtual threads en un servicio REST.
```
