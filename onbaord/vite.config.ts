import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "landing-page",
      filename: "remoteEntry.js",
      // Modules to expose
      exposes: {
        "./main": "./src/RemoteApp.tsx",
      },
      shared: ["react", "react-dom", "react-router"],
    }),
  ],
  build: {
    modulePreload: false,
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
});
