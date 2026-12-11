# Microsoft Learn MCP

Busca y lee la documentación oficial de Microsoft (Azure, .NET, Microsoft 365, Power Platform) y sus ejemplos de código. Así el asistente basa sus respuestas en fuentes actuales y verificables.

| Dato | Valor |
|---|---|
| Transporte | HTTP remoto |
| Endpoint | `https://learn.microsoft.com/api/mcp` |
| Autenticación | No requiere |
| Mantenido por | Microsoft |

## Qué puedes pedirle

- Encontrar la guía oficial para configurar un servicio de Azure.
- Consultar los límites y cuotas de un producto.
- Obtener ejemplos de código .NET de la documentación.

## Configuración

```json
{
  "servers": {
    "microsoft-learn": {
      "type": "http",
      "url": "https://learn.microsoft.com/api/mcp"
    }
  }
}
```

## Ejemplos

```text
Según Microsoft Learn, ¿qué opciones hay para autenticar una aplicación .NET contra Azure Key Vault sin secretos en el código?
```

```text
Busca un ejemplo oficial de Minimal API con validación y OpenAPI en .NET 9.
```
