import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// [S5] Vite tooling: instant dev server + Hot Module Replacement (HMR)
export default defineConfig({
  plugins: [react()]
});
