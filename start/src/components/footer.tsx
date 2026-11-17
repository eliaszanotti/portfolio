import { useTranslations } from "@/data/i18n";

export default function Footer() {
    const t = useTranslations("footer");
    const year = new Date().getFullYear();

    return (
        <footer className="py-6 text-center text-sm text-muted-foreground">
            <p>{t("copyright", { year })}</p>
        </footer>
    );
}
