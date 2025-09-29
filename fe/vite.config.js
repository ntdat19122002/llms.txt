import { fileURLToPath, URL } from 'node:url'
import svgLoader from 'vite-svg-loader'
import { resolve } from 'path'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    svgLoader({
      svgoConfig: {
        plugins: [
          { name: 'removeDimensions', active: true },
          { name: 'removeViewBox', active: false }
        ]
      }
    }),
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/main.js'),
      name: 'AppBundle',          // ✅ BẮT BUỘC khi dùng iife/umd
      formats: ['iife'],
      fileName: () => 'app.js',
    },
    outDir: resolve(__dirname, '../be/public/'), // -> thư mục public của BE
    emptyOutDir: false,           // không xóa sạch public của BE
    cssCodeSplit: false,          // gom 1 file CSS
    rollupOptions: {
      output: {
        assetFileNames: (i) => i.name?.endsWith('.css') ? 'app.css' : '[name][extname]'
      }
    },
    build: { sourcemap: true, /* ... */ },
    minify: 'esbuild'
  },
  define: {
    'process.env': {},                       // chặn mọi truy cập process.env
  },
})
