# Publicación del portal y sus recursos

## Alcance

El catálogo y sus recursos se mantienen en este repositorio. La publicación del portal se realiza como un sitio estático de Astro en GitHub Pages; no existe un flujo activo de promoción desde repositorios externos ni se requieren credenciales privadas para descubrir agentes.

La URL configurada para el sitio es `https://juananmora.github.io/agentic-marketplace/`. La publicación solo refleja los cambios integrados en la rama configurada para Pages.

## Fuentes de verdad

| Recurso | Fuente |
| --- | --- |
| Agentes Copilot | `.github/agents/*.agent.md` |
| Agentes Codex | `.codex/agents/*.toml` |
| Skills | `skills/**/SKILL.md` y `plugins/**/skills/**/SKILL.md` |
| Plugins | `plugins/*/plugin.json` |
| Servidores MCP | `plugins/*/mcp.json` |
| Metadatos de catálogo | `website/data/resource-metadata.json` |
| Arquitecturas y fases | `website/data/sdlc-taxonomy.json` |
| Documentación de agentes | `docs/agents/<id>/` |

No edites manualmente los ficheros generados en `website/public/data/`, `website/public/repository/` o `website/dist/`.

## Validación local

Se requiere Node.js 22. Desde `website/`:

```powershell
npm ci
npm run data
npm run build
npm run e2e
npm run a11y
```

`npm run data` valida el descubrimiento y los metadatos. `npm run build` regenera los datos y compila el sitio. `npm run e2e` verifica navegación, fichas, fuentes y enlaces publicados. `npm run a11y` audita rutas principales en temas claro y oscuro.

## Workflow de GitHub Pages

`.github/workflows/deploy-website.yml` ejecuta la publicación:

1. Instala Node.js 22 y dependencias con `npm ci`.
2. Construye el sitio y valida el catálogo con `npm run build`.
3. Instala Chromium y ejecuta `npm run e2e`.
4. Sube `website/dist` como artefacto de Pages y lo publica con `actions/deploy-pages`.

El workflow puede ejecutarse al integrar cambios en `main`, después del análisis completo de skills o mediante `workflow_dispatch`. Un análisis de seguridad fallido no dispara una publicación posterior.

### Rutas de proyecto

`website/astro.config.mjs` configura `site` y `base` para la dirección de proyecto `/agentic-marketplace/`. Los enlaces internos y las rutas de fuentes del catálogo deben conservar ese prefijo. Las fuentes alojadas bajo `.github/` se publican con el segmento `_github`, ya que el artefacto de Pages excluye rutas `.github`.

### Comprobación posterior

Después de una ejecución de Actions:

- Confirma que los trabajos `build` y `deploy` terminaron correctamente.
- Abre la URL de Pages y comprueba la portada y los catálogos principales.
- Verifica que una ficha de agente muestre su fuente, y que el enlace a esa fuente responda correctamente.
- Si Pages devuelve `404`, revisa en **Settings → Pages** que el origen sea **GitHub Actions**, que la publicación tenga artefacto y que `base` coincida con el nombre del repositorio.
- Si falla `npm run data`, corrige primero el identificador, la fase o la taxonomía indicados por el error; no omitas la validación para forzar el despliegue.

## Incorporar o actualizar recursos

1. Añade o actualiza la definición en la carpeta correspondiente.
2. Si el recurso tiene metadatos de catálogo, actualiza la entrada exacta en `website/data/resource-metadata.json`.
3. Usa únicamente valores de fase y arquitectura existentes en `website/data/sdlc-taxonomy.json`. No atribuyas a un framework comportamiento de otro.
4. Añade o actualiza documentación bajo `docs/agents/` o `docs/skills/` cuando sea relevante.
5. Ejecuta las validaciones locales antes de integrar el cambio.

Los valores de propietario, impacto, puntuación y estado de validación deben reflejar evidencia real. Si no se conocen, se dejan sin asignar.

## Contribución y retirada

Las altas, actualizaciones y retiradas se realizan mediante pull request para que el cambio de contenido, los metadatos y la documentación se revisen en conjunto. No se debe modificar el historial de `main` para revertir una publicación: crea un cambio correctivo, valida y deja que Pages publique la siguiente versión.
