import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Inlined images become data: URLs, which browsers refuse to open in a new tab.
  build: { assetsInlineLimit: 0 },
  test: { environment: 'node' },
})
