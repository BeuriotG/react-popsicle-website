# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Verification

- No tests, CI or pre-commit hooks. Run `npm run lint` (ESLint CLI) and `npm run build` (type check): since Next 16, `next build` no longer lints.
- Node 26 is pinned (`.nvmrc`, `engines.node`, which Vercel follows): run `nvm use` first.
- Next.js 16 changed many APIs: before using one, read the docs bundled with the installed version in `node_modules/next/dist/docs/` rather than relying on memory.
- `next.config.ts` turns off `agentRules` and `experimental.agentUpgrade` so that `next dev` doesn't write an `AGENTS.md`; keep it that way.
- ESLint stays on 9 and TypeScript on 6.0: `eslint-config-next` and its plugins don't accept ESLint 10 or TypeScript ≥ 6.1 yet. Check their peer ranges before bumping either.

## Conventions

- All copy and image `alt` text are in French.
- `@/*` maps to the repo root (there is no `src/`), so imports look like `@/public/...` and `@/app/...`.
- Images are imported as modules from `@/public/<page>/` (not referenced by URL string) so `next/image` can optimize them (served as AVIF, WebP fallback), with `quality={80}` and `placeholder="blur"`.
  - Always give a `sizes` matching the CSS layout; without it the browser downloads near-full-size files.
  - Images visible on arrival get `loading="eager"` and `fetchPriority="high"`; the rest stay lazy.
  - Source photos are capped at 2560 px on the long side (WebP, quality 90). Shrink new photos from the client before adding them: originals arrive at up to 5000 px / 4 MB.
- Tailwind v4 has no config file; theme tokens go in the `@theme inline` block of `app/globals.css`.
- Use the font helper classes from `app/globals.css` (`cinzelDecorative`, `quattrocento`, `font-cinzel`, `font-quattrocento`) rather than redefining fonts.
- Add `"use client"` only to interactive components; pages stay server components.

## SEO

- Site URL, name, description, social links and the list of pages live in `app/seo.ts`. A new public page needs an entry in `PAGES` (it feeds `app/sitemap.ts`).
- Page metadata goes through `pageMetadata()` from `app/seo.ts`: a page that sets `openGraph` replaces the layout's whole object (image included), so don't write `openGraph` by hand in a page.
- One `<h1>` per page: the navbar brand is the `<h1>` only on `/`; other pages provide their own (`sr-only` when the design has no visible title).
- The `MusicGroup` JSON-LD in `app/layout.tsx` deliberately leaves out the email.
- Old `/gallery?tab=photos|videos` URLs are permanently redirected in `next.config.ts`; keep those redirects.

## Gotchas

- `images.qualities: [80]` in `next.config.ts` must stay in sync with the `quality` prop: Next 16 only allows the listed values and silently rounds others to the closest one.
- The navbar lives in the root layout and is never re-mounted on navigation: any open/closed state in it must be reset when the pathname changes (see `navbar.tsx`).

## Secrets

`HOSTINGER_API_TOKEN`, `GITHUB_PERSONAL_ACCESS_TOKEN` and `VERCEL_TOKEN` are set as environment variables in `~/.zshenv`. Never read, print, echo or log their values (or any other secret); only check whether they are set (empty vs non-empty).
