import test from "node:test";
import assert from "node:assert/strict";

import {
  BADGES,
  calculateStreak,
  createMotivationState,
  getDailyMessage,
  getScore,
  recordProgress,
} from "../motivation-state.js";

const date = (day) => new Date(`2026-08-${String(day).padStart(2, "0")}T12:00:00+03:00`);

test("motivasyon durumu güvenli boş değerle başlar", () => {
  assert.deepEqual(createMotivationState(), {
    history: {},
    unlockedBadges: [],
    sharedCount: 0,
  });
  assert.deepEqual(createMotivationState({ history: [], unlockedBadges: "x", sharedCount: -2 }), {
    history: {},
    unlockedBadges: [],
    sharedCount: 0,
  });
});

test("puan bardak başına 10 artar ve hedefte 100 olur", () => {
  assert.equal(getScore(0, 8), 0);
  assert.equal(getScore(6, 8), 60);
  assert.equal(getScore(8, 8), 100);
  assert.equal(getScore(10, 8), 100);
});

test("günlük mesaj ilerlemeye göre değişir", () => {
  assert.equal(getDailyMessage(0, 8), "Bugünün ilk bardağı senden.");
  assert.equal(getDailyMessage(2, 8), "Güzel başlangıç. Ritmi koru.");
  assert.equal(getDailyMessage(5, 8), "Yarıyı geçtin. Hedef yakın.");
  assert.equal(getDailyMessage(8, 8), "Bugünün hedefi tamam. Harikasın!");
});

test("aynı gün yalnızca en yüksek bardak değerini saklar", () => {
  let result = recordProgress(createMotivationState(), { glasses: 5, goal: 8 }, date(1));
  result = recordProgress(result.state, { glasses: 3, goal: 8 }, date(1));

  assert.equal(result.state.history["2026-08-01"], 5);
  assert.equal(result.targetReached, false);
});

test("ilk, yarı yol ve hedef rozetlerini eşiklerde açar", () => {
  let result = recordProgress(createMotivationState(), { glasses: 1, goal: 8 }, date(1));
  assert.deepEqual(result.newBadges, ["first-drop"]);
  result = recordProgress(result.state, { glasses: 4, goal: 8 }, date(1));
  assert.deepEqual(result.newBadges, ["halfway"]);
  result = recordProgress(result.state, { glasses: 8, goal: 8 }, date(1));
  assert.deepEqual(result.newBadges, ["daily-goal"]);
  assert.equal(result.targetReached, true);
  assert.equal(BADGES.length, 4);
});

test("üç tamamlanmış ardışık gün seri rozeti açar", () => {
  let state = createMotivationState();
  state = recordProgress(state, { glasses: 8, goal: 8 }, date(1)).state;
  state = recordProgress(state, { glasses: 8, goal: 8 }, date(2)).state;
  const result = recordProgress(state, { glasses: 8, goal: 8 }, date(3));

  assert.equal(calculateStreak(result.state.history, date(3), 8), 3);
  assert.ok(result.newBadges.includes("three-days"));
});

test("bugün tamamlanmadıysa seri dünden devam eder", () => {
  const history = { "2026-08-01": 8, "2026-08-02": 8, "2026-08-03": 2 };
  assert.equal(calculateStreak(history, date(3), 8), 2);
});

test("geçmiş en yeni 31 günle sınırlanır", () => {
  let state = createMotivationState();
  const start = new Date("2026-01-01T12:00:00+03:00");
  for (let index = 0; index < 35; index += 1) {
    const current = new Date(start);
    current.setDate(start.getDate() + index);
    state = recordProgress(state, { glasses: 1, goal: 8 }, current).state;
  }

  assert.equal(Object.keys(state.history).length, 31);
  assert.equal(state.history["2026-01-01"], undefined);
});
