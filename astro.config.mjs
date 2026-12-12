// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// Project page de GitHub Pages. Si cambia el repo o usás custom domain, ajustá este valor.
const base = "/law-firm-example";

// Alias "@" -> src/. Debe coincidir con "paths" en tsconfig.json, que es lo que
// resuelve el import en el editor y en astro check.
const alias = { "@": fileURLToPath(new URL("./src", import.meta.url)) };

// https://astro.build/config
export default defineConfig({
  site: "https://tomymkiv.github.io",
  base: process.env.NODE_ENV === "development" ? "/" : base,
  vite: {
    resolve: { alias },
    plugins: [tailwindcss()],
  },
});
