# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static documentation site teaching **Swift & SwiftUI to React Native developers** — every concept maps back to an RN/JS equivalent (`useState` → `@State`, `FlatList` → `List`). Content is ~40 MDX pages; the site is a Vite + React 19 SPA. Production: [swift-rn.engtechnos.com](https://swift-rn.engtechnos.com).

## Commands

```bash
npm run dev      # Vite dev server → http://localhost:5173
npm run build    # tsc --noEmit (typecheck) + vite build → dist/
npm run preview  # serve the production build locally
```

There is **no test runner and no linter**. `npm run build` is the only gate — it fails on any TypeScript error. tsconfig has `strict`, `noUnusedLocals`, `noUnusedParameters` on, so unused imports/vars break the build. Run `npx tsc --noEmit` for a fast typecheck without bundling.

## Content pipeline (the core architecture)

Pages are `.mdx` files compiled at **build time**, not runtime. The flow:

1. `src/content/<slug>.mdx` — one file per doc page, with YAML frontmatter (`title`, `description`, `eyebrow`).
2. [vite.config.ts](vite.config.ts) runs `@mdx-js/rollup` with remark (gfm, frontmatter) + rehype (slug, autolink-headings, **rehype-pretty-code**) plugins.
3. **Syntax highlighting is build-time via Shiki** (`rehype-pretty-code`, theme `github-dark-default`). Highlighted code ships as static HTML — no highlighter bundle reaches the client. Never add a runtime syntax highlighter.
4. [src/pages.ts](src/pages.ts) discovers every `content/*.mdx` via `import.meta.glob` (lazy) — each page is its own chunk, fetched only when its route is visited.

## Adding / editing a page

1. Create `src/content/<slug>.mdx` with frontmatter:
   ```mdx
   ---
   title: My Page
   description: One-line summary (page header + SEO).
   eyebrow: SwiftUI Fundamentals
   ---
   ```
2. Register the slug in [src/nav.ts](src/nav.ts) under the right group.

The route, lazy loader, and metadata wire up automatically from the slug — no other file to touch.

## Single sources of truth (don't duplicate these)

- [src/nav.ts](src/nav.ts) — sidebar grouping/order **and** prev/next paging (`flatNav` is the flattened ordered list). `pathFor('index')` → `/`, everything else → `/<slug>`.
- **Frontmatter** in each MDX file — page `title`/`description`/`eyebrow`. Don't restate page titles in nav.ts (it holds only the short sidebar `label`).

## Key files & wiring

- [src/main.tsx](src/main.tsx) — mounts `BrowserRouter` → `MDXProvider` (injects global MDX components) → `App`.
- [src/App.tsx](src/App.tsx) — routes; all paths render `<DocPage>` inside `<Layout>` (`*` falls through to DocPage's own 404).
- [src/components/DocPage.tsx](src/components/DocPage.tsx) — resolves slug → lazy page, renders frontmatter (eyebrow/title/lead) + body + `<Pager>`.
- [src/mdx-components.tsx](src/mdx-components.tsx) — components available in **every** MDX file without import: `Callout`, `Card`, `Cards`, `Kbd`; plus `pre`→`CodeBlock` and `a`→smart `Anchor`.

### Authoring components (usable in any .mdx, no import)

- `<Callout type="rn|note|warn|tip" title="...">` — `rn` is the blue *Coming from React Native* box (the site's signature device; put RN mappings here).
- `<Cards>` / `<Card href title>` — linked card grid (overview page).
- `<Kbd>` — inline keycap styling.

## Gotchas

- **`lazy()` must stay at module scope.** [DocPage.tsx](src/components/DocPage.tsx) caches one `lazy()` per slug in `pageCache`. Creating it inside render (e.g. `useMemo`) gives a fresh identity each navigation, so React suspends forever — URL changes but content freezes. Don't move it into the component.
- **Internal links route via react-router.** The `Anchor` in [mdx-components.tsx](src/mdx-components.tsx) sends `http(s):`/`mailto:` and `#` hashes to a native `<a>`, but bare slugs (e.g. `optionals`) become `<Link>`. Use plain relative slugs for cross-page links in MDX.
- **`legacy/`** holds the old hand-written static HTML version of the docs — gitignored, not part of the build. Don't edit it; it's reference only.
