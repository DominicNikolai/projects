// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  build: {
    assets: 'static'
  },
  //Deploy normal project
  base: '/projects/',
  site: 'https://dominicnikolai.github.io/projects/'


  //Localhost
  // site: 'http://localhost:4321/'
});
