export interface SocialLink {
  label: string;
  url: string;
}

export interface SiteConfig {
  brandName: string;
  founderName: string;
  tagline: string;
  availabilityText: string;
  images: {
    /**
     * Compressed WebP portrait of John (800x774, 29 KB).
     */
    heroPortrait: string | null;
    /**
     * Optional secondary portrait or workspace photo.
     */
    aboutPortrait: string | null;
    /**
     * Clean transparent WebP lockup of the Eurotas logo (50 KB, no old tagline).
     */
    brandLogo: string;
    /**
     * Compressed transparent WebP emblem mark (7 KB).
     */
    brandMark: string;
  };
  contact: {
    /**
     * Backend inquiry route (defaults to /api/inquiries on the Express server,
     * which writes securely to the owner's Google Sheet without exposing credentials).
     */
    formEndpoint: string;
    /**
     * Optional direct email address. Leave null until ready to publish.
     */
    email: string | null;
    /**
     * Optional telephone number. Leave null until ready to publish.
     */
    phone: string | null;
    /**
     * Optional location text. Leave null unless needed.
     */
    location: string | null;
  };
  /**
   * Add actual social profile URLs here when ready (e.g., GitHub, LinkedIn, X).
   * Only populated entries are rendered in the footer.
   */
  socialLinks: SocialLink[];
}

export const siteConfig: SiteConfig = {
  brandName: 'Eurotas',
  founderName: 'John',
  tagline: 'Innovative Solutions. Real-World Impact.',
  availabilityText: 'Available for Development Projects',
  images: {
    heroPortrait: '/images/john-portrait.webp',
    aboutPortrait: null,
    brandLogo: '/images/eurotas-logo.webp',
    brandMark: '/images/eurotas-mark.webp',
  },
  contact: {
    formEndpoint: '/api/inquiries',
    email: null,
    phone: null,
    location: null,
  },
  socialLinks: [],
};
