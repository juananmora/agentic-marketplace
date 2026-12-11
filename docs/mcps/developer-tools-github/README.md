# GitHub MCP

Conecta el asistente con GitHub para leer y gestionar issues, pull requests, ramas, código y ejecuciones de Actions sin salir del editor. Es el servidor oficial de GitHub, alojado de forma remota.

| Dato | Valor |
|---|---|
| Transporte | HTTP remoto |
| Endpoint | `https://api.githubcopilot.com/mcp/` |
| Autenticación | OAuth de GitHub o token personal |
| Mantenido por | GitHub |

## Qué puedes pedirle

- Resumir los issues abiertos de un repositorio y agruparlos por etiqueta.
- Revisar un pull request y dejar comentarios en líneas concretas.
- Consultar por qué ha fallado la última ejecución de un workflow.
- Buscar en el código de la organización dónde se usa una API.

## Configuración

Añade el servidor a `.vscode/mcp.json`:

```json
{
  "servers": {
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/"
    }
  }
}
```

Al arrancarlo por primera vez, VS Code abre el flujo de inicio de sesión de GitHub.

## Ejemplos

```text
Lista los pull requests abiertos de juananmora/agentic-marketplace que lleven más de una semana sin revisión.
```

```text
¿Por qué ha fallado el último workflow de despliegue? Resume el error y propón el arreglo.
```

> **Permisos.** El servidor actúa con los permisos de tu cuenta. Revisa con atención las acciones de escritura, como crear issues o hacer merge, antes de aprobarlas.
