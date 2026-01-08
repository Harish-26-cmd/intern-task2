import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  root: 'src/templates',
  build: {
    outDir: '../../dist',
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'src/templates/index.njk'),
        about: resolve(__dirname, 'src/templates/about.njk'),
        contact: resolve(__dirname, 'src/templates/contact.njk')
      }
    }
  }
})