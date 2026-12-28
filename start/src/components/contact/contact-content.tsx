import { getContact } from "@/data/get-contact";
import { ContactCard } from "./contact-card";
import type { Locale } from "@/lib/i18n/routing";

type ContactContentProps = {
    locale: Locale;
};

export function ContactContent({ locale }: ContactContentProps) {
    const contactData = getContact(locale);

    return (
        <div className="grid grid-cols-1 gap-8 w-full md:grid-cols-2">
            {contactData.map((contact) => (
                <ContactCard key={contact.id} contact={contact} />
            ))}
        </div>
    );
}
