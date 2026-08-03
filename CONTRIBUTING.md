# Katkı Rehberi

Ada Su bilinçli olarak küçük tutulur. Uygulamayı sıcak, yerel çalışan ve kolay
anlaşılır tutan hata düzeltmeleri, erişilebilirlik iyileştirmeleri, testler ve
belge katkıları kabul edilir.

Katılımınız [Davranış Kuralları'na](CODE_OF_CONDUCT.md) tabidir. Kullanım
soruları için önce [SUPPORT.md](SUPPORT.md), hassas güvenlik sorunları için
[SECURITY.md](SECURITY.md) dosyasını okuyun.

## Yerel kurulum

Node.js 20 veya daha yeni bir sürüm gerekir.

```bash
git clone https://github.com/trugurpala/ada-su.git
cd ada-su
npm ci
python -m http.server 4173
```

Ardından `http://localhost:4173` adresini açın.

## Kontroller

Her değişiklik için birim testlerini çalıştırın:

```bash
npm test
```

Kullanıcı arayüzünü, PWA davranışını veya tarayıcı durumunu değiştirdiyseniz
duman testini de çalıştırın:

```bash
npm run smoke
```

Duman testi kendi geçici yerel sunucusunu açıp kapatır. Windows'ta kurulu
Google Chrome'u, diğer platformlarda Playwright Chromium'u kullanır. Farklı bir
Chromium yürütülebilir dosyası için `BROWSER_PATH` ortam değişkenini ayarlayın.
Test yeni bir `ada-su-mobile.png` görüntüsü üretirse görsel farkı da inceleyin.

## İyi başlangıç katkıları

- Türkçe metni sıcak tonu koruyarak daha açık hale getirmek
- Küçük erişilebilirlik veya duyarlı yerleşim düzeltmeleri yapmak
- Mevcut davranışa odaklı test eklemek
- iPhone, PWA veya yerel ağ kullanım belgelerini geliştirmek

## Pull request öncesi

- Değişikliği tek bir fikirle sınırlı ve okunur tutun.
- Yeni bağımlılık eklemeden önce küçük projeye sağladığı faydayı açıklayın.
- Telemetri, hesap, arka uç hizmeti, reklam veya gerçek gizli bilgi eklemeyin.
- `npm test` çalıştırın; arayüz değiştiyse `npm run smoke` sonucunu da yazın.
- Kullanıcı açısından neyin değiştiğini ve sınırların aynı kalıp kalmadığını
  pull request açıklamasında belirtin.

## Projenin dili

Ada Su modern, nazik ve yararlı hissettirmelidir. Eğlenceli olabilir; ancak su
içmeyi unutan kişiyi utandıran veya sağlık vaadi veren ifadeler kullanmamalıdır.

Projenin geliştirme akışı [Divan](https://github.com/trugurpala/divan) ile
planlanıp doğrulanmıştır. Katkı vermek için Divan kullanmanız gerekmez.
