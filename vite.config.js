import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Configuración básica de Vite para que entienda los archivos de Vue (.vue)
export default defineConfig({
  plugins: [vue()],
})
