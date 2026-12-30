export interface NavLink {
  readonly label: string;
  readonly href: string;
  readonly icon?: string;
  readonly ariaLabel?: string;
  readonly external?: boolean;
}

export interface CompanyConfig {
  readonly name: string;
  branding: {
    logoImage: ImageMetadata;
    fallbackText: string;
    icon?: ImageMetadata;
    tagline?: string;
    favicon?: ImageMetadata;
  };
  contact: {
    address: string;
    postalCode: string;
    city: string;
    province: string;
    phone: string;
    email: string;
  };
  socials: NavLink[];
  supportMail?: string;
}
