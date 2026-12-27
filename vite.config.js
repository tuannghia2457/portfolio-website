import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Two separate webs: the homepage and the 43030 coursework.
  build: { rollupOptions: { input: ['index.html', '43030.html'] } },
})
