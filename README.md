# Ada Su

Ada Su, Ada için hazırlanmış küçük, sakin ve mobil öncelikli bir su hatırlatıcısı. GitHub'da topluluğa küçük bir hediye olarak paylaşılmaya hazırlanıyor.

Uygulama sade kalır: bardak sayarsın, hatırlatma aralığı seçersin, kişisel ritmini görürsün ve başarı kartını paylaşabilirsin. Hesap, takip, reklam, analiz veya sunucu yok.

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

## Proje ilkeleri

- Local-first: veriler tarayıcıda kalır.
- Sade: hesap, reklam, takip ve sunucu yok.
- Dürüst: hatırlatmalar yalnız sayfa açıkken çalışır.
- Katkıya açık: küçük, testli ve anlaşılır değişiklikler tercih edilir.

## Bilinen sınırlar

Hatırlatmalar yalnızca sayfa tarayıcıda açıkken çalışır. iPhone'da Safari paylaş menüsünden “Ana Ekrana Ekle” seçildiğinde Ada Su uygulama gibi açılır ve temel ekranı çevrimdışı da yüklenir; sistem bildirimi bu sürümde yoktur.

Başarı kartı Ada'nın ilerlemesini, puanını, serisini ve sıradaki kişisel hedefini gösterir. Uygulama gerçek arkadaş hesabı, canlı liste veya çevrim içi sıralama iddiasında bulunmaz; sosyal bölüm yalnızca dürüst paylaşım için tasarlanmıştır.

## Katkı

Katkı yapmak isteyenler için kısa yol:

1. Repoyu fork edin.
2. Değişikliği küçük ve okunur tutun.
3. `npm.cmd test` çalıştırın.
4. Pull request açarken neyi neden değiştirdiğinizi yazın.

Daha fazla ayrıntı için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bakın.

## Test

```powershell
npm.cmd test
```

## Lisans

MIT. Ayrıntılar için [LICENSE](LICENSE) dosyasına bakın.
