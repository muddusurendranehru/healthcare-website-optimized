import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  root: 'src',
  build: {
    outDir: '../dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html')
      }
    },
    minify: 'esbuild',
    sourcemap: false
  },
  server: {
    port: 3000,
    open: true
  },
  plugins: [],
  css: {
    postcss: {
      plugins: [
        require('autoprefixer')
      ]
    }
  }
}) 