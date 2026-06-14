import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

// GitHub Pages has no SPA rewrite. Serving a copy of index.html as 404.html
// makes deep links (e.g. /vb-retrain/library/:slug) and refreshes load the app.
function spa404Fallback() {
  return {
    name: 'spa-404-fallback',
    closeBundle() {
      const index = resolve(process.cwd(), 'dist', 'index.html')
      if (existsSync(index)) {
        copyFileSync(index, resolve(process.cwd(), 'dist', '404.html'))
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/vb-retrain/',
  plugins: [react(), spa404Fallback()],
})
