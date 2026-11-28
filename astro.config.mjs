// @ts-check
import { defineConfig, passthroughImageService } from 'astro/config';
import rehypeLessonBlocks from './src/lib/rehype-lesson-blocks.mjs';

export default defineConfig({
  // The site's public address, for canonical links. SITE_URL wins; on Vercel the production domain is used
  // automatically (VERCEL_PROJECT_PRODUCTION_URL, set at build time, has no "https://").
  site:
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://example.com'),
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  image: { service: passthroughImageService() },
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed' },
    rehypePlugins: [rehypeLessonBlocks],
  },
});
