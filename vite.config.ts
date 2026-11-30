import { defineConfig } from "vite";

export default defineConfig({
  server: {
    proxy: {
      "/transactions": "http://localhost:8002",
    },
  },
});
