import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base — путь, с которого раздаётся сайт. Локально это '/'.
// Для GitHub Pages: VITE_BASE=/kr5-react-shop/ npm run build
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()]
});
