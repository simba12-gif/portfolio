import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
import stats from './api/stats.js'

function mountStats(server) {
  server.middlewares.use('/api/stats', stats)
}

export default defineConfig({
  plugins: [react(), tailwindcss(), { name: 'profile-stats', configureServer: mountStats, configurePreviewServer: mountStats }],
  build: {
    rollupOptions: {
      input: { portfolio: 'index.html', heroParallax: 'hero-parallax.html' },
    },
  },
})
