import { defineConfig } from 'astro/config';
import { site } from './src/content.ts';

export default defineConfig({
  site: site.url,
  // The old site had one page per section.
  redirects: Object.fromEntries(
    ['experience', 'projects', 'skills', 'education', 'contact'].map((id) => [`/${id}`, `/#${id}`]),
  ),
});
