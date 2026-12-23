---
article_id: article_46b72919-9dfb-4783-b17d-da0468febeb1
title: "Çoklu Ajan Sistemleri: İşbirliği ve Orkestrasyon"
slug: coklu-ajan-sistemleri-isbirligi-ve-orkestrasyon
category: agents-and-retrieval
level: intermediate
reading_order: 53
summary: "Bir işi tek ajan yerine birkaçına vermek ne zaman kazandırır, ne zaman aynı bilgiyi daha pahalıya dolaştırır? Yazı bu soruyu rollerde, metni bölmede ve tartışmada, tek ajanı ve oylamayı da karşısına koyarak sınıyor."
tags:
  - coklu-ajan
  - rol-oyunu
  - tartisma
  - orkestrasyon
  - ajan-basarisizligi
content_hash: sha256:e96b45a1535d2f57b8ef093e99f1eac3d3485bfd46d43c9863d7493f11618782
classification_version: 1
classification_batch: 12
revised_at: "2026-12-24"
revision_note: "Tartışmanın oylamaya üstünlüğü eşit altı çağrıyla düzeltildi (75,0'a karşı 81,8); faturanın ajan sayısıyla da büyüdüğü ve işi bölmenin nerede zarar verdiği eklendi."
---
## Bir ajan yetmediğinde

Bir şirketi inceleme işinde üç ajanı bir şefe bağlamak, ortalama puanı 0,349'dan 0,631'e çıkardı. Aynı düzen, bir oyunda eşya üretme planı yapılırken 0,568 olan puanı 0,282'ye indirdi. İki ölçüm de aynı çalışmadan (Kim ve arkadaşları); modeller aynı, harcanabilecek toplam token da eşit. Öyleyse birden çok ajan, tek bir döngünün alamadığı neyi satın alır, ve neden bir işte alıp öbüründe alamaz?

52\. makaledeki mimarilerde karar veren tek bir ajandı. Kararı birden çok ajana dağıtan düzenlere **çoklu ajan sistemi** (multi-agent system) deniyor; işi kimin böldüğü, dağıttığı ve topladığı sorusuna da **orkestrasyon** (orchestration). Böyle bir sistemi kurmak için üç gerekçe öne sürülüyor.

Birincisi **pencere ayrımı**. Bir pencereye sığan metin sınırlıdır, sığsa bile ortadaki bilgi gözden kaçabilir. Metni bölüp her parçayı ayrı bir pencereye vermek, tek pencerenin taşıyamadığını taşır.

İkincisi **uzmanlaşma**. Tek bir sistem isteminde "hızlı yaz" ile "her satırdan kuşkulan" çelişir. İki ajana iki ayrı istem vermek bu çelişkiyi ayırır.

Üçüncüsü **ikinci bir çözüm yolu**. 33\. makalede birçok denemenin içinden doğrusunu bir doğrulayıcı seçiyordu; 36'da doğrulayıcı olmadığı için çoğunluğa bakılıyordu. Birden çok ajan bu seçime yeni bir olasılık ekler. Cevaplar birbirini görmezse bağımsız kalır ve sayılabilir. Birbirini görürse biri öbürünün yanlışını düzeltebilir, ama ikisi aynı yanlışa birlikte de kayabilir.

## Rol vermek ve konuşturmak

En küçük düzen iki ajandır. Bir fikir verilir: borsa için bir alım satım botu yaz. Önce bir ajan fikri somutlaştırır; bot sosyal medyada bir hisse hakkında yazılanları izleyecek, havanın iyi ya da kötü oluşuna göre alıp satacaktır. Sonra iki ajan konuşmaya başlar. Biri kullanıcı rolünde talimat verir, öbürü asistan rolünde çözer; iki rolün de sistem istemi baştan yazılmıştır ve araya insan girmez. Bu düzene **rol oyunu** (role-playing) deniyor.

Başıboş bırakılınca konuşma dört yerden bozuluyor. Ajanlar rolleri karıştırıyor, asistan talimat vermeye başlıyor. Asistan verilen talimatı yineliyor. "Bunu yapacağım" deyip yapmıyor. Ya da ikisi birbirine teşekkür edip duruyor, yani 52'deki hata döngüsüne giriyor. Çare, baştan yazılmış kurallar: asistan soru sormaz, kullanıcı iş bitince belirli bir bitiş sözcüğü söyler, konuşma en çok kırk mesaj sürer. Son sınırın nedeni para: her yeni mesaj bütün geçmişi yeniden okuttuğu için fatura konuşmanın uzunluğunun karesiyle büyür.

Li ve arkadaşlarının ölçümü iki ajandan yana görünüyor. İnsanlar yüzde 76,3 oranında ikilinin çözümünü, yüzde 10,4 oranında tek modelinkini seçti; gerisi berabere. Hakem modelde oran 73,0'a karşı 23,0. Ama bu sayı ikinci ajanın payını göstermiyor. İki ajan da konuşmanın tamamını gördüğü için burada pencere ayrılmıyor. Üstelik karşılaştırmanın bir yanında uzun bir çalışma ve onu toparlayan daha güçlü bir model, öbür yanında tek seferde yazılmış bir cevap var. Aynı token'ı tek ajana harcatmak denenmemiş.

Rol sayısı artınca kimin neyi okuyacağını da yazmak gerekiyor. MetaGPT (Hong ve arkadaşları) bir yazılım şirketinin **standart işlem yordamını** (standardized operating procedure) ajanlara veriyor: ürün yöneticisi gereksinim belgesi yazar, mimar tasarımı, mühendis kodu yazar, test mühendisi sınar. Roller serbestçe sohbet etmez; her biri 30'daki şema gibi alanları belli bir belge üretir ve ortak bir mesaj havuzuna koyar. Her ajan havuzdan yalnız abone olduğu belge türlerini okur. Mühendis gereksinim tartışmasını değil gereksinim belgesini görür; pencereyi ayıran budur.

ChatDev (Qian ve arkadaşları) aynı şirketi sohbetle kuruyor. Bir evre bitmeden öbürüne geçilmeyen sırayı (yazılımcıların şelale modeli dediği düzen) ikili sohbetlere bölüyor: tasarım, kodlama, sınama. Kodu yazan ajanın karşısında onu gözden geçiren bir ajan var. Talimatı alan ajan, işe başlamadan önce belirsiz kalan noktaları soruyor; yazarlar buna iletişimle uydurma giderme diyor, çünkü sorulmayan boşluk uydurularak doluyor.

Rolün işe yaradığını bu ikinci çalışma ölçtü. Rolleri sistem istemlerinden çıkarınca, doğrudan çalışan programların payı 0,88'den 0,58'e indi. 24\. makalede modele kimlik vermenin olgusal doğruluğu artırmadığını görmüştük; iki bulgu çelişmiyor. Yazarların açıklamasına göre rolle birlikte giden şey bir görev kısıtıydı. "Grafik arayüzü yeğle" denmeyince model komut satırı programı yazıyor, "hatalara dikkatle bak" denmeyince gözden geçiren genel sözler söylüyor. İşe yarayan, modele mühendis olduğunu söylemek değil, o rolün neye bakacağını yazmak.

İki sistem birbirini kendi kümesinde de ölçtü ve sıra her seferinde döndü:

| Ölçen ve ölçü | Tek ajan | MetaGPT (belge) | ChatDev (sohbet) |
| --- | --- | --- | --- |
| MetaGPT'nin yazarları: insan notu, 1 ile 4 arası | 1,0 | 3,75 | 2,25 |
| ChatDev'in yazarları: doğrudan çalışan programların payı | 0,36 | 0,41 | 0,88 |

İkisi de ölçtüğü şeye "çalıştırılabilirlik" diyor. Birinde bir insan koda dört üzerinden not veriyor, öbüründe programın derlenip doğrudan çalışıp çalışmadığı sayılıyor. Görevler, modeller ve tek ajanlı araçlar da başka. 16'daki cetvel dersi burada somutlaşıyor: ölçüt sistemle birlikte tasarlanınca her sistem kendi ölçütünde kazanabilir.

Tabloyu sınırlayan iki şey daha var. Birinci satır yetmiş görevlik kümeden seçilen yedi küçük işten geliyor: yılan oyunu, 2048, bir tablo aracı gibi; tek ajanın notu da aynı çalışmanın ekinden. Bunlar oyuncak görevler; gerçek bir yazılım deposunda çalışmayı ölçmüyor. İkincisi bedel. İki satırda da çoklu düzen tek ajanı geçiyor, ama ikincisinde tek ajanlı araç görev başına 7.183 token harcarken ChatDev 22.949, MetaGPT 29.279 harcıyor. Aynı token'ı tek bir ajana verip kendi kodunu birkaç kez denetseydik ne olurdu, iki çalışma da ölçmüyor.

![İki satırda beş düzen. Üst satır: ikili rol oyununda kullanıcı ile asistan arasında talimat ve çözüm okları; altında bitiş sözcüğü ve en çok 40 mesaj. Standart işlem hattında yukarıdan aşağı ürün, mimar, mühendis, test; sağda mesaj havuzu; her rol havuza yazar, sonraki üçü havuzdan okur. Tartışma halkasında üç ajan çift yönlü oklarla birbirine bağlıdır, herkes herkesin cevabını görür. Alt satır: orkestra şefi üç işçiye parça dağıtıp sonuç toplar, işçiler birbirini görmez. Ajan zincirinde üç işçi parçaları sırayla okur, özetini sonrakine verir, son özet yöneticiye gider.](assets/dort-ajan-duzeni.svg "Şekil 1 — Beş düzen: kim kimi görüyor?")

Pencere ayrımının en açık sınavı, tek pencereye sığmayan bir metin üstüne sorulan sorudur. Şekil 1'in alt satırı iki yol gösteriyor. Birincisinde bir **orkestra şefi** (orchestrator) metni böler, işçiler parçaları aynı anda okur, şef sonuçları toplar; işçiler birbirini görmez. Bu yol zaman kazandırır, ama bir kör noktası var. Diyelim soru şu: evi satan adamın kız kardeşi nerede yaşıyor? Satışı bir işçi okumuş, kız kardeşin taşındığı şehri başka bir işçi. İkincisi, elindeki kadının soruyla ilgisi olduğunu bilmediği için onu hiç bildirmeyebilir.

İkinci yol **ajan zinciri** (chain of agents). İşçiler parçaları sırayla okur, her biri bir öncekinin özetini kendi parçasıyla birleştirip sonrakine verir. Yarım kalmış ipucu artık elden ele geçer; bedeli, her işçinin öncekini beklemesidir. Aşağıdaki sayılar (Zhang ve arkadaşları), sekiz bin token'lık bir pencereyle yazılan cevabın doğru cevapla sözcük örtüşmesi (100 üzerinden):

| Yöntem | Birkaç belgeye yayılan sorular | Kitap uzunluğundaki metinler |
| --- | --- | --- |
| Baştan sığan kadarını okumak | 45,57 | 11,96 |
| Paralel işçiler ve şef | 50,62 | 17,04 |
| 41'deki getirme | 51,91 | 14,20 |
| Ajan zinciri | 53,62 | 25,26 |

Fark, metin uzadıkça açılıyor. Kazancın bir kaynağı, getiricinin kaçırdığı parçanın zincirde okunmuş olması. Zincir faturayı düşürmüyor: metin iki yolda da bir kez okunuyor, üstüne özetler ekleniyor. Azalan, hesap süresi. Tek pencerede her token kendinden önceki bütün token'lara bakar ve iş 7\. makaledeki gibi uzunluğun karesiyle büyür; zincirde bir token yalnız kendi parçasına bakar.

## Tartışma: oylamadan farklı mı?

Birden çok ajan aynı soruya cevap verip birbirini görüyorsa, bu 36'daki öz-tutarlılıktan, yani bağımsız cevapları sayıp çoğunluğu seçmekten farklı bir şey mi?

Şu soruya bak: 10 + 20 × 23 + 3 − 11 × 18. İki ajandan biri 269, öbürü 369 diyor. İkisi de yanlış, bu yüzden oyları saymak doğruyu bulamaz; ortada doğru cevap yok. İkinci turda her ajan öbürünün çözümünü okuyup kendi cevabını yeniden yazıyor ve ikisi de 275'e geliyor (10 + 460 + 3 − 198). Bu düzenin adı **tartışma** (debate). Örneği çalışmanın yazarları seçmiş ve ara gerekçeleri göstermemiş; olabileni gösterir, ne sıklıkla olduğunu göstermez.

Sıklığı ölçmek için iki tarafa aynı bütçe verilmeli. Üç ajanın iki turu altı çağrı eder; karşısına tek bir cevabı koyarsan, fazladan harcanan token'ın kazancını konuşmaya yazmış olursun. Karşısına altı bağımsız cevabın çoğunluğu konmalı. Du ve arkadaşlarının yüz aritmetik sorusunda tek ajan 67,0, altı cevabın oyu 75,0, tartışma 81,8 aldı. Yani tek cevaba karşı görünen on beş puanlık farkın yarısından çoğu birden çok cevap üretmekten geliyor. Yüz soruluk genel bilgi sınavında sayılar 63,9, 67,0 ve 71,1.

![İki panelli yatay çubuk şeması. Aritmetik panelinde tek ajan 67,0, yansıma 72,1, oylama 75,0, tartışma 81,8. Genel bilgi sınavı panelinde tek ajan 63,9, yansıma 57,7, oylama 67,0, tartışma 71,1. Oylama ve tartışma çubuklarının ucunda standart hatayı gösteren ince çizgiler vardır: aritmetikte 3,9 ve 2,3, sınavda 4,7 ve 4,6; sınavda iki çizgi üst üste biner. Altta tartışmanın üç ajan ve iki turla altı çağrı ettiği, oylamanın altı bağımsız cevabın çoğunluğu olduğu yazılıdır.](assets/tartisma-oylama-yansima.svg "Şekil 2 — Altı çağrı: oylanınca ve tartışılınca")

Şekil 2'deki ince çizgiler 16'daki standart hatayı gösteriyor. Genel bilgi sınavındaki dört puanlık fark bu payın içinde. Aritmetikteki yedi puan daha umut verici, ama yüz soruyla o da kesinleşmiş sayılmaz.

Aynı çalışma kazancın nereden geldiğini de sınadı. Ajanlar birbirinin yalnız son cevabını görünce genel bilgi puanı 63,0'da kaldı, altı oyun 67,0'ının bile altında. Çözüm yolunu da görünce 71,1 oldu. Ajanlar birbirine sonuca nasıl vardıklarını da yazmalı; ayrıldıkları adım ancak orada görünür. Ajan çoğaldığında herkese herkesin çözümünü okutmak pahalılaşır; hepsini tek bir özete indirmek hem ucuzladı hem iyi geldi, okul matematiğinde 85,0'ı 87,0'a çıkardı.

Tek ajana kendi cevabını yeniden okutmak, yani yansıma, aynı şeyi vermiyor. Genel bilgi sınavında puanı 63,9'dan 57,7'ye düşürdü. 35\. makalede aynısını görmüştük: dışarıdan yeni bir işaret gelmeden yeniden bakınca doğru cevap da bozulabiliyor. Liang ve arkadaşları bunun bir nedenine **düşüncenin yozlaşması** (degeneration of thought) diyor: model bir cevaba güvendikten sonra yeni bir düşünce üretemiyor. Kendi çevirisini gözden geçiren model metni pek değiştirmedi (ilk hâlden uzaklaşma 100 üzerinden 19,3), karşısına bir tartışmacı konunca epey değiştirdi (49,7). Kazanç, öbür ajanın cevabının yeni bilgi taşıyıp taşımadığına bağlıdır. Aynı modelin kopyaları yeni bir olgu getirmez, ancak başka bir çözüm yolu getirebilir.

Aynı kapıdan yanlış gerekçe de girer. Weize Chen ve arkadaşlarının uzman grubunda, zayıf model kullanılınca matematik hatalarının yaklaşık onda biri böyle doğdu: doğru başlayan ajan, arkadaşının yanlış düzeltmesine uyup cevabını bıraktı. Daha güçlü modelde bu görülmedi.

Sonuç işten işe de dönüyor. Üç tartışma düzenini yedi kümede sınayan Smit ve arkadaşlarının çalışmasında hiçbiri her yerde önde çıkmadı. 1.273 soruluk bir tıp sınavında en iyi tartışma düzeni 0,64, öz-tutarlılık 0,60 aldı; 123 soruluk başka bir tıp kümesinde sıra döndü, 0,73'e karşı 0,78. Toplamda en iyi sonucu, soruyu şıkları karıştırarak birkaç kez sorup cevapları birleştiren bir düzen aldı; ajanlar hiç konuşmadı. Tartışmanın ne kadar ayar istediği de görüldü. Düzenlerden birinde ikinci ajanın görevi karşı çıkmaktı; ilk ajan haklıyken de karşı çıktığı için ortalama doğruluk ilk cevabınkinin altına indi. İsteme "öbür ajanla yüzde 90 oranında uzlaş" yazmak, aynı düzeni tıp sorularında en kötüden en iyiye çıkardı. İlk akla gelen cevabın yanlış olduğu tuzaklı aritmetikte ise uzlaşma puanı düşürdü. Olası neden şu: uzlaşan ajan ilk cevabı korur, bu da ilk cevap çoğunlukla doğruysa işe yarar.

2025'te yayımlanan bir karşılaştırma (Choi ve arkadaşları) tabloyu oylamaya doğru kaydırdı. Beş ajanın birbirini görmeden verdiği ilk cevapları oylamak, yedi kümenin ortalamasında bütün tartışma düzenlerini geçti: bir modelde 0,769'a karşı en çok 0,738. O en iyi tartışma düzeninde tur ikiden beşe çıkınca ortalama 0,705'e düştü. Tek tek kümelerde tartışmanın birkaç puan önde olduğu yerler var. Aralık 2026 itibarıyla makul başlangıç oylamadır; tartışmanın kazancı, aynı sayıda bağımsız cevabın oylanmasıyla karşılaştırılmadan okunamaz.

Oylamanın kendisi küçümsenecek bir taban değil. Junyou Li ve arkadaşlarının ölçümünde 13 milyar parametreli açık bir model, okul matematiğinde tek cevapla 0,35, kırk cevabın oyuyla 0,59 aldı ve aynı ailenin 70 milyarlık modelinin tek cevabını (0,54) geçti.

Üçüncü bir yol ne sayar ne tartıştırır, birleştirir (Wang ve arkadaşları). Altı açık model aynı soruya cevap yazar, bir toplayıcı model altısını okuyup tek cevap kurar. Buradaki puan doğruluk değil; bir hakem modelin, cevabı sabit bir referans cevaba yeğleme oranı. Tek cevap 47,8, aynı modelin altı cevabını toplamak 56,7, altı farklı modelinkini toplamak 61,3 aldı. Çeşitlilik işe yarıyor, ama kazancın üçte ikisi yalnız çok cevap toplamaktan. Öneren modellerin en iyisinden altı cevap alınca puan 63,8'e çıkıyor, altı farklı modelin karışımını geçiyor. Karışıma zayıf bir model eklemeden önce iyi olandan birkaç örnek almayı dene. Yaklaşık aynı bedelle tartışma bu ölçekte 53,5'te kaldı.

## Neden başarısız oluyorlar

Bir ajan satranç programı yazıyor, öbürü denetliyor. Denetleyen, programın derlendiğine bakıp onaylıyor; taşların kurala uygun oynayıp oynamadığını sınamıyor.

Bu örneği veren Cemri ve arkadaşları, yedi açık çerçeveden 1.642 çalışma izi topladı. Hata türlerini altı kişi 150'den çok izi okuyarak çıkardı: 14 tür, üç sınıf. Bütün izleri ise bu türlerle bir dil modeli işaretledi. İnsanlarla uyumu 0,77 (1 tam uyum, 0 rastlantı kadar uyum), yani aşağıdaki yüzdeler 45'teki gibi bir hakem model kadar güvenilir. Çerçevelerde görevlerin yüzde 41 ile 86,7'si başarısız oldu; her çerçeve başka görevlerde ölçüldüğü için bu oranlar kıyaslanamaz, aynı görevlerde tek ajanın ne yapacağı da ölçülmemiş. İşe yarayan bilgi, oran değil hataların türü.

![Üç satırlı yatay çubuk şeması; işaretlenen hataların payı. Sistem tasarımı sorunları 44,2: görev ya da rol tanımına uymama, adım tekrarı, geçmişi kaybetme, bitiş koşulundan habersizlik. Ajanlar arası uyumsuzluk 32,3: düşündüğüne uymayan eylem, görevden sapma, soru sormadan varsayma, öbürünü yok sayma. Görev doğrulaması 23,5: erken bitirme, eksik ya da hiç doğrulama, yanlış doğrulama. Altta 1.642 iz, 7 çerçeve ve 14 tür kullanıldığı, etiketleri bir dil modelinin koyduğu yazılıdır.](assets/coklu-ajan-basarisizliklari.svg "Şekil 3 — On dört tür, üç sınıf")

Şekil 3'teki sınıflar, işin hangi aşamada bozulduğuna göre ayrılıyor. **Sistem tasarımı sorunları** (yüzde 44,2) baştan yazılan kurallarla ilgili: ajan rol tanımına uymuyor, aynı adımı yineliyor, işin ne zaman bittiğini bilmiyor. **Görev doğrulaması** (yüzde 23,5) sondaki denetimle ilgili: iş erken bitiriliyor ya da satranç programındaki gibi yüzeysel onaylanıyor.

Aradaki sınıf **ajanlar arası uyumsuzluk** (yüzde 32,3). Adı, ikinci ajanın getirdiği bütün bedeli burada aratıyor, ama en büyük parçası ajanın kendi yazdığı gerekçeye uymayan bir eylem seçmesi (yüzde 13,2); bu tek ajanda da olur. Ancak başka bir ajan varken doğabilen üç tür var: sormadan varsaymak, bildiğini söylememek, öbürünün söylediğini yok saymak. Üçünün toplamı bütün hataların onda biri kadar.

İki yazılım şirketi aynı görevlerde karşılaştırılınca sohbetle çalışan ChatDev'de 264, belgeyle çalışan MetaGPT'de 162 hata çıkıyor. MetaGPT tasarımda (118'e karşı 38) ve uyumsuzlukta (116'ya karşı 47) önde, doğrulamada geride: ChatDev'in 30 hatasına karşı 77. Yazarlar bu son farkı ChatDev'in sınama ve gözden geçirmeye ayrı evreler ayırmasına bağlıyor. Belge görevi netleştirse de sondaki denetimi ayrıca kurmak gerekiyor.

Tasarımı düzeltmek ne kadar kazandırıyor? Aynı modelle sohbetli düzen 32 görevin 8'ini çözüyordu. Son sözü hangi rolün söyleyeceğini yazmak bunu 11'e çıkardı. Akışı, baş teknik sorumlu onaylayana kadar dönen bir gözden geçirmeye çevirmek ise 13'e. İkisi de modele dokunmadan oldu; yine de 19 görev çözülmeden kaldı ve hazır bir kod sınavında kazanç bir iki puana indi. Kendi düzenini yoklamak için iki soru yeter: kim bitirir, kim doğrular? Doğrulayanın kararı da modelin dışından bir işarete dayansın: çalışan bir test, gösterilen bir kaynak, yeniden yapılan bir hesap.

## Faturanın çarpanı

Onay gelene kadar dönen her tur yeni çağrılar demek. Fatura, çağrı sayısı çarpı pencere uzunluğudur; çağrı sayısı da ajan çarpı tur. Ajan sayısı ikisine birden girer, çünkü herkes herkesi okuyorsa pencere de ajanla uzar.

Altı çağrıyı küçük sayılarla izle. Soru 100, her cevap 200 token olsun. Altı bağımsız cevapta her çağrı yalnız soruyu okur: 600 token okunur, 1.200 yazılır. Üç ajan iki tur tartışırsa birinci turda yine 300 token okunur. İkinci turda her ajan soruyu ve üç cevabı okur, 100 + 3 × 200 = 700; üçü birden 2.100. Toplam 2.400 token okunur, 1.200 yazılır. Yazılan aynı, okunan dört katı.

Ölçümler de bunu gösteriyor. Smit ve arkadaşlarının 1.273 soruluk tıp sınavında iki ajanın iki turu 15,32 dolar tuttu. Ajanı dörde çıkarmak faturayı 32,27'ye, turu üçe çıkarmak 23,01'e getirdi. MetaGPT'de harcanan token'ın yüzde 81'i okunan token'dı; her rol öncekilerin yazdığını yeniden okuyor.

Belge yazdırmak da tek başına ucuzlatmıyor. MetaGPT'nin kendi ölçümünde belgeli düzen görev başına 31.255, sohbetli düzen 19.292 token harcadı. Daha uzun kod yazdığı için satır başına token yarıya iniyor (124,3'e karşı 248,9), ama ChatDev'in ölçümünde aynı bölme tersini veriyor (191'e karşı 159).

Ajan sayısını yüzlere çıkarınca ne oluyor? Qian ve arkadaşlarının ikinci çalışması ajanları bir ağa dizdi, her bağlantıya da bir eleştirmen koyarak sayıyı binin üstüne taşıdı. Başarı lojistik bir eğri izledi: yavaş başladı, sonra hızlandı, yüz ajan dolayında düzleşti. Az ajan hep aynı birkaç kusuru konuşuyor; ağ büyüdükçe seyrek kusurlar da gündeme geliyor, sonra konuşulacak yenisi kalmıyor. Bir noktadan sonra yeni ajan yeni bilgi değil, yeni token getiriyor. Kimin kiminle konuştuğu (ağın topolojisi) da sonucu değiştirdi, ama hiçbir düzen her işte önde değildi. Dört işin ortalamasında rastgele bağlı ağ tek ajanı 0,652'ye karşı 0,576 ile geçti; kod yazmada ise tek ajan 0,610 aldı, ağların en iyisi 0,555.

Doyan yalnız ağ değil. Genel bilgi sınavında altı oy da elli oy da 67,0 verdi, çünkü modelin bilmediğini ona yeniden sormak öğretmiyor. Aritmetikte aynı artış puanı 75,0'dan 92,0'a çıkardı; orada model yolu çoğu zaman biliyor, arada bir şaşırıyor olmalı.

Tartışma doğruluk için değil **denetim** için de kullanılabilir. Metni okumuş iki uzman model karşıt cevapları savunur; metni görmeyen bir hakem, aynı modelin bir kopyası ya da bir insan, kazananı seçer (Khan ve arkadaşları). Hiç uzman dinlemeyen hakem modeller yüzde 48, insanlar 60 doğru buldu. Tek uzmanı dinleyince 54 ve 78, iki karşıt uzmanı dinleyince 76 ve 88. Burada uzmanlar hakemde olmayan bilgiyi getiriyor; karşıtlık da tek tarafın boşluğunu görünür kılıyor.

## Çoklu ajanın disiplini

Baştaki iki işe dönelim. Şirketi incelerken bir ajan haberlere, biri resmî belgelere, biri şirketin işleyişine etkisine bakıyor. Hiçbiri öbürünü beklemiyor ve her biri tek ajanın sırayla gidip yüzeysel geçtiği bir yeri derinlemesine okuyor. Oyundaki iş ise üç adım: tarife bak, malzemeyi yerleştir, üret. Üç ajana bölününce biri bir bakışta görülen tarifi araştırıyor, biri herkesin gördüğü envanteri denetliyor, işi yalnız üçüncüsü yapıyor. İlk ikisi mesaj ekliyor, bilgi eklemiyor. Token bütçesi sabit olduğu için bu mesajlar üçüncünün düşünmeye ayıracağı payı da azaltıyor: çalışmanın genelinde tek ajan bütçesini ortalama 7,2 tura, şefli düzen aynı bütçeyi 27,7 tura bölüyor. Denenen bütün çoklu düzenler bu işte tek ajanın altında kaldı; en iyisi 0,346, en kötüsü 0,170.

Aynı çalışmada altı işin ortalamasında çoklu ajanın kazancı sıfıra yakındı, yani karar ortalamaya değil işin yapısına bakılarak veriliyor. (Çalışma bir ön baskı.) İkinci ajanı eklemeden önce üç soru sor:

1. **İş, birbirini beklemeyen parçalara bölünüyor mu?** Bölünüyorsa parçaları dağıt. Bir parçanın anlamı öbürüne bağlıysa özeti sırayla devret. Her adım öncekine bağlıysa tek ajanda kal.
2. **Sonuç sınanabiliyor mu?** Sınanabiliyorsa birkaç deneme üret, doğrusunu test seçsin. Sınanamıyorsa bağımsız cevapları say. Tartışmayı, kendi işinde aynı sayıda çağrıyla oylamayı geçtiğini görürsen kullan.
3. **Yeni ajan neyi görecek?** Rolüne ad değil, bakacağı şeyi yaz. Kimin bitireceği ve neye dayanarak onaylayacağı da yazılı olsun.

Tek ajan işi zaten yapabiliyorsa eklenecek pek bir şey yoktur. Amaç doğruluk değil süreyse hesap değişir: parçalar birbirini beklemiyorsa paralel çalışan ajanlar yeni bilgi getirmeden de bekleme süresini kısaltır, karşılığında token öder.

### Sırada ne var

Bu yazıdaki ajanlar birbirleriyle yalnız metinle konuştu. İnsanlar ise bilgisayarla bir ekran, bir fare ve bir klavye üstünden konuşuyor. İnsan için çizilmiş bir ekran, bir ajana neden zor geliyor?

## Kaynakça

- Kim, Y., Gu, K., Park, C., Park, C., Schmidgall, S., Heydari, A. A., Yan, Y., Zhang, Z., Zhuang, Y., Liu, Y., Malhotra, M., Liang, P. P., Park, H. W., Yang, Y., Xu, X., Du, Y., Patel, S., Althoff, T., McDuff, D. & Liu, X. (2026). *Towards a Science of Scaling Agent Systems*. arXiv:2512.08296v3 (ön baskı). [Bağlantı](https://arxiv.org/abs/2512.08296)
- Li, G., Hammoud, H. A. A. K., Itani, H., Khizbullin, D. & Ghanem, B. (2023). *CAMEL: Communicative Agents for "Mind" Exploration of Large Language Model Society*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/a3621ee907def47c1b952ade25c67698-Abstract-Conference.html)
- Hong, S., Zhuge, M., Chen, J., Zheng, X., Cheng, Y., Zhang, C., Wang, J., Wang, Z., Yau, S. K. S., Lin, Z., Zhou, L., Ran, C., Xiao, L., Wu, C. & Schmidhuber, J. (2024). *MetaGPT: Meta Programming for A Multi-Agent Collaborative Framework*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/6507b115562bb0a305f1958ccc87355a-Abstract-Conference.html)
- Qian, C., Liu, W., Liu, H., Chen, N., Dang, Y., Li, J., Yang, C., Chen, W., Su, Y., Cong, X., Xu, J., Li, D., Liu, Z. & Sun, M. (2024). *ChatDev: Communicative Agents for Software Development*. ACL 2024. [Bağlantı](https://aclanthology.org/2024.acl-long.810/)
- Zhang, Y., Sun, R., Chen, Y., Pfister, T., Zhang, R. & Arık, S. Ö. (2024). *Chain of Agents: Large Language Models Collaborating on Long-Context Tasks*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/ee71a4b14ec26710b39ee6be113d7750-Abstract-Conference.html)
- Du, Y., Li, S., Torralba, A., Tenenbaum, J. B. & Mordatch, I. (2024). *Improving Factuality and Reasoning in Language Models through Multiagent Debate*. ICML 2024, PMLR 235. [Bağlantı](https://proceedings.mlr.press/v235/du24e.html)
- Liang, T., He, Z., Jiao, W., Wang, X., Wang, Y., Wang, R., Yang, Y., Shi, S. & Tu, Z. (2024). *Encouraging Divergent Thinking in Large Language Models through Multi-Agent Debate*. EMNLP 2024. [Bağlantı](https://aclanthology.org/2024.emnlp-main.992/)
- Chen, W., Su, Y., Zuo, J., Yang, C., Yuan, C., Chan, C.-M., Yu, H., Lu, Y., Hung, Y.-H., Qian, C., Qin, Y., Cong, X., Xie, R., Liu, Z., Sun, M. & Zhou, J. (2024). *AgentVerse: Facilitating Multi-Agent Collaboration and Exploring Emergent Behaviors*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/578e65cdee35d00c708d4c64bce32971-Abstract-Conference.html)
- Smit, A. P., Grinsztajn, N., Duckworth, P., Barrett, T. D. & Pretorius, A. (2024). *Should we be going MAD? A Look at Multi-Agent Debate Strategies for LLMs*. ICML 2024, PMLR 235. [Bağlantı](https://proceedings.mlr.press/v235/smit24a.html)
- Choi, H. K., Zhu, X. & Li, S. (2025). *Debate or Vote: Which Yields Better Decisions in Multi-Agent Large Language Models?*. NeurIPS 2025. [Bağlantı](https://arxiv.org/abs/2508.17536)
- Li, J., Zhang, Q., Yu, Y., Fu, Q. & Ye, D. (2024). *More Agents Is All You Need*. Transactions on Machine Learning Research. [Bağlantı](https://arxiv.org/abs/2402.05120)
- Wang, J., Wang, J., Athiwaratkun, B., Zhang, C. & Zou, J. (2025). *Mixture-of-Agents Enhances Large Language Model Capabilities*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/5434be94e82c54327bb9dcaf7fca52b6-Abstract-Conference.html)
- Cemri, M., Pan, M. Z., Yang, S., Agrawal, L. A., Chopra, B., Tiwari, R., Keutzer, K., Parameswaran, A., Klein, D., Ramchandran, K., Zaharia, M., Gonzalez, J. E. & Stoica, I. (2025). *Why Do Multi-Agent LLM Systems Fail?*. NeurIPS 2025 Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2025/hash/b1041e52d3be19f0a9bc491657488e4a-Abstract-Datasets_and_Benchmarks_Track.html)
- Qian, C., Xie, Z., Wang, Y., Liu, W., Zhu, K., Xia, H., Dang, Y., Du, Z., Chen, W., Yang, C., Liu, Z. & Sun, M. (2025). *Scaling Large Language Model-based Multi-Agent Collaboration*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/66a026c0d17040889b50f0dfa650e5e0-Abstract-Conference.html)
- Khan, A., Hughes, J., Valentine, D., Ruis, L., Sachan, K., Radhakrishnan, A., Grefenstette, E., Bowman, S. R., Rocktäschel, T. & Perez, E. (2024). *Debating with More Persuasive LLMs Leads to More Truthful Answers*. ICML 2024, PMLR 235. [Bağlantı](https://proceedings.mlr.press/v235/khan24a.html)
