import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config' // same as vite's defineConfig, but also understands the `test` key

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // fake browser so React components can render in Node
    globals: true,        // makes describe/it/expect available without importing from vitest
  },
})
