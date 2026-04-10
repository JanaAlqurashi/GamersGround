import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'C:/Users/ikaro/Desktop/database/Database-settings/public/assets', // مجلد public/react في Laravel
    rollupOptions: {
      output: {
        entryFileNames: 'main.js',         // JS ثابت
        chunkFileNames: 'chunks/[name].js',
        assetFileNames: '[name].[ext]',    // CSS والصور بدون hash
      },
    },
    emptyOutDir: false,
  },
});