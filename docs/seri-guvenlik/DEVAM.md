# Güven Sınırı serisi: devam kaydı

Seri, 2026-12-23'te başlayan elden geçirmede site sahibinin kararıyla ertelendi: 12 yazıdan ikisi (2 ve 5)
bitti, yarım kalan yok. Kullanıcı “Güven Sınırı serisine devam et” dediğinde önce bu dosyayı, sonra ortak
yolu anlatan [BOUN devam kaydını](../seri-boun/DEVAM.md) oku: amaç, ölçütler, akış, tutmayan yollar ve
yayımlama kuralı aynıdır. Kayıt kendiliğinden ya da zamanlanmış olarak çalıştırılmaz. Yeni yazı üretimi
(13 ve sonrası) ayrı iştir; onu [TRIGGER.md](TRIGGER.md) yürütür.

## Yazı yazı durum

<!-- durum:bas -->

12 yazı: 2 bitti, 0 yarım, 10 başlanmadı. Sıradaki: 1, “OWASP Top 10:2025'i Okumak: Liste Neyi Ölçer, Neyi Ölçmez?”.

| # | Yazı | Durum | Bulgu (yüksek/orta/düşük) | Özetinde açacağı terimler |
|---|---|---|---|---|
| 1 | OWASP Top 10:2025'i Okumak: Liste Neyi Ölçer, Neyi Ölçmez? | başlanmadı | 5/14/14 | owasp top 10, asvs, kanıt dosyası |
| 2 | Hata Yolunda Güvenlik: A10:2025'ten Doğrulanabilir Gereksinime | bitti | kapandı | karar alınamadı, fail-open, fail-closed, kısmi başarısızlık, giden kutusu, hata enjeksiyonu |
| 3 | Tehdit Modelleme: Güven Sınırını Çizmek, Varsayımı Yazmak | başlanmadı | 3/13/13 | tehdit modelleme, güven sınırı |
| 4 | Güvenli Varsayılanlar: Yapılandırma Bir Güvenlik Kararıdır | başlanmadı | 7/18/12 | güvenli varsayılan, yapılandırma kayması |
| 5 | Git'in Zihinsel Modeli: Dal Bir Kopya Değil, Bir İşaretçidir | bitti | kapandı | commit, ebeveyn, commit kimliği, dal, ata, imaj, sığ klon |
| 6 | Uzak Depoyla Eşitlenmek: fetch, pull, push ve origin/main Ne Zaman Değişir? | başlanmadı | 7/15/15 | uzak izleme dalı, yukarı akış dalı |
| 7 | Ayrışan Geçmişi Birleştirmek: Merge, Rebase ve Squash Neyi Değiştirir? | başlanmadı | 3/14/10 | birleştirme tabanı, birleştirme çatışması, rebase |
| 8 | Kod Kaybetmeden Geri Almak: Hangi Komut Neyi Değiştirir? | başlanmadı | 4/19/18 | geri döndürme, reflog |
| 9 | GitHub'da Ekip Akışı: Push, PR, Merge ve Dağıtım Ayrı Kararlardır | başlanmadı | 2/13/18 | deneme birleştirmesi, gerekli kontrol |
| 10 | Sürüm ve Dağıtım: Etiket, GitHub Release ve Geri Dönüş Yolu | başlanmadı | 3/10/21 | sürüm etiketi, imaj özeti, geri dönüş |
| 11 | Organizasyonda Erişim: Roller, Takımlar ve En Az Yetki | başlanmadı | 0/10/9 | en az yetki, etkin rol |
| 12 | Kuralı Platforma Yazmak: Ruleset, Dal Koruması ve Bypass | başlanmadı | 2/12/13 | ruleset, bypass |

<!-- durum:son -->

## İlk adım

Klonu ve yazım kopyasını BOUN kaydındaki gibi kur, sonra kalan on yazıyı tek grupta yazdır:

```bash
node tools/series/ozet-akisi/uret.cjs guvenlik-1 "Güven Sınırı kalanlar" guvenlik:1,3,4,6-12
python -X utf8 tools/series/ozet-akisi/al.py guvenlik:1,3,4,6-12
```

Harita ve bulgular `devam/harita/`, terim defteri `devam/terimler.json`, biten iki yazının raporu
`devam/yazim/`, yazı 8'in Git deneyleri `devam/deney/guvenlik-008/` altında. Haritayı yeniden çıkartma.

## Bu seriye özgü kurallar

- Yazılar birbirine numarayla değil konu adıyla gönderme yapar. Karar kartının sekiz maddesi sırasıyla kalır.
- Komut bloğu geçici klasörde gerçekten çalıştırılır; yazıdaki çıktı oradan gelir.
- 8, 9 ve 12'de zaten `revised_at` ve `revision_note` var: yeni bir düzeltme notu eskisini silmez, onu kapsar.

## Bekleyen borçlar

`ARASTIRMA.md` §29'daki bakım listesi, yazıya düşen satırlarıyla birlikte kapatılacak. Öne çıkanlar:

- **9:** deneme birleştirmesi artık yalnız gönderimde, birleştirme tabanı değişince ya da 12 saatte bir
  yenileniyor (19 Şubat 2026'dan beri); "son üretilen deneme birleştirmesi" diye anlatılmalı. Atıfsız
  Copilot isteklerine ek onay (önizleme). Düşük önemde: özel rolün kural düzenleme yetkisi, kural
  içgörüleri paneli, Enterprise Server 3.23.
- **10:** Actions kilit dosyası (28 Ekim 2026). 9 ve 10'da `github.blog` adresleri `blog.github.com` oldu.
- **8:** `--force-if-includes` hatası 2.98.0'da düzeldi. **6:** kimliksiz HTTPS klonlama kimlik isteyebiliyor
  (19 Ekim 2026).
- **6–10:** "macOS … kabuğu" blokları: zsh'de `PIPESTATUS` yok.
- **3, 6 ve 9:** "Kanıt, kapsadığı kadar konuşur" cümlesi Top 10 yazısına bağlanıyor, oysa ilk kez hata yolu
  yazısında geçiyor.
- **9 ve 12:** başka bir oturum yalnız eski kelime sınırı yüzünden kısaltmıştı (`git diff 69833ee 9c27672`);
  "tek başına" ve "birlikte açılırsa" koşulları geri gelmeli.
- §29'un iki satırı yazı 5 ile kapandı (40 karakterlik kimlik ve SHA-256, kural göndermesi); işaretlenmedi.
- Kelime sınırı isteyen eski satırlar `HANDOFF.md`, `YOL-HARITASI.md` (karar 6) ve `.wolf/cerebrum.md`
  dosyalarında duruyor; üçünde de "3.600" ve "kelime" diye ara. Ortak standart kelime sınırı istemiyor.

**Bilinen kusur:** yazı 5'in özeti uzun; seriye dönünce kısaltılıp yeniden sınanmalı.
