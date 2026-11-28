import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Served from https://haythambr.github.io/ (a user site), so the base is the root.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
});
