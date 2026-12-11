// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// En GitHub Actions, el sitio se publica como project page en /<repo>.
// shortcut: asume repo distinto de <owner>.github.io; si usas custom domain, borra base.
const inActions = process.env.GITHUB_ACTIONS === "true";
const repo = process.env.GITHUB_REPOSITORY?.split("/")[1];

// https://astro.build/config
export default defineConfig({
  site: inActions ? `https://${process.env.GITHUB_REPOSITORY_OWNER}.github.io` : undefined,
  base: inActions && repo ? `/${repo}` : undefined,
  vite: {
    resolve: {
      alias: { "@": new URL("./src", import.meta.url).pathname },
    },
    plugins: [tailwindcss()],
  }
});
