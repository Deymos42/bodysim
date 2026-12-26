import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  // three/webgpu supera por sí solo el aviso por defecto de 500 kB.
  build: { chunkSizeWarningLimit: 1500 },
});
