# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Inferred from the user's brief and the existing catalog; not independently confirmed: software engineers and technical teams looking for reusable AI agents, skills, plugins, MCP servers, and engineering guidance.

## Product Purpose

Help visitors discover, understand, and use engineering resources maintained in this repository. Success means a visitor can find a relevant resource, understand its role and compatibility, and reach its published source.

## Positioning

The site connects a browsable catalog and SDLC taxonomy to repository-backed resource definitions and documentation.

## Operating Context

The portal is a static Astro site published through GitHub Pages. Resources are stored in the repository and include GitHub Copilot and Codex variants where available.

## Capabilities and Constraints

- The catalog includes agents, skills, plugins, MCP servers, instructions, examples, and learning material.
- Public agent discovery is repository-backed; external-agent discovery requiring a private token is out of scope.
- Resource capabilities must remain technically accurate when generalized; product-specific framework behavior must not be presented as an equivalent in a different framework.
- The site must continue to build and publish as a GitHub Pages project site under `/agentic-marketplace/`.
- Inferred from the user's explicit brief: the experience should use Accenture-inspired branding and take visual reference from Awesome Copilot; this does not assert an official relationship.

## Brand Commitments

The user explicitly requested an Accenture-inspired look and official Accenture logo assets, with Awesome Copilot as a portal reference. Preserve those assets and references while avoiding claims that this repository is an official Accenture product.

## Evidence on Hand

- Repository-backed resources in `.github/agents/`, `.codex/agents/`, `plugins/`, `skills/`, and `docs/`.
- Portal implementation in `website/`, including its catalog generator, SDLC matrix, and Pages workflow.
- Official Accenture logo assets currently stored in `website/public/images/` and `plugins/migrate-agent-plugin/assets/`.
- No verified customer testimonials, impact benchmarks, or adoption metrics are established as product evidence.

## Product Principles

- Make useful engineering resources easy to discover.
- Keep each resource's source and supported technology visible.
- Prefer precise technical guidance over one-to-one framework substitutions.
- Keep the public portal operable without private discovery credentials.

## Accessibility & Inclusion

The portal is audited with axe across its routes and light/dark themes. Preserve keyboard access, semantic navigation, readable contrast, and reduced-motion support.
