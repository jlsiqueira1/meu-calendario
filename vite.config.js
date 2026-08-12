import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Nome do repositório no GitHub Pages: https://jlsiqueira1.github.io/meu-calendario/
  base: '/meu-calendario/',
})
