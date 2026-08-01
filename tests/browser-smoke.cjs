const { chromium } = require("playwright");
const path = require("node:path");

(async () => {
  const screenshot = path.resolve(__dirname, "..", "ada-su-mobile.png");
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.BROWSER_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  });
  const page = await browser.newPage({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));

  await page.goto(process.env.BASE_URL || "http://127.0.0.1:4173");
  await page.waitForLoadState("networkidle");
  if (!await page.evaluate(() => "serviceWorker" in navigator)) throw new Error("Service worker API yok");
  if (!await page.evaluate(async () => Boolean(await navigator.serviceWorker.getRegistration()))) throw new Error("PWA service worker kaydolmadı");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForLoadState("networkidle");

  if (await page.title() !== "Ada Su") throw new Error("Sayfa başlığı Ada Su değil");
  if (!await page.locator("#decree-title").innerText().then((text) => text.includes("Su zamanı"))) throw new Error("Güncel uyarı metni bulunamadı");
  if (!await page.locator("#daily-insight").innerText().then((text) => text.includes("İstanbul"))) throw new Error("Günlük içgörü görünmedi");
  if (await page.locator("#race-list .race-row").count() < 4) throw new Error("Kişisel hedef ritmi görünmedi");
  if (await page.locator("#race-list").innerText().then((text) => text.includes("undefined"))) throw new Error("Hedef açıklaması boş kaldı");
  if (!await page.locator("#closest-rival").innerText().then((text) => text.includes("Sıradaki hedef"))) throw new Error("Sıradaki hedef görünmedi");
  if (await page.locator("body").innerText().then((text) => /Ece|Mina|Duru|Arkadaş ritmi|yerel yarış/u.test(text))) throw new Error("Sahte arkadaş verisi görünüyor");
  if (await page.locator("#weekly-rhythm .rhythm-day").count() !== 7) throw new Error("Haftalık ritim eksik");
  const sage = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--sage").trim().toLowerCase());
  if (sage !== "#a8b89a") throw new Error(`Ada Çayı rengi yanlış: ${sage || "tanımsız"}`);
  if (await page.locator("#glass-count").innerText() !== "0") throw new Error("Başlangıç sayacı 0 değil");
  if (!await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)) throw new Error("Yatay taşma var");

  await page.getByRole("button", { name: "Bir bardak içtim" }).click();
  if (await page.locator("#glass-count").innerText() !== "1") throw new Error("Bardak eklenmedi");
  if (await page.locator("#daily-score").innerText() !== "10") throw new Error("Günlük puan artmadı");
  if (!await page.locator(".badge.is-unlocked").first().innerText().then((text) => text.includes("İlk Yudum"))) throw new Error("İlk Yudum rozeti açılmadı");
  await page.reload();
  await page.waitForLoadState("networkidle");
  if (await page.locator("#glass-count").innerText() !== "1") throw new Error("Sayaç saklanmadı");

  await page.getByRole("button", { name: "Son bardağı geri al" }).click();
  if (await page.locator("#glass-count").innerText() !== "0") throw new Error("Bardak geri alınmadı");
  await page.getByRole("button", { name: "Bir bardak içtim" }).click();

  await page.evaluate(() => {
    Object.defineProperty(navigator, "canShare", { configurable: true, value: () => false });
    Object.defineProperty(navigator, "share", { configurable: true, value: undefined });
    HTMLAnchorElement.prototype.click = function captureDownload() {
      window.__downloadName = this.download;
    };
  });
  await page.getByRole("button", { name: "Başarı kartını paylaş" }).click();
  await page.waitForFunction(() => document.querySelector("#share-status")?.textContent !== "Kart hazırlanıyor…");
  if (await page.evaluate(() => window.__downloadName) !== "ada-su-meydan-okuma.png") throw new Error("Meydan okuma kartı indirilmedi");
  if (!await page.locator("#share-status").innerText().then((text) => text.includes("hazır"))) throw new Error("Paylaşım sonucu duyurulmadı");

  await page.locator('label:has(input[name="interval"][value="15"])').click();
  await page.locator(".switch").click();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("su-fermani-state-v1")));
  if (saved.intervalMinutes !== 15 || saved.reminderEnabled !== true) throw new Error("Hatırlatma ayarı saklanmadı");
  if (saved.nextReminderAt <= await page.evaluate(() => Date.now())) throw new Error("Sıradaki hatırlatma kurulmadı");

  await page.screenshot({ path: screenshot, fullPage: true });
  if (errors.length) throw new Error(`Sayfa hataları: ${errors.join("; ")}`);
  await browser.close();
  console.log(`mobile smoke test passed; screenshot=${screenshot}`);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
