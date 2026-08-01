# Seda Su Social Motivation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Seda Su'ya yerel rozet, seri, günlük motivasyon, kutlama ve paylaşılabilir arkadaş meydan okuması eklemek.

**Architecture:** Saf motivasyon kuralları `motivation-state.js` içinde mevcut hidrasyon modelinden ayrı tutulur ve `seda-su-motivation-v1` anahtarına kaydedilir. `share-card.js` paylaşım metnini ve Canvas tabanlı PNG üretimini yönetir; `app.js` iki modülü mevcut DOM akışına bağlar.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript ES modules, Canvas API, Web Share API, Node.js built-in test runner, Playwright smoke test

## Global Constraints

- Hesap, sunucu, arkadaş listesi veya canlı sıralama eklenmeyecektir.
- Mevcut `su-fermani-state-v1` kaydı değiştirilmeyecektir.
- Yeni motivasyon kaydı `seda-su-motivation-v1` anahtarını kullanacaktır.
- Geçmiş en fazla 31 yerel takvim günü saklanacaktır.
- Paylaşım kartı 1080 × 1350 PNG olacaktır.
- Web Share API dosyayı desteklemiyorsa PNG indirilecektir.
- Reduced-motion tercihi parçacık hareketini kapatacaktır.

---

### Task 1: Motivasyon durumu, puan, rozet ve seri

**Files:**
- Create: `motivation-state.js`
- Create: `tests/motivation-state.test.js`

**Interfaces:**
- Consumes: `{ glasses: number, goal: number }` hidrasyon görünümü ve `Date`.
- Produces: `BADGES`, `createMotivationState(raw)`, `recordProgress(state, hydration, now)`, `calculateStreak(history, now, goal)`, `getScore(glasses, goal)` ve `getDailyMessage(glasses, goal)`.

- [ ] **Step 1: Başarısız saf durum testlerini yaz**

Testler güvenli boş durumu, bozuk kaydı, bardak başına 10 puanı ve hedefte 100 puanı, dört günlük mesajı, aynı gün en yüksek bardak değerini, İlk Yudum/Yarı Yol/Gün Tamam rozetlerini, üç ardışık gün rozetini ve geçmişin 31 güne kırpılmasını doğrulasın.

- [ ] **Step 2: Testin modül bulunamadığı için başarısız olduğunu doğrula**

Run: `npm.cmd test`

Expected: FAIL with `ERR_MODULE_NOT_FOUND` for `motivation-state.js`.

- [ ] **Step 3: Saf motivasyon modülünü uygula**

`recordProgress` girdiyi mutasyona uğratmadan `{ state, newBadges, targetReached }` döndürsün. Rozet kimlikleri `first-drop`, `halfway`, `daily-goal`, `three-days` olsun. Seri bugün tamamlandıysa bugünden, tamamlanmadıysa dünden geriye doğru sayılsın.

- [ ] **Step 4: Motivasyon testlerini geçir**

Run: `npm.cmd test`

Expected: mevcut 10 test ve yeni motivasyon testleri PASS.

- [ ] **Step 5: Commit**

```bash
git add motivation-state.js tests/motivation-state.test.js
git commit -m "feat: add motivation and badge model"
```

### Task 2: Rozet, seri ve kutlama arayüzü

**Files:**
- Modify: `index.html`
- Modify: `app.js`
- Modify: `styles.css`
- Modify: `tests/ui-copy.test.js`

**Interfaces:**
- Consumes: Task 1'in saf motivasyon fonksiyonları.
- Produces: `#motivation-message`, `#daily-score`, `#streak-count`, `#badge-list`, `#challenge-share`, `#share-status` ve `#celebration` DOM yüzeyleri.

- [ ] **Step 1: Başarısız arayüz metni testini yaz**

`tests/ui-copy.test.js` içinde “Bugünün meydan okuması”, “Arkadaşlarına meydan oku”, “Rozetler” ve “günlük seri” metinlerini zorunlu tut.

- [ ] **Step 2: Testin yeni metinler bulunamadığı için başarısız olduğunu doğrula**

Run: `npm.cmd test`

Expected: FAIL on the first missing social motivation phrase.

- [ ] **Step 3: HTML bileşenlerini ekle**

İlerleme metninin altına `#motivation-message` ekle. Hatırlatma kartından sonra skor/seri içeren meydan okuma kartı, dört rozetlik `#badge-list`, paylaşım düğmesi, canlı `#share-status` ve `aria-hidden` kutlama katmanı ekle.

- [ ] **Step 4: Motivasyon durumunu uygulamaya bağla**

`app.js` açılışta `seda-su-motivation-v1` kaydını güvenli yüklesin. Her bardak ekleme/geri alma ve günlük rollover sonrasında `recordProgress` çağrılsın; görünüm mesaj, skor, seri ve rozetleri güncellesin. Yeni rozet veya hedef için toast ve `#celebration.is-active` sınıfı kullanılsın.

- [ ] **Step 5: Sosyal bileşenleri Ada Çayı tasarımına ekle**

Meydan okuma kartını Ada Çayı/Lavanta bölünmüş yüzey, rozetleri 52 piksel dokunma ve okuma alanı, kilitli rozetleri metinli kilit durumu ile tasarla. Parçacıkları CSS değişkenleriyle yerleştir ve reduced-motion altında gizle.

- [ ] **Step 6: Testleri geçir**

Run: `npm.cmd test; node --check app.js`

Expected: tüm testler PASS ve sözdizimi kontrolü exit 0.

- [ ] **Step 7: Commit**

```bash
git add index.html app.js styles.css tests/ui-copy.test.js
git commit -m "feat: add social motivation interface"
```

### Task 3: PNG meydan okuma kartı ve paylaşım

**Files:**
- Create: `share-card.js`
- Create: `tests/share-card.test.js`
- Modify: `app.js`
- Modify: `tests/browser-smoke.cjs`
- Modify: `README.md`

**Interfaces:**
- Consumes: `{ glasses, goal, score, streak }` paylaşım verisi ve `HTMLCanvasElement`.
- Produces: `buildShareText(data)`, `createShareCardBlob(canvas, data)` ve `shareOrDownload(data, environment)`.

- [ ] **Step 1: Başarısız paylaşım metni testini yaz**

`buildShareText({ glasses: 6, goal: 8, score: 60, streak: 2 })` sonucunun “Seda bugün 6 / 8 bardak içti”, “60 puan”, “2 günlük seri” ve “Beni geçebilir misin?” metinlerini içerdiğini doğrula.

- [ ] **Step 2: Testin paylaşım modülü olmadığı için başarısız olduğunu doğrula**

Run: `npm.cmd test`

Expected: FAIL with `ERR_MODULE_NOT_FOUND` for `share-card.js`.

- [ ] **Step 3: Kart çizimini ve paylaşım geri dönüşünü uygula**

Canvas'ı 1080 × 1350 yap; kırık beyaz zemin, Ada Çayı ilerleme küresi, Lavanta etiket ve Sis Mavisi vurgu çiz. `canvas.toBlob` başarısızlığını reddet. `navigator.canShare({ files })` doğruysa `navigator.share`, değilse geçici bağlantı ile `seda-su-meydan-okuma.png` indir.

- [ ] **Step 4: Paylaşım düğmesini bağla**

`app.js` paylaşım sırasında düğmeyi devre dışı bırakıp “Kart hazırlanıyor…” yazsın. Başarıda `sharedCount` artsın ve “Meydan okuma hazır.” duyurulsun; `AbortError` sessizce kapansın; diğer hatalarda “Kart oluşturulamadı. Tekrar dene.” gösterilsin.

- [ ] **Step 5: Mobil tarayıcı testini genişlet**

Playwright testinde bir bardak ekleyip İlk Yudum rozetinin açıldığını, skorun 10 olduğunu, meydan okuma kartının göründüğünü ve paylaşım düğmesinin Canvas üretim yolunu hatasız tamamladığını doğrula. Ekran görüntüsünü yenile.

- [ ] **Step 6: README'yi güncelle**

Rozet, seri, günlük mesaj ve PNG meydan okuma kartını özellik listesine ekle. Canlı arkadaş sıralamasının bu sürümde olmadığını açıkça belirt.

- [ ] **Step 7: Tam doğrulamayı çalıştır**

Run: `npm.cmd test; node --check app.js; $env:NODE_PATH='C:\Users\User\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules'; node tests/browser-smoke.cjs; git diff --check`

Expected: tüm komutlar exit 0, tüm Node testleri PASS, mobil smoke testi PASS ve güncel ekran görüntüsü oluşur.

- [ ] **Step 8: Commit**

```bash
git add share-card.js tests/share-card.test.js app.js tests/browser-smoke.cjs README.md
git commit -m "feat: add shareable challenge cards"
```

