# Seda Su: iPhone 17 görsel yenileme tasarımı

## Amaç

Mevcut su hatırlatıcısını Osmanlı temasından tamamen çıkarıp Seda'nın seçtiği iPhone 17 Ada Çayı ve Beyaz renk yönünde güncel, sakin ve mobil öncelikli bir arayüze dönüştürmek.

## Onaylanan yön

Kullanıcı görsel karşılaştırmada B seçeneğini, “Ada Çayı + Beyaz” yönünü seçti. Lavanta ana eylem düğmesinde, Sis Mavisi su ilerlemesinde destek rengi olarak kullanılacak.

Apple'ın resmi iPhone 17 renk adları Siyah, Beyaz, Sis Mavisi, Ada Çayı ve Lavanta'dır. Arayüz bu adlardan esinlenen web renkleri kullanır; renk kodları Apple'ın üretim renklerinin birebir ölçümü değildir.

## Görsel sistem

- Kırık beyaz: `#F7F8F4`, ana zemin
- Ada çayı: `#A8B89A`, ana marka yüzeyi
- Koyu ada çayı: `#60715B`, metin ve durum vurgusu
- Lavanta: `#D9CDEB`, ana eylem
- Sis mavisi: `#C8E0EB`, su ilerlemesi
- Siyah: `#1C1C1E`, yüksek kontrastlı metin

Tipografi Apple cihazlarında sistem yazı tipi olan San Francisco ailesini, diğer cihazlarda modern sistem sans-serif yazı tiplerini kullanır. Serif yazı tipi, tarihî ikonlar, geometrik saray deseni, altın çizgiler ve koyu lacivert zemin kaldırılır.

## Yerleşim ve imza öğesi

Tek ekran yapısı korunur:

1. “Günaydın Seda” selamlaması ve tarih
2. “Bugün kendine iyi bak.” başlığı
3. Günlük su ilerlemesini gösteren büyük, yumuşak ada çayı renkli sıvı küre
4. Lavanta “Bir bardak içtim” düğmesi ve sade geri alma eylemi
5. Beyaz cam yüzey üzerinde hatırlatma ayarları

Tasarımın imza öğesi, iOS 26 Liquid Glass hissinden esinlenen sıvı ilerleme küresidir. Hareket yalnızca su seviyesinde ve geri bildirimde kullanılır; reduced-motion tercihi korunur.

## Metin dönüşümü

Uygulamanın görünen adı “Seda Su” olur. Aşağıdaki tarihî kelimelerin tamamı kullanıcı arayüzünden kaldırılır: ferman, sultan, padişah, saray, nöbetçi, hüküm, hünkâr, mahsus ve devlet.

Metinler günlük ve doğrudan olur:

- Başlık: “Bugün kendine iyi bak.”
- Ana eylem: “Bir bardak içtim”
- Hatırlatma durumu: “Hatırlatıcı açık” veya “Hatırlatıcı kapalı”
- Zamanı gelen uyarı: “Su zamanı 💧”
- Onay eylemi: “İçtim”

## Mimari ve veri akışı

HTML içeriği ve CSS görsel sistemi yenilenir. JavaScript'teki sayaç, günlük sıfırlama, zamanlayıcı ve `localStorage` davranışı korunur; yalnızca kullanıcıya görünen metinler güncellenir. Mevcut kayıt anahtarı korunarak Seda'nın bugünkü ilerlemesi kaybedilmez.

## Hata ve erişilebilirlik

Depolama, ses ve titreşim desteklenmediğinde mevcut güvenli davranış sürer. En az 44 piksel dokunma hedefleri, görünür klavye odağı, yeterli kontrast, canlı durum bölgeleri ve reduced-motion desteği korunur.

## Doğrulama

- Tarihî kelimeler için görünür metin taraması
- Mevcut 8 durum testinin çalıştırılması
- 375 × 812 mobil viewport'ta sayaç, geri alma, hatırlatma, kalıcılık ve yatay taşma testi
- Mobil ekran görüntüsüyle görsel öz eleştiri

