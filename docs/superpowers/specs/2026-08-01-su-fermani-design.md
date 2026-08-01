# Su Fermanı — Tasarım Belgesi

## Amaç

Seda'nın gün içinde su içmesini eğlenceli ve görünür hale getiren, telefonda tarayıcıdan kullanılabilen tek ekranlı bir web uygulaması oluşturmak.

## İlk sürüm kapsamı

- Günlük hedef: 8 bardak.
- Büyük bir “Bir bardak içtim” eylemi ve geri alma seçeneği.
- 15, 30, 45 veya 60 dakikalık tarayıcı içi hatırlatma.
- Hatırlatma zamanı geldiğinde ses, titreşim destekleniyorsa titreşim ve ekranda “ferman” mesajı.
- Günlük ilerleme ve seçilen hatırlatma aralığının `localStorage` içinde saklanması.
- Tarih değiştiğinde ilerlemenin otomatik sıfırlanması.
- iPhone ve küçük ekranlar öncelikli, masaüstünde de düzgün çalışan responsive düzen.

## Kapsam dışı

- Uygulama kapalıyken iPhone sistem bildirimi.
- Hesap, sunucu, senkronizasyon veya sağlık uygulaması entegrasyonu.
- App Store dağıtımı.

## Görsel yön

Tema “Padişahın Su Fermanı”: gece laciverti zemin, turkuaz su tonları ve ölçülü altın vurgular. Arayüz tarihî bir kostüm gibi değil; güncel, okunaklı ve eğlenceli olacak. Ana imza öğesi, su içildikçe dolan büyük bir ferman mührü/bardak göstergesidir.

## Mimari ve bileşenler

Uygulama bağımlılıksız statik HTML, CSS ve JavaScript olarak kurulacak:

- `index.html`: erişilebilir semantik yapı ve uygulama bölgeleri.
- `styles.css`: responsive tasarım, hareket ve reduced-motion uyumu.
- `app.js`: durum yönetimi, günlük sıfırlama, zamanlayıcı, kalıcılık ve geri bildirim.

Durum tek bir nesnede tutulur: tarih, içilen bardak sayısı, hedef, aralık, hatırlatma açık/kapalı bilgisi ve sıradaki hatırlatma zamanı. Her değişiklikten sonra görünüm güncellenir ve durum kaydedilir.

## Hata ve sınır durumları

- Depolama kullanılamazsa uygulama o oturumda çalışmaya devam eder.
- Ses veya titreşim desteklenmezse görsel ferman yine gösterilir.
- Sayaç 0'ın altına inmez; hedef aşılırsa başarı durumu korunur.
- Sekme uykuya girip geri açıldığında geçmiş zaman kontrol edilir ve hatırlatma yeniden planlanır.

## Doğrulama

- Temel durum mantığı için otomatik JavaScript testleri.
- Mobil viewport'ta tarayıcı kontrolü: hedef artırma, geri alma, aralık seçimi, hatırlatma açma/kapatma ve yeniden yüklemede kalıcılık.
- Klavye odağı, kontrast ve reduced-motion kontrolü.

