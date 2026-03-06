import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuração do Vite para projeto React.
// Aqui ativamos apenas o plugin oficial do React.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8787',
        changeOrigin: true,
      },
    },
  },
})