import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev-only: serve index.html with HMR
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  preview: { port: 5173 },
  build: { outDir: 'dev-dist' },
  // Make sure any "process.env.NODE_ENV" in libs resolves during dev too
  define: {
    'process.env.NODE_ENV': JSON.stringify('development'),
  },
})
