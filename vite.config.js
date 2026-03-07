import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the app works on any GitHub Pages URL
// (e.g. username.github.io/repo-name/ or username.github.io/)
export default defineConfig({
  plugins: [react()],
  base: './',
})
