import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://nicle.tech',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
