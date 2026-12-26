import type { UIStrings } from "./types";
import en from "./lang/en";
import it from "./lang/it";

const translations: Record<string, UIStrings> = { en, it };

/** Returns the UI strings of the given locale, falling back to English. */
export function useTranslations(locale: string = "en"): UIStrings {
  return translations[locale] ?? en;
}
