import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "../portfolio";

export const Route = createFileRoute("/")({ component: () => <Portfolio locale="en" /> });
