// Vite configuration
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // same port as CRA, so http://localhost:3000
    open: true, // browser automatically open ho jaye
  },
});