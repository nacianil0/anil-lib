---
article_id: article_904dc391-074d-4c2c-b903-acd81ae7cbd6
title: "Web, Kod ve Dosyalarla Çalışan Modeller"
slug: web-kod-ve-dosyalarla-calisan-modeller
category: agents-and-retrieval
level: intermediate
reading_order: 48
summary: "Bir model web'de aradığında, program çalıştırdığında ya da büyük bir projede gezdiğinde ona ne kadar metin dönmeli? Aynı modele aynı görevleri verip yalnız aracın sunuluşunu değiştiren ölçümlerle, bu seçimin sonucu nasıl etkilediğine bakar."
revised_at: "2026-12-24"
revision_note: "Kodun JSON'a üstünlüğü zincirleme işten geliyor; düzeltmede kazancın çoğu testin kaldığını bilmekten; güçlü modelde yalnız kabukla da yakın sonuç alınıyor. Büyük sayı ölçümü düzeltildi."
tags:
  - arac-arayuzu
  - web-arama
  - kod-yorumlayicisi
  - dosya-sistemi
  - depo-duzeyi-getirme
content_hash: sha256:c377c65262bc027bd515d40b8b3fc7aa7f1e67f902224ed03be6208f48c09588
classification_version: 1
classification_batch: 11
---
## Araç bir sözcük değil, bir arayüzdür

Bir modele özel bir arama komutu ekleniyor ve model daha az iş bitiriyor: 300 hata onarma görevinden 47'sini çözerken 36'ya iniyor. Komut eşleşmeleri doğru buluyor, ama modele teker teker gösteriyor; model çoğu zaman hepsine bakıyor ve bütçesi iş bitmeden tükenebiliyor. Komut, eşleşmelerin hangi dosyalarda olduğunu tek listede yazınca çözülen görev 54'e çıkıyor.

47\. makalede araçtan çoğunlukla kısa bir metin dönüyordu. Üç araç bu kadarına sığmıyor. Bir arama motoru sonuç listesi döndürür. Bir kod yorumlayıcısı modelin yazdığı programı çalıştırır, hata mesajı da geri gelir. Bir dosya sistemi yüz binlerce satırlık bir proje olabilir. Üçünde de aynı soru var: çağrı döndüğünde isteme **ne** girer, ve bunu kim kararlaştırır?

John Yang ve arkadaşlarının NeurIPS 2024'te sunduğu çalışma bu katmana bir ad verdi: **ajan–bilgisayar arayüzü** (agent-computer interface), yani modelin kullanabildiği komutlar ile bilgisayarın döndürdüğü geri bildirimin biçimi. Ajan sözcüğünün tam tanımı serinin bir sonraki fazının işi; bu makale için "araç kullanan model" demek yeter.

Dönen metnin biçimi, aynı modelin kaç görevi bitirdiğini değiştirir; çünkü model istemdeki her satırı işler. Her satır pencerede yer, hesapta para tutar ve 41\. makaledeki ilgisiz belgeler gibi dikkatini dağıtabilir. Girişteki sayılar Yang ve arkadaşlarının ölçümünden. En iyi düzen 54 görev çözüyor; tek bir ayar değişince bu sayı, hangi ayar olduğuna göre 47 ile 31 arasına iniyor.

## Web: arama sonucu bir cevap değil, bir listedir

Ham bir web sayfası, bir veri kümesinin dört bölümünde ortalama 91 bin ile 129 bin token arasında tutuyor (Boyuan Zheng ve arkadaşları, ICML 2024). On sayfa yaklaşık bir milyon eder ve bir milyonluk pencereyi tek başına doldurur. On satırlık bir başlık, kısa özet ve adres listesi ise birkaç yüz token. Önce listeye bakıp sonra tek sayfa açarsan harcama yaklaşık onda bire iner. 29\. makaledeki düzenin web hâli bu: ucuz bir eleme, sonra pahalı okuma. Karşılığında bir risk alırsın: özete bakıp yanlış sayfayı seçersen doğru sayfa hiç okunmaz.

Her arama aracı böyle çalışmıyor. Aralık 2026 itibarıyla OpenAI'ın aracı aramayı, sayfa açmayı ve sayfada bulmayı ayrı eylemler olarak sunuyor. Anthropic'in temel aramasında ise bütün sonuçlar içerikleriyle birlikte pencereye giriyor; şirketin belgesi bunun çoğunun soruyla ilgisiz olabileceğini kendisi yazıyor. İkinci tasarımda süzme işi kaybolmuyor, sonuç geldikten sonraya kalıyor. O işi üç yerden biri yapabilir.

Birincisi, küçük bir getirici. Xiao Liu ve arkadaşlarının KDD 2023'te sunduğu çalışma böyle bir hat kuruyor: soru bir arama motoruna gönderilir ve genellikle ondan az adres döner; sayfalar paralel indirilir; düz metinleri çıkarılıp parçalanır; 29\. makaledeki ikili kodlayıcıyla, yani toplam 300 milyon parametreyi geçmeyen iki küçük modelle, soruya en yakın beş parça seçilir. İsteme giren şey sayfa değil, bu parçalardır. Cevabı yazan model adres listesini hiç görmez; cevabını parçalara atıfla yazar.

İkincisi, modelin kendisi. Reiichiro Nakano ve arkadaşlarının 2021 tarihli, hakemli olmayan çalışmasında 175 milyar parametreli modele tarayıcı olarak birkaç komut verilmişti: ara, bağlantıya tıkla, sayfada bul, alıntıla, kaydır, geri git, bitir. Model sayfanın tamamını değil, metne çevrilmiş ve kaydırılabilen bir penceresini görüyordu; alıntıla komutu cevaba girecek parçaları topluyordu.

Liu ve arkadaşları iki yolu aynı yazar modelle karşılaştırmış. 272 soruda insanlar cevapların doğruluğuna sıfırla üç arasında puan veriyor. 10 milyar parametreli model önüne parça konmadan 1,982 alıyor, küçük getiricinin parçalarıyla 2,757, gezen modelin topladığı parçalarla 2,884. O parçaları toplayan 175 milyarlık modelin kendi cevapları 2,889'da. On yedi kat büyüklük burada neredeyse görünmüyor, çünkü ikisi aynı parçaları okuyor. Modelin gezmesi biraz daha iyi parça getiriyor, ama yaklaşık on kat yavaş: yazarların hesabıyla soru başına 5 saniyeye karşı 52.

Üçüncüsü, bir program. Anthropic'in arama aracının yeni sürümünde model, sonuçları süzen kodu yazıp çalıştırıyor ve pencereye o kodun çıktısı giriyor.

Hangi yolla gelirse gelsin, sayfadan gelen metin veridir. İçinde "şunu yap" yazıyorsa bu, sayfayı yazanın sözüdür, senin talimatın değil.

Model sayfayı okumakla kalmayıp orada bir iş yapacaksa süzgecin payı daha da görünür olur. Tarayıcı bir sayfayı HTML denen bir metinden çizer; o metindeki her düğme, bağlantı, kutu ve yazı parçası ayrı bir **öğedir**. Modelin işi her adımda doğru öğeyi bulup ona ne yapılacağını söylemektir. Xiang Deng ve arkadaşlarının NeurIPS 2023 veri kümeleri ve ölçütler programında sunduğu çalışma 137 web sitesinden 2.000'i aşkın görev topladı. Bir sayfada ortalama 1.135 öğe var ve bütünü modele sığmıyor. Görünmeyen ve anlam taşımayan öğeleri elemek sayıyı 580'e indiriyor, eğitim verisinde hedef öğeyi yüzde 94,7 oranında koruyor. Sonra küçük bir model 50 aday seçiyor ve büyük model yalnızca adayları görüyor.

Eğitimde görülen sitelerde doğru öğe yüzde 88,9 oranında bu 50 adayın arasında. Yani büyük model hiç yanılmasa bile adımların en az dokuzda birinde doğru cevap önünde yok. Süzgeç pencereyi korurken başarının tavanını da koyuyor.

En iyi düzen, eğitimde gördüğü sitelerdeki yeni görevlerde adımların yüzde 52,0'ını doğru atıyor: doğru öğeyi buluyor ve ona doğru işlemi yapıyor. Hiç görmediği sitelerde bu oran 38,9. Görevin bütünü ise gördüğü sitelerde bile yalnızca yüzde 5,2 oranında tamamlanıyor. Bir görev ortalama yedi adım; adımlar 40\. makaledeki çarpım kuralının varsaydığı gibi bağımsız olsaydı 0,52'yi yedi kez kendisiyle çarpmak yüzde bir verirdi. Aradaki farkın olası nedeni, adımların aynı görevde birlikte tutup birlikte kaçması: kısa ve kolay görevlerde hepsi doğru çıkıyor, zorlarda çoğu yanlış. Ölçüm gerçek kullanımdan daha hoşgörülü, çünkü her adımda o ana kadarki doğru adımlar modele veriliyor. Gerçekte model, kendi yanlış tıklamasının açtığı sayfada devam etmek zorunda kalırdı.

## Kod: yorumlayıcı hesabı yapar, doğruluğu test söyler

İkinci araç bir **yorumlayıcı** (interpreter): yazılmış bir programı satır satır çalıştıran yazılım. Bir soru al: 128 koli var, her birinde 24 şişe; 317 şişe kırık. Kaç sağlam şişe kaldı? Elinde yorumlayıcı olan model cevabı değil, cevabı hesaplayan programı yazar:

```python
koli = 128
sise = 24
kirik = 317
kalan = koli * sise - kirik
print(kalan)
```

Model bu satırların hepsini yazar, hiçbirini hesaplamaz. Program baştan sona yorumlayıcıda koşar ve isteme yalnız yazdırılan sonuç döner: 2755. Koli sayısı 7.381.204 olsaydı ilk satır değişir, ötekiler aynı kalır, çıktı 177148579 olurdu.

Çalışan şey, modelin yazdığı ve senin okumadığın bir program; dosya silebilir, ağa çıkabilir. Bu yüzden yorumlayıcı senin dosyalarına, ağına ve anahtarlarına erişemeyen yalıtılmış bir ortamda, bir **kum havuzunda** (sandbox) koşmalıdır. Program orayı bozarsa ortam silinir, dışarıda bir şey değişmez. Yalıtım kendiliğinden gelmez: modelin kodunu kendi uygulamanda çalıştırıyorsan havuzu sen kurarsın.

Luyu Gao ve arkadaşlarının ICML 2023'te sunduğu çalışma bu iş bölümünü ölçüyor. 32\. makaledeki düşünce zincirinde model ara adımları yazıp hesabı da kendisi yapıyordu; burada ara adımlar programın satırları oluyor. OpenAI'ın o dönemki kod modeli Codex, sıradan okul matematiği sorularının doğrudan cevapla yüzde 19,7'sini, düşünce zinciriyle 65,6'sını, programla 72,0'ını çözüyor. Sonra aynı soruların her birinde tek bir sayı, yedi basamağa kadar büyüyebilen rastgele bir sayıyla değiştiriliyor: doğrudan cevap 5,0, düşünce zinciri 23,1, program 61,2.

![İki panelli yatay çubuk şeması. Sol panelin başlığı GSM8K: sıradan sayılar; sağ panelinki GSM-Hard: aynı sorular, birer sayı büyütülmüş. Her satırda düzenin adı, çubuğu ve çözme oranı vardır. Doğrudan cevap solda 19,7, sağda 5,0; düşünce zinciri 65,6 ve 23,1; vurgulu program artı yorumlayıcı satırı 72,0 ve 61,2. Sol panelde kesikli çizgili dördüncü çubuk, yorumlayıcı olmadan 23,2'dir. Alttaki notlar: çubuklar aynı ölçektedir; büyük sayıda düşünce zinciri 42,5, program 10,8 puan kaybeder; kesikli çubukta program yazılır ama sonucunu modelin kendisi söyler.](assets/hesabi-yorumlayiciya-devretmek.svg "Şekil 1 — Program aynı, hesabı kim yapıyor")

Programın üstünlüğü sıradan sayılarda 6,4 puan, büyük sayılarda 38,1 puan. Sorular aynı olduğuna göre fark hesaptan geliyor. Küçük sayılarda model çarpmayı kendisi de çoğunlukla tutturuyor. Büyük bir sayıyı ise tek bir büyüklük olarak değil, 15\. makaledeki gibi parçalar hâlinde görüyor ve çarpımı parça parça tahmin ederek yazıyor; bir basamak kayınca sonuç yanlış. Yazılmış program için 128 ile 7.381.204 arasında fark yok. Programı yazan model için var: onun oranı da 10,8 puan düşüyor. (Büyük sayılı soruların cevap anahtarı çoğunlukla bu yöntemin kendi programlarıyla hesaplanmış, yani küme programa biraz yakın duruyor.)

Şekil 1'deki kesikli çubuk, hesabı devretmenin payını ayırıyor. Aynı program yazılıyor, ama yorumlayıcı yok; cevabı modelin kendisi söylüyor ve oran 23,2'ye iniyor. Düşünce zincirinde de hesabı model yapıyordu, orada neden 65,6? Olası neden, ara sonuçların yazılıp yazılmaması. Zincirde model "128 × 24 = 3072" yazar ve sonraki satırda bu sayıyı okur. Programdaki `kalan = koli * sise - kirik` satırı işlemi söyler, sonucunu söylemez; yorumlayıcı olmayınca bütün hesabın tek seferde çıkması gerekir. Bu, doğrudan cevap vermeye çok yakın bir durum. Tersi de geçerli: yorumlayıcı kalıp adımlar tek satıra sıkıştırılınca oran 47,8'e düşüyor. Hesabı makine yapıyor, ama neyin neyle çarpılacağını model hâlâ adım adım yazarak buluyor.

Program bir kez çalışıp bitmek zorunda değil. Zhibin Gou ve arkadaşlarının ICLR 2024'te sunduğu çalışmada model bir gerekçe yazıyor, bir program yazıyor, çıktı metne giriyor ve model yeni bir gerekçeyle devam ediyor. GPT-4 yarışma sorularının yalnız sözle düşünerek yüzde 42,5'ini, yalnız programla 51,8'ini, ikisini dönüşümlü yazarak 61,6'sını çözüyor. Program sayıyı buluyor; ardından gelen gerekçe o sayının soruyu cevaplayıp cevaplamadığına bakabiliyor.

Kod, aracı çağırmanın dili de olabilir. Şirkette bütçesini aşan çalışanların yöneticilerini bulman gerekiyor: çalışanları çek, her birinin harcamasını sor, yalnız aşanların yöneticisini iste. 47\. makaledeki JSON çağrısıyla model her halkada yeniden çalışır ve bütün harcama satırları pencereye girer. **Kod olarak eylemde** (code as action) model üç adımı tek bir Python programında, döngü ve koşulla yazar; pencereye yalnız son liste girer. Xingyao Wang ve arkadaşlarının ICML 2024'te sunduğu çalışmada, birden çok araç gerektiren 82 görevde en iyi modelin başarısı kodla yüzde 74,4, JSON'la 52,4, sabit kalıplı metinle 53,7; görev başına ortalama tur sayısı 5,5'e karşı 7,6 ve 7,7.

Bu modelde kazanç, kodun daha tanıdık gelmesinden doğmuyor. Aynı model tek bir çağrıyı JSON'la yüzde 82,7, kodla 76,7 oranında doğru yazıyor. Kodu öne geçiren, işin zincir olması. Tek bir hava durumu sorgusunda kodun ekleyeceği bir şey yok. Birbirinden bağımsız sorguları da 47\. makaledeki paralel çağrı JSON'la aynı anda isteyebiliyor.

Programın çalışması cevabın doğru olduğunu göstermez. Koli programında eksi yerine artı yazılsaydı yorumlayıcı hata vermeden 3389 basardı. Yanlış formülü kusursuz çalıştıran bir program, kusursuz biçimlenmiş bir uydurmadır. Yorumlayıcı bu yüzden yarım bir doğrulayıcı: programın koşup koşmadığını söyler, doğru cevap verip vermediğini söylemez.

Eksik yarıyı **birim test** (unit test) tamamlamaya çalışır: programın bir parçasını bilinen bir girdiyle çalıştırıp çıktıyı beklenenle karşılaştıran küçük bir program. 10 koli, 6 şişe, 5 kırık verince 55 çıkmalı; artı yazılmış program 65 verir ve kalır. Test yalnız denediği durumu görür. "10 koli, 6 şişe, 0 kırık" testinden yanlış program da geçer, çünkü sıfırı eklemekle çıkarmak aynı sonucu verir.

Test sonucu isteme dönünce model kodunu düzeltebilir. Xinyun Chen ve arkadaşlarının ICLR 2024'te sunduğu çalışma bunu C++ ile yazılmış programları Python'a çevirme işinde ölçüyor; her sorunun on birim testi var ve model bunları baştan görüyor. Codex'in çevirilerinin yüzde 80,4'ü bütün testlerden geçiyor. Testten kalan çeviriyi, geçene ya da tur sınırı dolana kadar, yalnız "bu çeviri aynı işi yapmıyor, düzelt" diye geri vermek oranı 89,3'e çıkarıyor. Hangi testin nasıl kaldığını göstermek 91,6'ya, bir de modele kodu açıklatmak 92,5'e. Kazancın dörtte üçü ayrıntısız bilgiden geliyor. Beklenen çıktılar zaten modelin önünde; eklenen bilgi, yazdığı programın onları tutturamadığı. 35\. makalede darboğazın düzeltmede değil, güvenilir geri bildirimin üretilmesinde olduğunu görmüştük; burada onu test üretiyor.

Test olmayınca aynı cümle işe yaramıyor. Veritabanına soru sorma dili olan SQL ile yapılan denemede hazır test yok ve "yanlış, düzelt" demek 81,3'ü hiç oynatmıyor, çünkü yanlış olup olmadığını bilen yok. Sorgunun döndürdüğü tabloyu gösterip modele sorgusunu açıklatmak 84,1'e çıkarıyor. Kendi işinde testi senin yazman gerekir; yoksa modelin eline geçen tek bilgi, programın hata vermediğidir.

## Dosyalar: depo bir belge değil, bir dizindir

Bir projenin bütün kaynak dosyalarının durduğu klasöre **depo** (repository) denir. Bu bölümdeki hata onarma görevlerinin alındığı büyük projelerde bir depo ortalama 3.010 dosya ve 438 bin satır (Carlos Jimenez ve arkadaşları, ICLR 2024). Satırı 10 token sayarsan (kendi varsayımım) dört milyon token'ı geçer ve bir milyonluk pencereye sığmaz. Birkaç bin satırlık bir projede bu sorun yok, dosyaların hepsini isteme koyabilirsin. Büyük depoda ise 43 ve 44\. makalelerin sorusu geri gelir: neyi dizine koyacağız, neyi pencereye?

Fengji Zhang ve arkadaşlarının EMNLP 2023'te sunduğu çalışma bunu kod tamamlama için kuruyor. Depodaki dosyalar 44\. makaledeki kayan pencereyle parçalanır; yarım kalan yerin hemen önündeki satırlar sorgu olur; en yakın parçalar isteme konur; model devamı yazar. Aranan işlevin adı çoğu zaman henüz yazılmamış satırdadır. Bu yüzden modelin yazdığı taslak yeni sorguya katılıp bir kez daha aranır: taslak, henüz yazılmamış kodun hangi işlevleri çağıracağını söyler.

Satır tamamlamada GPT-3.5-Turbo'nun tam eşleşmesi yalnızca açık dosyayla 40,56. İlk arama bunu 55,31'e çıkarıyor, taslakla ikinci arama 56,81'e. Sorguya yazılacak satırın doğrusu konsaydı aynı getirici 57,75 alırdı; yani asıl sıçrama ilk aramada, sonrakiler tavana yaklaştırıyor. Gerekli parçayı göstermek, bu ölçümde modeli büyütmekten de çok kazandırıyor. 350 milyon parametreli model ilk aramanın parçalarıyla 41,88 alırken, on yedi kat büyük model parçasız 34,56'da kalıyor. Büyük modele de aynı düzen verilince 45,81 oluyor. Büyüklük hâlâ işe yarıyor, ama modelin hiç görmediği bir dosyanın yerini tutmuyor.

Doğru parçayı bulmak da kolay değil. Tianyang Liu ve arkadaşlarının ICLR 2024'te sunduğu ölçütte, beş ile dokuz aday arasından gereken kod parçasını birinci sıraya koyma oranı Python'da rastgele seçimle 15,68, koda özel bir embedding modeliyle 25,94.

Yang ve arkadaşlarının çalışması depoyu tamamlama değil, onarma için açıyor: gerçek hata kayıtlarından türetilmiş görevlerde model bir dosyayı bulmalı, okumalı, değiştirmeli ve testleri geçirmeli. Bu, serinin ileride kod yazan sistemler için ayrıca kuracağı bir döngü; burada bizi ilgilendiren döngü değil, arayüz. Taban düzende modelin elinde yalnız **kabuk** (shell) var, yani bilgisayara yazıyla komut verilen pencere: `ls` klasördekileri listeler, `grep` bir sözcüğün geçtiği satırları bulur, `cat` dosyayı baştan sona döker. Özel arayüz bunların üstüne dört düğme ekliyor.

**Arama** komutu eşleşmelerin hangi dosyalarda olduğunu tek listede yazar; elliden fazla eşleşme varsa hiçbirini göstermez, modele daha dar bir arama yazmasını söyler. **Dosya görüntüleyici** dosyayı değil, satır numaralı yüz satırlık bir pencereyi gösterir; kaydırmak ve satıra gitmek ayrı komutlardır. **Düzenleyici** bir satır aralığını yeni metinle değiştirir ve değişen bölümü hemen gösterir; ayrıca sözdizimini, yani kodun yazım kurallarını bozan değişikliği geri çevirir ve hatayı modele söyler. **Bağlam yönetimi** eski gözlemleri, yani önceki çağrıların çıktılarını kısaltır: yalnızca son beş gözlem tam tutulur. İş bölümü de burada belli: sınırı aracı yazan koyuyor, sınırın içinde nereye bakılacağını model seçiyor.

![Dört gruplu yatay çubuk şeması; her satırda ayar, çubuk ve çözülen görev yüzdesi vardır. Düzenleyici: satır aralığı artı yazım denetimi 18,0, vurgulu; satır aralığı, denetim yok 15,0; özel düzenleyici yok 10,3. Arama: eşleşmeler tek listede 18,0, vurgulu; eşleşmeler tek tek 12,0; özel arama yok, kabukta grep 15,7. Dosya görüntüleyici: pencere 30 satır 14,3; pencere 100 satır 18,0, vurgulu; tam dosya 12,7. Bağlam: son 5 gözlem 18,0, vurgulu; tam geçmiş 15,0. Alttaki notlar: 300 görevde çözülen yüzde, GPT-4 Turbo, 2023 sonu; vurgulu satır her grupta aynı tam düzendir.](assets/arayuzun-dugmeleri.svg "Şekil 2 — Aynı model, dört düğme")

Şekil 2'de model hep aynı, 2023 sonunun GPT-4 Turbo'su. Vurgusuz her satırda tam düzenin tek ayarı değişiyor. En öğretici satır, eşleşmeleri tek tek gezdiren arama. Yazarlar bunu insan editörlerindeki "sonraki" düğmesinden almış. İnsan düğmeye basarken aradığını görünce durur; modelin ise çoğu zaman bütün eşleşmelere baktığını, bütçesini ya da penceresini tüketebildiğini görmüşler: 54 görev yerine 36. Özel arama komutu hiç verilmediğinde model kabuktaki `grep` ile arıyor ve 47 görev çözüyor. Yani eklenen araç, modeli gereksiz yere baktıran bir araçsa, elindeki sıradan araçtan kötü olabiliyor.

Öteki düğmeler aynı nedenin başka yüzleri. Dosyanın tamamını göstermek pencereyi ilgisiz satırlarla dolduruyor, tam geçmişi taşımak eski çıktılarla: 12,7 ve 15,0, yani 38 ve 45 görev. Otuz satırlık pencere de kaybettiriyor: 14,3, yani 43 görev. Bunun nedeni ölçülmemiş; akla yakın açıklama, otuz satırın çoğu zaman bir işlevin bütününü göstermemesi. Az bilgi de çok bilgi de kaybettiriyor.

En ağır kayıp düzenleyicide, çünkü arayüz neye izin verildiğini de belirliyor. Özel düzenleyici yokken model birkaç satır için ya dosyanın tamamını yeniden yazıyor ya da sonucu göstermeyen bir kabuk komutu kullanıyor: 10,3. Yazım denetimi kalkınca oran 15,0; yanlış girinti ya da fazla bir ayraç dosyaya giriyor ve model aynı parçayı üst üste düzeltmeye takılabiliyor.

Aynı düzen altı kez koşturulduğunda sonuç 17,33 ile 18,67 arasında oynuyor; şekildeki en küçük fark, 2,3 puan, bu oynamadan büyük.

Döngünün ve arayüzün payını ayırmak için iki taban daha var. 41\. makaledeki türden tek getirmeli bir düzen görevlerin yüzde 2,67'sini çözüyor, yalnız kabuk verilen model yüzde 11,00'ini, özel arayüzle yüzde 18,00'ini. Çözülen görev başına ortalama maliyet sırasıyla 0,13, 1,46 ve 1,67 dolar. Pahalı olan, çözdüğü görevde bile ortanca on iki adım atan döngü; arayüz çözülen görev başına 21 sent ekleyip 33 görevi 54'e çıkarıyor. Çözülemeyen koşular bu ortalamalara girmiyor ve daha pahalı: özel arayüzle ortalama 2,52 dolar.

Yazarların vardığı sonuç, insan için tasarlanmış arayüzlerin modele her zaman uymadığı. Model, kendi güçlü ve zayıf yanları olan yeni bir kullanıcı türü. Bu yanlar modelden modele değişebilir. Yüz satır, 37 görevlik küçük bir denemeyle GPT-4 Turbo için seçilmiş. Aynı denemede Claude 3 Opus en iyi sonuca iki ayrı yoldan ulaşmış: son beş gözlemle yüz satır ve tam geçmişle 200 satır. Yani tek bir doğru ayar yok.

Dört düğmenin çoğu kalıcı da olmadı. Aynı sistemin 2025'te Claude 4 Sonnet'le girdiği 500 görevlik başka bir kümede özel arama komutu, yüz satırlık pencere ve geçmişi kısaltma artık yoktu; kabuğun yanında yalnız dosya gösterip değiştiren bir araç vardı. Bu düzen görevlerin yüzde 66,6'sını çözdü. Aynı ekibin modele kabuktan başka araç vermeyen iskelesi, aynı modelle 64,93 aldı. Olası neden, güçlü modelin uzun çıktıyı kendisi daraltan komutlar yazabilmesi. Dönen metni sınırlamak ise yalın iskelede de sürüyor: 10.000 karakteri aşan çıktı kesiliyor ve modele daha dar bir komut denemesi söyleniyor.

## Arayüzün disiplini

**Sınırı koy, yerini ölç.** Dönen metnin bir üst sınırı olsun ve sınır aşıldığında araç modele nasıl daraltacağını söylesin. Sınırın kaç satır olacağını, eski çıktıları atıp atmayacağını kendi modelinle ölç; GPT-4 Turbo için ayarlanan değer başka bir modelde en iyisi olmayabilir.

**Hata mesajı bir gözlemdir.** Çalışmanın sonucunu isteme geri koy. Testlerin varsa birkaçını modele baştan göster, birkaçını son denetime sakla. Önce geçti mi kaldı mı bilgisini sağlam üret, ayrıntılı dökümle sonra uğraş.

### Sırada ne var

Bu makaledeki üç arayüzün ortak bir kusuru var: hepsi uygulamaya özel. Aynı aracı başka bir modele ya da uygulamaya taşımak çoğu zaman yeniden yazmak demek.

## Kaynakça

- Yang, J., Jimenez, C. E., Wettig, A., Lieret, K., Yao, S., Narasimhan, K. & Press, O. (2024). *SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/5a7c947568c1b1328ccc5230172e1e7c-Abstract-Conference.html)
- Zheng, B., Gou, B., Kil, J., Sun, H. & Su, Y. (2024). *GPT-4V(ision) is a Generalist Web Agent, if Grounded*. ICML 2024, PMLR 235. [Bağlantı](https://proceedings.mlr.press/v235/zheng24e.html)
- OpenAI. (2026). *Web search*. API belgeleri, erişim: 23 Aralık 2026. [Bağlantı](https://developers.openai.com/api/docs/guides/tools-web-search)
- Anthropic. (2026). *Web search tool*. Geliştirici belgeleri, erişim: 23 Aralık 2026. [Bağlantı](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)
- Liu, X., Lai, H., Yu, H., Xu, Y., Zeng, A., Du, Z., Zhang, P., Dong, Y. & Tang, J. (2023). *WebGLM: Towards An Efficient Web-Enhanced Question Answering System with Human Preferences*. KDD 2023. [Bağlantı](https://doi.org/10.1145/3580305.3599931)
- Nakano, R., Hilton, J., Balaji, S., Wu, J., Ouyang, L., Kim, C., Hesse, C., Jain, S., Kosaraju, V., Saunders, W., Jiang, X., Cobbe, K., Eloundou, T., Krueger, G., Button, K., Knight, M., Chess, B. & Schulman, J. (2021). *WebGPT: Browser-assisted question-answering with human feedback*. OpenAI, hakemli olmayan ön çalışma (arXiv:2112.09332). [Bağlantı](https://arxiv.org/abs/2112.09332)
- Deng, X., Gu, Y., Zheng, B., Chen, S., Stevens, S., Wang, B., Sun, H. & Su, Y. (2023). *Mind2Web: Towards a Generalist Agent for the Web*. NeurIPS 2023 Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/5950bf290a1570ea401bf98882128160-Abstract-Datasets_and_Benchmarks.html)
- Gao, L., Madaan, A., Zhou, S., Alon, U., Liu, P., Yang, Y., Callan, J. & Neubig, G. (2023). *PAL: Program-aided Language Models*. ICML 2023, PMLR 202, s. 10764–10799. [Bağlantı](https://proceedings.mlr.press/v202/gao23f.html)
- Gou, Z., Shao, Z., Gong, Y., Shen, Y., Yang, Y., Huang, M., Duan, N. & Chen, W. (2024). *ToRA: A Tool-Integrated Reasoning Agent for Mathematical Problem Solving*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=Ep0TtjVoap)
- Wang, X., Chen, Y., Yuan, L., Zhang, Y., Li, Y., Peng, H. & Ji, H. (2024). *Executable Code Actions Elicit Better LLM Agents*. ICML 2024, PMLR 235, s. 50208–50232. [Bağlantı](https://proceedings.mlr.press/v235/wang24h.html)
- Chen, X., Lin, M., Schärli, N. & Zhou, D. (2024). *Teaching Large Language Models to Self-Debug*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=KuPixIqPiq)
- Jimenez, C. E., Yang, J., Wettig, A., Yao, S., Pei, K., Press, O. & Narasimhan, K. (2024). *SWE-bench: Can Language Models Resolve Real-World GitHub Issues?*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=VTF8yNQM66)
- Zhang, F., Chen, B., Zhang, Y., Keung, J., Liu, J., Zan, D., Mao, Y., Lou, J.-G. & Chen, W. (2023). *RepoCoder: Repository-Level Code Completion Through Iterative Retrieval and Generation*. EMNLP 2023, s. 2471–2484. [Bağlantı](https://aclanthology.org/2023.emnlp-main.151/)
- Liu, T., Xu, C. & McAuley, J. (2024). *RepoBench: Benchmarking Repository-Level Code Auto-Completion Systems*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=pPjZIOuQuF)
- SWE-agent ekibi. (2025). *mini-swe-agent*. Kaynak kodu ve açıklaması, erişim: 23 Aralık 2026. [Bağlantı](https://github.com/SWE-agent/mini-swe-agent)
- SWE-bench ekibi. (2026). *SWE-bench Leaderboards*. Verified tablosu, erişim: 23 Aralık 2026. [Bağlantı](https://www.swebench.com/)
