import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base: './' uses relative asset paths so the build works when hosted
// at github.com/<user>/<repo> (GitHub Pages project site) without extra config.
export default defineConfig({
  plugins: [react()],
  base: './',
})
