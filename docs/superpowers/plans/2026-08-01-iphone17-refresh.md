# Seda Su iPhone 17 Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Su hatırlatıcısını Ada Çayı ve Beyaz ağırlıklı modern “Seda Su” arayüzüne dönüştürmek ve görünür Osmanlı dili kalmadığını doğrulamak.

**Architecture:** Mevcut saf durum modeli ve `localStorage` anahtarı korunur. `index.html` ile kullanıcıya görünen yapı, `styles.css` ile görsel sistem, `app.js` ile dinamik metinler yenilenir; Node metin testi ve Playwright mobil testi gerilemeyi önler.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript ES modules, Node.js built-in test runner, Playwright smoke test

## Global Constraints

- Görünen uygulama adı “Seda Su” olmalıdır.
- Ferman, sultan, padişah, saray, nöbetçi, hüküm, hünkâr, mahsus ve devlet kelimeleri kullanıcı arayüzünde bulunmamalıdır.
- Ana zemin `#F7F8F4`, Ada Çayı `#A8B89A`, koyu Ada Çayı `#60715B`, Lavanta `#D9CDEB`, Sis Mavisi `#C8E0EB` ve Siyah `#1C1C1E` olmalıdır.
- Mevcut sayaç, günlük sıfırlama, zamanlayıcı, ses, titreşim ve `localStorage` davranışı korunmalıdır.
- En az 44 piksel dokunma hedefleri, görünür odak ve reduced-motion desteği korunmalıdır.

---

### Task 1: Güncel yapı ve kullanıcı metinleri

**Files:**
- Create: `tests/ui-copy.test.js`
- Modify: `index.html`
- Modify: `app.js`
- Modify: `README.md`

**Interfaces:**
- Consumes: Mevcut DOM kimlikleri ve `app.js` olay bağları.
- Produces: Aynı DOM kimlikleriyle modern kullanıcı metinleri ve tarihî kelime gerilemesini yakalayan Node testi.

- [ ] **Step 1: Başarısız görünür metin testini yaz**

`tests/ui-copy.test.js` dosyasında `index.html`, `app.js` ve `README.md` içeriğini oku. “Seda Su”, “Bugün kendine iyi bak.” ve “Su zamanı” metinlerini zorunlu tut; `/ferman|sultan|padişah|saray|nöbetçi|hüküm|hünkâr|mahsus|devlet/iu` eşleşmesini reddet.

- [ ] **Step 2: Testin doğru nedenle başarısız olduğunu doğrula**

Run: `npm.cmd test`

Expected: FAIL; mevcut dosyalarda “Su Fermanı” ve tarihî kelimeler bulunur.

- [ ] **Step 3: HTML ve dinamik metinleri yenile**

`index.html` içinde başlığı “Seda Su”, ana metni “Bugün kendine iyi bak.”, uyarı başlığını “Su zamanı 💧” ve onay düğmesini “İçtim” yap. Tarihî ikonları ve dekoratif metinleri kaldırırken `#glass-count`, `#progress-fill`, `#progress-label`, `#add-glass`, `#undo-glass`, `#reminder-toggle`, `#next-reminder`, `#decree`, `#decree-drank` ve `#close-decree` kimliklerini koru.

- [ ] **Step 4: JavaScript ve README metinlerini yenile**

`app.js` içindeki dinamik durumları “Hatırlatıcı açık”, “Hatırlatıcı kapalı”, “Sonraki hatırlatma: …” ve doğrudan başarı mesajlarına çevir. `README.md` başlığını ve açıklamasını “Seda Su” yap; özellik listesindeki “ferman” ifadesini “ekran uyarısı” olarak değiştir.

- [ ] **Step 5: Metin ve durum testlerini geçir**

Run: `npm.cmd test`

Expected: 8 durum testi ve yeni kullanıcı metni testi PASS.

- [ ] **Step 6: Commit**

```bash
git add index.html app.js README.md tests/ui-copy.test.js
git commit -m "feat: modernize Seda Su copy"
```

### Task 2: Ada Çayı + Beyaz iPhone 17 görünümü

**Files:**
- Modify: `styles.css`
- Modify: `tests/browser-smoke.cjs`
- Modify: `.gitignore`

**Interfaces:**
- Consumes: Task 1 tarafından korunan DOM kimlikleri.
- Produces: 375 × 812 görünümde taşmayan, tüm etkileşimleri çalışan modern mobil arayüz ve güncel ekran görüntüsü.

- [ ] **Step 1: Mobil testte yeni görsel işaretleri zorunlu tut**

`tests/browser-smoke.cjs` içine sayfa başlığının “Seda Su” olduğunu, `#decree-title` metninin “Su zamanı” içerdiğini ve CSS değişkeni `--sage` değerinin `#a8b89a` olduğunu doğrulayan kontroller ekle.

- [ ] **Step 2: Testin mevcut CSS nedeniyle başarısız olduğunu doğrula**

Run: `$env:NODE_PATH='C:\Users\User\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules'; node tests/browser-smoke.cjs`

Expected: FAIL; `--sage` değişkeni henüz tanımlı değildir.

- [ ] **Step 3: CSS görsel sistemini değiştir**

Tüm `styles.css` renk değişkenlerini onaylanan altı renge taşı. Lacivert zemin, altın çizgiler, saray deseni, tuğra, mühür ve parşömen görünümünü kaldır. Sistem sans-serif tipografisi, kırık beyaz arka plan, ada çayı ilerleme küresi, lavanta ana düğme ve beyaz hatırlatma kartı uygula.

- [ ] **Step 4: Erişilebilirlik kurallarını koru**

Dokunma hedeflerini en az 44 piksel tut, `:focus-visible` odağını koyu Ada Çayı yap, hareketleri yalnızca ilerleme sıvısında kullan ve `prefers-reduced-motion` altında kapat.

- [ ] **Step 5: Tam doğrulamayı çalıştır**

Run: `npm.cmd test; node --check app.js; $env:NODE_PATH='C:\Users\User\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules'; node tests/browser-smoke.cjs; git diff --check`

Expected: tüm komutlar exit 0, mobil test yeni `su-fermani-mobile.png` ekran görüntüsünü üretir ve sayfa hatası bildirmez.

- [ ] **Step 6: Ekran görüntüsünü görsel olarak incele**

375 × 812 ekran görüntüsünde yatay taşma, kesilen metin, tarihî dekorasyon veya düşük kontrast olmadığını doğrula. Sorun varsa CSS'i düzeltip Step 5'i yeniden çalıştır.

- [ ] **Step 7: Brainstorming geçici dosyalarını yok say ve commit et**

`.gitignore` içine `.superpowers/` ekle.

```bash
git add styles.css tests/browser-smoke.cjs .gitignore
git commit -m "feat: apply iPhone 17 sage design"
```

