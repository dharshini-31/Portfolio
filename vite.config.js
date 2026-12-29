import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the site from /Portfolio/, the repository's name; local development stays at /.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/Portfolio/' : '/',
  plugins: [react()],
  build: { cssCodeSplit: false },
}))
