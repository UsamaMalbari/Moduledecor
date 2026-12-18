import { defineConfig } from 'vite';

// relative paths, so the built site also works from a sub-folder
export default defineConfig({ base: './', server: { open: true } });
