# AGENTS.md
This `AGENTS.md` defines the engineering, design, content, and accessibility guardrails for building a static, bilingual (English/French) Astro website for The Comforter Centre (TCC), a RCCG parish in Montreal deployable to shared cPanel hosting, while keeping architecture and UI patterns reusable for future client sites.

## Project

A website for The Comforter Centre (TCC), an RCCG parish in Montreal: a modern, welcoming and vibrant digital home for Christian families, individuals and newcomers settling into Montreal and across Quebec.

- Visitors learn about the church, its ministries and service schedule, then plan a visit or send a prayer request.
- Content must convey family, warmth and a safe place to grow in faith before any animation is added.
- This build should leave behind reusable parts for later client sites.

Stage: website client build
Priority right now: a highly optimised, visually appealing site. Optimized for content accessibility, easy navigation and content consumption, performance, visuals, motion.

## Stack

- Astro v7.5.5 (static output)
- Vite v8.4.6
- TypeScript v6.0.3 (strict)
- GSAP (reveals and timelines), Lenis (smooth scroll), Alpine.js (UI state)
- Tailwind CSS v4 through the Vite plugin
- Montserrat (headings) and Instrument Sans (body), self-hosted via Fontsource
- Hosting: shared cPanel, no root or terminal access. Build elsewhere and upload `dist/`.

## Conventions

### Structure

```
src/
  assets/{images,svgs}/
  components/
    global/      Header, Footer, FloatingActions
    ui/          buttons, modals, avatars, Section
    sections/    hero, ministries, gallery, faq, cta (one folder each)
  layouts/       BaseLayout.astro
  loaders/       page data: fetch, transform, prepare
  lib/{alpine,gsap,utils}/
  data/          Church content as JSON (ministries.json, about.json etc)
  pages/         English at root, French under fr/
  styles/        app, theme, base, components, utilities, keyframes (.css)
  constants.ts
  types.ts       shared and project-agnostic
  types.project.ts   [+] TCC-only types
```

### Layering
- A page imports components, calls its loader if required, sets variables and renders. No fetching, filtering, sorting or mapping of raw data in page frontmatter.
- One loader per page (`loaders/home.ts` exports `loadHomePage(lang)`), with a typed return value.
- Sections receive typed props. They don't query content themselves.
- Loaders run at build time. They are not Astro content collection loaders.
- BaseLayout is not edited for page needs; use its props and slots.
- Header is BaseLayout's first visible block and is never nested in the hero.

### Naming

- Components and layouts: `PascalCase.astro`
- TypeScript modules: `kebab-case.ts` (`home-page.ts`)
- Folders and routes: `kebab-case`
- Functions and variables: `camelCase`; types and interfaces: `PascalCase`; constants: `UPPER_SNAKE_CASE`
- Imports use aliases: `@layouts`, `@global`, `@ui`, `@sections`, `@loaders` (add `@loaders/*` to tsconfig)

### Motion

- Pages must be complete and readable with JavaScript off.
- One Lenis instance, in `lib/`, driven by GSAP's ticker and synced with ScrollTrigger. Scroll-to-top and anchor links go through it.
- Reusable GSAP functions live in `lib/gsap/*`, started by data attributes. No one-off timelines inside sections.
- With `prefers-reduced-motion`, Lenis is off and content shows in its final state.
- Animate `transform` and `opacity`. No scroll-jacking.
- Alpine handles state (menus, accordions, forms); GSAP handles movement. Never both on one property.

### Quality checks

- Before a task is done: `npx astro check` and `npm run build` pass.
- Check at 360px, 768px and 1440px, with keyboard only and with reduced motion.
- Images go through `astro:assets` with width, height and alt text. Use skeleton shimmers until real images arrive.
- Lighthouse mobile target: 90+ in all four categories.

## Constraints

- Free church build: keep scope tight and running costs low.
- Deadline: not set.
- Bilingual English and French (Quebec). French text runs longer, so layouts must allow for it.
- WCAG 2.1 AA.
- Prayer requests are sensitive: explicit unticked consent, collect the minimum, never send contents to analytics.
- Don't recolour, crop or redraw the RCCG emblem.
- Never invent service times, ministries, testimonials or numbers. Mark placeholders `TODO`.

## How to respond

- Minimal solutions; only new or changed code
- Flag risks and disagreements before implementing
- Ask if a missing detail would change the design
- Use recommended Astro naming and industry best practice
- Optimise for efficiency, ease of use and maintainability
- Be direct. Name the file each snippet belongs in.

## Don't

- Don't rewrite or repeat existing code unless asked; refer to files by name.
- Don't over-engineer or produce full starter templates.
- Don't put data preparation in page frontmatter.
- Don't add a dependency without saying why.
- Don't hardcode colours, fonts or radii; use theme tokens.
- Don't copy a reference site's code, text, images or logo.

## Hero, Header, Footer & Visual Reference Direction

### Hero & Top Header

- **Hero background:** Full-bleed dark-overlay image or background video so white/light overlay text has strong contrast.
- **Header background:** Solid white header background to accommodate the brand logo cleanly.
- **Reference ([Colabs](https://colabs.com.au/)):** Use as the primary reference for page hero and header layout/design.
- Video is muted, looped, has a poster image and a pause control. Use the still image for reduced motion.

### Theme, Borders & Reusable Section Patterns

- **Reference ([Lowfield](https://lowfield.galleycms.com/)):** Use as an additional visual/layout reference for overall page flow and section styling.
- **Reference ([Forma](https://webscale.pl/preview/forma/)):** Adopt its overall theme aesthetic and border treatment.
  - **Sections to adapt:** *"Good results starts with..."* and *"Spaces with character"*.

### Mobile Header & Footer

- **Reference ([Verba](https://webscale.pl/preview/verba/)):** Use for the mobile header overlay behavior and the footer layout/design.

## Reference docs

- Reference sites above: mirror layout and behaviour for sections, headers, hero and footer. Work from screenshots or recordings in `docs/references/`; if one is missing, ask rather than guess.
- `docs/architecture.md`: read before adding a folder, layer, dependency, route or form handler. (Not written yet.)
- `DESIGN.md`: read before any visual work: colours, type, spacing, shapes, motion and voice. It matches `styles/theme.css`; change both together.
- Precedence: this file for code and structure, `DESIGN.md` for tokens, references for layout.
