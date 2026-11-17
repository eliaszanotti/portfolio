import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
    resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
    plugins: [
        cloudflare({ viteEnvironment: { name: "ssr" } }),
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
