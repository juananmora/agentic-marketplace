# Plan de pruebas E2E del portal

## Objetivo

Validar en cada publicación que el portal Astro generado funciona como catálogo navegable y que sus enlaces, listados, filtros y fichas no presentan regresiones.

La suite se ejecuta sobre `website/dist` servido con `astro preview`, que es el mismo artefacto que se sube a GitHub Pages. No es necesario publicar antes: si una prueba falla, el workflow se detiene antes de generar el artifact.

## Niveles de navegación

- **Nivel 1, entrada:** portada y navegación global.
- **Nivel 2, catálogo:** páginas de agentes, skills, plugins, MCP y aprendizaje.
- **Nivel 3, detalle:** fichas individuales de cada familia de recursos.
- **Nivel 4, contenido profundo:** pestañas documentales, análisis y enlaces incluidos.

## Casos de regresión obligatorios

| ID | Nivel | Caso | Validaciones principales |
| --- | --- | --- | --- |
| CP01 | 1 | Entrada y navegación principal | La portada responde `200`, tiene H1 y la navegación enlaza a los cinco catálogos principales. |
| CP02 | 2 | Catálogos del portal | Agentes, skills, plugins, MCP y aprendizaje responden `200`, tienen H1 y renderizan contenido. |
| CP03 | 2 | Búsqueda y filtros | El filtro de etiquetas de plugins reduce resultados y el filtro de entorno de agentes mantiene resultados válidos. |
| CP04 | 3 | Fichas de recursos | Se abren fichas reales de agente, skill, plugin y MCP; todas responden `200` y muestran H1. |
| CP05 | 4 | Navegación profunda | Las pestañas de agente y skill, los recursos incluidos del plugin y su análisis enlazan a páginas que responden `200`. También se bloquea cualquier error de consola. |

## Ejecución local

Desde `website/`, con la compilación disponible:

```powershell
npm run e2e
```

El script inicia y detiene automáticamente `astro preview` en el puerto `4324`. Para usar un servidor ya iniciado:

```powershell
$env:E2E_BASE_URL = "http://127.0.0.1:4323/"
npm run e2e
```

## Criterio de aceptación

Todos los casos deben pasar, las páginas verificadas deben responder HTTP `200`, los enlaces internos comprobados deben resolver y no debe haber errores `console.error` ni `pageerror`, salvo el aviso ambiental conocido de `AnalyticsClient` cuando no existe configuración corporativa de analítica en el entorno de prueba. El job de publicación no puede continuar si falla cualquiera de estas condiciones.
