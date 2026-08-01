# Seda Su GitHub Community Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Finish the local GitHub community gift package with clearer package metadata and a first-release checklist.

**Architecture:** Keep app runtime unchanged. Add test coverage in `tests/community-profile.test.js`, update `package.json`, and add `docs/GITHUB_RELEASE_CHECKLIST.md`.

**Tech Stack:** Vanilla HTML/CSS/JS, Node `node:test`, GitHub community files.

## Global Constraints

- Scope stays local and reversible.
- No external writes or publication steps are included.
- Do not add npm publishing config, package registry automation, secrets, or tokens.
- Do not push to GitHub or create a remote repository in this pass.

---

## File Structure

- `package.json`: Community-facing metadata and scripts.
- `docs/GITHUB_RELEASE_CHECKLIST.md`: Maintainer checklist for the first public GitHub release.
- `tests/community-profile.test.js`: Guards package metadata and checklist content.

---

### Task 1: Metadata And Release Checklist

**Files:**
- Modify: `package.json`
- Create: `docs/GITHUB_RELEASE_CHECKLIST.md`
- Modify: `tests/community-profile.test.js`

**Interfaces:**
- Produces package metadata with `name`, `description`, `license`, `keywords`, `scripts.test`, and `scripts.smoke`.
- Produces release checklist text containing `GitHub`, `Topics`, `Vulnerability reporting`, and `Branch protection`.

- [ ] **Step 1: Write the failing test**

```js
test("package metadata is ready for a public GitHub repository", () => {
  const pkg = JSON.parse(read("package.json"));

  assert.equal(pkg.name, "seda-su");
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/community-profile.test.js`

Expected: FAIL because `package.json` still uses `su-fermani` and the checklist does not exist.

- [ ] **Step 3: Write minimal implementation**

Update `package.json` with:

```json
{
  "name": "seda-su",
  "version": "1.0.0",
  "description": "A local-first water reminder and friendly challenge web app.",
  "license": "MIT",
  "keywords": [
    "water-reminder",
    "hydration",
    "local-first",
    "mobile-web",
    "turkish"
  ],
  "type": "module",
  "scripts": {
    "test": "node --test",
    "smoke": "node tests/browser-smoke.cjs"
  }
}
```

Create `docs/GITHUB_RELEASE_CHECKLIST.md` with checklist sections for repository basics, community profile, safety, and first publish.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/community-profile.test.js`

Expected: PASS for all community-profile tests.

- [ ] **Step 5: Run full verification**

Run: `npm.cmd test`

Expected: PASS for all Node tests.

- [ ] **Step 6: Commit**

```bash
git add package.json docs/GITHUB_RELEASE_CHECKLIST.md tests/community-profile.test.js
git commit -m "docs: polish github community package"
```

---

## Self Review

- Spec coverage: package metadata, checklist, and tests are covered.
- Placeholder scan: no unresolved placeholders.
- Scope check: no remote, push, deployment, npm publish, tokens, or secrets.
