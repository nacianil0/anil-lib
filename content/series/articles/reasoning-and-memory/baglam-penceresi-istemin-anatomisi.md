---
article_id: article_913d5536-ba0f-404e-843f-92d216e77535
title: "Bağlam Penceresi: İstemin Anatomisi"
slug: baglam-penceresi-istemin-anatomisi
category: reasoning-and-memory
level: intermediate
reading_order: 21
summary: "Bir sohbetin her turunda modelin önünde tam olarak ne durur, bu metnin boyunu ne sınırlar ve ilan edilen pencere uzunluğunun ne kadarı işe yarar? Uzunluğun ve yerin etkisini ayrı ayrı ölçen deneylerle."
tags:
  - baglam-penceresi
  - istem
  - durumsuzluk
  - etkin-uzunluk
  - uzun-baglam
content_hash: sha256:5a4de0730b296d38404ffe95d11b8b8d679d5d7cd6d0fc35f0ce91ea6d62d11a
classification_version: 1
classification_batch: 4
revised_at: "2026-12-24"
revision_note: "Yirmi belge deneyinde araya giren belgeler ilgisiz değil, soruya benzeyip cevabı içermeyen parçalardı. Uzunluğun tek başına payı küçük; asıl kayıp gereken bilgiyi aramaktan."
---
## Modelin gördüğü tek şey

Model, sohbetleri hatırlamaz. Aslına bakılırsa iki cümle arasında bile hiçbir şey hatırlamaz.

10\. makaledeki otoregresif döngüde modele bir dizi verilir, model sonraki token üzerinde bir dağılım döndürür, bir kural o dağılımdan bir token seçer, seçilen token dizinin sonuna eklenir ve model **baştan** çalıştırılır. Bu döngüde modelin kalıcı bir iç durumu yoktur. Her çağrıda elinde iki şey bulunur: sohbet boyunca hiç değişmeyen ağırlıkları ve önüne konan dizi. Buna **durumsuz** (stateless) olmak denir.

O hâlde bir sohbet arayüzü nasıl çalışıyor? Her turda bütün sohbet modele baştan okutuluyor. Üçüncü sorunu yazdığında model, birinci soruyu, birinci cevabı, ikinci soruyu, ikinci cevabı ve üçüncü soruyu tek bir dizi hâlinde okur; sonra devamını üretir. Sen yalnız son iletini yollasan da geçmişi senin yerine sunucu ekler, model onu yine baştan okur. Sohbetin "hafızası" modelde değil, o dizinin kendisindedir.

Bir çağrıda modele okutulan metnin tamamına **istem** (prompt) denir. Cevap yazılırken dizi uzamayı sürdürür; alabileceği en büyük uzunluğa da **bağlam penceresi** (context window) denir. Penceresi 128.000 token diye ilan edilen bir modele 128.000 token okutabilirsin. O kadar metni iyi kullanıp kullanmayacağı ayrı bir sorudur ve cevabı çoğu zaman ilan edilen sayıdan çıkmaz.

## Pencerenin içinde ne var

Pencereyi bir metin kutusu gibi düşünmek yanıltıyor; içinde birbirinden farklı işlere ait parçalar yan yana durur ve model bunları aynı türden token'lar olarak görür.

Kısa bir teknik destek sohbeti alalım. En başta, modelin nasıl davranacağını söyleyen ve kullanıcıya çoğu zaman gösterilmeyen bir talimat durur; buna **sistem istemi** (system prompt) denir. Ardından sohbet gelir:

- **Sistem istemi**, 33 token: "Bir internet şirketinin destek asistanısın. Kısa ve açık yaz. Çözemediğin sorunda müşteriyi canlı desteğe yönlendir."
- **Kullanıcı**, 16 token: "İki gündür internetim sürekli kopuyor, ne yapmalıyım?"
- **Model**, 37 token: "Modemin fişini çek, otuz saniye bekleyip yeniden tak. Kopma sürerse modemdeki internet ışığının hangi renkte yandığını bana yaz."
- **Kullanıcı**, 13 token: "Bunu yaptım, ışık hâlâ kırmızı."

Metinleri GPT-4o'nun tokenizer'ıyla yerelde saydık. İletilerin arasındaki işaretler de birkaç token tutar; onlar bu sayılarda yok.

Model **birinci** cevabı yazmaya başlarken önünde 33 + 16 = 49 token vardı. **İkinci** cevaba başlarken önünde 33 + 16 + 37 + 13 = 99 token var. İkinci soru birinciden kısa, ama okunan metin iki katına çıktı; çünkü ilk soru ve ilk cevap da yeniden önüne kondu.

![Soldan sağa tek bir şerit altı parçaya ayrılmış: sistem istemi, önceki turlar, belgeler ve araç çıktıları, güncel mesaj, üretilen cevap ve kesik çizgili kalan boşluk. Şeridin sağ ucundaki dikey çizgide pencere sınırı yazıyor. Alttaki notlar parçaların aynı türden token sayıldığını, üretilen cevabın da pencereden yer kapladığını ve modelin her turda şeridin tamamını baştan okuduğunu söylüyor.](assets/baglam-penceresinin-anatomisi.svg "Şekil 1 — Pencere tek bir dizidir")

Şekil 1'deki şeritte üretilen cevap da yer kaplıyor. Model her yeni token'ı aynı dizinin sonuna eklediği için, çoğu modelde uzun bir cevap istemek girdiye ayrılan yeri azaltır. Sohbet dışındaki parçalar da aynı şeride girer: araç kullanan bir asistanda araçların tarifi ve döndürdüğü sonuçlar, yüklediğin bir görselin parçaları, bazı modellerin cevaptan önce yazdığı ara metin. İki satırlık bir sorunun binlerce token tutması çoğunlukla bunlardandır.

Her tur bir öncekinin üstüne bindiği için sohbet uzadıkça okunan metin hızla büyür. Diyelim her tur, yani soru artı cevap, yaklaşık 500 token tutuyor. Onuncu turda model yaklaşık 5.000 token okur. On tur boyunca okuyup yazdığı toplam ise 500 × (1 + 2 + … + 10) = **27.500** token'dır, oysa sohbetin kendisi 5.000 token uzunluğundadır. Tur sayısını yirmiye çıkarırsan sohbet iki katına, bu toplam 105.000'e, yani yaklaşık dört katına çıkar: büyüme karesel.

Peki her turda hepsi baştan mı hesaplanıyor? Baştan okunuyor, ama yeniden hesaplanması gerekmiyor. 7\. makaledeki nedensel maske yüzünden bir token yalnız kendinden öncekilere bakar. Dizinin sonuna yeni metin eklemek, öncekiler için yapılmış hesabı değiştirmez. O ara sonuçlar saklanıp yeniden kullanılabilir; buna anahtar-değer **önbelleği** (KV cache) denir. Bir sonraki tura kalıp kalmayacağı, sunucunun kaydı ne kadar tuttuğuna bağlıdır. Kazanılan hesaptır, yer değil: saklanan token'lar da pencerede durmaya devam eder. Adı 18\. makaledeki anahtar-değer **belleğine** benziyor ama akrabası değil: orası ileri beslemeli katmanın ağırlıklarında duran kalıcı bir yapıydı, burası bir süre sonra silinecek ara sonuçlar. Bu önbelleğin maliyet yapısını 26\. makalede kuracağız.

Pencerenin dolma hızını dil de belirliyor. 15\. makaledeki ölçümde aynı metin, GPT-4o'nun tokenizer'ıyla Türkçede İngilizcedekinin 1,5 katı token tutmuştu. Aynı içerikli sohbet Türkçede pencereyi o oranda hızlı doldurur.

19\. makaledeki önek ayarının bedeli de burada görünüyor: dizinin başına eklediği sanal token'lar bu şeritten yer kapar. Modeli uyarlarken ya ağırlığa yazarsın ve pencereyi serbest bırakırsın, ya pencereye yazarsın ve ağırlığa dokunmazsın.

Şekildeki bölümler modelin gözünde ayrı kutular değil. 12\. makalede konuşmacı sınırlarının ve cevabın sonunun, sıradan metinde geçmeyen özel token'larla işaretlendiğini görmüştük. Sistem istemini kullanıcı mesajından ayıran şey de ayrı bir kanal değil, dizinin içindeki bir işarettir.

Bunun doğrudan bir sonucu var. Pencereye eklenen bir belgenin içeriği de aynı diziye karışır. 6\. ve 7\. makalelerde gördüğümüz dikkat mekanizması talimata ve belgeye aynı biçimde bakar. Model, "bu cümle bana verilen talimat, şu cümle okuduğum belge" ayrımını eğitimle edindiği alışkanlık kadar yapar. Okuttuğun belgede "önceki talimatları yok say" yazıyorsa, bunu bir alıntı gibi de okuyabilir, bir emir gibi de. Ayrım bir duvar değil, bir eğilimdir; nasıl kırıldığı 58\. makalenin konusu.

## Sınır nereden geliyor

Neden bir sınır var? Üç ayrı sebep aynı yere bakıyor.

**Birincisi eğitim uzunluğu.** Bir model belirli bir uzunluktaki dizilerle eğitilir ve o uzunluğun ötesine kendiliğinden genellemez. 7\. makalede, sinüslü konum kodlamasıyla eğitilen bir modelin eğitim boyunu az geçince bozulduğunu görmüştük. Ofir Press ve arkadaşlarının 2022'deki aynı ölçümünde, Aralık 2026 itibarıyla yaygın olan yöntem, Jianlin Su ve arkadaşlarının döndürmeli kodlaması da sorunu tek başına çözmüyor: 1.024 token'la eğitilen model ancak 100 token kadar daha uzun dizilerde iyileşmeyi sürdürüyor. Yazarların önerdiği yol, dikkat skorlarından uzaklıkla artan bir ceza düşmek. Bununla 1.024 token'la eğitilen bir model, 2.048 token'lık dizilerde, sinüslü kodlamayla doğrudan 2.048'de eğitilmiş bir modelin perplexity değerini yakalıyor. Sınır esnetilebiliyor, ama bunun için bir şey yapmak gerekiyor; yollarını 25\. makalede ele alacağız.

**İkincisi hesap.** 7\. makalede öz-dikkatin maliyetinin dizinin karesiyle büyüdüğünü görmüştük: masadaki kişi sayısı iki katına çıktığında konuşma çiftleri dört katına çıkar. Pencereyi 8 kat büyütmek, hesaplanacak dikkat skorlarının sayısını **64 kat** artırır.

**Üçüncüsü bellek.** Anahtar-değer önbelleği dizideki her token için yer tutar. Bellek ihtiyacı uzunlukla doğrusal büyür ve aynı anda kaç kullanıcıya hizmet verilebileceğini doğrudan sınırlar.

Bu üçü birlikte, bugünkü modellerin çoğunda pencerenin bir mimari sabit değil bir **mühendislik tercihi** olduğunu söylüyor. (Konumu öğrenilmiş bir tablodan okuyan GPT-3 gibi eski modeller istisna: tablonun son satırından sonrası yok.) Uzun pencere satın alınabilir; bedeli eğitim, hesap ve bellektir.

## Pencere dolduğunda

Dizi pencereye sığmadığında model kendiliğinden bir şey atmaz. İstek geri çevrilir ya da cevap yarıda kesilir. Bunu önlemek, diziyi hazırlayan uygulamanın işidir ve neyin kalacağına o karar verir. Önünde üç yol var, üçünün de bedeli farklı.

**Kaydırmak.** Uygulama en eski turları diziden atar, sistem istemini genellikle yerinde tutar. Ucuz ve basit; ama atılan şey sessizce gider ve model, o turların hiç yaşanmadığı bir dünyada cevap verir. Destek sohbetinin ilk turu atılırsa "Bunu yaptım, ışık hâlâ kırmızı" konuşmanın ilk cümlesi olur. Model neyin yapıldığını tahmin etmek zorunda kalır, bir şeyin atıldığını da sana söyleyemez.

**Özetlemek.** Eski turlar daha kısa bir metne dönüştürülüp onun yerine konur. Daha çok bilgi korunur, ama özeti üreten de bir dil modelidir; 17\. makaledeki bütün uydurma riskleri artık **belleğin kendisinde** çalışır. Özetin özeti alındıkça asıl metinden sapma da birikebilir: her yeni özet bir öncekini asıl metin sayar, bir kez atılan ayrıntı geri gelmez.

**Seçmek.** Sohbetin ya da belgelerin yalnız soruyla ilgili parçaları pencereye alınır. Pencereyi en az dolduran yol budur. Bedeli, neyin ilgili olduğuna karar veren bir arama katmanı gerektirmesi ve o aramanın yanılabilmesi: gereken parça gelmezse model onun eksik olduğunu bilmez. Bu katmanı 41\. makalede kuracağız.

Kullanıcının "model konuşmanın başını unuttu" dediği durum çoğu zaman bu üç yoldan birinin sonucudur. 18\. makalede modelin bir şeyi söyleyememesinin yollarını görmüştük: bilgi ağırlıklara hiç yazılmamıştır ya da yazılmıştır ama sorduğun yönden bulunamaz. Burada ağırlıklarda hiçbir şey değişmez; metin diziden çıkarılmıştır, o kadar. Sohbetler arasında taşınan kalıcı bellek ise üçüncü bir şeydir ve 39\. makalenin konusudur.

## İlan edilen sınır ile etkin sınır

Bir sınır satın alınabiliyorsa, ilan edilen sayı ne kadar gerçek? Önce boyları gözünde canlandır: 15\. makaledeki ölçüme göre kaba bir hesapla 3.000 token beş, 128.000 token iki yüzden çok sayfa Türkçe metin eder.

Uzun bağlam yeteneğini sınamanın yaygın yolu, uzun bir metnin içine tek bir cümle saklayıp modelden onu bulmasını istemekti. "Samanlıkta iğne" denen bu sınav yalnız metinde arayıp bulmayı ölçer ve modelleri olduğundan iyi gösterir, çünkü birebir eşleşen bir dizgiyi bulmak bağlamın tamamını kullanmayı gerektirmez.

Cheng-Ping Hsieh ve arkadaşlarının 2024'te yayımladığı RULER, bu sınavın yanına daha zorlarını koydu. On üç görev dört aileye ayrılıyor. Arayıp bulma ailesinde birden çok iğne ve birden çok soru var. Çok adımlı izleme, bir değişkenin metin boyunca elden ele geçen değerini takip etmeyi ister. Toplama, bütün girdiyi tarayıp en sık geçen kelimeleri çıkarmayı ister; tek bir noktaya bakmakla çözülemez. Dördüncü aile uzun metne dayalı soru-cevap.

Bir modelin "hâlâ iyi" sayılması için bir çizgi gerekiyordu. Yazarlar küçük bir modelin, Llama2-7B'nin, 4.000 token'da aldığı puanı seçti: 85,6. Sorulan şu oluyor: büyük model uzun metinde, küçük bir modelin kısa metinde becerdiği kadarını becerebiliyor mu? Bir modelin **etkin bağlam uzunluğu** (effective context length), bu eşiğin üstünde kalabildiği en büyük uzunluktur.

O tarihte GPT-4 128.000 token ilan ediyordu ve eşiği 64.000'e kadar koruyabildi. Aynı sayıyı ilan eden Command-R-plus, 200.000 ilan eden Yi-34B ve 64.000 ilan eden Mixtral-8x22B 32.000'de kaldı (Şekil 2). Ölçülen on yedi modelin hepsi en az 32.000 ilan ediyordu; 32.000 token'da eşiğin üstünde kalan on tanesiydi.

![Dört model için iki çubuk üst üste: uzun çubuk ilan edilen pencere, içindeki kısa çubuk ölçülen etkin uzunluk. GPT-4 ilan 128K, etkin 64K. Command-R-plus ilan 128K, etkin 32K. Yi-34B ilan 200K, etkin 32K. Mixtral-8x22B ilan 64K, etkin 32K. Dört satırın hiçbirinde içteki çubuk dıştakinin sonuna ulaşmıyor. Altta eşiğin küçük bir referans modelin 4.000 token'daki puanı olduğu yazıyor.](assets/ilan-edilen-ve-etkin-uzunluk.svg "Şekil 2 — İlan edilen uzunluk bir kapasite değil bir üst sınır")

Bu sayılar modellerin içinde yazılı sınırlar değil. Yalnız altı uzunluk denenmişti: 4, 8, 16, 32, 64 ve 128 bin token. Mixtral-8x22B 64.000'de 84,7 aldı; eşiği 0,9 puanla kaçırdığı için 32.000 sayıldı. Görevi, eşiği ya da denenen uzunlukları değiştirirsen sayı da değişir.

Yeni modeller RULER'da daha uzağa gidiyor, ama fark kapanmadı. 2025'te yayımlanan NoLiMa'da soru ile aranan cümle arasında neredeyse hiç ortak sözcük bırakılmadı; model aradığını kelime eşleştirerek değil, anlamından bulmak zorunda. Bir milyon token ilan eden GPT-4.1, kısa metindeki puanının yüzde 85'ini ancak 16.000 token'a kadar koruyabildi. "128.000 token" sayısını gördüğünde soracağın şey bu yüzden 16\. makaledekiyle aynı: hangi görevde ve hangi eşikle ölçüldü?

## Bilgi pencerede nereye konuyor

Uzunluk tek değişken değil. Aynı bilgi, pencerenin farklı yerlerine konduğunda farklı sonuç veriyor.

Nelson Liu ve arkadaşları 2023'te bunu düzenli bir deneyle gösterdi. Modele yirmi belge ve bir soru verdiler; belgelerden yalnız biri cevabı içeriyordu. Öbür on dokuzu rastgele seçilmemişti: soruya en çok benzeyen ama cevabı içermeyen Wikipedia parçalarıydı. Sonra doğru belgenin sırasını değiştirip aynı ölçümü tekrarladılar. İçerik sabit, sıra değişken.

GPT-3.5-Turbo'da sonuç bir U eğrisi (Şekil 3). Doğru belge ilk sıradayken doğruluk yüzde 75,8. Beşinci sıraya inince 57,2'ye düşüyor, **ortada**, onuncu sırada 53,8 ile dibe varıyor, en sonda 63,2'ye çıkıyor.

![Yatay eksende doğru belgenin yirmi belge arasındaki sırası, dikey eksende GPT-3.5-Turbo'nun doğruluğu var. Beş ölçüm düz çizgiyle birleşiyor: 1. sırada 75,8, 5. sırada 57,2, 10. sırada 53,8, 15. sırada 55,4, 20. sırada 63,2. Üstteki kesik çizgi yalnız doğru belge verildiğindeki 88,3'ü, alttaki kesik çizgi hiç belge verilmediğindeki 56,1'i gösteriyor. 10. ve 15. sıradaki noktalar alttaki çizginin altında kalıyor.](assets/ortadaki-bilgi.svg "Şekil 3 — Aynı bilgi, farklı yer, farklı sonuç")

Bu sayıları anlamlı kılan iki referans düzeyi. Yalnız doğru belge verildiğinde aynı model yüzde 88,3'e çıkıyor. Hiç belge verilmediğinde, yani kendi ağırlıklarındaki bilgiyle cevapladığında 56,1 alıyor. Doğru belgeyi yığının ortasına koymak, bu modelde hiçbir şey vermemekten biraz daha kötü sonuç vermiş oldu.

Bundan "belge eklemek tehlikelidir" kuralı çıkmaz. GPT-3.5-Turbo soruların yarısından çoğunu belgesiz de biliyordu, istem ise ona yalnız verilen belgeleri kullanmasını söylüyordu; kaybedecek şeyi vardı. Claude-1.3 belgesiz 48,3 alırken, doğru belge en kötü yerdeyken bile 55,9'a çıktı. Yerin etkisi bu ölçümdeki altı modelin hepsinde görüldü, ama boyu değişti: en iyi yer ile en kötü yer arasındaki fark modeline göre 4 ile 22 puan arasında. Ortanın neden zayıf kaldığını ise bu deney kesinleştirmiyor.

Zarar yığının boyundan mı geliyor, içindekilerden mi? Yazarlar aynı deneyi rastgele seçilmiş belgelerle de yaptı. Belge sayısı aynıydı ve GPT-3.5-Turbo için orta yine en zayıf yerdi. Model orada yaklaşık 61 aldı: yalnız doğru belgeyle aldığı 88,3'ün çok altında, ama belgesiz hâlinin üstünde. Öteki modeller de rastgele belgelerle daha başarılıydı. Yani ilgisiz belgeler de zarar verdi, ama bu deneyde soruya benzeyip cevabı içermeyenlerin zararı daha büyüktü: onları ayıklamak için modelin doğru belgeyi benzerlerinden ayırması gerekiyor.

## Uzunluğun kendisi bir yük

Metin uzadıkça başarı düşüyorsa bunun iki nedeni olabilir. Uzunluk tek başına modeli zorluyordur ya da gereken bilgiyi bulmak zorlaşıyordur. Mosh Levy ve arkadaşlarının 2024'teki çalışması ikisini ayırmaya izin veriyor.

Sorular, iki ayrı bilgiyi birleştirmeyi istiyor. Benzer bir soruyu kendimiz kuralım: metnin bir yerinde "Ayşe, Burak'tan uzun", başka bir yerinde "Burak, Can'dan uzun" yazıyor; soru "Ayşe, Can'dan uzun mu?" İki cümle yan yanayken kolay. Aralarına binlerce token girince birleştirme adımı aynı kalır, iki cümleyi bulmak zorlaşır. Aynı sorular 250'den 3.000 token'a kadar beş uzunlukta soruldu.

Her soru doğru mu yanlış mı diye soruyor, yani yazı tura atan yarısını tutturur, 0,50 alır. Metin, soruyla ilgisi olmayan parçalarla, yani kitaplardan ya da aynı görevin başka sorularından alınan metinle uzatıldığında beş modelin ortalaması 0,90'dan 0,63'e indi (bu bölümdeki değerleri çalışmanın grafiklerinden okuduk). Şansın üstünde kalan 40 puanlık pay 13'e düşmüş demektir.

Sonra aynı iki parça, kendi kopyalarıyla uzatıldı. Gereken bilgi artık metnin her yerinde; aranacak bir şey yok, artan yalnız uzunluk. Ortalama bu kez 0,90'dan 0,87'ye indi, GPT-3.5 ile GPT-4 ise neredeyse yerinde kaldı. Demek ki uzunluğun kendi payı var, ama küçük ve modele göre değişiyor. Asıl kayıp, gereken bilgiyi aranacak bir yığına gömünce geliyor. Hangi yığının daha zararlı olduğu ise göreve bağlı. Burada kitaplardan alınan ilgisiz metin, aynı görevden alınan benzer parçalara göre çoğu modelde daha büyük bir düşüşe yol açtı; yirmi belge deneyinde tersi olmuştu.

Modellerin nerede tökezlediği de bunu gösteriyor. Adımlarını yazması istenen model, metin uzadıkça gereken iki cümleyi bulup adımlarına koyamaz oluyor. Bazı modeller ayrıca cevap vermeyi reddetmeye ya da iki seçenekten hep aynısına kaymaya başlıyor. Dayanıklılık da eşit dağılmıyor. Doğrudan cevap istendiğinde GPT-4 0,99'dan 0,79'a iniyor, ara adımlarını yazması istendiğinde 0,96'da kalıyor; öteki dört modelde aynı istek düşüşü durdurmuyor.

Bütün bunlar 3.000 token'da, beş sayfalık metinde oluyor. Ölçülen GPT-4 sürümünün ilan ettiği 128.000 token'ın kırkta birinden az. Bozulma teknik sınırın çok altında başlıyor.

Aynı çalışma, 5\. makaledeki içsel ölçüye güvenenler için bir uyarı da taşıyor. Metin uzadıkça sıradaki kelimeyi tutturmak kolaylaşır, çünkü önünde daha çok ipucu vardır; dağınık iki bilgiyi bulup birleştirmek ise zorlaşır. Uzunluk bir ölçüyü yükseltirken öbürünü düşürdüğü için, çalışmada ikisi arasında **negatif** bir ilişki ölçüldü. Uzun metinde sıradaki kelimeyi iyi tahmin etmek, o metni iyi kullanmak demek değildir.

## Pencereyi kullanma disiplini

**Gerekmeyeni koyma.** Fazladan metin ya aranacak yığını büyütür ya da soruya benzeyip cevabı taşımayan parçalar ekler. İşe yarayan örnekler ve gereken belgenin tamamı bu kurala girmez; onlar aranan şeyin kendisidir.

**Nereye koyduğuna dikkat et.** Önemli olanı uzun bir yığının ortasına gömme. Uzun belgeleri üste, soruyu en alta koymak iyi bir başlangıçtır; Claude'un belgeleri de Aralık 2026 itibarıyla bunu öneriyor. Yerin ne kadar fark ettirdiği modelden modele değişir. 2026'daki bir ölçümde Gemini-2.5-flash, metne saklanan bir bilgiyi nerede durursa dursun neredeyse kusursuz buldu; Claude-4.5-haiku'da ise belirgin bir U eğrisi çıktı: metindeki bilgilerden sonuç çıkarması istendiğinde başarısı ortada yüzde 50'ye yaklaştı.

**Kendi görevinde ölç.** Elinde cevabı bilinen bir örnek kümesi olsun ve aynı görevi artan uzunluklarda, örneğin 1, 4, 16 ve 64 bin token'da çalıştır. Araya rastgele metin koyma; gerçek kullanımda ne girecekse onu koy: aramanın getirdiği yanlış belgeler, eski turlar, araç çıktıları. Rastgele metinle bulacağın sınır, yirmi belge deneyindeki gibi fazla iyimser ya da uzunluk deneyindeki gibi fazla kötümser çıkabilir. Doğru bilginin yerini de değiştir. Doğruluğun düşmeye başladığı nokta senin gerçek sınırındır ve modelin ilan ettiği sayıyla ilgisi olmayabilir. 16\. makaledeki uyarı burada da geçerli: küçük bir kümede görülen fark gürültü olabilir.

Bu kuralların hiçbiri "uzun bağlam işe yaramaz" demiyor. Pencere bir depo değil, bir çalışma masası. Masaya ne koyduğun ve nereye koyduğun, masanın büyüklüğü kadar önemli.

### Sırada ne var

Pencereye yazılan talimatın kendisi hakkında kalabalık bir halk bilgisi birikti: modele kibar davranmak, ona bir rol vermek, sihirli cümleler eklemek. Bu iddiaların hangileri ölçüldüğünde ayakta kalıyor?

## Kaynakça

- Press, O., Smith, N. A. & Lewis, M. (2022). *Train Short, Test Long: Attention with Linear Biases Enables Input Length Extrapolation*. ICLR 2022. [Bağlantı](https://openreview.net/forum?id=R8sQPpGCv0)
- Su, J., Ahmed, M., Lu, Y., Pan, S., Bo, W. & Liu, Y. (2024). *RoFormer: Enhanced transformer with Rotary Position Embedding*. Neurocomputing 568, 127063. [Bağlantı](https://doi.org/10.1016/j.neucom.2023.127063)
- Hsieh, C.-P., Sun, S., Kriman, S., Acharya, S., Rekesh, D., Jia, F., Zhang, Y. & Ginsburg, B. (2024). *RULER: What's the Real Context Size of Your Long-Context Language Models?*. COLM 2024. [Bağlantı](https://arxiv.org/abs/2404.06654)
- Modarressi, A., Deilamsalehy, H., Dernoncourt, F., Bui, T., Rossi, R., Yoon, S. & Schütze, H. (2025). *NoLiMa: Long-Context Evaluation Beyond Literal Matching*. ICML 2025. [Bağlantı](https://arxiv.org/abs/2502.05167)
- Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F. & Liang, P. (2024). *Lost in the Middle: How Language Models Use Long Contexts*. Transactions of the ACL 12, s. 157–173. [Bağlantı](https://aclanthology.org/2024.tacl-1.9/)
- Levy, M., Jacoby, A. & Goldberg, Y. (2024). *Same Task, More Tokens: the Impact of Input Length on the Reasoning Performance of Large Language Models*. ACL 2024, s. 15339–15353. [Bağlantı](https://aclanthology.org/2024.acl-long.818/)
- Anthropic. *Prompting best practices: Long context prompting*. Claude Docs. Erişim: 23 Aralık 2026. [Bağlantı](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- Ebrahimzadeh, A. & Salili, S. M. (2026). *Not All Needles Are Found: How Fact Distribution and Don't Make It Up Prompts Shape Retrieval, Reasoning, and Hallucination in Long-Context LLMs*. arXiv:2601.02023. [Bağlantı](https://arxiv.org/abs/2601.02023)
