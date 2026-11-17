import { contacts } from "./content";
import type { Locale } from "./types";
export function getContact(locale: Locale) { return contacts[locale]; }
