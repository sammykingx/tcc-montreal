/**
 * Shared, project-agnostic types for fast project build.
 *
 * Template Contract:
 * - Treat this file as immutable across projects so layouts, global chrome,
 *   UI components, and sections rely on a stable type contract.
 * - Extend these interfaces in project-specific types file (for example
 *   `src/types/site.ts` or `@data/...`) rather than editing fields here.
 */

import type { ImageMetadata } from "astro";

/**
 * Site-wide defaults used as fallbacks when a page or section does not
 * provide its own metadata or contact value.
 */
export interface SiteConfig {
  readonly name: string; // Brand or site name used in titles and metadata.
  readonly description: string; // meta description
  readonly lang: string; // HTML `<html lang>` value
  readonly locale: string; // Open Graph locale
  readonly themeColor: string; // Browser address-bar / theme-color meta hex value (e.g. `"#28166d"`)
  readonly ogImage?: ImageMetadata;
  readonly appleTouchIcon?: ImageMetadata;
}

/**
 * Represents a localized or regional alternate page URL rendered as
 * `<link rel="alternate" hreflang="..." href="..." />` in `<head>`, helping
 * search engines serve the right language or country variant and pick a
 * fallback via `x-default`.
 *
 * @example
 * ```ts
 * const alternates: readonly Alternate[] = [
 *   { lang: "en-NG", href: "[https://example.com/ng/services](https://example.com/ng/services)" },
 *   { lang: "en-CA", href: "[https://example.com/ca/services](https://example.com/ca/services)" },
 *   { lang: "x-default", href: "[https://example.com/services](https://example.com/services)" },
 * ];
 * ```
 */
export interface Alternate {
  readonly lang: string;
  readonly href: string;
}

/**
 * Per-page SEO, social card, accessibility, and structured-data overrides
 * passed into layouts without modifying layout markup.
 */
export interface PageMeta {
  title?: string;
  description?: string;
  ogImage?: ImageMetadata;
  ogImageAlt?: string;
  type?: "website" | "article";
  canonicalUrl?: string;
  alternates?: readonly Alternate[]; // Alternate language/region URLs for multilingual or regional pages.
  noindex?: boolean; // When `true`, emits `noindex` robots directives so search engines skip indexing.
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

/**
 * Navigation item model for header links, footer columns, and social links.
 */
export interface NavLink {
  readonly label: string;
  readonly href: string;
  readonly icon?: string;
  readonly ariaLabel?: string;
  readonly external?: boolean;
}

/**
 * Structured organization identity, visual brand assets, contact details,
 * and social links shared across global chrome and sections.
 */
export interface CompanyConfig {
  readonly name: string;
  readonly branding: {
    readonly logoImage: ImageMetadata;
    readonly fallbackText: string;
    readonly icon?: ImageMetadata;
    readonly favicon?: ImageMetadata;
    readonly tagline?: string;
  };
  readonly contact: {
    readonly email: string;
    readonly phone?: string;
    readonly address?: string;
    readonly city?: string;
    readonly province?: string;
    readonly postalCode?: string;
    readonly country?: string;
    readonly supportEmail?: string;
  };
  readonly socials: readonly NavLink[];
}
