import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import netlify from '@astrojs/netlify';


export default defineConfig({
  output: 'server',
  adapter: netlify(),
  integrations: [tailwind()],
  devToolbar: {
    enabled: false
  },
  build: {
    rollupOptions: {
      external: ['nodemailer']
    }
  }
});
