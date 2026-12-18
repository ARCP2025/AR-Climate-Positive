// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Karriere now lives on the About page.
  redirects: {
    "/career": "/about#karriere",
    "/en/career": "/en/about#karriere",
    // Short links for print, email signatures etc.
    "/foerderservice": "/services#foerderberatung",
    "/energieberatung": "/services#wohngebaeude",
    "/sanierungspflicht": "/sanierungspflicht-check",
    "/check": "/sanierungspflicht-check",
  },
});
