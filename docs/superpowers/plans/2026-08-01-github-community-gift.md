# Seda Su GitHub Community Gift Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make Seda Su ready to share on GitHub as a welcoming, community-friendly open-source project.

**Architecture:** Keep app runtime unchanged. Add repository health files, GitHub templates, a CI workflow, and tests that guard the presence and visible purpose of the community package.

**Tech Stack:** Vanilla HTML/CSS/JS, Node `node:test`, GitHub Actions YAML.

## Global Constraints

- Publishing to GitHub, pushing a branch, creating a remote repository, or opening a PR is outside this pass unless separately approved.
- The project remains a static app with no backend, accounts, telemetry, or external services.
- The app behavior remains unchanged except for documentation and repository metadata.
- Use the ten requested Divan decision labels.

---

## File Structure

- `README.md`: Public landing page for users and contributors.
- `LICENSE`: MIT license for reuse.
- `CONTRIBUTING.md`: Local setup, test, and contribution rules.
- `CODE_OF_CONDUCT.md`: Community behavior expectations.
- `SECURITY.md`: Practical vulnerability reporting guidance.
- `.github/ISSUE_TEMPLATE/bug_report.md`: Bug report template with valid GitHub frontmatter.
- `.github/ISSUE_TEMPLATE/feature_request.md`: Feature request template with valid GitHub frontmatter.
- `.github/pull_request_template.md`: Pull request checklist.
- `.github/workflows/test.yml`: CI workflow that runs `npm test`.
- `tests/community-profile.test.js`: Node tests for community file presence and key README text.

---

### Task 1: Community Health Files

**Files:**
- Create: `tests/community-profile.test.js`
- Create: `LICENSE`
- Create: `CONTRIBUTING.md`
- Create: `CODE_OF_CONDUCT.md`
- Create: `SECURITY.md`
- Modify: `README.md`

**Interfaces:**
- Produces repository files expected by GitHub's community profile checklist.
- Produces test assertions that later tasks extend for `.github` templates.

- [ ] **Step 1: Write the failing test**

```js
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/community-profile.test.js`

Expected: FAIL because the new community files and README copy do not exist yet.

- [ ] **Step 3: Write minimal implementation**

Create the community health files and rewrite README with: project story, demo/run, features, limits, ten Divan decisions, contribution link, and MIT license pointer.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/community-profile.test.js tests/ui-copy.test.js`

Expected: PASS for community profile and existing copy tests.

- [ ] **Step 5: Commit**

```bash
git add README.md LICENSE CONTRIBUTING.md CODE_OF_CONDUCT.md SECURITY.md tests/community-profile.test.js
git commit -m "docs: add community health files"
```

---

### Task 2: GitHub Templates And CI

**Files:**
- Create: `.github/ISSUE_TEMPLATE/bug_report.md`
- Create: `.github/ISSUE_TEMPLATE/feature_request.md`
- Create: `.github/pull_request_template.md`
- Create: `.github/workflows/test.yml`
- Modify: `tests/community-profile.test.js`

**Interfaces:**
- Consumes repository health file test helper from Task 1.
- Produces GitHub issue templates with `name` and `about` frontmatter keys.

- [ ] **Step 1: Write the failing test**

Add to `tests/community-profile.test.js`:

```js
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/community-profile.test.js`

Expected: FAIL because `.github` templates and workflow do not exist yet.

- [ ] **Step 3: Write minimal implementation**

Create concise templates and a Node 24 GitHub Actions workflow that checks out the repo and runs `npm test`.

- [ ] **Step 4: Run full verification**

Run: `npm.cmd test`

Expected: PASS with the new community-profile test included.

- [ ] **Step 5: Commit**

```bash
git add .github tests/community-profile.test.js
git commit -m "ci: add github community templates"
```

---

## Self Review

- Spec coverage: README, license, contribution, code of conduct, security, issue templates, PR template, CI, and ten Divan decisions are covered.
- Completeness scan: no unresolved gaps.
- Scope check: no publish, push, account, backend, telemetry, payment, or secret work is included.
