import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://v2.tauri.app/start/frontend/vite/
const host = process.env.TAURI_DEV_HOST;

export default defineConfig({
  // Prevent Vite from obscuring Rust errors
  clearScreen: false,
  server: {
    port: 3000,
    // Tauri expects a fixed port; fail if port is not available
    strictPort: true,
    host: host || '0.0.0.0',
    hmr: host
      ? {
        protocol: 'ws',
        host,
        port: 3001,
      }
      : undefined,
  },
  plugins: [
    tailwindcss(),
    react(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  // Env variables starting with TAURI_ will be exposed to the client
  envPrefix: ['VITE_', 'TAURI_'],
});
