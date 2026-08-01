export const BADGES = Object.freeze([
  { id: "first-drop", name: "İlk Yudum", icon: "💧", description: "İlk bardağını ekle" },
  { id: "halfway", name: "Yarı Yol", icon: "🌿", description: "4 bardağa ulaş" },
  { id: "daily-goal", name: "Gün Tamam", icon: "✨", description: "8 bardağı tamamla" },
  { id: "three-days", name: "Üç Gün", icon: "🔥", description: "3 günlük seri yap" },
]);

const BADGE_IDS = new Set(BADGES.map(({ id }) => id));
const EMPTY_STATE = Object.freeze({
  history: {},
  unlockedBadges: [],
  sharedCount: 0,
});

function todayKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function shiftDay(date, amount) {
  const shifted = new Date(date);
  shifted.setDate(shifted.getDate() + amount);
  return shifted;
}

export function createMotivationState(raw) {
  if (!raw
    || !raw.history
    || Array.isArray(raw.history)
    || typeof raw.history !== "object"
    || !Array.isArray(raw.unlockedBadges)
    || !Number.isInteger(raw.sharedCount)
    || raw.sharedCount < 0) {
    return { ...EMPTY_STATE, history: {}, unlockedBadges: [] };
  }

  const history = Object.fromEntries(
    Object.entries(raw.history).filter(([key, value]) => (
      /^\d{4}-\d{2}-\d{2}$/u.test(key)
      && Number.isInteger(value)
      && value >= 0
    )),
  );
  const unlockedBadges = [...new Set(raw.unlockedBadges.filter((id) => BADGE_IDS.has(id)))];
  return { history, unlockedBadges, sharedCount: raw.sharedCount };
}

export function getScore(glasses, goal = 8) {
  if (glasses >= goal) return 100;
  return Math.max(0, Math.min(100, glasses * 10));
}

export function getDailyMessage(glasses, goal = 8) {
  if (glasses <= 0) return "Bugünün ilk bardağı senden.";
  if (glasses < 4) return "Güzel başlangıç. Ritmi koru.";
  if (glasses < goal) return "Yarıyı geçtin. Hedef yakın.";
  return "Bugünün hedefi tamam. Harikasın!";
}

export function getPersonalMilestones(glasses, goal = 8) {
  const current = Math.max(0, Number.isFinite(glasses) ? glasses : 0);
  const target = Math.max(1, Number.isFinite(goal) ? goal : 8);
  const milestones = [
    { id: "first-drop", name: "İlk yudum", targetGlasses: 1 },
    { id: "halfway", name: "Yarı yol", targetGlasses: Math.min(4, target) },
    { id: "daily-goal", name: "Günlük hedef", targetGlasses: target },
  ];
  return [
    { id: "ada", name: "Ada", cityNote: "bugünkü ritim", glasses: current, score: getScore(current, target), isAda: true },
    ...milestones.filter((entry, index, all) => index === all.findIndex((item) => item.targetGlasses === entry.targetGlasses)).map((entry) => ({
      ...entry,
      glasses: entry.targetGlasses,
      score: getScore(entry.targetGlasses, target),
      reached: current >= entry.targetGlasses,
      isAda: false,
    })),
  ];
}

export function getNextMilestone(glasses, goal = 8) {
  const current = Math.max(0, Number.isFinite(glasses) ? glasses : 0);
  const target = Math.max(1, Number.isFinite(goal) ? goal : 8);
  const milestone = getPersonalMilestones(current, target)
    .find((entry) => !entry.isAda && entry.targetGlasses > current);
  return milestone ? {
    name: milestone.name,
    targetGlasses: milestone.targetGlasses,
    cupsRemaining: milestone.targetGlasses - current,
  } : null;
}

export function getDailyInsight(glasses, goal = 8, now = new Date()) {
  if (glasses >= goal) return "Hedef tamam; akşam İstanbul ritmi sana kaldı.";
  const hour = now.getHours();
  if (hour < 12) return "İstanbul sabahı için hafif bir başlangıç: ilk iki bardak ritmi kurar.";
  if (hour < 18) return "İstanbul'da öğleden sonra temposu geldi; çantana ya da masaya bir bardak daha yakışır.";
  return "İstanbul akşamına geçmeden küçük bir su molası iyi gelir.";
}

function rhythmLabel(date, isToday) {
  if (isToday) return "Bugün";
  return new Intl.DateTimeFormat("tr-TR", { weekday: "short" }).format(date);
}

export function getWeeklyRhythm(history, now = new Date(), goal = 8, todayGlasses = 0) {
  const safeHistory = history && !Array.isArray(history) && typeof history === "object" ? history : {};
  return Array.from({ length: 7 }, (_, index) => {
    const date = shiftDay(now, index - 6);
    const key = todayKey(date);
    const isToday = index === 6;
    const glasses = isToday ? Math.max(safeHistory[key] ?? 0, todayGlasses) : safeHistory[key] ?? 0;
    return {
      key,
      label: rhythmLabel(date, isToday),
      glasses,
      reached: glasses >= goal,
      isToday,
    };
  });
}

export function calculateStreak(history, now = new Date(), goal = 8) {
  let cursor = new Date(now);
  if ((history[todayKey(cursor)] ?? 0) < goal) cursor = shiftDay(cursor, -1);

  let streak = 0;
  while ((history[todayKey(cursor)] ?? 0) >= goal) {
    streak += 1;
    cursor = shiftDay(cursor, -1);
  }
  return streak;
}

function trimHistory(history) {
  return Object.fromEntries(
    Object.entries(history)
      .sort(([left], [right]) => right.localeCompare(left))
      .slice(0, 31),
  );
}

export function recordProgress(inputState, hydration, now = new Date()) {
  const state = createMotivationState(inputState);
  const key = todayKey(now);
  const previous = state.history[key] ?? 0;
  const glasses = Math.max(0, Number.isFinite(hydration.glasses) ? hydration.glasses : 0);
  const goal = Math.max(1, Number.isFinite(hydration.goal) ? hydration.goal : 8);
  const history = trimHistory({
    ...state.history,
    [key]: Math.max(previous, glasses),
  });
  const streak = calculateStreak(history, now, goal);
  const eligible = [];
  if (glasses >= 1) eligible.push("first-drop");
  if (glasses >= 4) eligible.push("halfway");
  if (glasses >= goal) eligible.push("daily-goal");
  if (streak >= 3) eligible.push("three-days");

  const newBadges = eligible.filter((id) => !state.unlockedBadges.includes(id));
  return {
    state: {
      history,
      unlockedBadges: [...state.unlockedBadges, ...newBadges],
      sharedCount: state.sharedCount,
    },
    newBadges,
    targetReached: previous < goal && glasses >= goal,
  };
}
