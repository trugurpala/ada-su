# Ada Su Identity Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rename the app and public repository package from Seda Su to Ada Su, without guessing Ada's age or changing the local-first app behavior.

**Architecture:** Keep the static app and modules intact. Update guarded copy, metadata, share-card text, local race naming, and public README/community files; preserve the old hydration storage key to avoid deleting existing progress.

**Tech Stack:** Vanilla HTML/CSS/JS, Node `node:test`, Markdown, GitHub Actions YAML.

## Global Constraints

- The daughter's name is Ada.
- Her age was not provided, so the app must not show "23 years old" or any guessed age.
- This pass is local and reversible; it does not publish, push, deploy, or create a remote repository.
- Historical Divan process notes can stay under `docs/superpowers`, but the public README should use plain project language.

---

## File Structure

- `index.html`: Visible app title, greeting, meta description, and context line.
- `motivation-state.js`: Local race participant identity.
- `share-card.js`: Share text, title, and downloaded PNG name.
- `app.js`: Motivation storage key and rendered class flag names.
- `styles.css`: Race row class selector rename.
- `README.md`: Public project copy and project principles.
- `package.json`: Public metadata name.
- Community files and GitHub templates: Ada Su wording.
- Tests: Update expected identity and public-copy rules.

---

### Task 1: Ada Identity Tests

**Files:**
- Modify: `tests/ui-copy.test.js`
- Modify: `tests/motivation-state.test.js`
- Modify: `tests/share-card.test.js`
- Modify: `tests/community-profile.test.js`
- Modify: `tests/browser-smoke.cjs`

**Interfaces:**
- Produces tests that require Ada Su, reject Seda and 23-year-old copy in public surfaces, and require plain README principles.

- [ ] **Step 1: Write failing tests**

Update tests so they assert:

```js
assert.match(html, /<title>Ada Su<\/title>/u);
assert.doesNotMatch(visibleCopy, /Seda Su|Günaydın Seda|23 yaşında|Divan karar günlüğü|ADOPT|ADAPT|REFERENCE|REJECT/u);
assert.match(visibleCopy, /Ada için sakin su hatırlatıcısı/u);
assert.match(visibleCopy, /Proje ilkeleri/u);
```

Update motivation/share/browser/community tests to expect Ada, `ada-su`, and `ada-su-meydan-okuma.png`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd test`

Expected: FAIL because current app and README still say Seda Su and Divan decision log.

- [ ] **Step 3: Commit tests only if desired**

Skip a separate test commit; commit tests with implementation after the green run.

---

### Task 2: Ada Identity Implementation

**Files:**
- Modify: `index.html`
- Modify: `app.js`
- Modify: `motivation-state.js`
- Modify: `share-card.js`
- Modify: `styles.css`
- Modify: `README.md`
- Modify: `package.json`
- Modify: `CONTRIBUTING.md`
- Modify: `CODE_OF_CONDUCT.md`
- Modify: `LICENSE`
- Modify: `docs/GITHUB_RELEASE_CHECKLIST.md`
- Modify: `.github/pull_request_template.md`
- Modify: `.github/ISSUE_TEMPLATE/bug_report.md`
- Modify: `.github/ISSUE_TEMPLATE/feature_request.md`
- Modify: tests from Task 1

**Interfaces:**
- Produces visible Ada Su identity.
- Preserves `su-fermani-state-v1` hydration key.
- Produces new motivation storage key `ada-su-motivation-v1`.

- [ ] **Step 1: Write minimal implementation**

Replace public Seda references with Ada. Remove "23 yaşında" visible copy. Rename package to `ada-su`. Replace public README Divan decision log with:

```md
## Proje ilkeleri

- Local-first: veriler tarayıcıda kalır.
- Sade: hesap, reklam, takip ve sunucu yok.
- Dürüst: hatırlatmalar yalnız sayfa açıkken çalışır.
- Katkıya açık: küçük, testli ve anlaşılır değişiklikler tercih edilir.
```

- [ ] **Step 2: Run focused tests**

Run: `node --test tests/ui-copy.test.js tests/motivation-state.test.js tests/share-card.test.js tests/community-profile.test.js`

Expected: PASS.

- [ ] **Step 3: Run full tests**

Run: `npm.cmd test`

Expected: PASS.

- [ ] **Step 4: Run browser smoke**

Run with existing local server:

```powershell
$env:BASE_URL='http://127.0.0.1:4173'
$env:NODE_PATH='C:\Users\User\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules'
npm.cmd run smoke
```

Expected: PASS.

- [ ] **Step 5: Search public surfaces**

Run:

```powershell
rg -n "Seda|23 yaş|Divan karar|ADOPT|ADAPT|REFERENCE|REJECT" index.html app.js motivation-state.js share-card.js README.md CONTRIBUTING.md CODE_OF_CONDUCT.md SECURITY.md LICENSE package.json .github docs\GITHUB_RELEASE_CHECKLIST.md tests
```

Expected: no matches except old storage key if included in the wider search.

- [ ] **Step 6: Commit**

```bash
git add index.html app.js motivation-state.js share-card.js styles.css README.md package.json CONTRIBUTING.md CODE_OF_CONDUCT.md LICENSE docs/GITHUB_RELEASE_CHECKLIST.md .github tests
git commit -m "feat: rename app to Ada Su"
```

---

## Self Review

- Spec coverage: Ada identity, no guessed age, README plain-language cleanup, metadata, share card, tests, and smoke are covered.
- Placeholder scan: no unresolved placeholders.
- Scope check: no external publish, push, deployment, account, secret, or backend work.
