# Copilot Customizations website

Astro + Starlight site for browsing the agents, skills, plugins, and MCP servers
stored in the parent repository.

## Local development

Run these from `website/`:

```bash
npm run data            # generate public/data and public/repository
npm run dev             # generate data + start the dev server
npm run build           # full production build
```

The data generator reads the repository root but writes only to `website/`.
Source files are copied to `public/repository` so deployed pages can browse and
download private repository content without requesting the public Awesome
Copilot repository.

## External agents

The **Agentes externos** page discovers `.agent.md` files in each repository
listed in `data/external-agent-sources.json`. Add another entry with `host`,
`owner`, `repository`, `branch` and `directory` to include another source.
Discovery reads GitHub Enterprise directory listings recursively via HTTPS;
it publishes only agent names, paths and links, not the file contents. A failed
source lookup fails the build instead of publishing an incomplete catalog.

For local builds, set `GH_ENTERPRISE_TOKEN` to a read-only token with access to
each configured source (for example, from an existing `gh auth token` session).
In this repository's Actions settings, set the `EXTERNAL_AGENTS_TOKEN` secret to a
read-only token that can access **all** configured source repositories on their
GitHub Enterprise hosts. Every Pages build runs discovery; the deployment
workflow also runs every six hours to pick up changes automatically. To publish
immediately when a source repository changes, have its workflow send a
`repository_dispatch` event of type `external-agents-updated` to this repository
after changes to its configured agent directory. That sender needs a token with
permission to dispatch events to this repository. Manual `workflow_dispatch`
also remains available.

## Accessibility

The website has an automated axe-core + Playwright audit. Run it locally with `npm run website:a11y` from the repository root, or run `npm run a11y` from `website/` after building `dist` first.

CI blocks on critical and serious violations. Minor and moderate best-practice issues are reported as non-blocking.

Authoring conventions: resource cards use `div[role="listitem"]` wrappers, not `<article>`; only add `role="list"` to containers whose direct children are list items; do not nest interactive controls inside another focusable element; `.btn-primary` and ToC links must meet WCAG AA (4.5:1) contrast in both light and dark themes.

## Security hardening notes

- The site ships with a baseline meta CSP and `referrer` policy in `src/components/Head.astro`.
- Because the site is hosted on GitHub Pages, response headers are not controllable in-repo. For stricter enforcement (for example, header-based CSP with nonce/hashes), place the site behind infrastructure that can set HTTP security headers.
- Markdown rendered for detail/file-browser experiences is sanitized with the shared `sanitizeHtml()` helper before insertion.

## Social preview cards (LinkedIn, etc.)

Shared links render as large preview cards driven by Open Graph / Twitter meta tags.
LinkedIn (and most platforms) read **Open Graph** — primarily `og:image` — while Twitter/X
also uses `twitter:card=summary_large_image`. Most tags are produced automatically:

- **Starlight defaults** emit `og:title`, `og:description`, `og:url`, `og:type`,
  `og:site_name`, and `twitter:card=summary_large_image`.
- **`astro.config.mjs`** (global `head`) emits the shared image tags: `og:image`,
  `og:image:width`, `og:image:height`, `og:image:alt`, and `twitter:image`.
- **`src/components/Head.astro`** adds `twitter:title`/`description`, `og:image:secure_url`,
  `og:image:type`, and `twitter:image:alt`.

Each page's `title` and `description` (StarlightPage frontmatter) flow into the card text,
so keep them clear and benefit-focused.

### The image-dimension invariant

`og:image:width` / `og:image:height` in `astro.config.mjs` describe `public/images/social-image.png`
(currently **2400×1260**, ~1.91:1). Crawlers use these dimensions to understand the image and
may use them when selecting/rendering the preview. If you swap the image or add a per-page image
override, update the **full** image set so every tag stays consistent: `og:image`,
`og:image:width`, `og:image:height`, `og:image:alt`, and `twitter:image` (the last one matters
because `Head.astro` derives `og:image:secure_url` from `twitter:image` first).

### After deploying

LinkedIn caches scrapes aggressively. To force a refresh and confirm the card renders, run the
changed URL through the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).
HTML output alone doesn't prove the live card — verify the deployed image returns HTTP 200 over
HTTPS with `Content-Type: image/png` and no auth.
