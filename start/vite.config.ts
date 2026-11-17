import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
    resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
    plugins: [
        tanstackStart({
            prerender: {
                enabled: true,
                filter: ({ path }) => path === "/" || path === "/fr",
                failOnError: true,
            },
        }),
        viteReact(),
        tailwindcss(),
    ],
});
