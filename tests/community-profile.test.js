import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("topluluk sağlık dosyaları bulunur", () => {
  for (const path of ["LICENSE", "CONTRIBUTING.md", "CODE_OF_CONDUCT.md", "SECURITY.md", "SUPPORT.md", "CHANGELOG.md"]) {
    assert.equal(existsSync(new URL(`../${path}`, import.meta.url)), true, `${path} eksik`);
  }
});

test("README son kullanıcıya amacı, veri sınırını ve geliştirme kökenini açıklar", () => {
  const readme = read("README.md");

  assert.match(readme, /mobil öncelikli ve yerel çalışan/u);
  assert.match(readme, /localStorage/u);
  assert.match(readme, /Proje ilkeleri/u);
  assert.match(readme, /\[Divan\]\(https:\/\/github\.com\/trugurpala\/divan\)/u);
  assert.match(readme, /Bir yapay\s+zekâ modeli veya ayrı bir bulut hizmeti değildir/u);
  assert.doesNotMatch(readme, /Divan karar günlüğü|ADOPT|ADAPT|REFERENCE|REJECT/u);
  assert.match(readme, /MIT/u);
  assert.match(readme, /Katkı/u);
});

test("GitHub şablonları ve test workflow'u bulunur", () => {
  for (const path of [
    ".github/ISSUE_TEMPLATE/bug_report.yml",
    ".github/ISSUE_TEMPLATE/feature_request.yml",
    ".github/ISSUE_TEMPLATE/question.yml",
    ".github/ISSUE_TEMPLATE/config.yml",
    ".github/PULL_REQUEST_TEMPLATE.md",
    ".github/workflows/test.yml",
  ]) {
    assert.equal(existsSync(new URL(`../${path}`, import.meta.url)), true, `${path} eksik`);
  }

  const bug = read(".github/ISSUE_TEMPLATE/bug_report.yml");
  const feature = read(".github/ISSUE_TEMPLATE/feature_request.yml");
  const workflow = read(".github/workflows/test.yml");

  assert.match(bug, /^name:/m);
  assert.match(bug, /^description:/m);
  assert.match(bug, /^body:/m);
  assert.match(feature, /^name:/m);
  assert.match(feature, /^description:/m);
  assert.match(feature, /^body:/m);
  assert.match(workflow, /npm test/u);
});

test("package metadata is ready for a public GitHub repository", () => {
  const pkg = JSON.parse(read("package.json"));

  assert.equal(pkg.name, "ada-su");
  assert.equal(pkg.version, "1.1.1");
  assert.equal(pkg.private, undefined);
  assert.equal(pkg.license, "MIT");
  assert.match(pkg.description, /water reminder/u);
  assert.deepEqual(pkg.scripts, {
    test: "node --test",
    smoke: "node tests/browser-smoke.cjs",
  });
  assert.ok(pkg.keywords.includes("water-reminder"));
  assert.ok(pkg.keywords.includes("local-first"));
});

test("GitHub release checklist covers maintainer launch steps", () => {
  const checklist = read("docs/GITHUB_RELEASE_CHECKLIST.md");

  assert.match(checklist, /GitHub/u);
  assert.match(checklist, /Topics/u);
  assert.match(checklist, /Vulnerability reporting/u);
  assert.match(checklist, /Branch protection/u);
});

test("PWA kurulumu için manifest ve service worker hazırdır", () => {
  const manifest = JSON.parse(read("manifest.webmanifest"));
  assert.equal(manifest.name, "Ada Su");
  assert.equal(manifest.short_name, "Ada Su");
  assert.equal(manifest.start_url, "./");
  assert.equal(manifest.scope, "./");
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.icons.length >= 2, true);

  const worker = read("sw.js");
  assert.match(worker, /addEventListener\("install"/u);
  assert.match(worker, /addEventListener\("fetch"/u);
  assert.match(worker, /caches\.open/u);
});
