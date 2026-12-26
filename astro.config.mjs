// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Live address; update when a custom domain is added.
  site: 'https://portfolio.gilbertb.workers.dev',

  // Content Security Policy: Astro adds it to every page as a <meta> tag and
  // works out the hashes of the site's own scripts and styles at build time,
  // so only code that shipped with the site can run. The rest of the headers
  // (and frame-ancestors, which a <meta> tag cannot set) are in public/_headers.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "media-src 'self'",
        "font-src 'self' https://fonts.gstatic.com",
        // Cloudflare Web Analytics sends page views here (see src/site.ts).
        "connect-src 'self' https://cloudflareinsights.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self' mailto:",
        "frame-src 'none'",
        'upgrade-insecure-requests',
      ],
      scriptDirective: {
        resources: [
          "'self'",
          'https://static.cloudflareinsights.com', // Cloudflare Web Analytics beacon
        ],
      },
      styleDirective: {
        resources: [
          "'self'",
          'https://fonts.googleapis.com', // the Google Fonts stylesheet
          // style="--d:80ms" attributes that stagger the scroll animations
          { resource: "'unsafe-inline'", kind: 'attribute' },
        ],
      },
    },
  },
});
