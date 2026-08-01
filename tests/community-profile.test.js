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

test("GitHub şablonları ve test workflow'u bulunur", () => {
  for (const path of [
    ".github/ISSUE_TEMPLATE/bug_report.md",
    ".github/ISSUE_TEMPLATE/feature_request.md",
    ".github/pull_request_template.md",
    ".github/workflows/test.yml",
  ]) {
    assert.equal(existsSync(new URL(`../${path}`, import.meta.url)), true, `${path} eksik`);
  }

  const bug = read(".github/ISSUE_TEMPLATE/bug_report.md");
  const feature = read(".github/ISSUE_TEMPLATE/feature_request.md");
  const workflow = read(".github/workflows/test.yml");

  assert.match(bug, /^name:/m);
  assert.match(bug, /^about:/m);
  assert.match(feature, /^name:/m);
  assert.match(feature, /^about:/m);
  assert.match(workflow, /npm test/u);
});
