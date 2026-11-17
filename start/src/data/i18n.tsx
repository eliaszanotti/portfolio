import { createContext, useContext, type ReactNode } from "react";
import en from "../en.json";
import fr from "../fr.json";
import type { Locale } from "./types";

const dictionaries = { en, fr };
const LocaleContext = createContext<Locale>("en");

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
    return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
    return useContext(LocaleContext);
}

export function useTranslations(namespace = "") {
    const locale = useLocale();
    return (key: string, values?: Record<string, string | number>) => {
        const fullPath = [namespace, key].filter(Boolean).join(".");
        const value = fullPath.split(".").reduce<unknown>((node, part) => {
            if (node && typeof node === "object" && part in node) {
                return (node as Record<string, unknown>)[part];
            }
            return undefined;
        }, dictionaries[locale]);
        if (typeof value !== "string") return fullPath;
        return Object.entries(values ?? {}).reduce(
            (result, [name, replacement]) => result.replaceAll(`{${name}}`, String(replacement)),
            value,
        );
    };
}
