import { Suspense } from "react";
import type { Locale } from "./data/types";
import { LocaleProvider } from "./data/i18n";
import { ThemeProvider } from "./components/theme-provider";
import Header from "./components/header";
import Footer from "./components/footer";
import { HomeSection } from "./components/home";
import { SkillsSection } from "./components/skills";
import { ProjectsSection } from "./components/projects";
import { ExperienceSection } from "./components/experience";
import { AboutSection } from "./components/about";
import { ContactSection } from "./components/contact";
import { Skeleton } from "./components/ui/skeleton";

export default function Portfolio({ locale }: { locale: Locale }) {
    return (
        <LocaleProvider locale={locale}>
            <ThemeProvider attribute="class" defaultTheme="dark">
                <main>
                    <Header />
                    <div className="min-h-screen">
                        <div className="container mx-auto space-y-16 p-4 overflow-hidden">
                            {[HomeSection, SkillsSection, ProjectsSection, ExperienceSection, AboutSection, ContactSection].map((Section, index) => (
                                <Suspense fallback={<Skeleton />} key={index}><Section /></Suspense>
                            ))}
                        </div>
                    </div>
                    <Footer />
                </main>
            </ThemeProvider>
        </LocaleProvider>
    );
}
