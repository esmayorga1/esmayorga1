import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const base = process.env.BASE_PATH || (isGitHubPages ? '/esmayorga1' : '/');
const site = process.env.SITE_URL || 'https://esmayorga1.github.io';

export default defineConfig({
  site,
  base,
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
});
