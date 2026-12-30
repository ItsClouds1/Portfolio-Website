// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Off so the local site looks the same as the built one. Set to true to bring it back.
  devToolbar: { enabled: false },
});
