import { experience } from "./content";
import type { Locale } from "./types";
export function getExperience(locale: Locale) { return experience[locale]; }
