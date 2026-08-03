# Ada Su

Ada Su, gün içinde su içmeyi nazikçe hatırlatan, mobil öncelikli ve yerel çalışan
küçük bir web uygulamasıdır.

Bardak sayınızı takip edebilir, hatırlatma aralığı seçebilir, günlük ritminizi
görebilir ve başarı kartınızı paylaşabilirsiniz. Hesap açılmaz; reklam, analiz,
takip veya sunucuya veri gönderimi yoktur.

[Hızlı başlangıç](#deneyin) · [Özellikler](#özellikler) ·
[Sınırlar](#bilinen-sınırlar) · [Destek](SUPPORT.md) ·
[Katkı](CONTRIBUTING.md) · [Sürüm notları](CHANGELOG.md)

**[Ada Su'yu çevrim içi açın](https://trugurpala.github.io/ada-su/)**

## Deneyin

Proje klasöründe:

```powershell
python -m http.server 4173
```

Ardından tarayıcıda `http://localhost:4173` adresini açın.

Telefondan aynı Wi-Fi ağı üzerinden denemek için sunucuyu şöyle başlatın:

```powershell
python -m http.server 4173 --bind 0.0.0.0
```

Bilgisayarın yerel IP adresini kullanarak iPhone'da `http://BILGISAYAR-IP:4173` adresini açın.

## Özellikler

- Günlük 8 bardak hedefi ve geri alma
- 15, 30, 45 veya 60 dakikalık hatırlatma
- Tarayıcı içi ses, titreşim desteği ve ekran uyarısı
- Tarayıcı yenilendiğinde korunan günlük ilerleme
- Yeni günde otomatik sıfırlama
- Günlük puan, motivasyon mesajları ve dört rozet
- Tamamlanan hedefler için günlük seri takibi
- Ada'nın kişisel ritmi, sıradaki hedef ve haftalık ritim özeti
- iPhone paylaşım menüsü veya PNG indirme ile başarı kartı
- iPhone ana ekrana eklenebilen ve çevrimdışı açılabilen PWA kabuğu

## Verileriniz nerede tutulur?

Günlük ilerleme, tercih ve seri bilgileri yalnızca kullandığınız tarayıcının
`localStorage` alanında tutulur. Uygulamanın hesabı veya merkezi veritabanı
yoktur. Tarayıcı verilerini temizlemek Ada Su kayıtlarını da siler.

## Proje ilkeleri

- Local-first: veriler tarayıcıda kalır.
- Sade: hesap, reklam, takip ve sunucu yok.
- Dürüst: hatırlatmalar yalnız sayfa açıkken çalışır.
- Katkıya açık: küçük, testli ve anlaşılır değişiklikler tercih edilir.

## Divan ile geliştirildi

Ada Su'nun geliştirme çalışmaları [Divan](https://github.com/trugurpala/divan)
ile planlanıp doğrulanmıştır. Divan; Codex ve Claude Code gibi kodlama
hostlarına plan, kalıcı bağlam ve doğrulanabilir teslim katmanı ekler. Bir yapay
zekâ modeli veya ayrı bir bulut hizmeti değildir.

## Bilinen sınırlar

Hatırlatmalar yalnızca sayfa tarayıcıda açıkken çalışır. iPhone'da Safari paylaş menüsünden “Ana Ekrana Ekle” seçildiğinde Ada Su uygulama gibi açılır ve temel ekranı çevrimdışı da yüklenir; sistem bildirimi bu sürümde yoktur.

Başarı kartı Ada'nın ilerlemesini, puanını, serisini ve sıradaki kişisel hedefini gösterir. Uygulama gerçek arkadaş hesabı, canlı liste veya çevrim içi sıralama iddiasında bulunmaz; sosyal bölüm yalnızca dürüst paylaşım için tasarlanmıştır.

## Katkı

Hata bildirimi, özellik önerisi ve geliştirme katkıları açıktır. Kısa yol:

1. Repoyu fork edin.
2. Değişikliği küçük ve okunur tutun.
3. `npm test` ve kullanıcı arayüzü değiştiyse `npm run smoke` çalıştırın.
4. Pull request açarken neyi neden değiştirdiğinizi yazın.

Daha fazla ayrıntı için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bakın.

## Test

```bash
npm ci
npm test
npm run smoke
```

Tarayıcı duman testi Windows'ta kurulu Google Chrome'u, diğer platformlarda
Playwright Chromium'u kullanır. Farklı bir Chromium tabanlı tarayıcı için
`BROWSER_PATH` ortam değişkenini ayarlayabilirsiniz. Test kendi geçici yerel
sunucusunu başlatıp işlem sonunda kapatır.

## Destek ve güvenlik

Kullanım soruları ve hata bildirimleri için [destek rehberini](SUPPORT.md)
izleyin. Bir güvenlik açığını herkese açık issue olarak paylaşmayın;
[güvenlik politikasındaki](SECURITY.md) özel bildirim yolunu kullanın.

## Lisans

MIT. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakın.
