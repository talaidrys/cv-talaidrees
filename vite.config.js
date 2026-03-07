import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base URL for assets. GitHub Actions sets VITE_BASE_URL to /repo-name/
// For local deploy (npm run deploy): use your repo name, e.g. '/my-portfolio/'
const base = process.env.VITE_BASE_URL || '/my-portfolio/'

export default defineConfig({
  plugins: [react()],
  base,
})
