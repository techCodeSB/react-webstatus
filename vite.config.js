import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  build: {
    copyPublicDir: false,
    lib: {
      entry: 'src/WebStatus.jsx',
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'style',
    },
    rolldownOptions: {
      external: ['react', 'react/jsx-runtime'],
    },
  },
  plugins: [react()],
})
