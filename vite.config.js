import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Keep the pre-Vite REACT_APP_* name working alongside VITE_* so existing
  // deploy environments do not have to rename REACT_APP_GOOGLE_MAPS_KEY.
  envPrefix: ['VITE_', 'REACT_APP_'],
  build: {
    // firebase.json hosting already points at build/.
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    coverage: {
      provider: 'v8',
    },
  },
});
