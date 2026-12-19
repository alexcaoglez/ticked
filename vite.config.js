import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// Netlify sets NETLIFY=true in every build environment automatically.
// GitHub Pages serves from /ticked/, so it needs an explicit base path.
// Every other context (local dev, Netlify) serves from root.
const base = process.env.NETLIFY ? '/' : '/ticked/'

export default defineConfig({
  base,
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
