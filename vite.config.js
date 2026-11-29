import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  // Relative base so the built site works on GitHub Pages project URLs
  // (https://<user>.github.io/<repo>/) as well as at a domain root.
  base: "./",
  plugins: [vue()],
});
