# Güvenlik Politikası

## Desteklenen sürüm

Ada Su küçük, statik bir web uygulamasıdır. Yalnızca varsayılan daldaki güncel
sürüm güvenlik düzeltmeleri için desteklenir.

## Güvenlik açığını özel olarak bildirme

Bir güvenlik sorununu herkese açık issue, discussion veya pull request olarak
paylaşmayın. GitHub'daki
[özel güvenlik bildirimi](https://github.com/trugurpala/ada-su/security/advisories/new)
ile taslak Security Advisory oluşturun.

Şunları ekleyin:

- Etkilenen dosya veya davranış
- Güvenli ve olabildiğince küçük yeniden üretme adımları
- Olası etki
- Kullandığınız tarayıcı ve cihaz

Gerçek kimlik bilgisi, özel veri veya başka kişilere ait bilgi eklemeyin.
Bildirim alındıktan sonra kapsam doğrulanır ve uygun düzeltme yolu özel kanal
üzerinden paylaşılır.

## Kapsam

Kapsama giren örnekler:

- Yerel uygulama verisini beklenmedik biçimde açığa çıkaran hata
- Paylaşım kartı veya tarayıcı API'lerinin güvensiz kullanımı
- Proje dosyası ya da GitHub Actions yapılandırması açığı

Kapsam dışında kalanlar:

- Uygulamada bulunmayan arka uç veya hesap sistemlerine yönelik bildirimler
- Uygulama kapalıyken hatırlatmanın çalışmaması
- Sağlık sonucu, kesintisiz bildirim veya veri yedekleme beklentileri
