// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://kiante-fernandez.github.io',
  base: '/webcam-eyetracking',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
