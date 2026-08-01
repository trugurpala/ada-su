# Seda Su Divan Iteration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build ten visible Divan decision improvements into Seda Su, centered on a local friend challenge, Istanbul-tuned motivation, and shareable race context.

**Architecture:** Keep the app static and serverless. Add derived motivation helpers to `motivation-state.js`, render them from `app.js`, and extend `share-card.js` without changing persisted hydration state shape.

**Tech Stack:** Vanilla HTML, CSS, JavaScript ES modules, Node `node:test`, Playwright browser smoke.

## Global Constraints

- Keep the app serverless, mobile-first, and focused on Seda's daily water habit in Istanbul.
- Social features remain share-card and local challenge mechanics only; no accounts, external writes, live leaderboard, or deployment.
- The existing iPhone-inspired sage, white, lavender, and mist-blue visual identity stays, but the social surface becomes more useful and lively.
- Copy avoids Ottoman terms and stays current, warm, and direct.
- Preserve accessibility, reduced-motion support, local storage resilience, and existing tests.

---

## File Structure

- `motivation-state.js`: Owns score, messages, badges, friend race helpers, daily insight, and weekly rhythm.
- `app.js`: Reads derived motivation data, renders new UI regions, and passes race data to sharing.
- `index.html`: Adds semantic containers for insight, friend race, closest rival, and weekly rhythm.
- `styles.css`: Styles new regions using the existing token system and responsive constraints.
- `share-card.js`: Adds optional rival context to share text and PNG card.
- `tests/motivation-state.test.js`: Covers new pure motivation helpers.
- `tests/share-card.test.js`: Covers new challenge share text.
- `tests/ui-copy.test.js`: Guards modern Seda/Istanbul copy and no Ottoman wording.
- `tests/browser-smoke.cjs`: Verifies the new widgets render on mobile and no horizontal overflow appears.
- `README.md`: Documents the friend challenge as local, simulated race context.

---

### Task 1: Motivation Helpers

**Files:**
- Modify: `motivation-state.js`
- Test: `tests/motivation-state.test.js`

**Interfaces:**
- Consumes: `getScore(glasses, goal)`, `calculateStreak(history, now, goal)`
- Produces:
  - `FRIEND_RIVALS: readonly array<{ id: string, name: string, cityNote: string, glasses: number }>`
  - `getFriendRace(glasses: number, goal?: number): array<{ id: string, name: string, cityNote: string, glasses: number, score: number, isSeda: boolean }>`
  - `getClosestRival(glasses: number, goal?: number): { name: string, glasses: number, cupsToPass: number } | null`
  - `getDailyInsight(glasses: number, goal?: number, now?: Date): string`
  - `getWeeklyRhythm(history: object, now?: Date, goal?: number, todayGlasses?: number): array<{ key: string, label: string, glasses: number, reached: boolean, isToday: boolean }>`

- [ ] **Step 1: Write the failing tests**

```js
test("arkadaş yarışı Seda'yı ve geçilecek en yakın kişiyi üretir", () => {
  const race = getFriendRace(5, 8);

  assert.equal(race[0].name, "Ece");
  assert.equal(race.some((entry) => entry.name === "Seda" && entry.glasses === 5), true);
  assert.deepEqual(getClosestRival(5, 8), { name: "Ece", glasses: 6, cupsToPass: 2 });
  assert.equal(getClosestRival(8, 8), null);
});

test("günlük içgörü İstanbul saatine ve ilerlemeye göre değişir", () => {
  assert.match(getDailyInsight(0, 8, new Date("2026-08-01T09:00:00+03:00")), /İstanbul sabahı/u);
  assert.match(getDailyInsight(3, 8, new Date("2026-08-01T15:00:00+03:00")), /öğleden sonra/u);
  assert.match(getDailyInsight(8, 8, new Date("2026-08-01T21:00:00+03:00")), /tamam/u);
});

test("haftalık ritim son yedi günü bugünün değeriyle döndürür", () => {
  const history = { "2026-07-30": 8, "2026-07-31": 4 };
  const rhythm = getWeeklyRhythm(history, new Date("2026-08-01T12:00:00+03:00"), 8, 6);

  assert.equal(rhythm.length, 7);
  assert.deepEqual(rhythm.at(-1), {
    key: "2026-08-01",
    label: "Bugün",
    glasses: 6,
    reached: false,
    isToday: true,
  });
  assert.equal(rhythm.find((day) => day.key === "2026-07-30").reached, true);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/motivation-state.test.js`

Expected: FAIL with missing export errors for `getFriendRace`, `getClosestRival`, `getDailyInsight`, and `getWeeklyRhythm`.

- [ ] **Step 3: Write minimal implementation**

Add the exported helpers to `motivation-state.js` near the existing message and streak helpers. Use fixed local rivals: Ece 6, Mina 4, Duru 2. Sort race rows by glasses descending, then put Seda among them by her current glasses.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/motivation-state.test.js`

Expected: PASS with all motivation-state tests green.

- [ ] **Step 5: Commit**

```bash
git add motivation-state.js tests/motivation-state.test.js
git commit -m "feat: add divan motivation helpers"
```

---

### Task 2: Challenge UI

**Files:**
- Modify: `index.html`
- Modify: `app.js`
- Modify: `styles.css`
- Test: `tests/ui-copy.test.js`
- Test: `tests/browser-smoke.cjs`

**Interfaces:**
- Consumes: `getFriendRace`, `getClosestRival`, `getDailyInsight`, `getWeeklyRhythm`
- Produces DOM regions:
  - `#daily-insight`
  - `#race-list`
  - `#closest-rival`
  - `#weekly-rhythm`

- [ ] **Step 1: Write the failing tests**

Add UI-copy assertions for `23 yaşında, İstanbul temposunda`, `Yakın hedef`, `Arkadaş ritmi`, and `Haftalık ritim`.

In browser smoke, after page load, assert:

```js
if (!await page.locator("#daily-insight").innerText().then((text) => text.includes("İstanbul"))) throw new Error("Günlük içgörü görünmedi");
if (await page.locator("#race-list .race-row").count() < 4) throw new Error("Arkadaş yarışı görünmedi");
if (!await page.locator("#closest-rival").innerText().then((text) => text.includes("Yakın hedef"))) throw new Error("Yakın hedef görünmedi");
if (await page.locator("#weekly-rhythm .rhythm-day").count() !== 7) throw new Error("Haftalık ritim eksik");
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `node --test tests/ui-copy.test.js && node tests/browser-smoke.cjs`

Expected: FAIL because the new DOM nodes and visible strings do not exist.

- [ ] **Step 3: Write minimal implementation**

Add semantic HTML containers. Import the new helpers in `app.js`, render friend race bars, closest rival text, daily insight, and weekly rhythm. Add CSS with stable dimensions, no nested cards, no new dependency, and no horizontal overflow.

- [ ] **Step 4: Run tests to verify they pass**

Run: `node --test tests/ui-copy.test.js && node tests/browser-smoke.cjs`

Expected: PASS with mobile screenshot refreshed at `su-fermani-mobile.png`.

- [ ] **Step 5: Commit**

```bash
git add index.html app.js styles.css tests/ui-copy.test.js tests/browser-smoke.cjs su-fermani-mobile.png
git commit -m "feat: add divan challenge interface"
```

If `su-fermani-mobile.png` is ignored, leave it unstaged and commit the tracked files only.

---

### Task 3: Share Card Context And Docs

**Files:**
- Modify: `share-card.js`
- Modify: `app.js`
- Modify: `tests/share-card.test.js`
- Modify: `README.md`

**Interfaces:**
- Consumes: `getClosestRival(glasses, goal)`
- Produces optional share data fields: `rivalName?: string`, `cupsToPass?: number`

- [ ] **Step 1: Write the failing test**

```js
test("paylaşım metni yakın hedefi de içerir", () => {
  const text = buildShareText({
    glasses: 5,
    goal: 8,
    score: 50,
    streak: 1,
    rivalName: "Ece",
    cupsToPass: 2,
  });

  assert.match(text, /Yakın hedef: Ece/u);
  assert.match(text, /2 bardak/u);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/share-card.test.js`

Expected: FAIL because `buildShareText` ignores rival context.

- [ ] **Step 3: Write minimal implementation**

Add the optional rival line to `buildShareText`, draw it on the PNG card when present, pass closest rival data from `app.js`, and update README with the local friend race limitation.

- [ ] **Step 4: Run full verification**

Run: `npm.cmd test && node tests/browser-smoke.cjs`

Expected: PASS for all Node tests and browser smoke.

- [ ] **Step 5: Commit**

```bash
git add share-card.js app.js tests/share-card.test.js README.md
git commit -m "feat: add rival context to share cards"
```

---

## Self Review

- Spec coverage: all ten Divan decisions are covered by Task 1 helpers, Task 2 UI, or Task 3 sharing/docs.
- Placeholder scan: no unresolved placeholders.
- Type consistency: helper names and optional share fields match across tasks.
- Scope check: no backend, deployment, account, push, or dependency work is included.
