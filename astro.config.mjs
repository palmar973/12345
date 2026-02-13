// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://claudiopalmar.me',
  base: '/12345',
  vite: {
    plugins: [tailwindcss()],
  },
});