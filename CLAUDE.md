# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Verification

- No tests, CI or pre-commit hooks: `npm run lint` is the only check (it prints a `next lint` deprecation notice, which is expected).
- `npm run export` is stale: `next export` was removed in Next 15. A static export would need `output: "export"` in `next.config.ts`.

## Conventions

- All copy and image `alt` text are in French.
- `@/*` maps to the repo root (there is no `src/`), so imports look like `@/public/...` and `@/app/...`.
- Images are imported as modules from `@/public/<page>/` (not referenced by URL string) so `next/image` can optimize them, with `quality={80}` and `placeholder="blur"`.
- Tailwind v4 has no config file; theme tokens go in the `@theme inline` block of `app/globals.css`.
- Use the font helper classes from `app/globals.css` (`cinzelDecorative`, `quattrocento`, `font-cinzel`, `font-quattrocento`) rather than redefining fonts.
- Add `"use client"` only to interactive components; pages stay server components.

## Gotchas

- `next.config.ts` has both `export default nextConfig` (empty) and a stray `module.exports = { images: { qualities: [80] } }`. Be careful editing it: it is unclear which one Next actually uses.
- Gallery tabs: only `?tab=photos` shows photos; a missing or unknown `tab` shows **videos**. The navbar links to `/gallery?tab=photos`, but the home carousel links to bare `/gallery`, so it opens on videos.
- `app/gallery/page.tsx` is fully client-side because of `useSearchParams`, and must stay wrapped in `<Suspense>`.
- The mobile breakpoint is `900px`, set in two places: the navbar decides it in JS (`window.innerWidth <= 900`), and the CSS modules use `@media (max-width: 900px)`. Change both together.
- `<html lang="en">` in `app/layout.tsx` despite French content.
- The `*:Zone.Identifier` files under `public/` are Windows download metadata, not assets.

## Secrets

`HOSTINGER_API_TOKEN`, `GITHUB_PERSONAL_ACCESS_TOKEN` and `VERCEL_TOKEN` are set as environment variables in `~/.zshenv`. Never read, print, echo or log their values (or any other secret); only check whether they are set (empty vs non-empty).
