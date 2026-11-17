import { navigation } from "./content";
import type { Locale } from "./types";
export function getNavLinks(locale: Locale) { return navigation[locale]; }
