# Seda Su

İstanbul'da yaşayan 23 yaşındaki Seda'nın günlük 8 bardak su hedefini takip eden mobil öncelikli web uygulaması.

## Çalıştırma

Proje klasöründe:

```powershell
python -m http.server 4173
```

Ardından tarayıcıda `http://localhost:4173` adresini açın.

Telefondan aynı Wi-Fi ağı üzerinden denemek için sunucuyu aşağıdaki gibi başlatın:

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

## Bilinen sınır

Bu hızlı ilk sürümde hatırlatmalar yalnızca sayfa tarayıcıda açıkken çalışır. Uygulama kapalıyken iPhone sistem bildirimi için sonraki aşamada ana ekrana kurulabilen PWA ve çevrim içi bildirim servisi eklenebilir.

Arkadaş meydan okuması paylaşılabilir kart, yerel arkadaş ritmi ve yakın hedef metni üzerinden çalışır. Canlı arkadaş listesi, hesaplar ve otomatik çevrim içi sıralama bu sürümde bulunmaz.

## Test

```powershell
npm.cmd test
```
