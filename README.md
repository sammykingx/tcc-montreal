# TCC Montreal Redesign Website

## Getting started
1. Creating the astro project and installing dev dependencis
```sh
npm create astro@latest -- --template basics

npx astro add tailwind

npm install -D @astrojs/check typescript
```

2. Remove Astro bot @astrobot-Houston & Install fonts
```sh
git commit --amend --reset-author --no-edit
npm install @fontsource-variable/instrument-sans @fontsource-variable/montserrat
```

## Project Setup

1. Set the values for `astro.config.mjs
```mjs
site: 'https://example.com'
```

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |


## Hero, Header, Footer & Visual Reference Direction

### Hero & Top Header
- **Hero background:** Full-bleed dark-overlay image or background video so white/light overlay text has strong contrast.
- **Header background:** Solid white header background to accommodate the brand logo cleanly.
- **Reference ([Colabs](https://colabs.com.au/)):** Use as the primary reference for page hero and header layout/design.

### Theme, Borders & Reusable Section Patterns
- **Reference ([Lowfield](https://lowfield.galleycms.com/)):** Use as an additional visual/layout reference for overall page flow and section styling.
- **Reference ([Forma](https://webscale.pl/preview/forma/)):** Adopt its overall theme aesthetic and border treatment.
  - **Sections to adapt:** *"Good results starts with..."* and *"Spaces with character"*.

### Mobile Header & Footer
- **Reference ([Verba](https://webscale.pl/preview/verba/)):** Use for the mobile header overlay behavior and the footer layout/design.
   
> [Use RSS to pull the recent 7 videos](https://www.youtube.com/feeds/videos.xml?channel_id=UCYaoB9_ISgvMk37btcEYCLA)