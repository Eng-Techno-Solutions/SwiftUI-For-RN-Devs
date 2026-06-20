# Swift & SwiftUI — for React Native Developers

A complete, example-driven reference for **Swift** and **SwiftUI**, written for developers coming from **React Native**. Every concept is mapped back to what you already know — `useState` → `@State`, `FlatList` → `List`, flexbox → stacks — so you spend your time learning syntax, not re-learning ideas.

🌐 **Live docs:** [swift-rn.engtechnos.com](https://swift-rn.engtechnos.com)

Powered by **[Eng Techno](https://engtechnos.com)**.

---

## What this is

A documentation site that translates the entire Swift language and SwiftUI framework into terms a React Native developer already understands. Look for the blue **⚛ Coming from React Native** callouts on every page — they map each Swift/SwiftUI concept to its React or JavaScript equivalent. Not coming from RN? Skip them; the main text stands on its own.

The content covers **37 pages** across seven sections:

| Section | Topics |
| --- | --- |
| **Getting Started** | Overview |
| **Swift Language** | Basics, Optionals, Functions & Closures, Collections, Structs/Classes/Enums, Properties & Key Paths, Protocols & Extensions, Generics, Error Handling, Access Control, Memory Management, Concurrency |
| **SwiftUI Fundamentals** | Views & Modifiers, State Management, Environment & DI, Layout, Lists & ScrollViews, Grids |
| **SwiftUI Components** | Controls & Input, Component Catalog, Gestures, Sheets & Modals, Navigation, Tabs, Images & Media, Assets, Drawing & Shapes, Charts, Animations |
| **Data & Networking** | Networking, Persistence |
| **Production** | App Structure, Architecture, Accessibility, Localization, Testing, Performance |
| **Build It** | A complete To-Do App tying every concept together |

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Build tool | [Vite 8](https://vite.dev) |
| UI | [React 19](https://react.dev) + [React Router 7](https://reactrouter.com) |
| Content | [MDX 3](https://mdxjs.com) (`.mdx` files with embedded React components) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) |
| Syntax highlighting | [Shiki](https://shiki.style) via `rehype-pretty-code` — runs at **build time**, zero runtime cost |
| Language | TypeScript 6 |

**Why these choices:**

- **Build-time highlighting** — Shiki runs during the build, so highlighted code ships as static HTML. No syntax-highlighter bundle reaches the client.
- **Lazy-loaded pages** — each MDX page is its own chunk, fetched only when its route is visited (see [src/pages.ts](src/pages.ts)).
- **Single source of truth** — sidebar order and prev/next paging live in [src/nav.ts](src/nav.ts); page titles/descriptions live in each MDX file's frontmatter.

---

## Getting started

Requires Node 18+ (Node 20+ recommended).

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# type-check + production build → dist/
npm run build

# preview the production build locally
npm run preview
```

---

## Project structure

```
swiftui-docs/
├── public/                 # static assets
├── src/
│   ├── components/         # Layout, Sidebar, Topbar, Footer, Pager,
│   │                       #   Card, Callout, CodeBlock, Kbd, DocPage
│   ├── content/            # the docs — one .mdx file per page
│   ├── nav.ts              # sidebar grouping + prev/next order
│   ├── pages.ts            # lazy MDX route loaders
│   ├── mdx-components.tsx  # maps MDX elements → React components
│   ├── App.tsx             # router
│   └── index.css           # Tailwind + theme
├── vite.config.ts          # MDX + Shiki + Tailwind pipeline
└── package.json
```

---

## Adding a page

1. Create `src/content/<slug>.mdx` with frontmatter:

   ```mdx
   ---
   title: My New Page
   description: One-line summary used for SEO and page header.
   eyebrow: SwiftUI Fundamentals
   ---

   Page content here. Use <Callout type="rn"> for React Native notes.
   ```

2. Register it in [src/nav.ts](src/nav.ts) under the right group — this controls the sidebar position and prev/next paging.

That's it. The route, lazy loader, and metadata are wired up automatically from the slug.

### Authoring components available in MDX

- `<Callout type="rn" | "note" | ... title="...">` — highlighted notes; `rn` is the blue *Coming from React Native* box.
- `<Cards>` / `<Card href title>` — the linked card grid used on the overview page.
- `<Kbd>` — inline keycap / token styling.

---

## Deployment

`npm run build` outputs a static site to `dist/` — deploy it to any static host (Vercel, Netlify, Cloudflare Pages, S3, etc.). The production site lives at [swift-rn.engtechnos.com](https://swift-rn.engtechnos.com).

---

## Official references

The content is grounded in Apple's and Swift.org's authoritative documentation. When in doubt, go to the source:

**Swift language**

- [The Swift Programming Language](https://docs.swift.org/swift-book/) — the official language guide
- [Swift.org](https://www.swift.org) — open-source project home, downloads, evolution
- [Swift Evolution](https://github.com/swiftlang/swift-evolution) — accepted/proposed language changes
- [Swift Standard Library](https://developer.apple.com/documentation/swift) — types, protocols, and APIs
- [Swift Concurrency](https://developer.apple.com/documentation/swift/concurrency) — async/await, actors, tasks

**SwiftUI & frameworks**

- [SwiftUI](https://developer.apple.com/documentation/swiftui) — the framework reference
- [Apple Developer Documentation](https://developer.apple.com/documentation) — all Apple frameworks
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines) — design and UX
- [SF Symbols](https://developer.apple.com/sf-symbols/) — the system icon set
- [Swift Charts](https://developer.apple.com/documentation/charts) · [SwiftData](https://developer.apple.com/documentation/swiftdata) · [Swift Testing](https://developer.apple.com/documentation/testing)

**Learning**

- [Develop in Swift Tutorials](https://developer.apple.com/tutorials/develop-in-swift) — Apple's guided path
- [SwiftUI Tutorials](https://developer.apple.com/tutorials/swiftui) — build-along projects
- [WWDC Videos](https://developer.apple.com/videos/) — sessions, searchable by framework

> These are upstream sources, not affiliated with this project. This site reframes them for a React Native audience.

---

## Credits

Built and maintained by **[Eng Techno](https://engtechnos.com)**.

<a href="https://github.com/technohatDev"><img src="https://github.com/technohatDev.png" width="60" height="60" alt="@technohatDev" style="border-radius:50%" /></a>
