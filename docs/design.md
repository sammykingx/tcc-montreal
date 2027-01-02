---
version: alpha
name: TCC Montreal
description: A warm, modern digital home for families and newcomers in Quebec

colors:
  surface: "#ffffff"
  surface-low: "#f7f5f0"
  surface-mid: "#eeeae1"
  on-surface: "#1c1a2b"
  on-surface-variant: "#5b586b"
  outline: "#817d92"
  outline-variant: "#e2dfe8"
  primary: "#28166d"
  primary-hover: "#1b0f4d"
  on-primary: "#ffffff"
  primary-container: "#eceaf7"
  on-primary-container: "#1b0f4d"
  accent: "#d90b0b"
  secondary: "#145f32"
  on-secondary: "#ffffff"
  secondary-container: "#ddede2"
  on-secondary-container: "#0c3a1f"
  brand-dark: "#170d42"
  error: "#9b1c1c"
  on-error: "#ffffff"
  success: "#356b49"
  on-success: "#ffffff"

# Desktop maximums. Fluid values live in theme.css
typography:
  display:  { fontFamily: Montserrat Variable, fontSize: 5.5rem,    fontWeight: 700, lineHeight: 1.02, letterSpacing: -0.035em }
  headline: { fontFamily: Montserrat Variable, fontSize: 3.5rem,    fontWeight: 600, lineHeight: 1.08, letterSpacing: -0.03em }
  title:    { fontFamily: Montserrat Variable, fontSize: 1.625rem,  fontWeight: 600, lineHeight: 1.2,  letterSpacing: -0.02em }
  body:     { fontFamily: Instrument Sans Variable, fontSize: 1.0625rem, fontWeight: 400, lineHeight: 1.6 }
  label:    { fontFamily: Instrument Sans Variable, fontSize: 0.875rem,  fontWeight: 600, lineHeight: 1.4 }

rounded:
  sm: 0.5rem
  base: 1rem
  md: 1.25rem
  lg: 1.75rem
  xl: 2rem
  full: 9999px

spacing:
  gutter: 4rem
  section: 10rem
  page: 90rem

components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.base}"
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.base}"
    height: 48px
  button-secondary-hover:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.primary}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 24px
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    height: 48px
---

## Overview

The Comforter Centre (TCC), an RCCG parish in Montreal, for Christian families, individuals and newcomers in Quebec.

- **Actions:** Plan a visit (primary), send a prayer request (secondary).
- **Feel:** welcoming, vibrant, grounded.
- **Never:** corporate, salesy, gloomy or crowded.

## Colors

- `primary`: buttons, links and brand headings.
- `accent`: rare details such as an eyebrow or a line. Never a large fill, a warning, body text or text on `brand-dark`.
- `secondary`: ministry tags and growth moments.
- `surface`, `surface-low`, `surface-mid`, `primary-container`: alternate to layer sections.
- `on-surface-variant`: supporting text.
- `outline`: field borders. `outline-variant`: cards and dividers.
- `brand-dark`: footer and one feature band per page, with white text.

## Typography

Montserrat for headings, Instrument Sans for the rest. Sentence case, one `h1` per page. `display` scales down to 2.75rem and `headline` to 2rem. French headings must wrap cleanly.

## Layout

Content uses `container-page` (max `page`, side padding `gutter`, 1.25rem on mobile). Sections use `section-y` (`section`, 4.5rem on mobile). Backgrounds are full-bleed. Design mobile first: 1 column, up to 12 on desktop. Reading width is 70 characters at most.

Home order: hero, new here, services, ministries, plan your visit, church life, prayer request, FAQ and contact, footer.

## Elevation & Depth

Depth comes from surface colours and overlapping photos. `shadow-soft` is for floating elements and the visit card only.

## Shapes

`lg` to `xl` for large containers and photos, `md` for cards, `base` for buttons, `sm` for fields, `full` for tags and avatars.

## Motion & Micro-interaction

Calm and restrained, using `ease-calm`. Controls take 180 to 350ms. The hero reveals once and sections fade up 16px. Lenis scrolling stays light. No bounce, looping effects or scroll-jacking. With reduced motion, show the final state. Content must read without JavaScript.

## Voice & Content Strategy

English and French (Quebec). Speak to "you" and "your family" in plain words. Buttons name the outcome, such as "Plan your visit". Never invent service times, ministries, testimonials or numbers.

## Components

- **Header:** solid `surface` with logo, navigation, language switch and Plan a visit. Opens as an overlay on mobile.
- **Hero:** full-bleed image or muted video with a dark overlay and white text.
- **Service card:** day, time, name, place.
- **Visit form:** name, email or phone, date, numbers of adults and children.
- **Prayer form:** optional name and contact, request, unticked consent box, note on who reads it.
- **States:** visible focus, disabled, loading, success and error.

## Do's and Don'ts

- Do use real photos with permission.
- Do meet WCAG AA contrast.
- Don't recolour, crop or redraw the RCCG emblem.
- Don't put the navy wordmark on dark backgrounds.
- Don't hardcode colours, fonts or radii.