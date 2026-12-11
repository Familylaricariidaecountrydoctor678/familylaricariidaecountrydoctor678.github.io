// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zxcv10336.github.io',
  build: { format: 'directory' },
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed', wrap: true },
  },
});
