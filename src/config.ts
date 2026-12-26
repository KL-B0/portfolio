/**
 * Resolved configuration used throughout the codebase.
 *
 * Edit `portfolio.config.ts` instead of this file, which only applies defaults.
 */
import userConfig from "@/portfolio.config";
import type { ResolvedPortfolioConfig } from "./types/config";

const config: ResolvedPortfolioConfig = {
  site: {
    ...userConfig.site,
    ogImage: userConfig.site.ogImage ?? "og.png",
    lang: userConfig.site.lang ?? "en",
  },
  socials: userConfig.socials ?? [],
};

export default config;
