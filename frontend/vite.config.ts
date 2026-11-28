import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');

  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        '/recipes': {
          target: env.VITE_BACKEND_URL || 'http://localhost:50092',
          changeOrigin: true,
          secure: false
      
        },
        '/users': {
          target: env.VITE_BACKEND_URL || 'http://localhost:50092',
          changeOrigin: true,
          secure: false
        },
        '/graphql': {
          target: env.VITE_BACKEND_URL || 'http://localhost:50092',
          changeOrigin: true,
          secure: false
        }
      }
    }
  };
});
