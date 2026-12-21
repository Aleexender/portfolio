import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://aleexender.github.io',
  base: '/portfolio',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
  vite: { plugins: [tailwindcss()] },
})
