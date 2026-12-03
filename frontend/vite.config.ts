import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Reads frontend/.env (and .env.local, .env.development, ...).
  // The '' prefix loads every variable, not only VITE_* ones; that's fine here
  // because these values are used by the dev server, not shipped to the browser.
  const env = loadEnv(mode, process.cwd(), '')
  const backendUrl = env.BACKEND_URL || 'http://localhost:3001'

  return {
    plugins: [react()],
    server: {
      port: Number(env.FRONTEND_PORT) || 5173,
      // Forward /api/* requests to the backend during development.
      proxy: {
        '/api': backendUrl,
      },
    },
  }
})
