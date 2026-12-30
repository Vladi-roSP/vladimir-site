import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  devToolbar: { enabled: false },
  integrations: [mdx()],
  site: 'https://vladimirsrp.com',
  // Addresses from the previous version of the site.
  redirects: {
    '/research': '/',
    '/contact': '/',
    '/experience': '/',
    '/blog': '/',
    '/blog/welcome-to-my-site': '/',
    '/blog/process-mining-introduction': '/',
    '/blog/ai-and-public-policy': '/',
  },
});
