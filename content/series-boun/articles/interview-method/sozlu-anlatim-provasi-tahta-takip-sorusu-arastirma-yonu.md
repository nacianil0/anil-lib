---
article_id: article_e8a46a1f-b783-48d8-a8e9-59137ba6084f
title: "Bir Cevap Ne Zaman Tamdır? İddia, Koşul, Mekanizma, Bozulma Noktası"
slug: sozlu-anlatim-provasi-tahta-takip-sorusu-arastirma-yonu
category: interview-method
level: advanced
reading_order: 40
summary: "Teknik bir sorunun cevabında neyin eksik kaldığını gösteren dört parçalı bir kalıp kurar; onu hash tablosu, arama ağacı ve kısa bir kod sorusunda dener. Kalıbın hangi sorulara uymadığını ve bilmediğin yeri nasıl yazacağını da anlatır."
tags:
  - cevap-omurgasi
  - kosul
  - bozulma-noktasi
  - takip-sorusu
  - yazili-cevap
content_hash: sha256:d7cc8f2183e795a08dd3c31b8e2a713f701b4cd07073385f98cc264450dd75f9
classification_version: 1
classification_batch: 13
revised_at: "2026-12-24"
revision_note: "Cevap kalıbı yazılı sınava uyarlandı: her soruya uymadığı yazıldı, “kod yazma” öğüdü kalktı. Hash örneğine tablonun büyütülmesi koşulu eklendi, birleştirmenin bellek iddiası düzeldi."
---
## Konu bitti, sıra anlatmada

Soru şu: "Hash tablosunda (hash table) arama ne kadar sürer?" Bir kâğıtta tek cümle var: "Arama sabit zamandır."

İkinci kâğıtta şu yazıyor: "Zincirlemeli bir hash tablosunda arama **ortalamada** sabit adım sürer. Bunun için anahtarların kovalara (bucket) düzgün ve bağımsız dağılması, tablonun da kayıt sayısıyla birlikte büyütülmesi gerekir. Anahtardan bir kova numarası hesaplanır ve yalnız o kovadaki zincire bakılır. Zincirin ortalama boyu, kayıt sayısının kova sayısına oranıdır; yük faktörü (load factor) denen bu oran, tablo büyütüldükçe bir sınırın altında kalır. Tablo büyütülmezse arama kayıt sayısıyla orantılı uzar. Dağılım bozulur da bütün anahtarlar aynı kovaya düşerse, **en kötü durumda** kayıtların hepsine bakılır; kovanın nasıl hesaplandığını bilen biri böyle anahtarları bilerek seçebilir."

İlk cümleyi çürütmek kolay. Kova sayısını 1.024'te bırak ve tabloya 1.024.000 kayıt koy. Anahtarlar kusursuz dağılsa bile kova başına 1.024.000 / 1.024 = 1.000 kayıt düşer; tabloda olmayan bir anahtarı ararken ortalama 1.000 kayda bakarsın. Kayıt sayısını ikiye katlarsan 2.000 olur. "Arama sabit zamandır" bu tablo için de söylenmiştir, çünkü hangi tablodan söz ettiğini yazmıyor. Koşulsuz bir cümle "her durumda" demektir. Yanlış olduğu durumu da kapsar ve tek bir karşı örnekle düşer.

İkinci cevabı yazan, tablonun büyütülmesi gerektiğini biliyor. Birincisinin bunu bilip bilmediği anlaşılmıyor ve kâğıdı okuyan soramaz. Aralık 2026 itibarıyla Boğaziçi Bilgisayar Mühendisliği'nde yüksek lisans adayları yazılı sınava giriyor; sözlü sınav yalnız doktorada var, ona da yazılıyı geçenler giriyor. Yazılıda koşul ya kâğıttadır ya da cevapta yoktur.

## Omurganın dört parçası

İkinci cevap dört iş yapıyor. Doğruluğu bir koşula bağlı olan her teknik iddiada omurga bu dört işten oluşur. Şekil 1 cevabı parçalarına ayırıyor.

![Üstte kesik çizgili bir kutuda koşulsuz cevap duruyor: "Arama sabit zamandır", yanında "her tablo için söylenmiş olur". Altında aynı sorunun tam cevabı dört kutuya bölünmüş. Birinci kutu, iddia: arama ortalamada sabit adım sürer. İkinci kutu, koşul: anahtarlar düzgün dağılır, tablo kayıtla birlikte büyür. Üçüncü kutu, mekanizma: yalnız bir kovaya bakılır, ortalama zincir n bölü m. Dördüncü kutu, bozulma noktası: tablo büyümezse n bölü m büyür, hepsi tek kovadaysa n kayda bakılır. İkinci kutudan dördüncüye inen kesik çizgili okun yanında "koşulu kaldır" yazıyor. En altta: n kayıt, m kova sayısı](assets/cevap-omurgasi-ve-takip-zinciri.svg "Şekil 1 — Aynı soruya koşulsuz cevap ve dört parçalı cevap; bozulma noktası koşuldan çıkar")

**Bir: iddia (claim).** Sonucu tek cümlede söyler. Yanlış çıkabilecek bir cümle olmalı. "Hash tablosu kullanışlıdır" hiçbir örnekle çürütülemez, demek ki bir şey de söylemiyor. "Arama ortalamada sabit adım sürer" çürütülebilir.

**İki: koşul (condition).** İddianın nerede doğru olduğunu söyler. Ararken üç soru sorarsın: hangi **durum**, hangi **model**, hangi **varsayım (assumption)**? Varsayım, girdi ya da ortam hakkında doğru kabul ettiğin şeydir; hash cevabında düzgün dağılım ve büyüyen tablo.

Durum ile modelin işini, ikisini de düşürmüş bir cümlede görebilirsin: "Sıralama n log n'in altına inemez." Baştan sıralı 1.000 elemanı eklemeli sıralama (insertion sort) 999 karşılaştırmayla bitirir; 1.000 × log₂ 1.000 ise yaklaşık 10.000'dir. Demek ki söz tek tek her girdi için geçerli olamaz; burada en kötü durum için söyleniyor. Anahtarlar 0 ile 99 arasında tam sayılarsa sayma sıralaması (counting sort) onları birbiriyle hiç karşılaştırmadan, eleman sayısıyla orantılı adımda dizer. Demek ki söz bir de karşılaştırma modeline (comparison model), yani anahtarları yalnız birbiriyle kıyaslayarak çalışan yöntemlere ait. Tam cümle şöyle: "Karşılaştırarak sıralayan hiçbir yöntem, en kötü durumda n log n mertebesinin altında kalacağını garanti edemez." Düşen her koşulun, cümleyi çürüten kendi örneği vardı.

Durumu yazarken neyin en kötüsünden ya da ortalamasından söz ettiğini de belirt. Birbirine karışan dört söz dört ayrı şeye bakar:

| Söz | Neye bakar | Örnek |
|---|---|---|
| En kötü durum (worst case) | O boydaki girdilerin en pahalısına | Birleştirmeli sıralama en kötü girdide de n log n mertebesinde kalır |
| Ortalama durum (average case) | Girdilerin ortalamasına; hangi dağılımla geldikleri yazılmalıdır | Anahtarların rastgele sırayla eklendiği arama ağacında arama |
| Beklenen zaman (expected time) | Aynı girdide, algoritmanın kendi rastgele seçimlerinin ortalamasına | Eksenini rastgele seçen hızlı sıralama |
| Amortize maliyet (amortized cost) | Art arda işlemlerin toplamının işlem başına düşen payına | Dolunca iki katına çıkan dizinin sonuna ekleme |

**Üç: mekanizma (mechanism).** İddianın neden doğru olduğunu, maliyetin ya da doğruluğun nereden geldiğini söyler. "Logaritmiktir" yetmez; "her adımda arama aralığı yarıya iniyor" mekanizmadır. Mekanizmayı yazmak koşulu da denetler. "Yalnız o kovadaki zincire bakılır" dediğin anda zincirin ne kadar uzun olduğu sorusu gelir ve unuttuğun büyütme koşulu oradan çıkar.

**Dört: bozulma noktası.** Koşul kalkınca ne olduğunu söyler. Onu ayrıca aramazsın, yazdığın koşulun içinde durur. Koşullardan birini kaldır ve sor: Hangi girdi onu bozar, maliyet ya da sonuç nereye varır? Büyütmeyi kaldırınca 1.024 kovalı tablo çıktı. Düzgün dağılımı kaldırınca bütün kayıtlar tek kovaya yığıldı.

Kalıp bilmediğini doldurmaz, gösterir. Koşul satırına yazacak bir şey bulamıyorsan ya o konuyu bir daha çalışman gerekir ya da iddia koşulsuz doğrudur.

İkinci ihtimal, kalıbın her soruya uymadığını hatırlatır. √2'nin irrasyonel olduğunu ispatlarken bozulma noktası aramazsın; ispat bitince cevap da biter. Cevabın biçimini sorunun fiili belirler:

| Soru ne istiyor | Cevapta ne bulunur |
|---|---|
| Neden, ne kadar sürer, hangisini seçersin | İddia, koşul, mekanizma, bozulma noktası |
| İspatla | Varsayımlar, gerekçesiyle her adım, varılan sonuç |
| Çöz, adım adım izle | Ara adımlar ve sonucun denetimi |
| Yaz | Çalışan kod; yanında neden doğru olduğu, maliyeti ve sınır girdileri |

## İki sabit sıra: maliyet ve doğruluk

Maliyet ve doğruluk sorularında kalıbın içi hep benzer şeylerle dolar. Bu sırayı bilmek konuyu bilmenin yerini tutmaz, ama neyi atladığını kâğıtta gösterir.

**Maliyet cevabında** iddia, büyüme sınıfıdır. Koşul; hangi durumdan söz ettiğin, n'nin ne olduğu, neyi bir adım saydığın ve yöntemin istediği belleğin bulunduğudur. Mekanizma, hangi işin kaç kez yapıldığıdır. Bozulma noktası yine bu koşullardan biri kalkınca çıkar. Ek diziyi ve özyinelemenin yığınını koşula yazmazsan, belleğin yetmediği durumu burada da göremezsin.

"n nedir?" sorusu göründüğünden zordur. Grafta çoğu zaman iki sayı gerekir, düğüm ve kenar. Girdi tek bir sayıysa değerini mi basamak sayısını mı ölçtüğünü yazmalısın. Bir n sayısının asal olup olmadığına √n'ye kadar bölerek bakmak, değere göre ucuz görünür. Oysa sayıya iki basamak eklemek √n'yi, asal bir sayıda da yapılan işi on katına çıkarır; basamak sayısına göre maliyet üsteldir.

"Birleştirmeli sıralamanın (merge sort) maliyeti nedir?" sorusuna dört parçalı bir cevap şöyle olur: "Birleştirmeli sıralama n elemanı, en kötüsü dahil her girdide Θ(n log n) adımda sıralar. n eleman sayısıdır; bir karşılaştırmayı ve bir taşımayı birer adım sayıyorum. Alışılmış yazılışın istediği Θ(n) boyunda ek diziye ve özyinelemenin Θ(log n) yığınına yer olduğunu varsayıyorum. Yöntem diziyi her katta ikiye böler, bu yüzden yaklaşık log₂ n kat vardır ve her katın birleştirmeleri toplam n elemanı bir kez taşır. Bu kadar bellek yoksa heapsort'u seçerim: zaman güvencesi aynıdır ve dizinin içinde çalışır, ama eşit elemanların ilk sırasını koruyamaz."

Burada zaman sözü hiçbir girdide bozulmuyor; bozulan, belleğin yeteceği varsayımı. Birleştirmeyi ek dizi olmadan yapan yöntemler de var, ama kodları belirgin biçimde karmaşık. "Daha hızlısı olabilir mi?" sorusunu iki sınır birlikte cevaplar. Karşılaştırarak sıralayan hiçbir yöntem en kötü durumda n log n mertebesinin altını garanti edemez, bu yöntem de o mertebenin üstüne çıkmaz. Karşılaştırma modelinde, en kötü durum için mertebe olarak daha iyisi yoktur.

**Doğruluk cevabında** önce yöntemin nasıl ilerlediğine bakarsın. Kendini daha küçük parçalarda çağırıyorsa tümevarım kurarsın: küçük parçalar doğru çözüldüyse birleştirilmiş sonuç da doğrudur. Her adımda o an en iyi görüneni seçiyorsa, bir en iyi çözüm alır ve onu kötüleştirmeden senin seçimine çevirebildiğini gösterirsin. Döngüyle ilerliyorsa bir **döngü değişmezi (loop invariant)** bulursun: her turun başında doğru olan bir cümle. n elemanlı bir listenin en büyüğünü bulan döngüde deneyelim:

```python
enb = a[0]
i = 1
while i < n:
    if a[i] > enb:
        enb = a[i]
    i = i + 1
```

Değişmez şu: her turun başında `enb`, ilk i elemanın en büyüğüdür.

1. **Başlatma.** i = 1 iken ilk elemanın en büyüğü kendisidir.
2. **Koruma.** Tur, sıradaki elemanı `enb` ile karşılaştırıp büyüğünü tutar ve i'yi bir artırır. Cümle yeni i için de doğrudur.
3. **Sonuçlanma.** Döngü i = n olunca biter. Değişmez ile bu çıkış koşulu birlikte, `enb`'nin bütün listenin en büyüğü olduğunu söyler.

Değişmez, sonucu taşıyacak kadar güçlü olmalı. "`enb` listenin bir elemanıdır" cümlesi de her turda doğru kalır, ama ondan `enb`'nin en büyük olduğu çıkmaz.

Bu üç adım **kısmi doğruluk (partial correctness)** verir: "bittiyse doğrudur" der, "biter" demez. Hiç durmayan bir program da kısmen doğrudur, çünkü yanlış bir cevap vermez. **Sonlanmayı (termination)** ayrıca gösterirsin. Burada n − i negatif olmayan bir tam sayıdır ve her turda 1 azalır; sonsuza kadar azalamayacağı için döngü durur.

Bozulma noktası ilk satırda. `a[0]`, listede en az bir eleman olduğunu varsayar; boş listede okunacak eleman yoktur. İspat n ≥ 1 koşuluyla geçerlidir ve cevapta bu koşul da yazar.

## Takip zinciri ve sorulmadan verilen cevap

Cevabını bitirince başkası yazmış gibi oku ve üç soru sor. Doktora sözlüsünde bunları karşındaki sorabilir; yazılıda soracak tek kişi sensin.

1. **Bu tam olarak ne diyor?** Hangi durumdan, hangi modelden söz ettiği kâğıtta yazmıyorsa koşul eksiktir.
2. **O varsayım bozulursa ne olur?** Yanıtını aynı cevaba ekle. Dördüncü parça bu sorunun yanıtıdır. Sözlüde böyle bir itiraz gelirse konuyu değiştirme, koşulu değiştir: hangi varsayımın kalktığını söyle ve yalnız onun sonucunu anlat.
3. **Neden başkası değil?** Bu soru takası (trade-off) yoklar ve cevabı her zaman kâğıda girmez. Soru yalnız "ne kadar sürer?" diyorsa takas fazladır. "Hangisini seçersin?" diyorsa cevabın kendisidir: "Kayıtları tek tek anahtarlarıyla arayacaksam hash tablosunu seçerim. En küçük kayıt ya da iki değer arasındakiler de sorulacaksa dengeli arama ağacını seçerim, çünkü hash tablosu anahtarların sırasını tutmaz."

## Kâğıtta taslak: yazmadan önce dört kutu

Düz yazıya geçmeden cevabı kâğıdın kenarında dört kutuya dağıtabilirsin. Soru "İkili arama ağacında (binary search tree) arama ne kadar sürer?" olsun. Akla ilk gelen cevap log n. Şekil 2'deki kutular bu cevabı sınıyor.

![Dört kutuya bölünmüş bir taslak kâğıdı. Sol üstte iddia ve koşulu: üstü çizilmiş "log n düğüm", altında "en çok yükseklik + 1 düğüm; ağaç dengeliyse log n mertebesi". Sağ üstte neden: solda küçükler, sağda büyükler; her kattan tek düğüme bakılır. Sol altta küçük örnek: 3, 9, 1, 7, 2, 8, 4 sırasıyla kurulan ağaç. Kök 3, solunda 1, sağında 9; 1'in sağında 2, 9'un solunda 7, 7'nin altında 4 ve 8. 3, 9, 7, 8 yolu vurgulu; altında "8 için 4 düğüm". Sağ altta bozulma noktası: 1, 2, 3, 4, 7, 8, 9 sırasıyla eklenince oluşan zincir; altında "9 için 7 düğüm, yükseklik 6"](assets/tahta-dort-bolge.svg "Şekil 2 — Taslağın dört kutusu: küçük örnek, koşulsuz log n cevabını düzeltiyor")

**Neden** kutusuna ağacın tanımı girer: her düğümün solundaki bütün anahtarlar ondan küçük, sağındakiler büyüktür. Arama bu yüzden her düğümden tek yöne iner ve her kattan en çok bir düğüme bakar. Tanım, iki tarafın eşit kalabalık olacağını söylemez. "Her adımda yarısı elenir" cümlesi buradan çıkmaz.

**Küçük örnek** kutusu farkı gösterir. 3, 9, 1, 7, 2, 8, 4 sayılarını bu sırayla boş bir ağaca ekle. 3 kök olur, 9 onun sağına, 1 soluna gider. 7, 9'un soluna; 2, 1'in sağına yerleşir. 8 ile 4, 7'nin iki yanına asılır. Şimdi 8'i ara: 3, 9, 7, 8. Dört düğüme baktın. Yedi düğüm üç kata sığardı (1 + 2 + 4) ve o ağaçta hiçbir arama üç düğümü geçmezdi. Burada 9'dan sola inmek yalnız 9'un kendisini eledi, çünkü sağında kimse yoktu.

**İddia ve koşulu** kutusu bu gözlemle düzelir. Bakılan düğüm sayısı en çok yükseklik + 1'dir; yükseklik, kökten en derindeki düğüme inen yolun kenar sayısıdır. Bu sayı ancak ağaç dengeliyse, yani hiçbir dal ötekilerden çok uzamıyorsa log n mertebesindedir.

**Bozulma noktası** kutusu denge koşulunu kaldırır. Aynı yedi sayıyı küçükten büyüğe ekle: 1, 2, 3, 4, 7, 8, 9. Her sayı bir öncekinin sağına asılır, ağaç zincire döner. 9'u bulmak için yedi düğüme bakarsın; yükseklik 6, yani n − 1'dir.

Kutular dolunca cevap birkaç cümleye iner: "İkili arama ağacında arama en çok yükseklik + 1 düğüme bakar, çünkü her kattan bir düğüm görür. Ağaç dengeli tutuluyorsa bu log n mertebesindedir. Dengeleme yoksa ve anahtarlar sıralı gelirse ağaç zincire döner, arama n düğüme kadar çıkar." Küçük örnek cevaba girmek zorunda değil. İşini, yanlış genellemeyi sen yazmadan yakalayarak yaptı.

## Bilmediğini söylemenin iyi biçimi

Kutulardan biri boş kalabilir. Onu tahminle doldurup kesin bir cümle gibi yazma. Uydurduğun cümle, yanındaki doğru cümleyle aynı kesinlikte durur ve okuyan hangisine güveneceğini bilemez. Sınırını yazarsan doğru kısım ayakta kalır.

Sorunun açık adreslemeyi (open addressing), yani çakışan kaydı tablonun başka bir hücresine koyan düzeni sorduğunu düşün. Aramanın bedelini hatırlamıyorsun. Cevabı üç adımda kurarsın:

1. **Sınırı adlandır.** "Açık adreslemede bir aramanın ortalama kaç hücreye baktığını veren formülü hatırlamıyorum."
2. **Komşu bildiğini ver.** "Zincirlemede, anahtarlar düzgün dağılıyorsa, bakılan zincirin ortalama yük faktörü kadar uzun olduğunu gösterebilirim." Ardından gerçekten göster.
3. **Yolu göster.** "Bulmam gerekse, bakılan hücrenin boş çıkma olasılığından başlardım. Tablo doldukça bedelin artmasını beklerim, çünkü dolu hücreler yolu uzatır. Bu bir tahmin."

Arama ağacı sorusunda da yol aynıdır: ağacı dengeli tutan kuralı hatırlamıyorsan bunu yazar, dengesiz ağacın neden yavaşladığını gösterir, kuralı nasıl arayacağını söylersin.

Sayılarda da aynısını yap. Hatırlamadığın sayıyı uydurma; mertebesini yaz ve mertebe olduğunu belirt. "Bir milyon kayıtlı, katları neredeyse dolu bir ağaçta arama en çok yirmi dolayında düğüme bakar; tam sayıyı hesaplamadım" cümlesi hem doğru hem yeterince bilgi verir.

Bu biçim eksik bilgiyi tamamlamaz. Bölüm, Aralık 2026 itibarıyla puanlama ölçütü yayımlamadığı için yarım bir cevabın ne getireceğini de bilmiyoruz.

## Mülakatta nasıl görünür

Kod isteyen bir soru, yazılıda da doktora sözlüsünde de kalıbın en çok biçim değiştirdiği yerdir. Yüksek lisans sınavının zorunlu üç sorusu bilgisayar ve programlamaya girişten geliyor. Kod istenip istenmeyeceği yayımlanmadı; istenirse cevabın gövdesi çalışan koddur, dört parça da onun yanındaki birkaç cümleye yerleşir.

Soru şu olsun: "Bir listede, değerlerinin toplamı verilen hedefe eşit olan iki ayrı konum var mı?"

Zayıf cevap: "Listeyi gezerken gördüklerimi bir kümede tutarım. Hedef − x kümedeyse var derim. O(n)." Bu cümle yanlış bir programı da kapsıyor. x'i önce kümeye ekleyip sonra bakarsan, tek elemanlı [3] listesi ve 6 hedefi için 3 kendisiyle eşleşir ve program "var" der. Cevap hangi sırayı kastettiğini yazmıyor. O(n)'nin hangi durum için söylendiği de belli değil.

Tam cevap koddan başlar:

```python
def var_mi(a, hedef):
    gorulen = set()
    for x in a:
        if hedef - x in gorulen:
            return True
        gorulen.add(x)
    return False
```

Yanına şunlar yazılır:

- **Neden doğru.** Her turun başında `gorulen`, önceki konumlardaki değerleri ve yalnız onları tutar. Eşleşme bulunursa öteki değer daha önceki, demek ki ayrı bir konumdandır. Aranan iki konum varsa, sonrakine gelindiğinde öncekinin değeri kümededir; gözden kaçmaz.
- **Maliyet ve koşulu.** Her eleman için en çok bir arama ve bir ekleme yapılır. Python'da küme, doldukça büyüyen bir hash tablosudur. Değerler tabloya düzgün dağılıyorsa işlemleri ortalamada sabit adım sürer, toplam da ortalamada n mertebesinde kalır. Bellekte en çok n değer durur.
- **Sınır girdileri.** Boş ve tek elemanlı listede cevap "yok"tur. [3, 3] ile 6 için "var"dır, çünkü konumlar ayrıdır.
- **Bozulma noktası.** Dağılım bozulur da değerler tabloda aynı yere yığılırsa toplam iş n² mertebesine çıkar. En kötü duruma güvence gerekiyorsa listeyi n log n adımda sıralar, iki uçtan içeri yürürüm.

Soru yalnız yöntemi anlatmanı istiyorsa kodun yerini birkaç satırlık sözde kod (pseudocode) alabilir. Sıraya bağlı adımı, yani önce bakıp sonra eklemeyi orada da yazarsın.

### Sırada ne var

Kalıp elinde, ama hangi konuda koşul satırını boş bırakacağını henüz bilmiyorsun. Serinin son yazısı bunu sınavdan önce ortaya çıkarmaya ve kalan zamanı ona göre bölmeye ayrılmış.

## Kaynakça

- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *M.Sc. in Computer Engineering* — bütün yüksek lisans adaylarının yazılı bilim sınavına girmesi ve zorunlu üç sorunun bilgisayar ve programlamaya girişten gelmesi (erişim: 24 Aralık 2026). Sayfa Aralık 2026'da değişti ve yeniden değişebilir; karar vermeden önce güncel hâlini kendin kontrol et. [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/ms-program/)
- Boğaziçi Üniversitesi Bilgisayar Mühendisliği Bölümü. *Ph.D. in Computer Engineering* — doktorada yazılı sınavı geçenlerin sözlü bilim sınavına girmesi (erişim: 24 Aralık 2026). [Bağlantı](https://cmpe.bogazici.edu.tr/graduate/phd-program/)
- Sedgewick, R. & Wayne, K. *Algorithms*, 4. baskı, bölüm 2.2 Mergesort — karşılaştırarak çalışan hiçbir sıralamanın lg(n!), yani yaklaşık n lg n karşılaştırmanın altını garanti edememesi, birleştirmeli sıralamanın bu sınıra mertebe olarak ulaşması ve ek belleksiz birleştirmenin mümkün ama karmaşık olması. [Bağlantı](https://algs4.cs.princeton.edu/22mergesort/)
- Huang, B.-C. & Langston, M. A. *Practical In-Place Merging*, Communications of the ACM, cilt 31, sayı 3, 1988, s. 348–352 — iki sıralı listeyi sabit ek bellekle doğrusal zamanda birleştiren yöntem; yalnız özeti okundu. [Bağlantı](https://doi.org/10.1145/42392.42403)
- Lehman, E., Leighton, F. T. & Meyer, A. R. *Mathematics for Computer Science*, MIT OpenCourseWare 6.042J, Bahar 2015, bölüm 5.4.5 — kısmi doğruluk ile sonlanmanın ayrı ayrı gösterilmesi. [Bağlantı](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf)
