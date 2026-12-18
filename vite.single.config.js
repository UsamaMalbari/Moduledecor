import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// builds one self-contained HTML file (npm run build:single)
export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [viteSingleFile()],
  build: { outDir: 'dist-single', assetsInlineLimit: 100000000 }
});
