import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "/lun-e/",

  plugins: [
    react(),
    tailwindcss(),

    VitePWA({
      registerType: "autoUpdate",

      includeAssets: ["favicon.ico", "favicon.svg", "apple-touch-icon.png"],

      manifest: {
        id: "/lun-e/",
        name: "Lien d’Univers Numériques",
        short_name: "Lun-e",
        description: "Lien d’Univers Numériques",

        start_url: "/lun-e/",
        scope: "/lun-e/",

        display: "standalone",
        orientation: "portrait",

        theme_color: "#ffffff",
        background_color: "#ffffff",

        icons: [
          {
            src: "/lun-e/web-app-manifest-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any maskable",
          },
          {
            src: "/lun-e/web-app-manifest-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
    }),
  ],

  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
