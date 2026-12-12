# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Verification

- No tests, CI or pre-commit hooks. Run `npm run lint` (ESLint CLI) and `npm run build` (type check): since Next 16, `next build` no longer lints.
- Node 26 is pinned (`.nvmrc`, `engines.node`, which Vercel follows): run `nvm use` first.
- ESLint stays on 9 and TypeScript on 6.0: `eslint-config-next` and its plugins don't accept ESLint 10 or TypeScript ≥ 6.1 yet. Check their peer ranges before bumping either.

## Conventions

- All copy and image `alt` text are in French.
- `@/*` maps to the repo root (there is no `src/`), so imports look like `@/public/...` and `@/app/...`.
- Images are imported as modules from `@/public/<page>/` (not referenced by URL string) so `next/image` can optimize them, with `quality={80}` and `placeholder="blur"`.
- Tailwind v4 has no config file; theme tokens go in the `@theme inline` block of `app/globals.css`.
- Use the font helper classes from `app/globals.css` (`cinzelDecorative`, `quattrocento`, `font-cinzel`, `font-quattrocento`) rather than redefining fonts.
- Add `"use client"` only to interactive components; pages stay server components.

## Gotchas

- `images.qualities: [80]` in `next.config.ts` must stay in sync with the `quality` prop: Next 16 only allows the listed values and silently rounds others to the closest one.
- Gallery tabs: only `?tab=photos` shows photos; a missing or unknown `tab` shows **videos**. The navbar links to `/gallery?tab=photos`, but the home carousel links to bare `/gallery`, so it opens on videos.
- `app/gallery/page.tsx` is fully client-side because of `useSearchParams`, and must stay wrapped in `<Suspense>`.
- The mobile breakpoint is `900px`, set in two places: the navbar decides it in JS (`window.innerWidth <= 900`), and the CSS modules use `@media (max-width: 900px)`. Change both together.
- `<html lang="en">` in `app/layout.tsx` despite French content.
- The `*:Zone.Identifier` files under `public/` are Windows download metadata, not assets.

## Secrets

`HOSTINGER_API_TOKEN`, `GITHUB_PERSONAL_ACCESS_TOKEN` and `VERCEL_TOKEN` are set as environment variables in `~/.zshenv`. Never read, print, echo or log their values (or any other secret); only check whether they are set (empty vs non-empty).
