import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/game-2048/',
  server: {
    port: 3000,
    host: true,
    allowedHosts: ['dtcdomux3ig6k.cloudfront.net', '.cloudfront.net'],
  },
});
