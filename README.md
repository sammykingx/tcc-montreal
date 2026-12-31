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
