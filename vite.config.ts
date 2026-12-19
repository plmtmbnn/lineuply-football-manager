import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["lineuply.ico", "favicon.svg", "icons.svg"],
      manifest: {
        name: "LINEUPLY — Build Your Best XI",
        short_name: "LINEUPLY",
        description: "Offline-first Football Manager tactical companion.",
        theme_color: "#0A0B08",
        background_color: "#0A0B08",
        display: "standalone",
        icons: [
          {
            src: "/lineuply.ico",
            sizes: "any",
            type: "image/x-icon",
          },
          {
            src: "/favicon.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,ico,woff2}"],
      },
    }),
  ],
});
