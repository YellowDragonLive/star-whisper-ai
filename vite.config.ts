import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    base: '/star-whisper-ai/',
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react()],
    define: {
      'process.env.VITE_LLM_BASE_URL': JSON.stringify(env.VITE_LLM_BASE_URL),
      'process.env.VITE_LLM_API_KEY': JSON.stringify(env.VITE_LLM_API_KEY),
      'process.env.VITE_LLM_MODEL': JSON.stringify(env.VITE_LLM_MODEL),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    }
  };
});
