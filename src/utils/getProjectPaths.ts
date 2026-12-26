import { getRelativeLocaleUrl } from "astro:i18n";

/** Strips the locale folder from a project id, e.g. `en/embothy` → `embothy` */
export function getProjectSlug(id: string): string {
  return id.split("/").slice(1).join("/");
}

/** Localized project page URL, e.g. `/it/projects/embothy` */
export function getProjectUrl(id: string, locale: string): string {
  return getRelativeLocaleUrl(locale, `projects/${getProjectSlug(id)}`);
}
