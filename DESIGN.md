# DESIGN.md — SDLC Engineering AI portal

An editorial system inspired by accenture.com: black and white, one purple accent, real photography, hairline rules, square corners. The portal should read like a print publication, not a SaaS template.

## Tokens (`website/src/styles/acn.css`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--acn-accent` | `#a100ff` | `#a100ff` | The only accent. Rules, focus rings, hover. Never a fill for large areas. |
| `--acn-accent-text` | `#7500c0` | `#c98cff` | Accent used as text (AA contrast in both themes). |
| `--acn-bg` / `--acn-surface` | `#fff` / `#f5f5f5` | `#000` / `#111` | Page and quiet panels. |
| `--acn-ink`, `-2`, `-3` | `#000`, `#474747`, `#6b6b6b` | `#fff`, `#c4c4c4`, `#9a9a9a` | Text hierarchy. |
| `--acn-line` / `--acn-line-strong` | `#dcdcdc` / `#000` | `#2e2e2e` / `#fff` | Hairlines and section rules. |
| `--acn-invert-bg` / `--acn-invert-ink` | `#000` / `#fff` | `#fff` / `#000` | Inverse bands. |

Always use these tokens. Legacy colors in `global.css` (`#6900a8`, `#285d78`, `#4f7488`) fail contrast on black; override them in `acn.css` for dark mode.

## Type

- Sans (`--font-sans`) for everything; large, tight headlines (weight 600–700, negative tracking).
- Mono only for metadata tags (environment badges, scores, counts).
- No eyebrow labels above headings.

## Layout and components

- **Home**: full-bleed photographic hero (`public/images/home-hero.*`), then section bands with photos (`section-*.webp`, with 768px variants).
- **Catalog pages** (agents, skills, plugins, SDLC): photo split header with headline on the left and image on the right.
- **Detail pages** and **docs/learning hub**: inverse black title band (clipped to the content column so it never sits under the right TOC), 2px ink rule above every h2, footer bleeding to the viewport edge.
- **Cards**: square corners, 1px `--acn-line` border, no shadows or glows. Hover changes the border to accent.
- **Buttons**: primary is black (white in dark) and turns accent on hover; secondary is outlined in ink.
- **Environment badges**: text-only mono tags ("Copilot", "Codex"), outlined; no icons.

## Bans

- No gradients, glows, glassmorphism, mascots, or SVG illustrations. Use real raster images.
- No side-tab accent borders (thick colored left border on cards).
- No rounded "pill" UI or purple-filled icon badges.
- No BBVA references or legacy names (APX, cell, ASO, LRA/LRBA).

## Theme

Both themes are first-class. Page backgrounds use `var(--acn-bg)`; check every new color in dark mode. `npm run a11y` audits both themes and must pass.

## Checks

From `website/`: `npm run build`, `npm run e2e`, `npm run a11y`.

## Favicon, selector de entorno y documentación

- **Favicon:** el «>» de Accenture con degradado `#460073 → #A100FF` (`website/public/favicon.ico`, copia del de accenture.com, y `website/public/images/favicon.svg`).
- **Selector de entorno (Copilot / Codex):** control segmentado sobre la banda negra, con borde blanco al 55 %; la opción activa va en blanco con texto negro, a 0.9375rem y 36px de alto.
- **Documentación renderizada (`.article-content`):**
  - Medida de 72ch; cada `h2` lleva una línea superior.
  - Bloques de código negros con una etiqueta de lenguaje («Prompt» en morado claro, Java, C#, Python…).
  - Tablas con cabecera en versalitas y filas con línea fina; en móvil se desplazan en horizontal.
  - Las citas van sobre `--acn-surface`, sin franja lateral.
