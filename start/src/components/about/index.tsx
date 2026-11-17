import { useLocale, useTranslations } from "@/data/i18n";
import { Section } from "@/components/layout/section";
import { SubSection } from "@/components/layout/sub-section";
import { SectionDescription } from "@/components/section-description";
import { SectionTitle } from "@/components/section-title";
import { Suspense } from "react";
import { AboutSkeleton } from "./about-skeleton";
import { AboutContent } from "./about-content";
import type { Locale } from "@/lib/i18n/routing";

export function AboutSection() {
    const t = useTranslations("about");
    const locale = useLocale();

    return (
        <Section id="about">
            <SubSection className="flex items-center gap-8">
                <div className="flex-1">
                    <SectionTitle>{t("title")}</SectionTitle>
                    <SectionDescription>{t("description")}</SectionDescription>
                </div>
                <img
                    src="/profile-picture.png"
                    alt="Profile"
                    width={200}
                    height={200}
                    className="rounded-full grayscale"
                />
            </SubSection>

            <SubSection>
                <Suspense fallback={<AboutSkeleton />}>
                    <AboutContent locale={locale} />
                </Suspense>
            </SubSection>
        </Section>
    );
}
