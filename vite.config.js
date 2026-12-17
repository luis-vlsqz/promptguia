import { prerenderPlugin } from './scripts/prerender.js'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
  tailwindcss(),
  prerenderPlugin(),
],
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        herramientas: resolve(process.cwd(), 'herramientas-ia/index.html'),
        imagenes: resolve(process.cwd(), 'generador-imagenes-ia/index.html'),
        gratis: resolve(process.cwd(), 'ia-gratis/index.html'),
        online: resolve(process.cwd(), 'ia-online/index.html'),
        inteligencia: resolve(process.cwd(), 'inteligencia-artificial/index.html'),
        generativa: resolve(process.cwd(), 'ia-generativa/index.html'),
        legal: resolve(process.cwd(), 'aviso-legal/index.html'),
        privacidad: resolve(process.cwd(), 'politica-privacidad/index.html'),
        cookies: resolve(process.cwd(), 'politica-cookies/index.html'),
      },
    },
  },
})
