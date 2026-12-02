// @ts-check
import { localPloyAssets } from "./vite.mjs";

/**
 * Takes a finished Astro config (Ploy's, already passed through
 * `defineConfig()`) and returns a new one with `localPloyAssets()` added.
 * Every key is kept. `vite.plugins` becomes the config's own plugins followed
 * by the local-assets plugin, so it runs after `tailwindcss()`. The config
 * given is not changed.
 *
 * Do not wrap the result in `defineConfig()` again: a second pass breaks type
 * inference on the finished config.
 *
 * @template {{ vite?: { plugins?: readonly unknown[] } }} T
 * @param {T} config
 * @returns {T}
 */
export function withLocalPloyAssets(config) {
  return {
    ...config,
    vite: {
      ...config.vite,
      plugins: [...(config.vite?.plugins ?? []), localPloyAssets()],
    },
  };
}
