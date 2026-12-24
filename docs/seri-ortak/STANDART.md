# Öğretici özet ve tam metin: serilerin ortak standardı

Bu dosya, sitedeki her serinin bugünkü ve gelecekteki yazıları için geçerlidir. Bir yazının iki
metnini, bunların nasıl yazıldığını ve nasıl güncel tutulduğunu tek yerde tanımlar. Serilerin
sözleşmeleri, trigger'ları, handoff'ları ve şablonları buraya bağlanır, kuralı kopyalamaz. Bir seri
sözleşmesi yalnız o seriye özgü olanı ekler: okur kitlesi, kaynak kuralları, terimler, araçlar.

Çelişki çıkarsa sıra şudur: yayımlanmış gerçek (dosya, katalog, test sonucu), bu standart, serinin
sözleşmesi. Standart yalnız kullanıcının açık talebiyle değişir; değişikliğin notu sona yazılır.

## 1. Üç metin, üç ad

| Ad | Nerede durur | Ne iş yapar |
|---|---|---|
| **Kısa tanıtım** (`summary`) | Yazının frontmatter'ı; katalogda bir kopyası | Kartta ve sayfa açıklamasında yazıyı tanıtır. Bir iki cümledir, öğretmez. |
| **Öğretici özet** (`ozet`) | `content/<seri>/ozetler/<slug>.md` | Yazının fikrini tek başına öğretir. Okuyucudaki **Özet** görünümüdür. |
| **Tam metin** | `content/<seri>/articles/<kategori>/<slug>.md` | Kanıtı, ara adımları, uygulamayı ve tartışmayı taşır. Okuyucudaki **Tam metin** görünümüdür. |

"Özet" sözcüğü belgelerde ve kodda yalnız ikincisi için kullanılır. Kısa tanıtımın iki kopyası
farklıysa hash denetimi düşer; kaynak frontmatter'dır.

## 2. Öğretici özet

Bir okur seriyi baştan sona yalnız özetlerle izleyebilmeli. Özeti bitirdiğinde fikri kendi
cümleleriyle açıklayabilmeli, benzer bir durumda kullanabilmeli ve hangi koşulda geçmediğini
söyleyebilmeli.

- Tam metni düzenledikten sonra, onun son hâlinden özgün olarak yazılır.
- İlk cümle temel fikri anlaşılır kılar. Sonra okurun bu fikre nasıl ulaşacağı, fikrin neyi
  açıkladığı ve hangi koşulda geçerli olduğu doğal bir akışla gelir.
- Ana fikir, amaç, gerekçe, örnek ve çıkarım yazarın denetim listesidir. Bunlar her yazıda
  tekrarlanan beş başlığa çevrilmez; okura başlık ya da kontrol listesi olarak gösterilmez.
- Sonucu değiştiren varsayım, istisna, karşı örnek ve belirsizlik korunur.
- Kritik terim ilk gerektiği yerde, yaptığı işle açıklanır. Şekil olmadan mantık kayboluyorsa
  şeklin öğrettiği özette de anlatılır.
- Uzunluğu konu belirler. Kısa fikir uzatılmaz, zor fikrin gerekçesi kelime sınırına kurban
  edilmez. Özet, tam metne göre belirgin zaman kazandırır.
- Bölümleri sıralamak, giriş paragrafını kopyalamak ya da asıl cevabı tam metne saklamak özet
  değildir.
- Önceki fikir yalnız gerektiğinde tek cümleyle hatırlatılır.
- Sıradaki yazının cevabı verilmez.
- Özetteki her olgu, sayı ve koşul tam metindekiyle aynıdır.

Bir özette açıklanmadan geçen kritik terim, aynı serinin daha önceki bir özetinde açıklanmış
olmalıdır. Okur bir terimi yirmi yazı önce gördüyse yaptığı işi bir yan cümleyle hatırlatmak çoğu
zaman yeniden tanımlamaktan iyidir.

## 3. Tam metin

- Kanıtı, ara adımları, uygulamayı ve tartışmayı derinleştirir; özetin söylediğini girişinde
  yinelemez.
- İyi çalışan bölümler korunur. Aynı fikri yeniden duyuran girişler, uzun hatırlatmalar, yapay
  merak cümleleri, gereksiz tarihçe ve metnin ne yapacağını anlatan paragraflar çıkar.
- Açılan yer; zor bir geçişi açıklamaya, belirleyici örneği tamamlamaya ya da yanlış bir sezgiyi
  düzeltmeye harcanır.
- Okura "sen" denir. Zekâsına güvenilir, yeni bir terimi bildiği varsayılmaz.
- Her konu aynı problem, tahmin, kutu ve kapanış sırasına sokulmaz. Bazen bir gözlem, bazen kısa
  bir deney, bazen tek bir karşı örnek daha iyi öğretir.
- "Kendini yokla", "Sesli anlat", "Teşhis et" ve "Sırada ne var" tek tek değerlendirilir. İşe
  yarayan düşünme anı anlatının içine taşınır, okura sürekli sınanıyormuş hissi veren kalıp kalkar.
  Toplu silme yapılmaz.
- Güven Sınırı'nın karar kartı gibi seriye özgü araçlar, okurun işinde kullanacağı bir şey
  verdikleri yerde kalır.
- Başlık, soru, tablo, şekil ve kod, okura kazandırdığı açıklık kadar yer tutar.
- Kanıtın sınırı, yazarın çıkarımı ve açıklama için kurulan örnek birbirinden ayrılır. Eski bilgi
  bugünün kuralı gibi aktarılmaz.
- Doğrulanamayan iddia uydurulmaz: çıkar ya da belirsizliğiyle yazılır. Bot duvarı aşılmaz.

## 4. Aranan anlatım

Bunlar niyeti gösterir. Konuya göre daha iyi bir anlatım seçilebilir; hiçbiri şablona, kelime
sayısına ya da konu listesine çevrilmez.

**Bir kavrama neden ihtiyaç duyulduğunu göster.** "Bedava" geçen her e-postayı çöpe atan bir filtre,
iş arkadaşının "Eğitim bedava mı?" mesajını da siler. Göndereni istisna listesine ekleyebilirsin.
Peki yarın aynı soruyu başka biri sorarsa? Spam olan ve olmayan mesajlardan örnekler verdiğinde
model, hangi ipuçlarının bir araya gelince spam ihtimalini artırdığını öğrenebilir. Filtrenin işe
yarayıp yaramadığını görmek için ona eğitimde hiç görmediği mesajlar gösterirsin.

**Mekanizmayı görünür kıl.** Üç evin metrekaresini ve satış fiyatını biliyorsun. Hepsi için tek bir
metrekare fiyatı seçip tahminde bulunuyorsun. Bu fiyatı biraz artırınca bir tahmin iyileşiyor, ikisi
kötüleşiyor. Peki toplamda daha iyi bir tahmin mi yaptın? Hataları tek bir puanda toplamak için
seçtiğin kurala kayıp fonksiyonu denir. Puanın hangi yönde azaldığını eğimden anlayıp fiyatı o yönde
küçük adımlarla güncelleyebilirsin. Adımı fazla büyütürsen en iyi değeri geçip hatayı artırabilirsin.

**Ders kitabı havasını bir karşı örnekle kır.** Kökü 10 olan bir arama ağacında sağa 15'i, 15'in
soluna 8'i koydun. Her çocuk kendi ebeveynine göre doğru tarafta. Şimdi 8'i ara. İlk adımda 10'dan
sola gittiğin için ağacın içinde duran 8'i bulamayacaksın. Sağ taraftaki bütün değerlerin 10'dan
büyük olması gerektiğini bu başarısız arama açıklıyor.

## 5. Bir özet baştan sona nasıl akar

"Sonraki Kelimeyi Tahmin Etmek: Dil Modelinin Doğuşu" için aranan akış:

> Bir dil modeli, buraya kadar yazdıklarına bakıp sırada gelebilecek her metin parçası için bir
> olasılık hesaplar. Bu parça, yani token, bir kelime ya da kelimenin bir bölümü olabilir. Modelin
> verdiği olasılıklara göre bir parça seçilir, metne eklenir ve aynı işlem yeni bağlamla tekrarlanır.
> Eğitim için gereken örnekler metnin içinde hazırdır. Gerçek metinde sıradaki parça belli olduğu
> için modelin ona ne kadar olasılık verdiğini ölçebilir, düşük olasılık verdiğinde ayarlarını buna
> göre değiştirebilirsin.
>
> "Hava çok …" ve "Çorba çok …" cümlelerini tamamla. Yalnızca son kelimeye bakarak sayım yapan bir
> model, yani bir bigram modeli, ikisinde de "çok" gördüğü için aynı olasılıkları verir. Bir kelime
> daha geriye bakmak bu kez işe yarar. Peki son on kelimeyi hesaba katsak sorun çözülür mü?
>
> Tahminini geçmişte gördüğün dizileri sayarak yapıyorsan aradığın dizi uzadıkça birebir eşleşme
> bulmak zorlaşır. "Kedi minderde uyuyor" cümlesini görmüş olabilirsin. "Köpek minderde uyuyor"
> cümlesini hiç görmemiş olman onu tuhaf yapmaz. Sinir ağı, sıradaki kelimeyi tahmin etmeyi
> öğrenirken benzer yerlerde kullanılan kelimeler için benzer sayısal temsiller de öğrenebilir.
> Böylece bir cümleden öğrendiği ilişkiyi diğerine taşıyabilir.
>
> Peki modelin tahminleri iyileşti mi? Bunu ölçmenin bir yolu, gerçek metnin modeli ortalama ne kadar
> şaşırttığına bakmak. Bu ölçüye perplexity deniyor. Aynı sözlük ve parçalama yöntemiyle aynı test
> metninde daha düşük perplexity, gerçekleşen parçalara genel olarak daha yüksek olasılık verildiği
> anlamına gelir. Daha iyi çeviri yapıp yapmadığını öğrenmek içinse çeviriyi ayrıca sınamalısın.
>
> Büyük bir dil modeline ne istediğini birkaç örnekle gösterdiğinde bazen ek eğitim vermeden de sonuç
> alırsın. Bir becerinin tam olarak ne zaman ortaya çıktığını söylemekse daha zor. Dört basamaklı bir
> sonuçta üç basamağı doğru bulan model de hiçbirini tutturamayan model de sıfır puan alıyorsa ilk tam
> doğru cevap sana ani bir sıçrama gibi görünür. Puanlama biçimi, öncesindeki ilerlemeyi gizlemiş
> olabilir.

Bu metin bir örnektir, yayındaki özetin kendisi değildir. Yayındaki özet yazının son hâlinden
yazılır ve örneğin atladığı fikirleri (cümle olasılığının çarpımla bulunması, geçmişi budamanın bir
yaklaştırma olması, perplexity sayısının okunuşu, ölçeğin kazandırdığı) gerektiği kadar taşır.

## 6. Özet dosyası

```markdown
---
article_id: article_…          # yazınınkiyle aynı
slug: …                        # yazınınkiyle aynı
source_hash: sha256:…          # özetin, okunup onaylandığı tam metnin content_hash değeri
approved_at: YYYY-MM-DD        # bu onayın tarihi
explains: ["…"]                # bu özetin açıkladığı terimler
relies_on: ["…"]               # açıklamadan kullandığı, daha önceki bir özette açıklanmış terimler
---
Düz anlatı. Başlık, görsel ve ham HTML yok; formül gerekiyorsa sözle söylenmiş hâliyle birlikte.
```

Özet önceden yazılır ve yazıyla birlikte depoda sürümlenir. Sayfa açılırken özet üretilmez, hiçbir
modele istek gitmez.

Onay bir okumanın kaydıdır. Tam metin değişince özet kendiliğinden güncel sayılmaz: hash eşitleme
aracı yalnız "özet yeniden okunmalı" der, denetim düşer. Özeti yeni metinle yeniden okuyup gerekiyorsa
düzelten kişi, yazıyı adıyla vererek onaylar:

```bash
node tools/series/ozet-onayla.cjs --series=<seri> <slug> --write
```

Aracın "hepsini onayla" seçeneği yoktur.

## 7. Bir yazının yolu

1. **Oku.** Şekil, tablo, kod, kaynak ve düzeltme notlarıyla baştan sona. Durum kaydına yazıya özgü iki
   cümle yaz: savunduğu fikir ve onu geçersiz kılan koşul.
2. **Sına.** Hesabı yeniden yap, kodu çalıştır, kuşkulu iddianın kaynağını aç. Anlamı değiştiren
   düzeltme birincil kaynaktan doğrulanır ve tarihlenir.
3. **Tam metni düzenle.** Başka yazıların gönderme yaptığı içerik yerinde kalır ya da gönderme aynı
   turda düzeltilir. Şekil değişirse alt metni de yeniden yazılır.
4. **Özeti yaz.** Metnin son hâlinden, özgün cümlelerle. Bir betiğe ya da başka bir modele
   yazdırılmaz.
5. **Üç soruyu yalnız özete bakarak cevapla:** Fikir ne ve neden doğru? Benzer bir durumda nasıl
   kullanılır? Hangi koşulda geçmez? Her cevabın dayandığı cümleyi özette göster; gösteremiyorsan
   özet eksiktir.
6. **Kapılardan geçir.** İçerik, SVG ve hash denetimleri; özeti metinle birlikte okuyup onayla; yeni
   yazıyı kataloğa al; en son özet denetimi. Özet denetimi katalogdaki yazılara bakar, bu yüzden yeni
   yazıda entegrasyondan sonra koşulur.
7. **Durum kaydını güncelle.** Yarım kalan yazı bitmiş sayılmaz.

## 8. Grup ve seri okuması

Seri okuma sırasıyla, en çok on yazılık gruplarla ilerler. Grubun sonunda tam metinler kapatılır ve
özetler arka arkaya okunur: boşluk kalan yer, açıklanmadan geçen terim, verilmiş bir sonraki cevap ve
birbirine benzeyen açılış aranır. Arka arkaya üç özet aynı cümle kalıbıyla açılmaz; on özet yan yana
geldiğinde ortak bir iskelet görünmez. Seri bitince aynı okuma baştan sona yapılır. Biçim denetimi bu
okumanın yerini tutmaz.

## 9. Üretim çalışması: N yazı, N özet

`BATCH=N+1` çalışması N yazı ve N öğretici özet üretir. Yazı, özeti geçerli olmadan yayına girmez;
`entegre-batch.cjs` bunu denetler. `+1` yeni metin üretmez, yalnız durum kayıtlarını günceller.

Çalışma yarıda kesilirse aynı trigger yeniden verilir. Yayımlanmış gerçek (katalog, frontmatter,
`roadmap.json`) handoff'la karşılaştırılır ve iş kaldığı yerden sürer: katalogda olan yazı ve onun
onaylı özeti yeniden yazılmaz, diskte duran taslak yeni kimlikle çoğaltılmaz.

Bakım kipindeki bir seri yeni yazı üretmez. Bir düzeltme tam metni değiştirdiyse özet de yeniden
okunur ve onaylanır; bakım çalışması bununla biter.

## 10. Denetim neyi görür

```bash
node tools/series/check-series-content.cjs --series=<seri>   # yazının bütünlüğü
node tools/series/check-series-ozet.cjs --series=<seri>      # özet: var, kendine ait, özgün, güncel
node tools/series/check-series-svg.cjs content/<seri>/assets
node tools/series/sync-series-hashes.cjs --series=<seri>     # hash ve kısa tanıtım kopyası
```

Özet denetimi beş durumda düşer ve yazıyı adıyla söyler: özet yok; özet başka yazıya ait; iki yazıda
aynı özet var; özet tam metinden kopyalanmış; tam metin özet onaylandıktan sonra değişmiş. Yayındaki
yazılarının özeti henüz tamamlanmamış seride (BOUN ve Güven Sınırı) `--eksik-serbest` eklenir: eksik
özet sayılır ama hata olmaz, öteki dört durum yine düşer. Eşikler
`tools/series/ozet.cjs` dosyasındadır. İçerik denetimi kutu sayısına, kutu etiketine, "Sırada ne var"
başlığına, giriş hatırlatmasına ve kelime sayısına bakmaz.

Araçlar sayar, karşılaştırır ve uyarır. Özetin doğru, yeterli ve iyi anlatılmış olduğunu yalnız onu
tam metinle birlikte okuyan söyler.

## 11. Okurun kaydını korumak

Kayıtlı konum ve vurgular yazının metnine ve başlık kimliklerine bağlıdır. Bu yüzden:

- Yazının kimliği, slug'ı, sırası ve adresi değişmez. Yazı başlığı yalnız bugünkü gerçeği yanlış
  söylüyorsa değişir.
- Yaşayan bir bölümün H2 ya da H3 başlığı, olgusal olarak yanlış değilse aynı kalır.
- Kaldırılan bölüme bağlı konum başka bir bölüme götürülmez; okuyucu bunu okura söyler.
- Gövdesi değişen yazıda `node tools/series/kayit-gecisi.cjs --series=<seri> <slug>` koşulur. Eski
  gövdeden örnek konum ve vurgular üretir, yenisinde okuyucunun kendi koduyla arar. "Yanlış yer" sıfır
  olmadan yazı bitmiş sayılmaz; "bulunamadı" kabul edilir, çünkü okuyucu bunu söyler. Değişiklik
  `main`'e girdikten sonra eski gövde için `--taban=<commit>` verilir.
- `revised_at` ve `revision_note`, AI sözleşmesinin 12. bölümündeki koşul oluşunca konur: okurun
  anladığı şey değiştiyse. Dil düzeltmesi ve kısaltma işaret almaz.

## Değişiklik notları

- **2026-12-23:** Standart, kullanıcının açık talebiyle kuruldu. Üç serinin sözleşmelerindeki kutu
  sayısı, kapanış başlığı, giriş hatırlatması ve kelime aralığı zorunlulukları kalktı; kaynak,
  bütünlük, şekil ve hash kuralları aynı kaldı. Yazı bazında durum: [DURUM.md](DURUM.md).
