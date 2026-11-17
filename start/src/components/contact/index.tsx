import { useLocale, useTranslations } from "@/data/i18n";
import { Section } from "@/components/layout/section";
import { SubSection } from "@/components/layout/sub-section";
import { SectionDescription } from "@/components/section-description";
import { SectionTitle } from "@/components/section-title";
import { ContactEmailInput } from "./contact-email-input";
import { ContactPhoneInput } from "./contact-phone-input";
import { Suspense } from "react";
import { ContactSkeleton } from "./contact-skeleton";
import { ContactContent } from "./contact-content";
import type { Locale } from "@/lib/i18n/routing";

export function ContactSection() {
    const t = useTranslations("contact");
    const locale = useLocale();

    return (
        <Section id="contact">
            <SubSection>
                <SectionTitle>{t("title")}</SectionTitle>
                <SectionDescription>{t("description")}</SectionDescription>
            </SubSection>

            <SubSection>
                <div className="grid md:grid-cols-2 gap-8 w-full">
                    <ContactEmailInput />
                    <ContactPhoneInput />
                </div>
            </SubSection>

            <Suspense fallback={<ContactSkeleton />}>
                <SubSection>
                    <ContactContent locale={locale} />
                </SubSection>
            </Suspense>
        </Section>
    );
}
