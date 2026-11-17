import type { About, Certification, Experience, Locale, NavLink, Project, SkillCategory } from "./types";

export const navigation: Record<Locale, NavLink[]> = {
    en: [
        { id: "instagram", title: "Instagram", href: "https://www.instagram.com/eliaszanottiweb", anchor: null, icon: "Instagram", buttonSize: 128, buttonVariant: "outline", positionTop: "65%", positionLeft: "30%", isContactDialog: false, isContactLink: true },
        { id: "linkedin", title: "Linkedin", href: "https://www.linkedin.com/in/elias-zanotti-42-school", anchor: null, icon: "Linkedin", buttonSize: 128, buttonVariant: "outline", positionTop: "90%", positionLeft: "40%", isContactDialog: false, isContactLink: true },
        { id: "github", title: "Github", href: "https://github.com/eliaszanotti", anchor: null, icon: "Github", buttonSize: 128, buttonVariant: "outline", positionTop: "80%", positionLeft: "80%", isContactDialog: false, isContactLink: true },
        { id: "about", title: "About", href: null, anchor: "about", icon: "Mail", buttonSize: 176, buttonVariant: "outline", positionTop: "60%", positionLeft: "60%", isContactDialog: false, isContactLink: false },
        { id: "skills", title: "Skills", href: null, anchor: "skills", icon: "Code", buttonSize: 192, buttonVariant: "outline", positionTop: "20%", positionLeft: "20%", isContactDialog: false, isContactLink: false },
        { id: "phone", title: "Phone", href: null, anchor: null, icon: "Phone", buttonSize: 144, buttonVariant: "default", positionTop: "70%", positionLeft: "10%", isContactDialog: true, isContactLink: false },
        { id: "email", title: "Email", href: null, anchor: null, icon: "Mail", buttonSize: 144, buttonVariant: "default", positionTop: "10%", positionLeft: "90%", isContactDialog: true, isContactLink: false },
        { id: "projects", title: "Projects", href: null, anchor: "projects", icon: "FolderOpen", buttonSize: 280, buttonVariant: "outline", positionTop: "0%", positionLeft: "50%", isContactDialog: false, isContactLink: false },
        { id: "experience", title: "Experience", href: null, anchor: "experience", icon: "GraduationCap", buttonSize: 160, buttonVariant: "outline", positionTop: "40%", positionLeft: "80%", isContactDialog: false, isContactLink: false },
    ],
    fr: [
        { id: "instagram", title: "Instagram", href: "https://www.instagram.com/eliaszanottiweb", anchor: null, icon: "Instagram", buttonSize: 128, buttonVariant: "outline", positionTop: "65%", positionLeft: "30%", isContactDialog: false, isContactLink: true },
        { id: "linkedin", title: "Linkedin", href: "https://www.linkedin.com/in/elias-zanotti-42-school", anchor: null, icon: "Linkedin", buttonSize: 128, buttonVariant: "outline", positionTop: "90%", positionLeft: "40%", isContactDialog: false, isContactLink: true },
        { id: "github", title: "Github", href: "https://github.com/eliaszanotti", anchor: null, icon: "Github", buttonSize: 128, buttonVariant: "outline", positionTop: "80%", positionLeft: "80%", isContactDialog: false, isContactLink: true },
        { id: "about", title: "À propos", href: null, anchor: "about", icon: "Mail", buttonSize: 176, buttonVariant: "outline", positionTop: "60%", positionLeft: "60%", isContactDialog: false, isContactLink: false },
        { id: "skills", title: "Compétences", href: null, anchor: "skills", icon: "Code", buttonSize: 192, buttonVariant: "outline", positionTop: "20%", positionLeft: "20%", isContactDialog: false, isContactLink: false },
        { id: "phone", title: "Téléphone", href: null, anchor: null, icon: "Phone", buttonSize: 144, buttonVariant: "default", positionTop: "70%", positionLeft: "10%", isContactDialog: true, isContactLink: false },
        { id: "email", title: "Email", href: null, anchor: null, icon: "Mail", buttonSize: 144, buttonVariant: "default", positionTop: "10%", positionLeft: "90%", isContactDialog: true, isContactLink: false },
        { id: "projects", title: "Projets", href: null, anchor: "projects", icon: "FolderOpen", buttonSize: 280, buttonVariant: "outline", positionTop: "0%", positionLeft: "50%", isContactDialog: false, isContactLink: false },
        { id: "experience", title: "Expérience", href: null, anchor: "experience", icon: "GraduationCap", buttonSize: 160, buttonVariant: "outline", positionTop: "40%", positionLeft: "80%", isContactDialog: false, isContactLink: false },
    ],
};

export const projects: Record<Locale, Project[]> = {
    en: [
        { id: "portfolio", title: "Portfolio Website", description: "Minimal portfolio built with React & Next.js, powered by Payload CMS backend. Open source project.", tags: ["Next.js", "React", "Payload CMS"], github: "https://github.com/eliaszanotti/portfolio" },
        { id: "access-cycle", title: "Access Cycle", description: "Complete showcase website built with Next.js and Payload CMS. Features multiple pages, responsive design, integrated map, and a classified ads system for second-hand bikes.", tags: ["Next.js", "Tailwind CSS", "Payload CMS"], demo: "https://access-cycle.fr/" },
        { id: "atlas", title: "Atlas Ambassadeurs", description: "Platform featuring form validation with Zod, advanced filters and search using nuqs, optimized SSR cache management, and a clean UI built with React and shadcn/ui.", tags: ["Next.js", "Payload CMS", "Scaleway Cloud"], demo: "https://www.atlas-ambassadeurs.fr/" },
    ],
    fr: [
        { id: "portfolio", title: "Mon Portfolio", description: "Portfolio minimaliste construit avec React & Next.js, propulsé par un backend Payload CMS. Projet open source.", tags: ["Next.js", "React", "Payload CMS"], github: "https://github.com/eliaszanotti/portfolio" },
        { id: "access-cycle", title: "Access Cycle", description: "Site vitrine complet construit avec Next.js et Payload CMS. Comprend plusieurs pages, design responsive, carte intégrée, et un système de petites annonces pour vélos d'occasion.", tags: ["Next.js", "Tailwind CSS", "Payload CMS"], demo: "https://access-cycle.fr/" },
        { id: "atlas", title: "Atlas Ambassadeurs", description: "Plateforme avec validation de formulaire Zod, filtres avancés et recherche avec nuqs, gestion optimisée du cache SSR, et une UI propre construite avec React et shadcn/ui.", tags: ["Next.js", "Payload CMS", "AWS"], demo: "https://www.atlas-ambassadeurs.fr/" },
    ],
};

export const skills: Record<Locale, SkillCategory[]> = {
    en: [
        { id: "backend", title: "Backend", skills: { docs: [{ id: "payload", name: "Payload CMS", level: "3" }, { id: "postgres", name: "PostgreSQL", level: "2" }, { id: "prisma", name: "Prisma", level: "2" }] } },
        { id: "frontend", title: "Frontend", skills: { docs: [{ id: "typescript", name: "TypeScript", level: "3" }, { id: "react", name: "React", level: "3" }, { id: "next", name: "Next.js", level: "3" }, { id: "tanstack", name: "Tanstack Start", level: "2" }, { id: "tailwind", name: "Tailwind CSS", level: "3" }] } },
        { id: "tools", title: "Tools & Cloud", skills: { docs: [{ id: "git", name: "Git", level: "2" }, { id: "claude", name: "Claude Code", level: "2" }, { id: "docker", name: "Docker", level: "2" }, { id: "cloud", name: "Scaleway Cloud", level: "2" }] } },
    ],
    fr: [
        { id: "backend", title: "Backend", skills: { docs: [{ id: "payload", name: "Payload CMS", level: "3" }, { id: "postgres", name: "PostgreSQL", level: "2" }, { id: "prisma", name: "Prisma", level: "2" }] } },
        { id: "frontend", title: "Frontend", skills: { docs: [{ id: "typescript", name: "TypeScript", level: "3" }, { id: "react", name: "React", level: "3" }, { id: "next", name: "Next.js", level: "3" }, { id: "tanstack", name: "Tanstack Start", level: "2" }, { id: "tailwind", name: "Tailwind CSS", level: "3" }] } },
        { id: "tools", title: "Outils & Cloud", skills: { docs: [{ id: "git", name: "Git", level: "2" }, { id: "claude", name: "Claude Code", level: "2" }, { id: "docker", name: "Docker", level: "2" }, { id: "cloud", name: "AWS", level: "2" }] } },
    ],
};

export const experience: Record<Locale, Experience[]> = {
    en: [
        { id: "school", name: "42 School", fullName: "42 Lyon", description: "Computer science student. Common core validated on 04/18/2024", icon: "GraduationCap", location: "Charbonnières-les-bains, France", years: "Since Nov. 2022" },
        { id: "jobmania", name: "JobMania", fullName: "Web Developer Intern", description: "Full SaaS development", icon: "Briefcase", location: "Lyon, France", years: "6 months, 2024" },
    ],
    fr: [
        { id: "school", name: "42 School", fullName: "42 Lyon", description: "Étudiant en informatique. Common core validé le 04/18/2024", icon: "GraduationCap", location: "Charbonnières-les-bains, France", years: "Depuis Nov. 2022" },
        { id: "jobmania", name: "JobMania", fullName: "Stagiaire Développeur Web", description: "Développement complet de SaaS", icon: "Briefcase", location: "Lyon, France", years: "6 mois, 2024" },
    ],
};

export const certifications: Record<Locale, Certification[]> = {
    en: [{ id: "common-core", name: "Common core 42", year: "2024", icon: "Award" }, { id: "baccalaureate", name: "Baccalaureate", year: "2022", icon: "Award" }],
    fr: [{ id: "common-core", name: "Common core 42", year: "2024", icon: "Award" }, { id: "baccalaureate", name: "Baccalauréat", year: "2022", icon: "Award" }],
};

export const about: Record<Locale, About[]> = {
    en: [
        { id: "who", title: "Who I Am", description: "Hey! I'm Elias, a passionate full-stack developer based in France. I love building modern web applications and solving complex problems with clean, efficient code.", icon: "User" },
        { id: "what", title: "What I Do", description: "I specialize in full-stack development using React, Next.js, and Node.js. I enjoy working on both the frontend and backend, creating seamless user experiences backed by robust APIs.", icon: "Code2" },
        { id: "when", title: "When I'm Not Coding", description: "When I'm away from my keyboard, you can find me exploring new technologies, contributing to open-source projects, or enjoying the outdoors. I believe in continuous learning and staying curious.", icon: "Coffee" },
    ],
    fr: [
        { id: "who", title: "Qui suis-je", description: "Salut ! Je suis Elias, un développeur full-stack passionné basé en France. J'aime construire des applications web modernes et résoudre des problèmes complexes avec un code propre et efficace.", icon: "User" },
        { id: "what", title: "Ce que je fais", description: "Je me spécialise dans le développement full-stack en utilisant React, Next.js et Node.js. J'aime travailler à la fois sur le frontend et le backend, créant des expériences utilisateur fluides soutenues par des API robustes.", icon: "Code2" },
        { id: "when", title: "Quand je ne code pas", description: "Quand je suis loin de mon clavier, tu peux me trouver explorer de nouvelles technologies, contribuer à des projets open source, ou profiter du plein air. Je crois en l'apprentissage continu et rester curieux.", icon: "Coffee" },
    ],
};

export const contacts: Record<Locale, NavLink[]> = {
    en: [navigation.en[0]!, navigation.en[1]!, navigation.en[2]!],
    fr: [navigation.fr[0]!, navigation.fr[1]!, navigation.fr[2]!],
};
