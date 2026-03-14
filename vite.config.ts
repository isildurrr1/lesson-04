import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '1-app': path.resolve(__dirname, './src/1-app'),
      '2-pages': path.resolve(__dirname, './src/2-pages'),
      '3-widgets': path.resolve(__dirname, './src/3-widgets'),
      '4-features': path.resolve(__dirname, './src/4-features'),
      '5-entities': path.resolve(__dirname, './src/5-entities'),
      '6-shared': path.resolve(__dirname, './src/6-shared'),
    },
  },
})
