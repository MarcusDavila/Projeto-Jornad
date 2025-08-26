import path from "path" // <-- PRECISA desta linha
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react()],
  // A seção "resolve" precisa estar aqui, dentro de defineConfig
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})