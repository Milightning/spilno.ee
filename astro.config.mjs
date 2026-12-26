import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://spilno.ee',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
