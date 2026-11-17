export type Locale = "en" | "fr";

export type NavLink = {
    id: string;
    title: string;
    href: string | null;
    anchor: string | null;
    icon: string;
    buttonSize: number;
    buttonVariant: "default" | "outline" | "ghost" | "secondary";
    positionTop: string;
    positionLeft: string;
    isContactDialog: boolean;
    isContactLink: boolean;
};

export type Project = {
    id: string;
    title: string;
    description: string;
    tags: string[];
    github?: string;
    demo?: string;
};

export type Skill = { id: string; name: string; level: string };
export type SkillCategory = { id: string; title: string; skills: { docs: Skill[] } };
export type Experience = {
    id: string;
    name: string;
    fullName: string;
    description: string;
    icon: string;
    location: string;
    years: string;
};
export type Certification = { id: string; name: string; year: string; icon: string };
export type About = { id: string; title: string; description: string; icon: string };
