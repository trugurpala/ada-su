import {
  addGlass,
  createState,
  removeGlass,
  rolloverDay,
  setIntervalMinutes,
  toggleReminder,
} from "./app-state.js";

const STORAGE_KEY = "su-fermani-state-v1";
const $ = (selector) => document.querySelector(selector);
const elements = {
  addGlass: $("#add-glass"),
  closeDecree: $("#close-decree"),
  count: $("#glass-count"),
  dateStamp: $("#date-stamp"),
  decree: $("#decree"),
  decreeDrank: $("#decree-drank"),
  fill: $("#progress-fill"),
  intervalInputs: [...document.querySelectorAll('[name="interval"]')],
  nextReminder: $("#next-reminder"),
  progressLabel: $("#progress-label"),
  reminderToggle: $("#reminder-toggle"),
  switchLabel: $(".switch-label"),
  toast: $("#toast"),
  undoGlass: $("#undo-glass"),
};

let state = createState(loadSavedState());
let reminderTimer = null;
let toastTimer = null;
let audioContext = null;

function loadSavedState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return undefined;
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be unavailable in private browsing; the session still works.
  }
}

function formatDate(date = new Date()) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "short",
    weekday: "short",
  }).format(date);
}

function formatCountdown(milliseconds) {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function render(now = new Date()) {
  const progress = Math.min(100, (state.glasses / state.goal) * 100);
  elements.count.textContent = String(state.glasses);
  elements.fill.style.height = `${progress}%`;
  elements.progressLabel.textContent = state.glasses >= state.goal
    ? `Seda, günlük hedef tamam: ${state.glasses} bardak!`
    : `Seda bugün ${state.glasses} / ${state.goal} bardak içti`;
  elements.undoGlass.disabled = state.glasses === 0;
  elements.dateStamp.textContent = formatDate(now);
  elements.reminderToggle.checked = state.reminderEnabled;
  elements.switchLabel.textContent = state.reminderEnabled ? "Açık" : "Kapalı";

  for (const input of elements.intervalInputs) {
    input.checked = Number(input.value) === state.intervalMinutes;
  }

  elements.nextReminder.textContent = state.reminderEnabled && state.nextReminderAt
    ? `Şehrin nöbetçisi ${formatCountdown(state.nextReminderAt - now.getTime())} sonra seslenecek.`
    : "Şehrin nöbetçisi şu an istirahatte.";
}

function commit(nextState, message) {
  state = nextState;
  persist();
  render();
  scheduleReminder();
  if (message) showToast(message);
}

function resetReminderClock(nextState, now = new Date()) {
  if (!nextState.reminderEnabled) return nextState;
  return toggleReminder(toggleReminder(nextState, now), now);
}

function scheduleReminder() {
  window.clearTimeout(reminderTimer);
  reminderTimer = null;
  if (!state.reminderEnabled || !state.nextReminderAt) return;

  const wait = Math.max(0, state.nextReminderAt - Date.now());
  reminderTimer = window.setTimeout(issueDecree, Math.min(wait, 2_147_483_647));
}

function issueDecree() {
  elements.decree.hidden = false;
  elements.decreeDrank.focus();
  playReminderSound();
  navigator.vibrate?.([120, 80, 120]);
  commit(resetReminderClock(state));
}

function closeDecree() {
  elements.decree.hidden = true;
  elements.addGlass.focus();
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  toastTimer = window.setTimeout(() => elements.toast.classList.remove("show"), 2200);
}

function prepareAudio() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  audioContext ??= new AudioContext();
  if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
}

function playReminderSound() {
  if (!audioContext || audioContext.state !== "running") return;

  const start = audioContext.currentTime;
  for (const [offset, frequency] of [[0, 523.25], [.18, 659.25]]) {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(.0001, start + offset);
    gain.gain.exponentialRampToValueAtTime(.12, start + offset + .025);
    gain.gain.exponentialRampToValueAtTime(.0001, start + offset + .28);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(start + offset);
    oscillator.stop(start + offset + .3);
  }
}

function recordGlass(fromDecree = false) {
  const next = resetReminderClock(addGlass(state));
  commit(next, state.glasses + 1 >= state.goal ? "23'lük enerji tamam: Günlük hedef bitti!" : "İstanbul temposuna bir bardaklık mola eklendi.");
  if (fromDecree) closeDecree();
}

elements.addGlass.addEventListener("click", () => recordGlass());
elements.decreeDrank.addEventListener("click", () => recordGlass(true));
elements.closeDecree.addEventListener("click", closeDecree);
elements.decree.addEventListener("click", (event) => {
  if (event.target === elements.decree) closeDecree();
});

elements.undoGlass.addEventListener("click", () => {
  commit(removeGlass(state), "Son bardak geri alındı.");
});

elements.reminderToggle.addEventListener("change", () => {
  prepareAudio();
  const enabling = !state.reminderEnabled;
  commit(toggleReminder(state), enabling ? "Şehrin nöbetçisi göreve başladı." : "Şehrin nöbetçisi istirahate çekildi.");
});

for (const input of elements.intervalInputs) {
  input.addEventListener("change", () => {
    const next = resetReminderClock(setIntervalMinutes(state, Number(input.value)));
    commit(next, `Ferman aralığı ${input.value} dakika oldu.`);
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !elements.decree.hidden) closeDecree();
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  commit(rolloverDay(state));
});

window.setInterval(() => {
  const rolled = rolloverDay(state);
  if (rolled.date !== state.date || rolled.nextReminderAt !== state.nextReminderAt) {
    commit(rolled);
  } else {
    render();
  }
}, 1000);

persist();
render();
scheduleReminder();
