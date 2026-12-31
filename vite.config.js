import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { globSync } from 'node:fs'
import { resolve } from 'node:path'

export default defineConfig({
  appType: 'mpa',
  plugins: [tailwindcss()],
  build: {
    rolldownOptions: {
      input: globSync('**/index.html', {
        exclude: ['dist/**', 'node_modules/**', '.qa/**'],
      }).map((file) => resolve(file)),
    },
  },
})
