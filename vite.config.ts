import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base "./" faz o build funcionar em qualquer caminho,
// inclusive em https://usuario.github.io/nome-do-repositorio/
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
