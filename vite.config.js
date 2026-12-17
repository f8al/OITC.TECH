import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' + hash routing = works on any GitHub Pages path (project page or custom domain)
export default defineConfig({
  base: './',
  plugins: [vue({ template: { transformAssetUrls: false } })],
})
