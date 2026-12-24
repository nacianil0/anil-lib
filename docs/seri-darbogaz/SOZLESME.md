# "Darboğaz: Bir Sistemi Ne Yavaşlatır, Ne Hızlandırır?" — Seri Sözleşmesi

Serinin kalıcı kuralları. Tam metnin ve öğretici özetin nasıl yazıldığı [ortak standarttadır](../seri-ortak/STANDART.md);
bu dosya yalnız seriye özgü olanı taşır, çelişirse ortak standart geçerlidir. Sözleşme depo sahibinin açık talebiyle
değişir; değişikliğin notu sona yazılır.

Oluşturma: 2026-12-23

## 1. Okur, tez ve sınır

- **Okur:** yaklaşık beş yıllık full-stack geliştirici. C#, .NET, React, SQL Server ve EF Core ile kurumsal yazılım yazar,
  Python bilir, yapay zekâ ajanlarını yoğun kullanır. Kod yazmada deneyimlidir; kullandığı araçların kuramsal temelini
  bildiği varsayılmaz.
- **Serinin sonunda çözebildiği problem:** İlk kez gördüğü bir sistemin tarifi ve iş yükü önüne konduğunda, onu çalıştırmadan
  iş hacmini ve gecikmesini bir büyüklük mertebesi içinde tahmin eder. Onu sınırlayan kaynağı gösterir, önerilen
  hızlandırmalardan hangisinin işe yaramayacağını söyler ve kendi tahminini çürütecek ölçümü tasarlar.
- **Tez:** Bir sistemin hızını çoğu anda tek bir kaynak belirler. Performans muhakemesi o kaynağı ölçmeden önce tahmin
  etmek, sonra tahmini çürütmeye çalışmaktır.
- **Vermediği:** Profil aracı kullanım kılavuzu ya da mikro iyileştirme listesi değildir. Hesap iyi bir ilk tahmin verir,
  ölçümün yerini tutmaz.
- **Konu ölçütü:** Bugünkü araçlar ortadan kalksa da öğrenilen, mühendislik kararına yön verebilmeli.
- **Boyut:** Tam 30 yazı, yedi faz; 30. yazı sınavdır. Yazı sayısı, faz sırası, ad ve rota depo sahibine sorulmadan
  değişmez.

## 2. Dosyalar ve kimlik

| Ne | Nerede |
|---|---|
| Tam metin | `content/series-darbogaz/articles/<kategori>/<slug>.md` |
| Öğretici özet | `content/series-darbogaz/ozetler/<slug>.md` |
| Şekiller | `content/series-darbogaz/assets/<slug>/*.svg` |
| Katalog | `content/series-darbogaz/catalog.json` |
| Sitedeki yol haritası | [content/series-darbogaz/roadmap.json](../../content/series-darbogaz/roadmap.json) |
| Rota | `/darbogaz`, `/darbogaz/<slug>`; giriş yapan herkese açık |

- Frontmatter alanları öteki serilerle aynıdır: `article_id` (`article_<uuid>`), `slug`, `category`, `level`,
  `reading_order`, `summary`, `tags`, `content_hash`, `classification_version: 1`, `classification_batch` (ilk tur 0);
  gerekirse `revised_at` ve `revision_note`.
- `level` bütün yazılarda `intermediate`: okur deneyimlidir, konunun kuramı onun için yenidir.
- Başlık [roadmap.json](../../content/series-darbogaz/roadmap.json) ile birebir aynıdır.

| Faz | `category` ve klasör | Görünen ad |
|---|---|---|
| 1 | `zaman-ve-olcum` | Zaman ve ölçüm |
| 2 | `verinin-yeri` | Verinin yeri |
| 3 | `birlikte-calisma` | Birlikte çalışma |
| 4 | `yuk-ve-kuyruk` | Yük ve kuyruk |
| 5 | `disk-ve-mesafe` | Disk ve mesafe |
| 6 | `yeni-donanim` | Yeni donanım |
| 7 | `darbogaz-sinavi` | Sınav |

## 3. Yazının taşıması gerekenler

Aşağıdakiler yazının ne yapacağını söyler; hangi başlıkla ya da hangi sırayla yapacağını konu belirler.

1. **Açılış.** İlk 150 kelimede iş yerinden somut bir durum ve sayılar. Aynı açılış türü (toplantı, olay raporu, ölçüm
   tablosu, kod parçası, satıcı iddiası, fatura, grafik, günlük kaydı) art arda iki yazıda kullanılmaz.
2. **Tahmin anı.** Okur cevabı görmeden önce bir sayı ya da seçim söyleyebilecek kadar bilgi alır ve buna davet edilir. Davet
   anlatının bir cümlesidir; etiketi, kutusu ya da sabit yeri yoktur. Sonraki paragraf cevabı hemen vermez.
3. **Cevap.** Sonuç, onu belirleyen mekanizma ve sezginin nerede yanıldığı. Makul yanlış tahmin küçümsenmez; neden makul
   göründüğü yazılır.
4. **Kararın döndüğü yer.** En az iki koşul, her biri yeni seçimiyle birlikte: "tablo önbelleğe sığıyorsa şunu seç".
5. **Deneyebileceği bir şey.** Okurun yarım saatte yapıp kendi tahminiyle karşılaştırabileceği bir deney ya da hesap.
6. **Köprü.** Yazının son sözü, yol haritasında sıradaki yazının Köprü sorusudur. Soru bu yazıda kurulan bilgiden doğar,
   cevabı ima edilmez, yazı numarası geçmez.
7. **Yük.** En çok üç yeni kavram; ilk geçişte Türkçe ve İngilizce adıyla. Fazlası sonraki yazıya kalır.
8. **Sayı.** Kaynaktan gelen sayı koşuluyla, kendi ölçümümüz 6. bölümdeki ortam kuralıyla yazılır.
9. **Kanıt etiketi.** Kanıtlanmış (ispatı ve varsayımları), ölçülmüş (kim, hangi koşulda, ne zaman), yaygın kanı (uzman
   görüşü güçlü, ispat yok), öngörü (tarihi ve "ne görürsek fikrimizi değiştiririz"). Geleceğe uzanan bir teknolojiyi
   işleyen yazı bunu tabloyla verir; satırları yol haritasının durum tablosundadır.
10. **Kod.** C# ve T-SQL, gerekirse kısa Python. Mekanizma ürün adından bağımsız anlatılır; ürün davranışı sürüm ve tarihle
    yazılır.
11. **Bağımsızlık.** Öteki serilere gönderme ya da bağlantı yok. Orada kurulmuş bir kavram gerekiyorsa en çok üç cümlede
    yeniden kurulur.
12. **Gizlilik.** Depo herkese açık. İşveren, müşteri, gerçek kişi ve gerçek sistem verisi geçmez; örnekler kurgusaldır.
    Şirketlerin kendi yayımladığı ölçümler kaynağıyla kullanılabilir.
13. **Faz kapanışı.** Sınav dışındaki her fazın son yazısı eski sorulardan en az ikisini yeni sayılarla sorar ve okura föyün
    bir satırını kendi işindeki bir sistem için doldurtur. 29. yazıya gelindiğinde beş satırın hepsi en az bir kez
    doldurulmuştur.
14. **Uzunluk.** Konu belirler. Eksik mekanizma dolgu cümleyle kapatılmaz.

Şekiller için: [AI sözleşmesi, 6. bölüm](../seri/SOZLESME.md).

## 4. Cevap nerede durur

- **Öğretici özet:** İlk cümle ilkeyi söyler. Açılış sorusunun cevabı, okurun bir an düşünebileceği kısa bir kurulumdan sonra
  gelir; saklanmaz, tam metne ertelenmez.
- **Kısa tanıtım, başlık, etiket, ara başlık, şekil altı ve alt metin** cevabı sızdırmaz. Ara başlıklar okuyucunun
  İçindekiler panelinde görünür. Tahminden önceki şekil yalnız verileri gösterir.
- Commit mesajı, PR, sohbet ve HANDOFF cevap içermez. Cevaplar yalnız yazının kendisinde, öğretici özetinde ve başında uyarı
  taşıyan iki belgede durur: [YOL-HARITASI.md](YOL-HARITASI.md) ve [ARASTIRMA.md](ARASTIRMA.md).

Bunu mekanik denetim görmez. Yazıyı yazmamış bir okur metni okur ve nerede durup tahmin yapabildiğini, kararı döndüren
koşulları ve kapanış sorusunu metinden gösterir.

## 5. Teknoloji Föyü

Serinin okura bıraktığı araç. Beş soru, bilinmeyen bir sistemin hızını çalıştırmadan tahmin etmeye yeter:

1. İş birimi ne, günde ve en yoğun anda kaç tane?
2. İş birimi başına kaç bayt taşınıyor, kaç gidiş dönüş var?
3. Aynı anda içeride kaç iş olabilir?
4. Hangi kaynak önce dolar, tavan ne?
5. Bu tahmini hangi ölçüm çürütür?

**Sınav (30. yazı)** föyün tamamını ipucusuz kullandırır: okur iş hacmini ve gecikmeyi tahmin eder, darboğazı gösterir, üç
hızlandırma önerisini sıralar ve tahminini çürütecek ölçümü yazar. Bağlayıcı şartname
[yol haritasının son kaydındadır](YOL-HARITASI.md#faz-7-sınav); problemin kendisi yayımlanana kadar hiçbir belgede durmaz.

## 6. Ölçüm ve kaynak

- **Ortam.** Kendi ölçümümüz işlemci, işletim sistemi, sürümler, komut ve tekrar sayısıyla yazılır; makine başka işle
  doluysa yükü de. Bunlar okumayı bölmez: `## Kaynakça`'nın son maddesinde, *Kendi ölçümlerimiz* adıyla bir kez durur.
  Metindeki ölçüm cümlesi sonucu yorumlamak için gerekeni söyler: kaç tekrar, ortanca mı ortalama mı, neyin yapay olduğu;
  yük sonucu değiştiriyorsa onu da. Yazı başına iki üç ölçüm yeter, gerisi [ARASTIRMA.md](ARASTIRMA.md)'de kalır.
- **.NET ve SQL Server iddiası** orada denenir ya da denenmediği yazılır. Başka dilde ya da veritabanında görülen etki .NET'e
  taşınmaz.
- **Oran**, yuvarlanmış sayıdan türetilmez.
- **Taklit edilen koşul** (yapay gecikme, ayarlanmış süre, benzetim) ölçüm cümlesinde söylenir.
- **Yeniden üretilemeyen etki.** Açılış sorusunun dayandığı etki yeniden üretilemiyorsa soru değişir; gerekçesi yol
  haritasının değişiklik kaydına yazılır.
- **Açılmayan kaynak.** İddia başka bir birincil kaynakla doğrulanır ya da yazıdan çıkar. Künyenin eşleşmesi iddianın
  doğrulanması değildir.
- Denemeler deponun dışında, atılabilir yerel bir veritabanında yapılır; canlı veritabanına ve siteye yazılmaz. Sonuç ve ortam
  [ARASTIRMA.md](ARASTIRMA.md)'ye girer, ham çıktı girmez.

## 7. Terimler

Sitede yerleşmiş karşılıklar: ajan · transaction (çevrilmez) · değişmez · eşgüçlü · giden kutusu · kısmi başarısızlık ·
yalıtım düzeyi · sıralanabilirlik · yazma çarpıklığı · anlık görüntü yalıtımı · kilitlenme (yalnız deadlock; satıcıya
bağımlılık için kullanılmaz) · önbellek satırı · çalışma kümesi · iş hacmi · bant genişliği · çatı çizgisi · yığınlama ·
taban oranı · taban çizgisi · karar verilemez · NP-tam.

Serinin açtığı yeni terimler [HANDOFF.md](HANDOFF.md)'deki terim defterine yazılır; aynı kavram sonraki yazılarda aynı adla
geçer.

## 8. Kapılar

```bash
node tools/series/check-series-content.cjs --series=darbogaz
node tools/series/check-series-svg.cjs content/series-darbogaz/assets
node tools/series/sync-series-hashes.cjs --series=darbogaz
node tools/series/check-series-ozet.cjs --series=darbogaz
pnpm check
```

Hepsi geçer ve sayfa açık, koyu ve sepya temada, dar ve geniş ekranda, iki görünümde de gerçek render'da incelenir. Sıra ve
yazma komutları [TRIGGER.md](TRIGGER.md)'dedir.

## 9. Revizyon ve pilot

- `revised_at` ve `revision_note` için tek kural: [AI sözleşmesi, 12. bölüm](../seri/SOZLESME.md).
- İlk beş yazı pilottu. Beşinciden sonra bekleme kuralını depo sahibi 24 Aralık 2026'da kaldırdı; pilotta çıkan kusurlar 10.
  bölümde. Okurun geri bildirimi geldiğinde bu sözleşme ona göre düzeltilir.

## 10. İlk yazılardan çıkan denetim soruları

Yazı bitmeden tek tek sorulur. İlkini ilk beş yazının beşinde de denetim buldu.

1. Verilen kural ve eşik, yazının kendi örneğinde, ölçümünde ve kararı döndüren her koşulda doğru sonucu veriyor mu? Okurun
   kendi işine örnek alacağı satır ve tablo da buna girer.
2. Okur her sonucu metindeki sayılarla yeniden bulabiliyor mu? Ölçülen değer hesaptakinden ayrılıyorsa söylenmiş mi?
3. Ölçüm cümlesi düzeneğini, tekrarını, süresini ve neyin yapay olduğunu söylüyor mu? İki düzenek tek düzenek gibi anlatılmış mı?
4. Tam metinde koşula bağlanan karar ve sayı, özette de koşuluyla mı duruyor?
5. "Kendin dene", yazan ya da gönderen bir işi yineletiyor mu? Eşzamanlı ve `async` işte tutuyor mu? Okur kendi verisini nereye
   koyacağını biliyor mu?
6. Kaynağa söylemediği bir itiraz ya da genelleme yüklenmiş mi?
7. Kısa tanıtım ve ara başlıklar cevabın yönünü de sezdirmiyor mu?
8. Sona doğru kararı değiştirmeyen durumlar art arda sayılmış mı?
9. Eşiğin nereden geldiği yazıyor mu? Yazarın seçimiyse öyle denmiş mi?
10. Ölçümün sonucunu gerçekten söylenen neden mi belirliyor, yoksa sıra, ısınma ya da hazırlık mı? Ölçülmemiş neden "çünkü" ile
    verilmiş mi, koşudan koşuya değişen oran tek sayı gibi yazılmış mı?
11. Kural sözcüğü sözcüğüne okununca da doğru mu? Pay ve oranda neyin neye oranlandığı cümlede duruyor mu?
12. Tahmin daveti iki yolu da açık bırakıyor mu, kanıtın yerini göstererek cevabı daraltıyor mu?
13. Son düzeltmede eklenen her cümle, ilk metin gibi yeniden denetlendi mi?

## Değişiklik notları

- **2026-12-23:** Sözleşme kuruldu.
- **2026-12-24:** Pilot freni kalktı, 10. bölüm eklendi; 5. yazının bulgularıyla dört soru daha geldi.
- **2026-12-24:** Ölçümün ortamı metnin içinden Kaynakça'nın son maddesine alındı (6. bölüm). İlk iki yazının taslağında
  parantez içindeki işlemci, sürüm ve komut listeleri okumayı bölüyordu.
