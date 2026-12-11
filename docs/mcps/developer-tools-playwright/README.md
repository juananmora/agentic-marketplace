# Playwright MCP

Permite que el asistente controle un navegador real: abrir páginas, hacer clic, rellenar formularios, leer el árbol de accesibilidad y hacer capturas. Es útil para reproducir errores, verificar cambios visuales y escribir pruebas end-to-end.

| Dato | Valor |
|---|---|
| Transporte | stdio local |
| Comando | `npx @playwright/mcp@latest` |
| Requisitos | Node.js 18 o superior |
| Mantenido por | Microsoft |

## Qué puedes pedirle

- Reproducir un error navegando por los pasos que describe un issue.
- Comprobar que una página se ve bien en móvil y en escritorio.
- Rellenar un formulario y verificar los mensajes de validación.
- Generar una prueba Playwright a partir de un recorrido manual.

## Configuración

```json
{
  "servers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    }
  }
}
```

## Ejemplos

```text
Abre http://localhost:4321, entra en la ficha de un agente y comprueba que el botón de instalación funciona. Haz una captura del resultado.
```

```text
Recorre el alta de usuario con datos no válidos y genera una prueba Playwright que cubra los tres mensajes de error.
```

> **Consejo.** Añade `--headless` a `args` para ejecutarlo en CI o en entornos sin pantalla.
