// site information
import type { CompanyConfig, SiteConfig } from "@types";
import SiteLogo from "@images/TCC-logo.jpeg";
export const SITE_NAME = "TCC Montreal";
export const SITE_DOMAIN = "https://thecomfortercentre.org";
export const CONTACT_EMAIL = " info@thecomfortercentre.org";
export const BUILT_BY = "Clarové Systems";

export const SITE: SiteConfig = {
  name: "The Comforter Centre",
  description: [
    "Experience warm worship, uplifting Bible teaching, and joyful community",
    "with RCCG The Comforter Centre in Montreal. There is a place for you here!",
  ].join(" "),
  lang: "en",
  locale: "en_CA",
  themeColor: "#28166d",
};

export const COMPANY_PROFILE: Readonly<CompanyConfig> = {
  name: "The Comforter Centre",
  branding: {
    logoImage: SiteLogo,
    fallbackText: "TCC Montreal",
  },
  contact: {
    address: "9475 Rue Meilleur, Suite 505",
    postalCode: "H2N 2B7",
    city: "Montreal",
    province: "Quebec",
    phone: "+1 (587) 938-8505",
    email: "info@thecomfortercentre.org",
  },
  socials: [
    {
      label: "YouTube",
      external: true,
      href: "https://youtube.com",
    },
    {
      label: "Facebook",
      external: true,
      href: "https://facebook.com",
    },
    {
      label: "Instagram",
      external: true,
      href: "https://instagram.com",
    },
    {
      label: "TikTok",
      external: true,
      href: "https://tiktok.com",
    },
  ],
};
