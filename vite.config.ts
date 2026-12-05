import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/radio_Zigomar_FM/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
