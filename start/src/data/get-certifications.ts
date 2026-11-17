import { certifications } from "./content";
import type { Locale } from "./types";
export function getCertifications(locale: Locale) { return certifications[locale]; }
