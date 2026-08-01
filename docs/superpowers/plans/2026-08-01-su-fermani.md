# Su Fermanı Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Seda'nın günlük su hedefini takip eden ve tarayıcı açıkken seçilen aralıkta eğlenceli hatırlatmalar veren mobil öncelikli bir web uygulaması oluşturmak.

**Architecture:** Uygulama bağımlılıksız ES modülleriyle statik olarak çalışır. Saf durum fonksiyonları `app-state.js` içinde, DOM ve zamanlayıcı bağlama kodu `app.js` içinde, görünüm `index.html` ve `styles.css` içinde tutulur; durum `localStorage` ile saklanır.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript ES modules, Node.js built-in test runner

## Global Constraints

- Günlük hedef tam olarak 8 bardaktır.
- Hatırlatma seçenekleri 15, 30, 45 ve 60 dakikadır.
- İlk sürüm yalnızca tarayıcı açıkken sesli, titreşimli ve görsel hatırlatma verir.
- Hesap, sunucu, senkronizasyon, Health entegrasyonu ve App Store dağıtımı yoktur.
- Uygulama iPhone ve küçük ekranlar öncelikli responsive çalışmalıdır.
- Durum `localStorage` içinde saklanmalı ve tarih değiştiğinde ilerleme sıfırlanmalıdır.

---

### Task 1: Saf durum modeli ve otomatik testler

**Files:**
- Create: `package.json`
- Create: `app-state.js`
- Create: `tests/app-state.test.js`

**Interfaces:**
- Consumes: Sistem tarihini `YYYY-MM-DD` üreten `todayKey(date)` girdisi.
- Produces: `DEFAULT_STATE`, `todayKey(date)`, `createState(raw, now)`, `addGlass(state)`, `removeGlass(state)`, `setIntervalMinutes(state, minutes)`, `toggleReminder(state, now)` ve `rolloverDay(state, now)`.

- [ ] **Step 1: Test komutunu ve başarısız durum testlerini yaz**

`package.json` içine `"type": "module"` ve `"test": "node --test"` ekle. `tests/app-state.test.js` içinde varsayılan 8 bardak hedefini, bozuk kayıttan güvenli dönüşü, artırma/azaltma sınırlarını, izin verilen aralıkları, hatırlatma açıldığında `nextReminderAt` hesaplanmasını ve yeni günde sayaç sıfırlanmasını doğrula.

- [ ] **Step 2: Testleri çalıştır ve beklenen hatayı gör**

Run: `npm test`

Expected: FAIL; `app-state.js` modülü bulunamadığı için test dosyası yüklenemez.

- [ ] **Step 3: Saf durum fonksiyonlarını uygula**

`app-state.js` içinde girdiyi mutasyona uğratmadan yeni durum döndüren fonksiyonları yaz. Aralık doğrulaması `[15, 30, 45, 60]` listesine dayanmalı; sayı ve tarih alanları güvenli varsayılanlara dönmelidir.

- [ ] **Step 4: Durum testlerini geçir**

Run: `npm test`

Expected: tüm durum testleri PASS.

- [ ] **Step 5: Commit**

```bash
git add package.json app-state.js tests/app-state.test.js
git commit -m "feat: add hydration state model"
```

### Task 2: Mobil arayüz ve görsel kimlik

**Files:**
- Create: `index.html`
- Create: `styles.css`

**Interfaces:**
- Consumes: `app.js` tarafından güncellenecek `#glass-count`, `#progress-fill`, `#progress-label`, `#next-reminder`, `#decree`, `#add-glass`, `#undo-glass`, `#reminder-toggle` ve `[name="interval"]` DOM seçicileri.
- Produces: Klavye erişilebilir kontroller, canlı durum bölgeleri ve mobil öncelikli tek ekran düzeni.

- [ ] **Step 1: Semantik HTML iskeletini yaz**

Başlık, 8 işaretli dikey su göstergesi, büyük “Bir bardak içtim” düğmesi, geri alma düğmesi, aralık seçim alanı, hatırlatma anahtarı, sıradaki zaman bilgisi ve `aria-live` ferman katmanını oluştur. `app.js` dosyasını `type="module"` ile yükle.

- [ ] **Step 2: Özgün görsel sistemi uygula**

CSS değişkenlerinde gece laciverti, derin mavi, turkuaz su, altın ve açık metin renklerini tanımla. Büyük dairesel göstergeyi su seviyesi yükselen bir mühür gibi tasarla; arka planda ölçülü geometrik saray deseni kullan. 375 px genişlikte taşma olmamalı.

- [ ] **Step 3: Erişilebilirlik ve hareket koşullarını ekle**

`:focus-visible` odağı, en az 44 px dokunma hedefleri, yeterli kontrast, `prefers-reduced-motion` altında animasyonların kapanması ve `safe-area-inset-*` desteğini ekle.

- [ ] **Step 4: Statik sayfayı kontrol et**

Run: `python -m http.server 4173`

Expected: `http://localhost:4173` 200 döndürür; 375×812 görünümde yatay taşma yoktur.

- [ ] **Step 5: Commit**

```bash
git add index.html styles.css
git commit -m "feat: add mobile Su Fermani interface"
```

### Task 3: Etkileşim, kalıcılık ve hatırlatma

**Files:**
- Create: `app.js`
- Modify: `tests/app-state.test.js`

**Interfaces:**
- Consumes: Task 1 durum fonksiyonları ve Task 2 DOM seçicileri.
- Produces: Kullanıcı eylemlerini duruma bağlayan, kaydeden, geri yükleyen ve hatırlatma zamanı geldiğinde ferman gösteren çalışan uygulama.

- [ ] **Step 1: Hatırlatma yeniden planlama testini ekle**

`tests/app-state.test.js` içine sekme geç döndüğünde `rolloverDay` sonrasında geçmiş `nextReminderAt` değerinin yeni aralığa taşındığını doğrulayan test ekle.

- [ ] **Step 2: Testi çalıştır ve beklenen hatayı gör**

Run: `npm test`

Expected: yeni geçmiş-zaman senaryosu FAIL.

- [ ] **Step 3: Geçmiş hatırlatma normalizasyonunu uygula**

`app-state.js` içinde etkin ve süresi geçmiş hatırlatmayı `now + intervalMinutes` değerine taşı. Yeni gün sıfırlamasını aynı akışta koru.

- [ ] **Step 4: DOM bağlama ve kalıcılığı uygula**

`app.js` içinde depolamayı `try/catch` ile yükle/kaydet, tüm kontrollerin olaylarını bağla, görünümü tek `render()` fonksiyonunda güncelle, tarih değişimini ve sekme görünürlük dönüşünü kontrol et.

- [ ] **Step 5: Tarayıcı içi fermanı uygula**

Tek bir timeout planla. Süre dolunca ferman katmanını göster, Web Audio ile kısa iki ton çal, destekleniyorsa `navigator.vibrate([120, 80, 120])` çağır ve sıradaki zamanı yeni aralığa kur. Kullanıcı bardak eklediğinde fermanı kapat ve zamanlayıcıyı yeniden başlat.

- [ ] **Step 6: Otomatik testleri geçir**

Run: `npm test`

Expected: tüm testler PASS.

- [ ] **Step 7: Commit**

```bash
git add app-state.js app.js tests/app-state.test.js
git commit -m "feat: add reminders and persistence"
```

### Task 4: Son doğrulama ve kullanım notu

**Files:**
- Create: `README.md`

**Interfaces:**
- Consumes: Tamamlanmış statik uygulama.
- Produces: Yerel çalıştırma ve iPhone kullanım sınırlarını açıklayan kısa belge.

- [ ] **Step 1: Kullanım notunu yaz**

`README.md` içine `python -m http.server 4173` komutunu, tarayıcı açıkken çalışan hatırlatma sınırını ve daha sonra PWA/bildirim servisine geçilebileceğini yaz.

- [ ] **Step 2: Tam test paketini çalıştır**

Run: `npm test`

Expected: tüm testler PASS ve süreç 0 koduyla biter.

- [ ] **Step 3: Mobil tarayıcı doğrulaması yap**

375×812 görünümde bir bardak ekle, geri al, 15 dakikayı seç, hatırlatmayı aç, sayfayı yenile ve durumun korunduğunu doğrula. Konsolda hata olmamalı.

- [ ] **Step 4: Çalışma ağacını kontrol et**

Run: `git status --short`

Expected: yalnızca planın tamamlanma işaretleri veya README değişikliği görünür.

- [ ] **Step 5: Commit**

```bash
git add README.md docs/superpowers/plans/2026-08-01-su-fermani.md
git commit -m "docs: add Su Fermani usage guide"
```

