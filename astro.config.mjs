import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://erfanul.com',
  // The old site had one page per section.
  redirects: Object.fromEntries(
    ['experience', 'projects', 'skills', 'education', 'contact'].map((id) => [`/${id}`, `/#${id}`]),
  ),
});
