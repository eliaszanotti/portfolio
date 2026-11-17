import { about } from "./content";
import type { Locale } from "./types";
export function getAbout(locale: Locale) { return about[locale]; }
