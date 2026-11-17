import { createFileRoute, notFound } from "@tanstack/react-router";
import Portfolio from "../portfolio";

export const Route = createFileRoute("/fr")({
    beforeLoad: () => { if (typeof window !== "undefined" && window.location.pathname !== "/fr") throw notFound(); },
    component: () => <Portfolio locale="fr" />,
});
