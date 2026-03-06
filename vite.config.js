import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages: use base '/my-portfolio/' if repo is username.github.io/my-portfolio
// Use base: '/' if using a custom domain or username.github.io
const base = process.env.NODE_ENV === 'production' ? '/my-portfolio/' : '/'

export default defineConfig({
  plugins: [react()],
  base,
})
