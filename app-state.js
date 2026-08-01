export const ALLOWED_INTERVALS = Object.freeze([15, 30, 45, 60]);

export const DEFAULT_STATE = Object.freeze({
  date: "",
  glasses: 0,
  goal: 8,
  intervalMinutes: 30,
  reminderEnabled: false,
  nextReminderAt: null,
});

export function todayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function freshState(now) {
  return { ...DEFAULT_STATE, date: todayKey(now) };
}

function isValidState(raw) {
  return raw
    && typeof raw.date === "string"
    && Number.isInteger(raw.glasses)
    && raw.glasses >= 0
    && raw.goal === 8
    && ALLOWED_INTERVALS.includes(raw.intervalMinutes)
    && typeof raw.reminderEnabled === "boolean"
    && (raw.nextReminderAt === null || Number.isFinite(raw.nextReminderAt));
}

export function createState(raw, now = new Date()) {
  if (!isValidState(raw)) return freshState(now);
  return rolloverDay({ ...raw }, now);
}

export function addGlass(state) {
  return { ...state, glasses: state.glasses + 1 };
}

export function removeGlass(state) {
  return { ...state, glasses: Math.max(0, state.glasses - 1) };
}

export function setIntervalMinutes(state, minutes) {
  if (!ALLOWED_INTERVALS.includes(minutes)) return { ...state };
  return { ...state, intervalMinutes: minutes };
}

export function toggleReminder(state, now = new Date()) {
  if (state.reminderEnabled) {
    return { ...state, reminderEnabled: false, nextReminderAt: null };
  }

  return {
    ...state,
    reminderEnabled: true,
    nextReminderAt: now.getTime() + state.intervalMinutes * 60_000,
  };
}

export function rolloverDay(state, now = new Date()) {
  const date = todayKey(now);
  if (state.date === date) {
    if (state.reminderEnabled && state.nextReminderAt <= now.getTime()) {
      return {
        ...state,
        nextReminderAt: now.getTime() + state.intervalMinutes * 60_000,
      };
    }
    return { ...state };
  }

  return {
    ...state,
    date,
    glasses: 0,
    nextReminderAt: state.reminderEnabled
      ? now.getTime() + state.intervalMinutes * 60_000
      : null,
  };
}
