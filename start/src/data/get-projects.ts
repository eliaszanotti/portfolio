import { projects } from "./content";
import type { Locale } from "./types";
export function getProjects(locale: Locale) { return projects[locale]; }
