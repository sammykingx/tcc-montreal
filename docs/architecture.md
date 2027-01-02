# Architecture

How the TCC site fits together. Code rules are in `AGENTS.md`, visuals in `docs/design.md`.

## System

Astro static site. Everything renders at build time; the only server code is the form handler.

```
browser:  HTML -> Alpine (state) + Lenis and GSAP (movement)
forms:    browser -> form handler -> church inbox
```
## Folder structure

```sh
tcc-website/
├── public/                  # Served as-is: favicon, OG images, manifest
│   └── api/                 # Form handler (proposed)
├── docs/
│   ├── architecture.md
│   ├── design.md
│   └── references/          # Screenshots and recordings of reference sites
├── src/
│   ├── env.d.ts             # Types for import.meta.env and custom globals
│   ├── constants.ts         # Site identity and nav links
│   ├── types.ts             # Shared, project-agnostic types
│   ├── types/               # TCC-specific types
|   |   ├── site.ts          # Shared TCC types (nav, ministries, services, prayer/contact)
|   |   └── pages/
│   |       ├── home.css     # Hero, home sections, and loadHomePage return types
│   |       ├── about.css    # # Mission, vision, leadership/history, and loadAboutPage return types
|   │       └── ...
│   ├── assets/              # Processed by Astro/Vite
│   │   ├── images/
│   │   └── svgs/
│   ├── components/
│   │   ├── ui/              # Button, Modal, Section
│   │   ├── global/          # Header, Footer, FloatingActions
│   │   └── sections/        # hero/, faq/, cta/, gallery/
│   ├── data/                # Church content as JSON, no CMS or blog
│   │   ├── about.json       # Includes mission and vision
│   │   ├── ministries.json
│   │   ├── services.json    # Service schedule
│   │   ├── faq.json
│   │   ├── giving.json
│   │   └── sermons-fallback.json  # Last good YouTube result
│   ├── layouts/
│   │   └── BaseLayout.astro # Document shell and meta
│   ├── lib/
│   │   ├── alpine/
│   │   │   └── index.ts     # Alpine entrypoint, Alpine.data()
│   │   ├── gsap/
│   │   │   ├── index.ts     # Registers plugins once
│   │   │   ├── smooth-scroll.ts  # Lenis setup
│   │   │   └── animations.ts     # Reusable reveals
│   │   └── utils/           # Pure helpers
│   ├── loaders/             # Build-time data preparation
│   │   ├── global/          # header.ts, footer.ts
│   │   └── pages/           # home.ts, about.ts
│   ├── pages/               # Routes: index, about, 404, fr/
│   └── styles/
│       ├── app.css          # Entry: fonts, Tailwind, partials
│       ├── theme.css        # @theme tokens
│       ├── base.css         # Document resets and element defaults
│       ├── components.css   # @layer components
│       ├── utilities.css    # @utility classes
│       └── keyframes.css
├── AGENTS.md
├── README.md
├── astro.config.mjs
├── tsconfig.json
├── package.json
└── package-lock.json
```

## Layers

| Layer | Does | May import |
|---|---|---|
| `loaders/` | Reads, filters and shapes data | lib/utils, types, constants |
| `pages/` | Calls one loader, assembles sections | loaders, layouts, sections, ui |
| `layouts/` | Document shell and meta | global, styles, types, constants |
| `components/global/` | Header, Footer, floating actions | ui, types, constants |
| `components/sections/` | Renders one page block from props | ui, types |
| `components/ui/` | Small reusable parts | ui, types |
| `lib/` | Client behaviour and pure helpers | lib, types |

Never import upwards. Sections don't import other sections.

## Loader contract

```ts
export async function loadHomePage(lang: Lang): Promise<HomePageData>
```

- Returns everything the page needs, already sorted, formatted and localised.
- Includes the page's title and description.
- Fails the build on missing required content.

## Languages

- English at `/`, French at `/fr/`.
- Both routes use the same sections and loader, with a different `lang`.
- Every page sets `alternates` for both languages.

## Client JavaScript

- `lib/gsap/` starts Lenis and the reveals once, from data attributes.
- `lib/alpine/` registers reusable Alpine components.
- HTML must work without either. No UI framework islands.

## Deployment

Run `npx astro check` and `npm run build` locally, then upload `dist/` to cPanel. [to confirm]

> Change this file when You add a layer, dependency, route pattern, external service or data store.
