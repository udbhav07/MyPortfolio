import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const seoDataPath = fileURLToPath(new URL('./src/data/seo.json', import.meta.url))

// Injects the keyword list from src/data/seo.json into index.html's <head>.
//
// index.html is a static file, so it can't import JSON the way a component
// does. This plugin closes that gap at build time: the list stays written in
// one place (the data folder, per the project's content rule) but the tag ends
// up in the HTML a crawler reads without running any JavaScript.
//
// The file is read inside the hook rather than at module load, so editing the
// JSON and reloading picks up the change without restarting the dev server.
function injectSeoKeywords() {
  return {
    name: 'inject-seo-keywords',
    transformIndexHtml() {
      const { keywords } = JSON.parse(readFileSync(seoDataPath, 'utf8'))

      return [
        {
          tag: 'meta',
          attrs: { name: 'keywords', content: keywords.join(', ') },
          injectTo: 'head',
        },
      ]
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), injectSeoKeywords()],
})
