import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("topluluk sağlık dosyaları bulunur", () => {
  for (const path of ["LICENSE", "CONTRIBUTING.md", "CODE_OF_CONDUCT.md", "SECURITY.md"]) {
    assert.equal(existsSync(new URL(`../${path}`, import.meta.url)), true, `${path} eksik`);
  }
});

test("README GitHub topluluğu için hediye tonunu anlatır", () => {
  const readme = read("README.md");

  assert.match(readme, /topluluğa küçük bir hediye/u);
  assert.match(readme, /Divan karar günlüğü/u);
  assert.match(readme, /MIT/u);
  assert.match(readme, /Katkı/u);
});
