import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tugasakhir.dibenerin.com',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
  },
});
