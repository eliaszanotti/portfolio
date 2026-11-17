import { useLocale } from "@/data/i18n";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import type { Locale } from "@/data/types";

const locales: Locale[] = ["en", "fr"];
const localeFlags: Record<Locale, string> = { en: "🇬🇧", fr: "🇫🇷" };

export function LanguageSelector() {
    const locale = useLocale();
    return (
        <ButtonGroup>
            {locales.map((nextLocale) => (
                <Button
                    key={nextLocale}
                    variant={locale === nextLocale ? "default" : "ghost"}
                    nativeButton={true}
                    onClick={() => { window.location.href = nextLocale === "en" ? "/" : "/fr"; }}
                    className="p-2"
                >
                    {localeFlags[nextLocale]}
                </Button>
            ))}
        </ButtonGroup>
    );
}
