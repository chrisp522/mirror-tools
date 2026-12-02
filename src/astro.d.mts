// Hand-written types for astro.mjs. TypeScript does not read JSDoc from
// JavaScript inside node_modules, so a consumer's type check needs this file.
// test/declarations.test.mjs fails if its exports and astro.mjs's drift apart.

/**
 * Takes a finished Astro config (Ploy's, already passed through
 * `defineConfig()`) and returns a new one of the same type with
 * `localPloyAssets()` appended to `vite.plugins`. Every other key is kept, and
 * the config given is not changed.
 *
 * Placement rule: the plugin goes after the config's own plugins, so after
 * `tailwindcss()`. It is never `enforce: "pre"`.
 *
 * Do not wrap the result in `defineConfig()` again: a second pass breaks type
 * inference on the finished config.
 */
export function withLocalPloyAssets<T extends { vite?: { plugins?: readonly unknown[] } }>(config: T): T;
