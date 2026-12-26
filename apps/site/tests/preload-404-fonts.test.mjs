import assert from "node:assert/strict";
import { test } from "node:test";

import { withFontPreloads } from "../scripts/preload-404-fonts.mjs";

const FACE = '<link rel="preload" href="/a.woff2" as="font" crossorigin="" type="font/woff2"/>';
const PAGE = `<html><head><meta charSet="utf-8"/><link rel="preload" href="/a.css" as="style"/>${FACE}</head></html>`;
const LOST = '<html><head><meta charSet="utf-8"/><title>404</title></head></html>';

test("the 404 gets the font preloads of a page, once", () => {
  const once = withFontPreloads(LOST, PAGE);
  assert.equal(once, `<html><head><meta charSet="utf-8"/>${FACE}<title>404</title></head></html>`);
  assert.equal(withFontPreloads(once, PAGE), once);
});

test("a page that preloads no font stops the build", () => {
  assert.throws(() => withFontPreloads(LOST, LOST), /preloads no font/);
});
