import { skills } from "./content";
import type { Locale } from "./types";
export function getSkillCategories(locale: Locale) { return skills[locale]; }
