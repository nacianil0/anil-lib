# Güven Sınırı serisi: devam kaydı

2026-12-23'te başlayan elden geçirme 2026-12-24'te bitti: 12 yazının tam metni düzeltildi, hepsine öğretici
özet yazıldı ve hepsi bağımsız okur ile denetçiden geçti. Elden geçirilecek yazı kalmadı. Kullanıcı “Güven
Sınırı serisine devam et” derse bunu söyle; yeni yazı üretimi (13 ve sonrası) ayrı iştir ve onu
[TRIGGER.md](TRIGGER.md) yürütür. Kayıt kendiliğinden ya da zamanlanmış olarak çalıştırılmaz.

## Yazı yazı durum

<!-- durum:bas -->

12 yazı: 12 bitti, 0 yarım, 0 başlanmadı. Seri bitti.

| # | Yazı | Durum | Bulgu (yüksek/orta/düşük) | Özetinde açacağı terimler |
|---|---|---|---|---|
| 1 | OWASP Top 10:2025'i Okumak: Liste Neyi Ölçer, Neyi Ölçmez? | bitti | kapandı | owasp top 10, asvs, kanıt dosyası |
| 2 | Hata Yolunda Güvenlik: A10:2025'ten Doğrulanabilir Gereksinime | bitti | kapandı | karar alınamadı, fail-open, fail-closed, kısmi başarısızlık, giden kutusu, hata enjeksiyonu |
| 3 | Tehdit Modelleme: Güven Sınırını Çizmek, Varsayımı Yazmak | bitti | kapandı | tehdit modelleme, güven sınırı |
| 4 | Güvenli Varsayılanlar: Yapılandırma Bir Güvenlik Kararıdır | bitti | kapandı | güvenli varsayılan, yapılandırma kayması |
| 5 | Git'in Zihinsel Modeli: Dal Bir Kopya Değil, Bir İşaretçidir | bitti | kapandı | commit, ebeveyn, commit kimliği, dal, ata, imaj, sığ klon |
| 6 | Uzak Depoyla Eşitlenmek: fetch, pull, push ve origin/main Ne Zaman Değişir? | bitti | kapandı | uzak izleme dalı, yukarı akış dalı |
| 7 | Ayrışan Geçmişi Birleştirmek: Merge, Rebase ve Squash Neyi Değiştirir? | bitti | kapandı | birleştirme tabanı, birleştirme çatışması, rebase |
| 8 | Kod Kaybetmeden Geri Almak: Hangi Komut Neyi Değiştirir? | bitti | kapandı | geri döndürme, reflog |
| 9 | GitHub'da Ekip Akışı: Push, PR, Merge ve Dağıtım Ayrı Kararlardır | bitti | kapandı | deneme birleştirmesi, gerekli kontrol |
| 10 | Sürüm ve Dağıtım: Etiket, GitHub Release ve Geri Dönüş Yolu | bitti | kapandı | sürüm etiketi, imaj özeti, geri dönüş |
| 11 | Organizasyonda Erişim: Roller, Takımlar ve En Az Yetki | bitti | kapandı | en az yetki, etkin rol |
| 12 | Kuralı Platforma Yazmak: Ruleset, Dal Koruması ve Bypass | bitti | kapandı | ruleset, bypass |

<!-- durum:son -->

## Yeni yazı ya da düzeltme gelirse

Amaç, ölçütler, akış ve tutmayan yollar [BOUN devam kaydındadır](../seri-boun/DEVAM.md). Harita ve bulgular
`devam/harita/`, terim defteri `devam/terimler.json`, yazı 8'in Git deneyleri `devam/deney/guvenlik-008/`
altında. Yazı kapısı karşılaştırmayı `c6948b1` commit'ine göre yapar; o günden sonra yayımlanan bir yazıda
`--taban=HEAD` ver.

- Yazılar birbirine numarayla değil konu adıyla gönderme yapar. Karar kartının sekiz maddesi sırasıyla kalır.
- Komut bloğu geçici klasörde gerçekten çalıştırılır; yazıdaki çıktı oradan gelir. 6–10 ve 12'nin blokları
  yeni açılan bir `bash`'te koşar ve `exit` ile biter, çünkü okurun Git ayarlarını o kabukta kapatır.
- Yeni bir düzeltme notu eskisini silmez, onu kapsar.
- Bir yazı değişince ona gönderme yapan yazılara da bak: 4'teki düzeltme 3 ve 5'te üç cümleyi değiştirdi.

## Kapanan borçlar

`ARASTIRMA.md` §29'daki bakım listesi kapandı. Eski kelime sınırı (3.600) üç belgeden kalktı; o yüzden
kısaltılan yerler 9 ve 12'de yeniden açıldı. Yazı 5'in özeti 587 kelime: yedi kavram açtığı için kısaltılmadı.

## Doğrulanamayanlar

- GitHub'ın ruleset, birleştirme kuyruğu ve organizasyon rolleri gerçek bir organizasyonda denenmedi;
  anlatım belgelere, yayımlanan GraphQL şemasına ve yerel deney deposuna dayanıyor. Metinler bunu söylüyor.
- 8'deki `gc.reflogExpire` ayar bloğu çalıştırılmadı, çünkü okurun kullanıcı düzeyindeki Git ayarını değiştirir.
