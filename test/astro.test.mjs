import { test } from "node:test";
import assert from "node:assert/strict";
import { withLocalPloyAssets } from "../src/astro.mjs";

const a = { name: "a" };
const b = { name: "b" };

test("keeps every top-level key and every other vite key", () => {
  const resolve = { alias: [1] };
  const config = { site: "s", output: "server", vite: { cacheDir: "c", resolve, plugins: [a] } };
  const result = withLocalPloyAssets(config);
  assert.equal(result.site, "s");
  assert.equal(result.output, "server");
  assert.equal(result.vite.cacheDir, "c");
  assert.equal(result.vite.resolve, resolve);
});

test("appends the plugin after the config's own plugins", () => {
  const result = withLocalPloyAssets({ vite: { plugins: [a, b] } });
  assert.equal(result.vite.plugins.length, 3);
  assert.equal(result.vite.plugins[0], a);
  assert.equal(result.vite.plugins[1], b);
  assert.equal(result.vite.plugins[2].name, "local-ploy-assets");
});

test("adds vite.plugins when the config has none", () => {
  for (const config of [{}, { vite: {} }]) {
    const result = withLocalPloyAssets(config);
    assert.equal(result.vite.plugins.length, 1);
    assert.equal(result.vite.plugins[0].name, "local-ploy-assets");
  }
});

test("does not change the config it was given", () => {
  const plugins = [a];
  const vite = { plugins };
  const config = { vite };
  const result = withLocalPloyAssets(config);
  assert.equal(config.vite, vite);
  assert.equal(config.vite.plugins, plugins);
  assert.equal(config.vite.plugins.length, 1);
  assert.equal(config.vite.plugins[0], a);
  assert.notEqual(result, config);
  assert.notEqual(result.vite, config.vite);

  const empty = {};
  withLocalPloyAssets(empty);
  assert.equal("vite" in empty, false);
});
