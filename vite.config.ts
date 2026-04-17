import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/perurna/',
  server: {
    port: 5173,
    proxy: {
      '/onpe': {
        target: 'https://resultadoelectoral.onpe.gob.pe',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/onpe/, ''),
        headers: {
          'sec-fetch-site': 'same-origin',
          'sec-fetch-mode': 'cors',
          'sec-fetch-dest': 'empty',
          'Referer': 'https://resultadoelectoral.onpe.gob.pe/main/presidenciales',
          'Accept': 'application/json, text/plain, */*',
          'Accept-Language': 'es-PE,es;q=0.9,en;q=0.8',
        },
      },
    },
  },
});
