interface SiteConfig {
  /** Deployed URL of the site, e.g. "https://example.com/" */
  url: string;
  /** Site title shown in meta tags */
  title: string;
  /** Short description used in SEO meta */
  description: string;
  /** Author name */
  author: string;
  /** Contact address used by the "Get in touch" buttons */
  mail: string;
  /** Default social image. Falls back to the generated `/og.png` */
  ogImage?: string;
  /** Fallback locale, defaults to "en" */
  lang?: string;
}

interface SocialLink {
  /** Must match an SVG filename in src/assets/icons/socials/ */
  name: string;
  url: string;
  /** Accessible label for the icon link */
  linkTitle: string;
}

interface PortfolioConfig {
  site: SiteConfig;
  /** Social profile links shown on the homepage and in the footer */
  socials?: SocialLink[];
}

export interface ResolvedPortfolioConfig {
  site: Required<SiteConfig>;
  socials: SocialLink[];
}

/** Type helper for portfolio.config.ts */
export function definePortfolioConfig(
  config: PortfolioConfig
): PortfolioConfig {
  return config;
}
