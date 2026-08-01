# Seda Su sosyal motivasyon tasarımı

## Amaç

Seda'nın günlük su hedefini arkadaşlarıyla paylaşılabilir bir oyuna dönüştürmek. Uygulama hesap veya sunucu istemeden rozet, seri, günlük mesaj, kutlama ve meydan okuma kartı sunacak.

## Değerlendirilen yaklaşımlar

1. **Yerel sosyal meydan okuma, seçilen yaklaşım:** Rozetler, seri, puan ve paylaşılabilir başarı kartı cihazda çalışır. Hızlıdır, kişisel veri toplamaz ve mevcut statik uygulamaya uyar.
2. **Yalnızca oyunlaştırma:** Puan ve rozet sunar ancak arkadaşlarla paylaşım zayıf kalır.
3. **Canlı arkadaş sıralaması:** Gerçek zamanlı yarış sağlar ancak hesap, veritabanı, kimlik doğrulama ve çevrim içi barındırma gerektirir. Sonraki sürüme bırakılır.

## Özellikler

### Günlük motivasyon

İlerleme alanında bardak sayısına göre tek bir mesaj gösterilir:

- 0 bardak: “Bugünün ilk bardağı senden.”
- 1–3 bardak: “Güzel başlangıç. Ritmi koru.”
- 4–7 bardak: “Yarıyı geçtin. Hedef yakın.”
- 8 ve üzeri: “Bugünün hedefi tamam. Harikasın!”

Her bardak 10 puan verir. Hedef tamamlandığında günlük toplam 100 puana yuvarlanır; puan yalnızca motivasyon göstergesidir ve para veya ödül değeri yoktur.

### Rozetler ve seri

Dört rozet bulunur:

- İlk Yudum: Bir günde ilk bardağı eklemek
- Yarı Yol: Bir günde 4 bardağa ulaşmak
- Gün Tamam: Bir günde 8 bardağa ulaşmak
- Üç Gün: Üç ardışık günde hedefi tamamlamak

Rozet ilk kez açıldığında kısa bir kutlama ve açıklayıcı bildirim gösterilir. Günlük hedef tamamlandığında küçük, reduced-motion uyumlu parçacık animasyonu oynar. Kilitli rozetler görünür fakat düşük kontrastlı ve kilit işaretlidir.

Seri, hedefin tamamlandığı ardışık yerel takvim günlerinin sayısıdır. Aynı gün içinde bardak azaltmak geçmişte tamamlanmış günleri değiştirmez; bugünün hedef altına düşmesi durumunda bugün seri hesabına eklenmez.

### Sosyal meydan okuma

Ana ekranın alt bölümünde “Bugünün meydan okuması” kartı bulunur. Kart Seda'nın puanını, günlük ilerlemesini ve mevcut serisini gösterir. “Arkadaşlarına meydan oku” düğmesi 1080 × 1350 piksel bir görsel üretir:

- “Seda bugün X / 8 bardak içti”
- “Beni geçebilir misin?”
- Günlük puan ve seri
- Ada Çayı, Beyaz, Lavanta ve Sis Mavisi renkleri
- “Seda Su” imzası

Web Share API dosya paylaşımını destekliyorsa iPhone paylaşım menüsü açılır. Desteklemiyorsa PNG dosyası indirilir. Paylaşılan görsel dışında veri cihazdan çıkmaz.

## Mimari

Yeni `motivation-state.js` modülü motivasyon verisini saf fonksiyonlarla yönetir. Mevcut hidrasyon durumu ve `su-fermani-state-v1` anahtarı değişmez. Yeni `seda-su-motivation-v1` kaydı şunları saklar:

- `history`: tarih anahtarından en yüksek bardak sayısına eşleme
- `unlockedBadges`: açılmış rozet kimlikleri
- `sharedCount`: başarı kartının kaç kez paylaşıldığı

`app.js`, her hidrasyon değişiminden sonra motivasyon durumunu günceller, yeni rozetleri tespit eder, görünümü işler ve kutlamayı tetikler. `share-card.js`, Canvas API ile PNG Blob üretir ve paylaşım/indirme seçimini yapar.

## Bileşenler

- Motivasyon mesajı ve puan: mevcut ilerleme başlığının altında
- Rozet şeridi: dört kompakt rozet
- Meydan okuma kartı: ilerleme, seri ve paylaşım eylemi
- Kutlama katmanı: parçacıklar ve rozet açılma bildirimi
- Paylaşım durum metni: başarı, iptal ve indirme geri bildirimi

## Hata ve sınır durumları

- Bozuk motivasyon kaydı güvenli boş duruma döner.
- Canvas veya paylaşım başarısız olursa kullanıcıya “Kart oluşturulamadı. Tekrar dene.” mesajı gösterilir.
- Kullanıcı paylaşım menüsünü iptal ederse hata bildirimi gösterilmez.
- Depolama kullanılamıyorsa rozetler o oturumda çalışmaya devam eder.
- Tarih değişiminde yeni gün kaydı başlar; geçmiş en fazla 31 gün tutulur.

## Erişilebilirlik

Rozetlerin kilit ve açık durumu yalnızca renkle anlatılmaz; metin ve ikon kullanılır. Kutlama katmanı ekran okuyucuya gereksiz parçacıklar duyurmaz. Canlı bölgeler yeni rozet ve paylaşım sonucunu duyurur. Reduced-motion tercihinde parçacık hareketi kapatılır.

## Test ve doğrulama

- Saf testler: güvenli başlangıç, puan, günlük en yüksek değer, dört rozet, üç günlük seri, 31 günlük sınır
- Kullanıcı metni testi: tarihî tema kelimeleri geri dönmez
- Mobil tarayıcı testi: bardak ekleme, rozet açılması, meydan okuma kartı, PNG indirme, kalıcılık ve yatay taşma
- 375 × 812 ekran görüntüsüyle görsel kontrol

## Kapsam dışı

- Kullanıcı hesabı ve profil fotoğrafı
- Canlı arkadaş listesi veya sunucu tabanlı sıralama
- Arkadaşların ilerlemesini otomatik senkronlama
- Push bildirimleri ve App Store dağıtımı

