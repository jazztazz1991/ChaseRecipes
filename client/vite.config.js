import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    // Mirrors the Render rewrite in production so the API is always same-origin.
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
