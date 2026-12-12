# MobilyaPlan Product Name Design

## Intent

Switching the marketing site from Turkish to English must translate descriptive copy only. The product name remains **MobilyaPlan** in every language and on every surface.

## Scope

- Keep one locale-independent wordmark across the logo, navbar, footer, BlogPortal, and profile.
- Keep translations, SEO/JSON-LD names, page titles, and legacy templates free of retired display aliases.
- Add behavior-level tests for translations/SEO, logo rendering, the English app shell, BlogPortal, and the shared wordmark.
- Replace the hand-maintained test list with automatic discovery.
- Track planning documents under `docs/superpowers/`; ignore ephemeral `.superpowers/` workspace files.

## Non-Goals

- No domain migration: lowercase `furnituredraw.com` product, staging, and authentication hostnames remain unchanged.
- No pricing, checkout, legal, trial-copy, or visual redesign changes.
- No merge or deployment as part of the PR.

## Acceptance

- English and Turkish surfaces render `MobilyaPlan` with no capitalized `FurnitureDraw`/`Furnituredraw` alias.
- The English BlogPortal header renders `MobilyaPlanBLOG`.
- `npm test` discovers every `src/**/*.test.ts` and `src/**/*.test.tsx` file automatically.
- `npm test`, `npm run lint`, and `npm run build` pass.
- QA evidence captures the BlogPortal fix and four regression cases.
