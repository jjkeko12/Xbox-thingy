import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["controller.svg"],
      manifest: {
        name: "WebConsole",
        short_name: "WebConsole",
        description: "A two-mode Xbox Cloud Gaming launcher",
        theme_color: "#080b0a",
        background_color: "#080b0a",
        display: "standalone",
        orientation: "any",
        icons: [
          { src: "/controller.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" }
        ]
      }
    })
  ]
});
