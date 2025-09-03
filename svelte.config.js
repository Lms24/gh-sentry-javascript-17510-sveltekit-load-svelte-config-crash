import { execSync } from "node:child_process";
import adapter from "@sveltejs/adapter-node";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter(),

    version: {
      name:
        execSync("git rev-parse HEAD").toString().trimEnd().substring(0, 7) +
        "/" +
        process.env.PUBLIC_APP_ENV,
    },

    experimental: {
      tracing: {
        server: true,
      },

      instrumentation: {
        server: true,
      },
    },
  },
};

export default config;

// import adapter from '@sveltejs/adapter-auto';
// import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

// /** @type {import('@sveltejs/kit').Config} */
// const config = {
// 				// Consult https://svelte.dev/docs/kit/integrations
// 				// for more information about preprocessors
// 				preprocess: vitePreprocess(),

// 				kit: {
// 				 // adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
// 					// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
// 					// See https://svelte.dev/docs/kit/adapters for more information about adapters.
// 					adapter: adapter(),

// 				 experimental: {
// 					 tracing: {
// 						 server: true
// 						},

// 					 instrumentation: {
// 						 server: true
// 						}
// 					}
// 				}
// };

// export default config;
