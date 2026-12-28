import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: './',
  build: { rollupOptions: { input: ['index.html', 'es/index.html'] } },
  plugins: [react()],
  test: { environment: 'jsdom', globals: true },
})
