import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path'

import { LEGACY_REDIRECTS } from './src/data/site.js'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  plugins: [
    react(),
  ],
  // vite-react-ssg: prerender every page to static HTML (engineering.html,
  // projects/career-match.html, 404.html ...). Vercel serves them with cleanUrls.
  ssgOptions: {
    dirStyle: 'flat',
    script: 'defer',
    formatting: 'none',
    includedRoutes: (paths) => paths.filter((p) => !(`/${p.replace(/^\//, '')}` in LEGACY_REDIRECTS)),
  },
});
