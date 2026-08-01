# Seda Su

Seda Su, İstanbul temposunda su içmeyi unutanlar için yapılmış küçük, mobil öncelikli bir web uygulaması. İlk hali Seda için hazırlandı; GitHub'da topluluğa küçük bir hediye olarak paylaşılmaya hazırlanıyor.

Uygulama sade kalır: bardak sayarsın, hatırlatma aralığı seçersin, günlük ritmini görürsün, arkadaşlarına paylaşılabilir bir meydan okuma kartı gönderirsin. Hesap, takip, reklam, analiz veya sunucu yok.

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
- Yerel arkadaş ritmi, yakın hedef ve haftalık ritim özeti
- iPhone paylaşım menüsü veya PNG indirme ile arkadaş meydan okuması

## Divan karar günlüğü

Bu sürüm ADOPT / ADAPT / REFERENCE / REJECT kararlarıyla topluluğa hazırlandı:

1. ADOPT: Mevcut Seda Su deneyimi ve testleri korunur.
2. ADAPT: README yalnızca çalıştırma notu değil, davetkar bir proje kapısı olur.
3. REFERENCE: GitHub community profile beklentileri referans alınır.
4. ADOPT: MIT lisansı eklenir.
5. ADAPT: Katkı rehberi bu küçük vanilla web app'e göre sade tutulur.
6. ADOPT: Davranış kuralları topluluk beklentisini netleştirir.
7. ADAPT: Güvenlik politikası gerçekçi bir raporlama yolu verir.
8. ADOPT: Bug ve özellik şablonları eklenir.
9. ADAPT: PR şablonu ve test workflow'u GitHub için hazırlanır.
10. REJECT: Canlı arkadaş sistemi, hesap, backend, telemetri ve deployment bu aşamada yok.

## Bilinen sınırlar

Hatırlatmalar yalnızca sayfa tarayıcıda açıkken çalışır. Uygulama kapalıyken iPhone sistem bildirimi için sonraki aşamada ana ekrana kurulabilen PWA ve çevrim içi bildirim servisi eklenebilir.

Arkadaş meydan okuması paylaşılabilir kart, yerel arkadaş ritmi ve yakın hedef metni üzerinden çalışır. Canlı arkadaş listesi, hesaplar ve otomatik çevrim içi sıralama bu sürümde bulunmaz.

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
