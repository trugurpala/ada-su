import {
  addGlass,
  createState,
  removeGlass,
  rolloverDay,
  setIntervalMinutes,
  toggleReminder,
} from "./app-state.js";
import {
  BADGES,
  calculateStreak,
  createMotivationState,
  getNextMilestone,
  getDailyInsight,
  getDailyMessage,
  getPersonalMilestones,
  getScore,
  getWeeklyRhythm,
  recordProgress,
} from "./motivation-state.js";
import { shareOrDownload } from "./share-card.js";

const STORAGE_KEY = "su-fermani-state-v1";
const MOTIVATION_STORAGE_KEY = "ada-su-motivation-v1";

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Offline enhancement is optional; the app remains usable online.
    });
  }, { once: true });
}
const $ = (selector) => document.querySelector(selector);
const elements = {
  addGlass: $("#add-glass"),
  badgeList: $("#badge-list"),
  celebration: $("#celebration"),
  challengeShare: $("#challenge-share"),
  closeDecree: $("#close-decree"),
  count: $("#glass-count"),
  dateStamp: $("#date-stamp"),
  dailyInsight: $("#daily-insight"),
  dailyScore: $("#daily-score"),
  decree: $("#decree"),
  decreeDrank: $("#decree-drank"),
  fill: $("#progress-fill"),
  intervalInputs: [...document.querySelectorAll('[name="interval"]')],
  motivationMessage: $("#motivation-message"),
  nextReminder: $("#next-reminder"),
  progressLabel: $("#progress-label"),
  reminderToggle: $("#reminder-toggle"),
  raceList: $("#race-list"),
  closestRival: $("#closest-rival"),
  shareStatus: $("#share-status"),
  streakCount: $("#streak-count"),
  switchLabel: $(".switch-label"),
  toast: $("#toast"),
  undoGlass: $("#undo-glass"),
  weeklyRhythm: $("#weekly-rhythm"),
};

let state = createState(loadSavedState());
let motivationState = createMotivationState(loadMotivationState());
let reminderTimer = null;
let toastTimer = null;
let celebrationTimer = null;
let audioContext = null;

function loadSavedState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return undefined;
  }
}

function loadMotivationState() {
  try {
    return JSON.parse(localStorage.getItem(MOTIVATION_STORAGE_KEY));
  } catch {
    return undefined;
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(MOTIVATION_STORAGE_KEY, JSON.stringify(motivationState));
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

function renderPersonalRhythm(rhythm) {
  elements.raceList.replaceChildren(...rhythm.map((entry) => {
    const row = document.createElement("div");
    row.className = `race-row${entry.isAda ? " is-ada" : ""}`;
    row.style.setProperty("--race-progress", `${entry.score}%`);
    row.setAttribute("aria-label", `${entry.name}: ${entry.glasses} bardak, ${entry.score} puan`);
    row.innerHTML = `
      <span class="race-name">${entry.name}<small>${entry.cityNote ?? `${entry.targetGlasses} bardak hedefi`}</small></span>
      <span class="race-bar" aria-hidden="true"><span></span></span>
      <strong>${entry.glasses}</strong>
    `;
    return row;
  }));
}

function renderNextMilestone(milestone) {
  elements.closestRival.textContent = milestone
    ? `Sıradaki hedef: ${milestone.name}. ${milestone.cupsRemaining} bardak daha.`
    : "Sıradaki hedef tamamlandı. Bugünkü ritmin harika.";
}

function renderWeeklyRhythm(days) {
  elements.weeklyRhythm.replaceChildren(...days.map((day) => {
    const item = document.createElement("div");
    item.className = `rhythm-day${day.reached ? " is-reached" : ""}${day.isToday ? " is-today" : ""}`;
    item.setAttribute("aria-label", `${day.label}: ${day.glasses} bardak`);
    item.innerHTML = `
      <span class="rhythm-fill" style="height: ${Math.min(100, day.glasses * 12.5)}%"></span>
      <small>${day.label}</small>
    `;
    return item;
  }));
}

function render(now = new Date()) {
  const progress = Math.min(100, (state.glasses / state.goal) * 100);
  elements.count.textContent = String(state.glasses);
  elements.fill.style.height = `${progress}%`;
  elements.progressLabel.textContent = state.glasses >= state.goal
    ? `Günlük hedef tamamlandı: ${state.glasses} bardak!`
    : `Bugün ${state.glasses} / ${state.goal} bardak`;
  elements.motivationMessage.textContent = getDailyMessage(state.glasses, state.goal);
  elements.dailyInsight.textContent = getDailyInsight(state.glasses, state.goal, now);
  elements.dailyScore.textContent = String(getScore(state.glasses, state.goal));
  elements.streakCount.textContent = `${calculateStreak(motivationState.history, now, state.goal)} günlük seri`;
  renderPersonalRhythm(getPersonalMilestones(state.glasses, state.goal));
  renderNextMilestone(getNextMilestone(state.glasses, state.goal));
  renderWeeklyRhythm(getWeeklyRhythm(motivationState.history, now, state.goal, state.glasses));
  elements.badgeList.replaceChildren(...BADGES.map((badge) => {
    const unlocked = motivationState.unlockedBadges.includes(badge.id);
    const item = document.createElement("div");
    item.className = `badge${unlocked ? " is-unlocked" : ""}`;
    item.setAttribute("aria-label", `${badge.name}: ${unlocked ? "kazanıldı" : "kilitli"}. ${badge.description}`);
    item.innerHTML = `<span class="badge-icon" aria-hidden="true">${unlocked ? badge.icon : "🔒"}</span><strong>${badge.name}</strong><small>${unlocked ? "Kazanıldı" : badge.description}</small>`;
    return item;
  }));
  elements.undoGlass.disabled = state.glasses === 0;
  elements.dateStamp.textContent = formatDate(now);
  elements.reminderToggle.checked = state.reminderEnabled;
  elements.switchLabel.textContent = state.reminderEnabled ? "Açık" : "Kapalı";

  for (const input of elements.intervalInputs) {
    input.checked = Number(input.value) === state.intervalMinutes;
  }

  elements.nextReminder.textContent = state.reminderEnabled && state.nextReminderAt
    ? `Sonraki hatırlatma: ${formatCountdown(state.nextReminderAt - now.getTime())}`
    : "Hatırlatıcı kapalı.";
}

function syncMotivation(celebrate = false) {
  const result = recordProgress(motivationState, state);
  motivationState = result.state;
  if (!celebrate || (!result.newBadges.length && !result.targetReached)) return null;

  triggerCelebration();
  if (result.newBadges.length) {
    const names = result.newBadges
      .map((id) => BADGES.find((badge) => badge.id === id)?.name)
      .filter(Boolean)
      .join(", ");
    return `Yeni rozet: ${names}`;
  }
  return "Günlük hedef tamamlandı!";
}

function triggerCelebration() {
  window.clearTimeout(celebrationTimer);
  elements.celebration.classList.remove("is-active");
  requestAnimationFrame(() => elements.celebration.classList.add("is-active"));
  celebrationTimer = window.setTimeout(() => elements.celebration.classList.remove("is-active"), 1400);
}

function commit(nextState, message) {
  state = nextState;
  const celebrationMessage = syncMotivation(true);
  persist();
  render();
  scheduleReminder();
  if (celebrationMessage || message) showToast(celebrationMessage || message);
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
  commit(next, state.glasses + 1 >= state.goal ? "Günlük hedef tamamlandı!" : "Bir bardak eklendi.");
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
  commit(toggleReminder(state), enabling ? "Hatırlatıcı açık." : "Hatırlatıcı kapalı.");
});

for (const input of elements.intervalInputs) {
  input.addEventListener("change", () => {
    const next = resetReminderClock(setIntervalMinutes(state, Number(input.value)));
    commit(next, `Hatırlatma aralığı ${input.value} dakika oldu.`);
  });
}

elements.challengeShare.addEventListener("click", async () => {
  elements.challengeShare.disabled = true;
  elements.challengeShare.setAttribute("aria-busy", "true");
  elements.challengeShare.innerHTML = "<span aria-hidden=\"true\">•••</span> Kart hazırlanıyor…";
  elements.shareStatus.textContent = "Kart hazırlanıyor…";
  try {
    const streak = calculateStreak(motivationState.history, new Date(), state.goal);
    const milestone = getNextMilestone(state.glasses, state.goal);
    await shareOrDownload({
      glasses: state.glasses,
      goal: state.goal,
      score: getScore(state.glasses, state.goal),
      streak,
      milestoneName: milestone?.name,
      cupsRemaining: milestone?.cupsRemaining,
    });
    motivationState = { ...motivationState, sharedCount: motivationState.sharedCount + 1 };
    persist();
    elements.shareStatus.textContent = "Başarı kartın hazır.";
    showToast("Başarı kartın hazır.");
  } catch (error) {
    if (error?.name === "AbortError") {
      elements.shareStatus.textContent = "";
    } else {
      elements.shareStatus.textContent = "Kart oluşturulamadı. Tekrar dene.";
    }
  } finally {
    elements.challengeShare.disabled = false;
    elements.challengeShare.removeAttribute("aria-busy");
    elements.challengeShare.innerHTML = "<span aria-hidden=\"true\">↗</span> Başarı kartını paylaş";
  }
});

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

syncMotivation(false);
persist();
render();
scheduleReminder();
