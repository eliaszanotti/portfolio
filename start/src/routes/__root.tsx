import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import type { ReactNode } from "react";
import "../styles.css";

export const Route = createRootRoute({
    head: () => ({
        meta: [
            { charSet: "utf-8" },
            { name: "viewport", content: "width=device-width, initial-scale=1" },
            { title: "Elias Zanotti - Portfolio" },
            { name: "description", content: "Full-stack developer" },
        ],
        links: [{ rel: "preconnect", href: "https://fonts.googleapis.com" }],
    }),
    component: RootDocument,
});

function RootDocument() {
    return (
        <html lang="en" className="font-sans">
            <head><HeadContent /></head>
            <body><Outlet /><Scripts /></body>
        </html>
    );
}
