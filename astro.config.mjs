import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

// El sitio se publica en GitHub Pages bajo https://krizrome.github.io/cronzap-web-app/.
// `base` hace que Astro resuelva los assets y las URLs internas con ese prefijo.
export default defineConfig({
  site: 'https://krizrome.github.io',
  base: '/cronzap-web-app',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  vite: {
    plugins: [tailwindcss()],
  },
})
