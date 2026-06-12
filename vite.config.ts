import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base must match the GitHub Pages repo name: https://neeraj2606.github.io/Portfolio/
export default defineConfig({
  base: '/Portfolio/',
  plugins: [react(), tailwindcss()],
})
