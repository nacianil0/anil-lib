---
article_id: article_96a66445-c969-40f3-b704-df7bf7012ef6
title: "Embedding'lerin Dönüşü: Anlamsal Arama"
slug: embeddinglerin-donusu-anlamsal-arama
category: agents-and-retrieval
level: intermediate
reading_order: 29
summary: "Milyonlarca belge arasından bir soruya cevap verenleri, sözcükler tutmasa bile soru geldiği anda nasıl bulursun? Belgeyi önceden vektöre çevirmenin aramayı nasıl mümkün kıldığını, karşılığında neyin kaybedildiğini ve bu kaybın nasıl telafi edildiğini gösterir."
tags:
  - anlamsal-arama
  - ikili-kodlayici
  - getirme
  - embedding-boyutu
  - olcum-disiplini
content_hash: sha256:491bd6f82429e4e41db1f7c0de95f0e6a230bb8e00d9b2ddf42d1fa56e58656f
revised_at: "2026-12-24"
revision_note: "Tek vektörlü modellerin basit bir sınavdaki düşüşü boyut sınırına bağlanıyordu. Oysa boyut o sınav için fazlasıyla yetiyor; düşüşün nedeni tartışmalı."
classification_version: 1
classification_batch: 6
---
## Pencereye ne koyacağız

Elinde bir kullanıcı sorusu ve milyonlarca belge var. Modelin penceresine bunlardan ancak birkaçı sığar. Hangileri?

En eski cevap sözcük eşleşmesidir: sorudaki kelimeleri içeren belgeleri getir. Bu yol iyi çalışır, çünkü nadir bir ad, bir ürün kodu ya da bir hata numarası milyonlarca belgenin pek azında geçer ve geçtiği yer çoğu kez aranan yerdir.

Zorlandığı yer, soruyla cevabın başka sözcükler kullandığı durumdur. Vladimir Karpukhin ve arkadaşlarının EMNLP 2020'de sunduğu, kısaca DPR diye anılan çalışmadaki örneği alalım. Soru "Yüzüklerin Efendisi'ndeki kötü adam kim?", cevabı taşıyan belge ise "Sala Baker, Yüzüklerin Efendisi üçlemesinde zalim Sauron'u canlandırmasıyla tanınır." İki metin yalnız filmin adını paylaşıyor ve o ad pek çok belgede geçiyor. Bu belgeyi ötekilerden ayıran şey "kötü adam" ile "zalim Sauron" arasındaki anlam bağı; sözcük eşleşmesi onu göremez.

4\. makalede bu duvarı aşacak fikri kurmuştuk: benzer bağlamlarda geçen kelimeler benzer vektörler alıyor, anlam bir haritada konuma dönüşüyordu. Orada embedding, modelin girişindeki bir ara adımdı. Burada kendi başına iş görüyor: belgeler ve soru vektöre çevriliyor, sorunun vektörüne en yakın belgeler getiriliyor. Bu yöntemin adı **anlamsal arama** (semantic search), pencereye konacak metni bulma işinin genel adı ise **getirme** (retrieval).

## Ucuz olmayan doğru cevap

Çoğu kez en doğru sonucu veren yol, soruyu ve belgeyi **birlikte** modele verip ilgili olup olmadığını sormaktır. Bu düzene **çapraz kodlayıcı** (cross-encoder) deniyor. 6\. makaledeki dikkat burada soruyla belge arasında çalışır: sorudaki "kötü adam", belgedeki "zalim" kelimesinin bağlamsal temsilini doğrudan etkileyebilir. Soru "Sala Baker hangi filmde oynadı?" olsaydı, aynı belge okunurken bu kez filmin adı öne çıkardı. Model belgeyi her seferinde eldeki soruya göre okur.

Bedeli, her çift için modeli yeniden çalıştırmak. Nils Reimers ve Iryna Gurevych'in EMNLP 2019'da sunduğu çalışma bu bedeli başka bir işte hesaplıyor: on bin cümle içinde birbirine en çok benzeyen çifti bulmak. Bunun için 10.000 × 9.999 ÷ 2 = 49.995.000 çıkarım gerekir ve o dönemin güçlü bir kartında bu yaklaşık **65 saat** sürüyor.

Arama bütün ikilileri karşılaştırmaz, tek bir soruyu her belgeyle eşler. Sayıyı aramaya kendimiz çevirelim: 65 saatte 50 milyon çift, saniyede yaklaşık 214 çift eder. Bu hızla tek bir soru on bin belgede 47 saniye, birazdan karşına çıkacak 21 milyon parçalık Wikipedia'da ise yaklaşık **27 saat** bekler. Sonraki soruda hesap baştan başlar.

Aynı çalışmanın önerdiği çözüm, sorunun kaynağını ortadan kaldırıyor: soruyu ve belgeyi **birbirinden bağımsız** kodla. Her metin tek başına bir vektöre dönüşsün, benzerlik iki vektör arasında ölçülsün. Bu düzene **ikili kodlayıcı** (bi-encoder) deniyor. Aynı on bin cümlelik iş 65 saatten yaklaşık **5 saniyeye** iniyor, çünkü model elli milyon çift yerine on bin cümle okuyor.

Benzerlik çoğu sistemde 6\. makalede dikkat skorlarını üreten nokta çarpımla ölçülür. Vektörlerin boyu 1'e eşitlenirse nokta çarpım, aradaki açıya bakan kosinüs benzerliği (Reimers ve Gurevych bunu kullanıyor) ve mesafe belgeleri aynı sıraya dizer. Boylar eşitlenmezse uzun bir vektör, yönü soruya daha az uysa bile öne geçebilir.

![İki panelli bir karşılaştırma. Solda çapraz kodlayıcı: "soru gelince" etiketi altında soru ve belge tek bir kutuya birlikte girer, aralarında "karşılıklı dikkat" yazan bir bağlantı vardır ve çıkışta "tek bir ilgi puanı" durur. Altında "her soruda bütün belgeler yeniden okunur" ve "21 milyon parçada tek soru: yaklaşık 27 saat" yazılıdır. Sağda ikili kodlayıcı: "soru gelince" etiketli soru kutusu ile "soru gelmeden" etiketli belge kutusu ayrıdır; her biri kendi vektörünü üretir, iki vektör nokta çarpımıyla karşılaştırılır. Altında "belge vektörleri bir kez hesaplanıp saklanır" ve "soru gelince yalnız soru okunur" yazılıdır.](assets/capraz-ve-ikili-kodlayici.svg "Şekil 1 — Aynı işi iki farklı yerde yapmak")

Şekil 1'deki farkın asıl kaynağı, hesabın **ne zaman** yapıldığı. Çapraz kodlayıcıda belge her sorguda yeniden okunur. İkili kodlayıcıda belgelerin vektörleri bir kez hesaplanıp saklanır; sorgu geldiğinde yalnızca sorgunun vektörü üretilir ve kalan iş, saklanmış vektörler arasında en yakınları bulmaktan ibarettir. 26\. ve 28\. makalelerdeki "değişmeyeni bir kez öde" fikrinin bir başka görünümü.

Bu düzenin gerektirdiği tek koşul, sorgu ile belgenin **aynı uzaya** yerleştirilmesi. Ayrı ayrı eğitilmiş iki model iki ayrı harita çizer; birinde filmlere düşen köşe ötekinde vergilere düşebilir ve aralarındaki puan bir şey söylemez. Bu yüzden iki kodlayıcı, biri soruları biri belgeleri kodlasa bile, aynı geometriye yazmak üzere birlikte eğitiliyor.

![İki boyutlu bir anlam haritası. Ortada kare işaretli bir soru durur: "Yüzüklerin Efendisi'ndeki kötü adam kim?" Çevresindeki kesik çizgili daire en yakın iki belgeyi içine alır: "Sala Baker, zalim Sauron rolünde" ve "üçlemenin karanlık tarafı". Üç belge dairenin uzağındadır: "vergi hukuku", "nişan yüzüğü modelleri" ve "kötü havada araba kullanmak". Son ikisinin yanında soruyla paylaştıkları sözcük yazar: "yüzük" ve "kötü". Haritanın altında belgelerin soru gelmeden yerleştiği, sorunun gelince bu sabit haritaya düştüğü, gerçek uzayın yüzlerce boyutlu olduğu ve buradaki belgelerin örnek olduğu yazılıdır.](assets/ortak-uzay.svg "Şekil 2 — Sorgu ve belgeler aynı haritada")

Şekil 2'deki belge noktaları soru gelmeden yerleşti. Belgenin haritadaki yeri, **sorgunun ne olduğu bilinmeden** belirlenmek zorunda. Belge kodlanırken hangi soruyla eşleşeceği belli değildir; dolayısıyla o tek nokta, belgeye sorulabilecek bütün soruları aynı anda temsil etmelidir.

Tek bir nokta birden çok soruya nasıl yakın durabilir? Küçük bir model kuralım. Her konunun uzayda boyu 1 olan kendi yönü olsun, belgenin vektörü de anlattığı konuların yönlerinin toplamı olsun. Soru tek bir yöne bakar ve belgeden o konunun payını okur; bu pay 1'dir. Öteki konular da araya karışır: yönler rastgele seçildiyse her biri 1/√d büyüklüğünde bir artık bırakır (d boyut sayısı). Kırk beş konulu bir belgede böyle kırk dört artık vardır; kimi artı, kimi eksi olduğu için birbirini kısmen götürürler. Toplam, 6\. makaledeki gibi, 44 değil √44 katına çıkar ve kabaca √(44/d) eder: 64 boyutta 0,83, 1.024 boyutta 0,21. Belge ne kadar çok şey anlatırsa ve boyut ne kadar azsa, doğru puan bu gürültüye o kadar gömülür. Eğitilmiş bir model yönleri rastgele seçmez; hesap yalnız sıkışmanın nereden geldiğini gösteriyor.

## Haritayı kim çiziyor

4\. makalede vektörleri eğitim yazıyordu: benzer bağlamlarda geçen kelimeler benzer vektörler alıyordu. Getirme için kullanılan vektörler de eğitiliyor, ama hedef farklı. Burada istenen şey "benzer bağlamda geçiyor" değil, "bu soruya bu belge cevap veriyor".

Eğitim verisi soru-belge çiftlerinden oluşur ve döngü 2\. makaledekiyle aynıdır; değişen tek şey kaybın neyi ölçtüğü. Doğru belgenin puanı yükseltilir, yanlışlarınki düşürülür. Asıl incelik yanlış örneklerin nereden geldiği. DPR'nin kullandığı ucuz numara şu: bir mini yığında B tane soru varsa, her sorunun doğru belgesi öteki B−1 sorunun **yanlış** belgesidir. Soru ve belge vektörleri zaten hesaplandığı için B×B'lik bütün karşılaştırma tablosu bedavaya gelir; tek bir yığından B² eğitim çifti çıkar.

Bu yanlışların bir zayıflığı var: çoğu bambaşka konulardan gelir, model onları konuya bakarak eler ve daha ince bir ayrım öğrenmek zorunda kalmaz. Çalışmanın en iyi düzeni bu yüzden her soruya bir de "zor" yanlış ekliyor: sözcük eşleşmesinin getirdiği, kelimeleri örtüşen ama cevabı içermeyen bir belge. Aynı sözcükleri taşımanın cevap vermek demek olmadığını model bu örnekten öğrenir. Geliştirme ölçümünde, ilk 20 pasajda cevabın bulunma oranı bu eklemeyle 73,0'dan 78,0'a çıkıyor.

Bir de tanım meselesi var. Buradaki "belge" bir makalenin tamamı değil; çalışma Wikipedia'yı yüz kelimelik ayrık parçalara bölüyor ve getirmenin birimi bu parçalar oluyor, toplam 21.015.324 tane. Metnin nereden kesileceği başlı başına bir tasarım kararıdır ve getirme hattının ayrı bir konusudur; burada bilmemiz gereken tek şey, tek bir vektörün temsil ettiği metnin bir sayfa değil bir paragraf mertebesinde olduğudur.

Bu ölçek maliyetin nereye düştüğünü de gösteriyor. Yirmi bir milyon parçanın her biri 768 boyutlu bir vektöre dönüşüyor; sayı başına 4 bayttan hesaplarsak 21.015.324 × 768 × 4 ≈ **65 gigabayt**. Aynı çalışmada vektörleri hesaplamak sekiz kart üzerinde yaklaşık 8,8 saat, arama dizinini, yani aramayı hızlandırmak için önceden kurulan yapıyı hazırlamak bir sunucuda 8,5 saat sürüyor. Sözcük eşleşmesinin ters dizinini, yani hangi sözcüğün hangi belgelerde geçtiğini tutan listeyi kurmak ise yaklaşık 30 dakika.

Sorgu anında bellekteki vektör dizini saniyede 995 soruyu yanıtlıyor; sözcük dizini, dosyadan okunarak, iş parçacığı başına saniyede 23,7 soru işliyor. Koşullar farklı olduğu için bu iki sayı birbirine bölünemez. Daha denk bir ölçümde (BEIR, bir milyon belge) sözcük eşleşmesi işlemcide soru başına 20 milisaniye harcıyor, tek vektörlü modeller 125–275; model grafik kartında çalışınca fark kapanıyor.

Yani anlamsal arama, birlikte okumanın yanında sorguda çok ucuz; sözcük dizininin yanında ise kurulumda ve bellekte pahalı, sorgu hızı da donanıma bağlı. 27\. makaledeki fikir burada da geçerli: vektörleri daha az bitle saklamak, aynı yuvarlama değiş tokuşuyla o 65 gigabaytı küçültür. Boyut sayısı ise hem belleğin hem vektör karşılaştırmasının doğrudan çarpanıdır.

## Ölçüldüğünde ne oluyor

DPR bu düzeni soru-cevap kümelerinde sınıyor. Sorduğu şu: getirilen ilk 20 pasajın en az birinde cevap var mı? Aşağıdaki sayılar cevabın bulunduğu soruların yüzdesi. Bu, alanda **bulma oranı** (recall) denen ölçünün, yani doğru belgelerin getirilen listeye girme payının gevşek bir hâli: doğru pasajlardan birinin gelmesi yetiyor. Sözcük eşleşmesi sütununda en yaygın puanlama yöntemi olan BM25 var.

| Değerlendirme kümesi | Sözcük eşleşmesi | Anlamsal arama | İkisi birlikte |
|---|---|---|---|
| Natural Questions | 59,1 | 78,4 | 76,6 |
| TREC | 70,9 | 79,8 | 85,2 |
| SQuAD | 68,8 | 63,2 | 71,5 |

Natural Questions'ta anlamsal arama yaklaşık yirmi puan önde. Tablonun asıl öğretici satırı ise üçüncüsü: SQuAD'da anlamsal arama sözcük eşleşmesinin **altında** kalıyor. Yazarların tahmini iki nedene dayanıyor. Birincisi, o kümede soruları yazanlar önce pasajı görmüş. Soruyla belge arasında yapay derecede yüksek bir kelime örtüşmesi var ve bu, tam olarak sözcük eşleşmesinin en güçlü olduğu durum. İkincisi, veri yalnız 500 kadar Wikipedia maddesinden toplanmış; bu satırda aynı kümeyle eğitilen model dar ve yanlı örneklerden öğreniyor. 16\. makaledeki uyarı burada da geçerli: küme bir yöntemi değil, bir üretim biçimini ödüllendiriyor.

İkinci satır ayrı bir ders veriyor: TREC'te iki yöntemi birleştirmek ikisinden de iyi sonuç veriyor. Ama son sütunun ilk satırı bunun bir kural olmadığını söylüyor: Natural Questions'ta birleştirme, tek başına anlamsal aramanın altında kalıyor. Bunlar birbirinin yerine geçen değil, farklı hataları olan iki cetvel. Sauron örneğinin tersi de aynı çalışmada var: "Thoros of Myr'i kim oynuyor?" sorusunda sözcük eşleşmesi nadir adı yakalıyor, anlamsal arama ise Thor Heyerdahl'ı oynayan bir oyuncuya gidiyor. Hangisinin ya da hangi karışımın işe yarayacağı ölçülmesi gereken bir seçenektir.

## Hangi model, hangi iş?

"En iyi embedding modeli hangisi?" sorusunun cevabı, modelin ne için eğitildiğine ve nerede ölçüldüğüne bağlı.

Nandan Thakur ve arkadaşlarının NeurIPS 2021 veri kümeleri ve kıyaslamalar programında sunduğu çalışma (BEIR), on getirme sistemini on sekiz ayrı derlem üzerinde, **eğitildikleri alanın dışında** karşılaştırdı. Ortalamada en iyi sonuçları iki pahalı düzen veriyor. **Yeniden sıralayıcı** (reranker), başka bir yöntemin getirdiği ilk 100 belgeyi yeniden dizen, çoğu kez çapraz kodlayıcı olan bir modeldir; sözcük eşleşmesinin listesini on sekiz kümenin on altısında iyileştirdi. **Geç etkileşimli** (late interaction) model ise belgeyi tek vektöre indirmez, her token için bir vektör saklar; sorunun her token'ı belgede kendine en yakın token'ı bulur ve bu puanlar toplanır. Bedeli bellek: bir milyon belgede 20 gigabayt, tek vektörlüde 3.

Ucuz olan tek vektörlü modeller kendi eğitim alanlarının dışında sık sık geride kaldı ve sözcük eşleşmesi sağlam bir taban çizgisi olarak çıktı. Bu, 2021'in tablosu. 2022'de yayımlanan E5, etiketli veri kullanmadan BM25'i bu ortalamada geçen ilk model olduğunu bildiriyor. Ama ortalamada öne geçmek, birazdan göreceğin gibi, her işte öne geçmek demek değil.

Niklas Muennighoff ve arkadaşlarının EACL 2023'te sunduğu değerlendirme takımı (MTEB), 33 modeli sekiz farklı görev türünde, 58 veri kümesi ve 112 dil üzerinde sınıyor. Sonuç: **hiçbir yöntem bütün görevlerde önde değil.** İki cümlenin anlamca ne kadar benzediğini ölçen görevde birinci olan model 82,63 alıyor, ama getirmede 42,24'te kalıyor. Getirmede birinci olan 50,25 alıyor, onun benzerlik puanı da 78,10. Nedeni hedefin farkı: biri "bu iki cümle aynı şeyi mi söylüyor?" diye, öbürü "bu belge bu soruyu cevaplıyor mu?" diye eğitilmiş.

Bir modelin "en iyi" olduğu iddiası, hangi görevde ve hangi dilde ölçüldüğü söylenmeden bir bilgi taşımaz. Bu takımın getirme kümeleri yalnız İngilizce; oradaki sıra Türkçe bir derlem için kanıt sayılmaz.

## Tek vektörün matematiksel sınırı

Bir belgeyi tek bir vektörle temsil etmenin bir tavanı var mı? Burada iki soru var: uzay istenen bütün sonuçları barındırabilir mi ve eğitilmiş bir model o uzayı gerçekten kullanıyor mu?

Orion Weller ve arkadaşlarının ICLR 2026'da sunduğu çalışma ilk soru için bir sınır kanıtlıyor. Koşulu, doğru belgelerin puanının yanlışlarınkinden belirli bir farkla ayrılması. Sezgisi şöyle: birbirine çok yakın iki sorgu vektörü belgelere neredeyse aynı puanları verir. Doğru belgeleri farklı olan iki soru bu yüzden birbirinden belirli bir uzaklıkta durmak zorundadır; döndürülmek istenen her belge kümesi uzayda kendine yer ister. Sabit boyutlu bir uzaya ise böyle ancak sınırlı sayıda sorgu sığar. Çalışmanın formülü en çok (1 + 1/γ)^d sorguya izin veriyor; d boyut sayısı, γ istenen puan farkının yarısı, vektörlerin boyu 1. Fark 0,2 ise dört boyuta en çok 11⁴ = 14.641 sorgu sığar. Her belge ikilisi ayrı bir sorgu istediğinden bu, en çok 171 belge demektir (171 × 170 ÷ 2 = 14.535).

Fark istenmezse bu tavan kalkar. Zihao Wang ve arkadaşlarının ICML 2026 çalışmasına göre gereken boyut, toplam belge sayısıyla değil, bir soruya kaç belge döndürüleceğiyle büyür; ikililer için dört boyut hep yeter. Ama yalnız kâğıt üzerinde. Dört boyutta her ikiliyi ayırabildiği bilinen bir eğrinin üzerine belgeleri eşit aralıkla koyduk, her ikili için de soruyu farkı en büyük yapan yöne çevirdik. En zor ikilide kalan puan farkı 6 belgede 0,50, 46 belgede 0,00009. Başka bir diziliş daha büyük fark bırakabilir, ama belge arttıkça yukarıdaki tavan yüzünden hiçbiri farkı koruyamaz. Sayıları yuvarlamak ya da modelin küçük bir hatası bu farkı siler. Boyutun sağladığı şey, doğru ile yanlış arasında hataya yer bırakmaktır.

Weller ve arkadaşları sınırı deneyle de arıyor: vektörleri doğrudan test verisine göre eniyileyip bütün ikilileri döndürmenin hangi belge sayısında başarısız olduğuna bakıyorlar. 45 boyuta kadar denenen eğri 1.024 boyuta uzatılınca dört milyon belge civarında bir tahmin çıkıyor. Buna göre birkaç düzine belge hiçbir modeli zorlamamalı.

Eğitilmiş modellerin ne yaptığını görmek için de LIMIT adlı basit bir veri kümesi kuruyorlar. Belgeler kişi profilleri: "Geneva Durben kuokkaları, su samurlarını, tapirleri ve kırk iki şeyi daha sever." Sorgular "kuokkaları kim sever?" biçiminde (kuokka küçük bir keseli hayvan). Her sorgunun iki doğru belgesi var ve bin sorgu soruluyor. Kırk altı sayısı buradan geliyor: kırk altı belgeden seçilebilecek ikili kombinasyon sayısı 46 × 45 ÷ 2 = 1.035, bini aşan en küçük değer; yani sorgular, bu belgelerin neredeyse her ikilisini ayrı ayrı döndürmeyi istiyor. Tam sürümde bu kırk altı belge elli bin belgelik bir yığının içine saklanıyor. Görev bir insan için önemsiz. Tek vektörlü model içinse Geneva Durben'in tek noktası, kırk beş ayrı "kim sever?" sorusuna birden yakın durmak zorunda.

Aşağıdaki sayılar, yalnızca kırk altı belgelik küçük sürümde doğru belgelerin yüzde kaçının ilk iki sonuca girdiğini gösteriyor. Burada iki doğru belge de aranıyor; biri gelip öbürü kaçarsa o sorgunun puanı 50.

| Yöntem | Bulma oranı | Eş anlamlı sürümde |
|---|---|---|
| Sözcük eşleşmesi (BM25) | 97,8 | 10,6 |
| Çok vektörlü, geç etkileşimli | 83,5 | 25,6 |
| Özgün kümede en iyi tek vektörlü model (4.096 boyut) | 54,3 | 12,8 |
| Öteki dört tek vektörlü model | 19,0 – 38,4 | 8,5 – 15,1 |
| Eğitimsiz rastgele vektörler (1.024 boyut) | 99,4 | ölçülmedi |

Son satır Wang ve arkadaşlarından ve tabloyu okumanın anahtarı. Hiç eğitim yapmadan, sevilen her şeye rastgele bir vektör vermişler; belge bunların toplamı, soru tek bir vektör. Yukarıdaki √(44/d) hesabının kurulumu bu: 1.024 boyutta gürültü doğru payı örtmüyor. Demek ki kırk altı belge bu boyuta rahatça sığıyor ve eğitilmiş modellerin düşüşünü boyut açıklamıyor. Rastgele vektörlerin becerisi de burada biter: yakın anlamlı iki ada ilgisiz iki yön verirler, dolayısıyla anlam aramaya yaramazlar. (Bu kurulum sevilen her şeyin adını tek parça sayıyor; metin düz sözcüklere bölününce benzer bir başarı, 95,5, ancak 4.096 boyutta geliyor.)

Elli bin belgelik tam sürümde tek vektörlü modeller daha da geriliyor: en iyisi ilk **yüz** sonuçta bile 18,9'da kalıyor. Aynı ölçümde çok vektörlü model 54,8, sözcük eşleşmesi 93,6 alıyor.

![Yatay çubuk grafik. Sekiz satırın her birinde iki çubuk vardır: özgün kümedeki ve eş anlamlı sürümdeki bulma oranı. Sözcük eşleşmesi 97,8 ve 10,6; çok vektörlü 83,5 ve 25,6. Beş tek vektörlü model: Promptriever 54,3 ve 12,8; GritLM 38,4 ve 14,3; E5-Mistral 29,5 ve 15,1; Snowflake 19,4 ve 8,5; Qwen3 19,0 ve 11,6. Son satırda eğitimsiz rastgele vektörler 1.024 boyutta 99,4 alır; eş anlamlı sürümü ölçülmemiştir. Altta sayıların kırk altı belgelik kümede, doğru belgelerin ilk iki sonuca girme yüzdesi olduğu yazılıdır.](assets/limit-bulma-oranlari.svg "Şekil 3 — Basit bir görevde iki farklı kör nokta")

Şekil 3'ün eş anlamlı çubukları, sözcük eşleşmesinin zafer ilanı olmadığını gösteriyor. Araştırmacılar belgelerde sevilen şeylerin adlarını eş anlamlılarıyla değiştirip soruları olduğu gibi bıraktıklarında sözcük eşleşmesi yüzde 89'dan fazla düşerek beş tek vektörlü modelin dördünün altına iniyor. Sıfırlanmaması, bazı adların eş anlamlısıyla ortak sözcük taşımasından ve rastlantıdan. Tek vektörlü modeller de düşüyor, özgün kümenin en iyisi 54,3'ten 12,8'e; çalışma bunu yalnız görevin zorlaşmasıyla açıklıyor. Yine de iki kör nokta ayrı: biri anlamı görmüyor, öbürü çok şey anlatan bir belgenin tek bir ayrıntısını seçemiyor.

Eğitilmiş modellerin neden düştüğü Aralık 2026 itibarıyla tartışmalı. Weller ve arkadaşları bir modeli aynı biçimde üretilmiş, ama sınavdaki şeyleri içermeyen bir kümeyle eğitince, tam sürümde ilk on sonuçtaki bulma oranı sıfıra yakın bir yerden yalnızca 2,8'e çıkmış; buradan sorunun alışkanlık eksikliği olmadığı sonucuna varıyorlar. Archish S ve arkadaşlarının Mart 2026'da çıkan, Kasım 2026'da güncellenen ve henüz hakemden geçmemiş ön baskısı ise benzer bir eğitimle başka iki modelde 1,2'den 39,7'ye ve 1,5'ten 82,9'a çıkıldığını bildiriyor. Bedeli var: ilk modelin genel web aramasındaki bulma oranı 36,8'den 15,7'ye düşmüş. Model bu işi öğrenirken asıl işini kısmen unutuyor.

Aynı kırk altı belgeyi ve bin sorgunun tamamını tek seferde bir modelin (Gemini 2.5 Pro) bağlam penceresine koyunca bütün sorgular doğru cevaplanıyor. Bu, birlikte okumanın uç hâli ve aramanın nerede gereksiz kalabileceğini de gösteriyor: belgeler böyle az ve kısaysa hepsini okutmak daha iyi sonuç verebilir. Metin uzadıkça her soruda yeniden okumanın bedeli büyür; o zaman iki yolu aynı sorularla ölçmek gerekir.

## Pratikte ne yapılıyor

Üretim sistemlerinde yerleşmiş dört düzenin her biri, buraya kadar gördüğümüz dertlerden birine karşılık geliyor.

**Hibrit arama** iki yöntemin farklı hatalarını hedefler. Sözcük eşleşmesiyle anlamsal arama birlikte çalıştırılır, listeleri birleştirilir. DPR bunu iki puanı ağırlıklı toplayarak yapar; ağırlığı, cevabı bilinen sorularla seçer. Yukarıdaki tabloda bu düzen TREC'te kazandırdı, Natural Questions'ta kaybettirdi.

**İki aşamalı sıralama** birlikte okumanın bedelini hedefler. Ucuz ikili kodlayıcı yüz civarı aday getirir; pahalı çapraz kodlayıcı yalnızca o adayları yeniden sıralar. Baştaki hızla yüz aday yarım saniye sürer, bütün derlem 27 saat. Böylece sıralama çapraz okumanın doğruluğuna yaklaşır, ama ilk aşamanın kaçırdığı belge geri gelmez. DPR, Natural Questions sorularının yüzde 85,4'ünde cevabı ilk 100 pasaja sokabiliyor; kalan yüzde 14,6'da ikinci aşama ne kadar iyi olursa olsun cevabı göremez.

**Yaklaşık arama** tarama süresini hedefler. Sorgu vektörü hazır olduğunda geriye "en yakın k tanesini bul" işi kalır. Yirmi bir milyon vektörü tek tek taramak, bir milyon belgelik ölçümü doğrusal büyütürsek, işlemcide 3–6 saniye sürer: birlikte okumanın 27 saatine göre çok az, her soruyu bekleyen bir kullanıcı için fazla. Pratikte tarama yapılmaz: vektörler önceden bir dizin yapısına, yani kümelere ya da birbirine yakın vektörleri bağlayan bir komşuluk grafiğine yerleştirilir ve sorgu yalnızca yakın bölgeye bakar. Bu, sonucun **yaklaşık** olduğu anlamına gelir; gerçekten en yakın belge kaçırılabilir. Yukarıdaki saniyede 995 soru sayısı da bu yaklaşıklığın karşılığıdır. Buradan çıkacak not şu: bir getirme hattında ölçülen kalite yalnızca embedding modelinin değil, dizinin de bir fonksiyonudur.

**Kısaltılabilir vektör** belleği hedefler. Bellek ve karşılaştırma işi boyutla doğrusal artar, ama sıradan bir modelde bilgi boyutlara gelişigüzel dağılır; vektörü ortasından kesersen bir kısmını yitirirsin. Aditya Kusupati ve arkadaşlarının NeurIPS 2022'de sunduğu iç içe temsil, modeli vektörün ilk 64, ilk 256 ya da ilk 1.024 boyutu tek başına anlamlı olacak biçimde eğitiyor. Görüntü kümesi ImageNet'te yalnız ilk 64 boyutla en yakın komşuya bakınca doğruluk sıradan modelde 49,91, böyle eğitilmiş modelde 70,17; ikisi de tam boyutta 71 civarında.

Diyelim ki böyle eğitilmiş bir modelde boyutu 1.024'ten 256'ya düşürdün. Vektörlerin kapladığı yer ve karşılaştırma işi dörtte üç azalır; komşuluk grafiğinin bağları ise küçülmez. Kaybettiğin şey, doğru ile yanlış puan arasındaki paydır: küçük bir derlemde hiç görünmeyebilir, derlem büyüdükçe ve belgeler uzadıkça kaçırılan sonuç olarak ortaya çıkar. Yukarıdaki sayılar görüntülerden geldiği için metinde ne kaybettiğini kendi derleminde ölçmen gerekir.

## Anlamsal aramanın disiplini

**Kaçırılan sonuç sessizdir.** Sözcük eşleşmesinde bir belgenin neden gelmediği okunabilir: aranan kelime orada yoktur. Anlamsal aramada böyle bir iz yoktur; belge yalnızca listenin uzağında kalmıştır ve bunu gösteren bir sinyal üretilmez. Sistemin neyi kaçırdığı ancak kendi derlemin üzerinde kurulmuş bir değerlendirme kümesiyle görülür: cevabının hangi belgede olduğunu bildiğin sorular yazar, o belgelerin kaçının listeye girdiğini sayarsın.

**Getirilen belge güvenilir içerik değildir.** 24\. makalede işaret ettiğimiz gibi, pencereye giren üçüncü taraf metin talimat taşıyabilir. Dizine kötü niyetli belge sızdırmanın ne kadar kolay olduğunu 58\. makale ölçümüyle anlatıyor.

Bulunan metnin modelin kendi bilgisiyle ilişkisi ve ona ne zaman başvurulması gerektiği ayrı bir tartışma; onu 41\. makale açacak.

### Sırada ne var

Doğru belgeleri bulduk, pencereye koyduk ve model cevabı üretti. O cevabı bir insan yerine bir program okuyacaksa, bir alan çıkarılacak ya da bir kod çalıştırılacaksa, serbest metin yetmez; çıktıyı belirli bir biçime zorlamak gerekir. Peki bu zorlama modelin cevabına ne yapıyor?

## Kaynakça

- Karpukhin, V., Oğuz, B., Min, S., Lewis, P., Wu, L., Edunov, S., Chen, D. & Yih, W. (2020). *Dense Passage Retrieval for Open-Domain Question Answering*. EMNLP 2020, s. 6769–6781. [Bağlantı](https://aclanthology.org/2020.emnlp-main.550/)
- Reimers, N. & Gurevych, I. (2019). *Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks*. EMNLP-IJCNLP 2019, s. 3982–3992. [Bağlantı](https://aclanthology.org/D19-1410/)
- Thakur, N., Reimers, N., Rücklé, A., Srivastava, A. & Gurevych, I. (2021). *BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models*. NeurIPS 2021 Datasets and Benchmarks. [Bağlantı](https://datasets-benchmarks-proceedings.neurips.cc/paper/2021/hash/65b9eea6e1cc6bb9f0cd2a47751a186f-Abstract-round2.html)
- Wang, L., Yang, N., Huang, X., Jiao, B., Yang, L., Jiang, D., Majumder, R. & Wei, F. (2022). *Text Embeddings by Weakly-Supervised Contrastive Pre-training*. arXiv:2212.03533. [Bağlantı](https://arxiv.org/abs/2212.03533)
- Muennighoff, N., Tazi, N., Magne, L. & Reimers, N. (2023). *MTEB: Massive Text Embedding Benchmark*. EACL 2023, s. 2014–2037. [Bağlantı](https://aclanthology.org/2023.eacl-main.148/)
- Weller, O., Boratko, M., Naim, I. & Lee, J. (2026). *On the Theoretical Limitations of Embedding-Based Retrieval*. ICLR 2026. [Bağlantı](https://arxiv.org/abs/2508.21038)
- Wang, Z., Yin, H., Liu, L., Tong, H., Song, Y., Wong, G. & See, S. (2026). *R2k is Theoretically Large Enough for Embedding-based Top-k Retrieval*. ICML 2026. [Bağlantı](https://arxiv.org/abs/2601.20844)
- Archish S, Agarwal, M., Garg, A., Kayal, N. & Shiragur, K. (2026). *Beyond Dimensionality: Domain Shift and Catastrophic Forgetting in Single- vs. Multi-Vector Retrieval*. Ön baskı, arXiv:2603.29519. [Bağlantı](https://arxiv.org/abs/2603.29519)
- Kusupati, A., Bhatt, G., Rege, A., Wallingford, M., Sinha, A., Ramanujan, V., Howard-Snyder, W., Chen, K., Kakade, S., Jain, P. & Farhadi, A. (2022). *Matryoshka Representation Learning*. NeurIPS 2022. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2022/hash/c32319f4868da7613d78af9993100e42-Abstract-Conference.html)
