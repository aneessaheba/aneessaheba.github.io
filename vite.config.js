import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/', // Change to '/repo-name/' if deploying to username.github.io/repo-name
  // Two pages: the portfolio and the chess game.
  build: { rollupOptions: { input: { main: 'index.html', chess: 'chess.html' } } },
})