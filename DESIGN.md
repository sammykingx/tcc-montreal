---
name: TCC Montreal
colors:
  surface: '#FFFFFF'
  surface-dim: '#F7F5F0'
  surface-bright: '#FFFFFF'
  surface-container-lowest: '#FFFFFF'
  surface-container-low: '#F7F5F0'
  surface-container: '#EEEAE1'
  surface-container-high: '#E2DFE8'
  surface-container-highest: '#CBC7D6'
  on-surface: '#1C1A2B'
  on-surface-variant: '#5B586B'
  outline: '#817D92'
  outline-variant: '#E2DFE8'
  surface-tint: '#28166D'
  primary: '#28166D'
  primary-hover: '#1B0F4D'
  accent: '#D90B0B'
  on-primary: '#FFFFFF'
  primary-container: '#ECEAF7'
  on-primary-container: '#1B0F4D'
  secondary: '#145F32'
  on-secondary: '#FFFFFF'
  secondary-container: '#DDEDE2'
  on-secondary-container: '#0C3A1F'
  tertiary: '#4A3A8C'
  on-tertiary: '#FFFFFF'
  tertiary-container: '#ECEAF7'
  on-tertiary-container: '#1B0F4D'
  error: '#9B1C1C'
  on-error: '#ffffff'
  error-container: '#f8ded9'
  on-error-container: '#681b14'
  success: '#356b49'
  on-success: '#ffffff'
  success-container: '#d7eadb'
  on-success-container: '#173b25'
  warning: '#8c571a'
  on-warning: '#ffffff'
  warning-container: '#f3e3c8'
  on-warning-container: '#52320e'
  info: '#385c73'
  on-info: '#ffffff'
  info-container: '#dce8ef'
  on-info-container: '#1c3b50'
  background: '#FFFFFF'
  on-background: '#1C1A2B'
  brand-primary: '#28166D'
  brand-primary-hover: '#1B0F4D'
  brand-accent: '#D90B0B'
  brand-dark: '#170D42'
  brand-light: '#F7F5F0'
  brand-cream: '#F7F5F0'
typography:
  display:
    fontFamily: Montserrat Variable, sans-serif
    fontSize: clamp(2.75rem, 6vw, 5.5rem)
    fontWeight: '700'
    lineHeight: 1.02
    letterSpacing: -0.035em
  headline:
    fontFamily: Montserrat Variable, sans-serif
    fontSize: clamp(2rem, 4vw, 3.5rem)
    fontWeight: '600'
    lineHeight: 1.08
    letterSpacing: -0.03em
  title:
    fontFamily: Montserrat Variable, sans-serif
    fontSize: 1.625rem
    fontWeight: '600'
    lineHeight: 1.2
    letterSpacing: -0.02em
  body:
    fontFamily: Instrument Sans Variable, sans-serif
    fontSize: 17px
    fontWeight: '400'
    lineHeight: 1.6
    letterSpacing: 0em
  label:
    fontFamily: Instrument Sans Variable, sans-serif
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 1.4
    letterSpacing: 0em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.25rem
  lg: 1.75rem
  xl: 2rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 48px
  container-px: clamp(1.25rem, 4vw, 4rem)
  section-py: clamp(4.5rem, 9vw, 10rem)
elevation:
  soft: 0 8px 30px rgb(23 13 66 / 0.08)
  strong: none
ui:
  text-on-light: '#1C1A2B'
  text-on-light-subtle: '#5B586B'
  type-lead-tracking: -0.015em
  type-lead-leading: '1.45'
  type-body-leading: '1.6'
  type-heading-tracking: -0.03em
  font-sans: var(--font-sans)
  font-heading: var(--font-heading)
  button-radius: 1rem
  button-hover-effect: material-inversion
  bg-base: var(--color-brand-light)
  bg-page: '#ffffff'
  bg-surface: '#ffffff'
  bg-accent: var(--color-brand-primary)
fonts:
  sans: Instrument Sans Variable, sans-serif
  heading: Montserrat Variable, sans-serif
animations:
  scroll: scroll 30s linear infinite
---

# TCC Montreal Design System

## Overview

The Comforter Centre (TCC), an RCCG parish in Montreal. The site is for modern Christian families and newcomers in Quebec: a warm, safe place to grow in faith.

- **Primary action:** Plan a visit.
- **Secondary action:** Send a prayer request.
- **Also answer:** Who are we, what ministries are there, and when and where are services?
- **Feel:** welcoming, grounded, joyful.
- **Never:** corporate, salesy, gloomy or crowded.

## Colors

- `primary` (logo navy): primary buttons, links, headings that need brand presence.
- `accent` (maple leaf red): small details only, such as eyebrows, a line or an icon. Never a large fill, a warning or body text.
- `secondary` (logo green): growth moments, such as ministry tags and confirmations.
- `surface`, `surface-container-low` and `primary-container`: alternate these to layer sections.
- `brand-dark`: the footer and one feature band per page, with white text.

White and cream cover most of the page. Navy leads, green supports, red is rare.

## Typography

Montserrat for headings, matching the logo lettering. Instrument Sans for everything else. Sentence case. One `h1` per page. French runs longer than English, so headings must wrap cleanly.

## Layout

Container up to 1440px with `container-px` sides and `section-py` between sections. 12 columns on desktop, 1 on mobile. Keep reading text under 70 characters per line.

Home page order:

1. Hero: welcome line, next service time, Plan a visit.
2. New here: what to expect, children, parking and transit, languages.
3. Services: a clear weekly schedule.
4. Ministries: asymmetric cards with real photos.
5. Plan your visit: three numbered steps.
6. Church life: photo gallery.
7. Prayer request.
8. FAQ, map and contact, footer.

## Elevation & Depth

Layer with surface colours and overlapping photos. Use the `soft` shadow only on floating elements and the visit card.

## Shapes

`lg` to `xl` on large containers and photos, `md` on cards, `DEFAULT` on buttons, `sm` on inputs, `full` on tags and avatars.

## Motion & Micro-interaction

Calm: 180 to 350ms for controls, `cubic-bezier(0.22, 1, 0.36, 1)`. The hero reveals once. Sections fade and rise 16px. No bounce, loops or scroll-jacking. Respect `prefers-reduced-motion`.

## Voice & Content Strategy

- English and French (Quebec), with matching content.
- Speak to "you" and "your family". Plain words over church jargon; explain any that stay.
- Buttons: "Plan your visit", "Ask for prayer", "Join us Sunday".
- Never invent testimonials, numbers, service times or ministries.

## Components

- **Header:** logo, About, Ministries, Services, language switch, Plan a visit button.
- **Primary button:** `primary` fill, `on-primary` text; hover `primary-hover` with a slight arrow move.
- **Secondary button:** white with a `primary` outline.
- **Service card:** day, time, name, place.
- **Visit form:** name, email or phone, date, number of adults and children (no children's names).
- **Prayer form:** name optional, request, optional contact, a required consent box that is not pre-ticked, and a plain note on who will read it.
- **States:** visible focus, loading, success and error for every form.

## Do's and Don'ts

- Do use real photos of this church, with permission (parental permission for children).
- Do meet WCAG AA contrast.
- Don't redraw, recolour or crop the RCCG emblem.
- Don't place the navy wordmark on a dark background without an approved light version.
- Don't use stock construction patterns or copy from the Forma demo.
- Don't put `accent` text on `brand-dark`; the contrast is too low for small text.
