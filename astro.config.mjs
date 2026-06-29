import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';


export default defineConfig({
  output: 'server',
  adapter: vercel(),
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
