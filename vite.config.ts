import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  resolve: {
    alias: {
      '@shared/*': '/src/shared',
      '@store': '/src/store',
      '@modules': '/src/modules',
      '@components': '/src/shared/components',
      '@services': '/src/shared/services',
      '@hooks': '/src/shared/hooks',
      '@styles': '/src/styles',
      '@themes/*': 'src/themes'
    },
  },
});