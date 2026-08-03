# Sürüm Notları

Ada Su, [Semantik Sürümleme](https://semver.org/lang/tr/) yaklaşımını izler.

## 1.1.1 — 2026-08-03

İlk tamamlanmış public GitHub sürümü.

### Kullanıcı için

- Ada Su artık [GitHub Pages](https://trugurpala.github.io/ada-su/) üzerinden
  doğrudan kullanılabilir.
- Ana ekrana eklenen PWA, proje alt dizinindeki doğru başlangıç adresi ve kapsam
  ile açılır.
- Uygulama hesap, telemetri, reklam veya arka uç eklemeden local-first çalışma
  ilkesini korur.

### Proje sağlığı

- Gerçek Chromium tarayıcısıyla mobil kullanıcı akışı ve PWA davranışı CI
  içinde doğrulanır.
- Birim testleri, yeniden üretilebilir bağımlılık kurulumu ve topluluk dosyaları
  GitHub Actions tarafından kontrol edilir.
- GitHub Actions adımları güncel Node.js çalışma zamanını kullanan resmî
  sürümlere yükseltildi.
- README, katkı rehberi, destek ve güvenlik kanalları public kullanım için
  tamamlandı.

### Geliştirme

Bu sürümün planlama, uygulama ve doğrulama akışı
[Divan](https://github.com/trugurpala/divan) ile yürütüldü. Divan, Codex ve
Claude Code gibi kodlama hostlarına kalıcı bağlam, plan ve doğrulanabilir teslim
katmanı ekleyen açık kaynak geliştirme altyapısıdır.

## 1.1.0 — 2026-08-01

- Ada Su kimliği, local-first günlük su takibi ve kişisel ritim deneyimi
  tamamlandı.
- PWA kabuğu, çevrimdışı uygulama dosyaları ve başarı kartı paylaşımı eklendi.
- Temel birim testleri ve GitHub topluluk dosyaları hazırlandı.
