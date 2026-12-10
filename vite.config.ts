import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Для GitHub Pages сайт живе за адресою /<назва-репозиторію>/
const REPO_NAME = 'lord-of-the-recipes-front';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'production' ? `/${REPO_NAME}/` : '/',
  server: { port: 5173 },
}));
