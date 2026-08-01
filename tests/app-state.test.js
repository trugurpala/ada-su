import test from "node:test";
import assert from "node:assert/strict";

import {
  DEFAULT_STATE,
  addGlass,
  createState,
  removeGlass,
  rolloverDay,
  setIntervalMinutes,
  todayKey,
  toggleReminder,
} from "../app-state.js";

const morning = new Date("2026-08-01T09:00:00+03:00");

test("todayKey yerel tarihi YYYY-MM-DD olarak üretir", () => {
  assert.equal(todayKey(morning), "2026-08-01");
});

test("varsayılan durum sekiz bardaklık boş hedefle başlar", () => {
  const state = createState(undefined, morning);

  assert.deepEqual(state, {
    ...DEFAULT_STATE,
    date: "2026-08-01",
  });
  assert.equal(state.goal, 8);
});

test("bozuk kayıt güvenli değerlere döner", () => {
  const state = createState({
    date: 7,
    glasses: -4,
    goal: "sekiz",
    intervalMinutes: 13,
    reminderEnabled: "evet",
    nextReminderAt: "sonra",
  }, morning);

  assert.deepEqual(state, {
    ...DEFAULT_STATE,
    date: "2026-08-01",
  });
});

test("bardak sayısı artar ve sıfırın altına düşmez", () => {
  const state = createState(undefined, morning);

  assert.equal(addGlass(state).glasses, 1);
  assert.equal(removeGlass(state).glasses, 0);
});

test("yalnızca izin verilen hatırlatma aralıklarını kabul eder", () => {
  const state = createState(undefined, morning);

  assert.equal(setIntervalMinutes(state, 45).intervalMinutes, 45);
  assert.equal(setIntervalMinutes(state, 12).intervalMinutes, 30);
});

test("hatırlatmayı açmak sıradaki zamanı seçilen aralığa kurar", () => {
  const state = setIntervalMinutes(createState(undefined, morning), 15);
  const enabled = toggleReminder(state, morning);

  assert.equal(enabled.reminderEnabled, true);
  assert.equal(enabled.nextReminderAt, morning.getTime() + 15 * 60_000);
  assert.deepEqual(toggleReminder(enabled, morning), {
    ...enabled,
    reminderEnabled: false,
    nextReminderAt: null,
  });
});

test("yeni günde bardaklar sıfırlanır ve etkin hatırlatma yeniden kurulur", () => {
  const old = {
    ...createState(undefined, morning),
    glasses: 5,
    reminderEnabled: true,
    nextReminderAt: morning.getTime() + 30 * 60_000,
  };
  const nextMorning = new Date("2026-08-02T08:00:00+03:00");
  const state = rolloverDay(old, nextMorning);

  assert.equal(state.date, "2026-08-02");
  assert.equal(state.glasses, 0);
  assert.equal(state.nextReminderAt, nextMorning.getTime() + 30 * 60_000);
});

test("geçmiş hatırlatma zamanı sekme geri geldiğinde ileri taşınır", () => {
  const state = {
    ...createState(undefined, morning),
    intervalMinutes: 15,
    reminderEnabled: true,
    nextReminderAt: morning.getTime() - 1,
  };

  const normalized = rolloverDay(state, morning);

  assert.equal(normalized.nextReminderAt, morning.getTime() + 15 * 60_000);
});
