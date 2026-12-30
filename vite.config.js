import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// Cambia aquí el dominio (sin "/" al final): actualiza metas, sitemap y robots
const SITIO = "https://soyjorgito.github.io";

const seo = () => ({
  name: "seo",
  transformIndexHtml: (html) => html.replaceAll("__SITIO__", SITIO),
  generateBundle() {
    const urls = ["/", "/privacidad.html", "/terminos.html"]
      .map((u) => `<url><loc>${SITIO}${u}</loc></url>`)
      .join("");
    this.emitFile({
      type: "asset",
      fileName: "sitemap.xml",
      source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    });
    this.emitFile({
      type: "asset",
      fileName: "robots.txt",
      source: `User-agent: *\nAllow: /\nSitemap: ${SITIO}/sitemap.xml\n`,
    });
  },
});

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    //apply: "serve",
  },
  plugins: [seo(), react(), tailwindcss()],
});
