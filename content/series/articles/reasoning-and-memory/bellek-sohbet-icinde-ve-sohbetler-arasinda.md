---
article_id: article_e1f28bc3-2db7-4299-bbc9-fef3a9ee2e9a
title: "Bellek: Sohbet İçinde ve Sohbetler Arasında"
slug: bellek-sohbet-icinde-ve-sohbetler-arasinda
category: reasoning-and-memory
level: intermediate
reading_order: 39
summary: "Her çağrıda sıfırdan başlayan bir model dün söylediğini bugün nasıl biliyor, neden bazen yanlış biliyor? Yazı, bir bilginin bugünkü cevaba girene kadar geçtiği yolu izliyor ve hatanın bu yolda nerede aranacağını gösteriyor."
tags:
  - bellek
  - ozetleme
  - kalici-bellek
  - geri-cagirma-puani
  - bilgi-guncellemesi
content_hash: sha256:5b6fc5a61ed6c7855cf07c9544a0e6878f8c477cea3ba117663498e4fcf23dc8
classification_version: 1
classification_batch: 9
revised_at: "2026-12-24"
revision_note: "Yanlış hatırlamanın nedeni yalnız arama değil: hataların yarısı doğru kayıt gelmişken oluyor. Kesilen geçmişin payı ve özetin neden kazandığı da düzeltildi."
---
## Çağrı bitince geriye ne kalıyor

Dün bir sohbet asistanına Ankara'ya taşındığını söyledin. Bugün yeni bir sohbet açıp "yakınımda bir dişçi bul" dedin, Ankara'dan birini önerdi. Oysa 21\. makaledeki **durumsuz** model hâlâ aynı: ağırlıkları dünden beri değişmedi, dünkü dizi de çağrıyla birlikte gitti. Ankara'nın bugünkü cevaba girmesinin tek yolu, modeli çalıştıran sistemin onu saklayıp bugünkü isteme eklemesi.

**Bellek** (memory) burada bu işin adı: bir sohbette biriken bilginin, sonraki çağrılarda modelin önüne yeniden konabilecek biçimde saklanması. 26\. ve 27\. makalelerdeki bellek ise donanımdı. Orada gigabaytı ve bant genişliğini ölçüyorduk, burada neyin hatırlanmaya değer olduğu tartışılıyor.

## Pencere dolduğunda ilk çözüm: kes

Tek bir sohbetin içinde hatırlama işini pencerenin kendisi yapar: her turda bütün geçmiş yeniden gönderilir, model her şeyi önünde görür. Pencere dolunca en basit çözüm kesmektir. En eski turları at, sığanı gönder.

Jing Xu ve arkadaşlarının 2022'deki çalışması bunun neye mal olduğunu ölçtü. Ücretli katılımcılar verilen karakterleri canlandırarak yazıştı; aynı iki karakter, aralarında birkaç saat ya da birkaç gün geçmiş sayılan ayrı oturumlarda yeniden buluşup önceki konuşmalarına döndü.

Dört oturum ortalama 53,3 söz, söz başına 23,0 token, yani yaklaşık 1.226 token tutuyor (hesap bizim). Pencere 1.024 token'sa, dördüncü oturumdaki yanıtların **yüzde 80'i** geçmişin başını göremeden yazılıyor; 128 token'sa hepsi. Bu yüzdeler kaç yanıtın etkilendiğini söyler, ne kadar metnin gittiğini söylemez. Ortalama bir sohbetin sonunda 1.024'e sığmak için 202 token, bütün konuşmanın altıda biri atılır; 128'e sığmak için onda dokuzu.

Atılan hep en eskidir. İlk oturumda söylediğin adın gider, az önceki "hava ne güzel" kalır. Kesme neyin işe yarayacağına bakmaz.

## Aynı bütçe, iki farklı içerik

Kesmek yerine, her oturumun sonunda öğrenilenleri birkaç satırlık bir nota indirip sonraki oturumlara ham konuşmayı değil bu notları taşıyabilirsin. Aynı çalışma iki yolu 1.024 token'lık aynı bütçeyle karşılaştırdı. Model 2020'den kalma, 2,7 milyar parametreli bir sohbet modeli. Ölçülen, geçmiş hakkındaki sorulara cevap vermek değil, sohbette gerçekten söylenen sıradaki sözü tahmin etmek: 5\. makaledeki perplexity, küçük olan iyi.

| Dördüncü oturumda modelin önündeki geçmiş | açılış sözleri | oturumun tamamı |
|---|---|---|
| geçmiş yok | 10,69 | 9,37 |
| önceki oturumların ham metni | 8,27 | 9,16 |
| önceki oturumların özeti, model yazmış | 8,20 | 9,07 |
| önceki oturumların özeti, insan yazmış | 7,94 | 9,02 |

Geçmiş en çok açılışta, "geçen sefer anlattığın iş ne oldu" türünden sözlerde işe yarıyor. Ham metin perplexity'yi 10,69'dan 8,27'ye indiriyor; bu, doğru token'a verilen olasılığın ortalama yüzde 29 artması demek (10,69 ÷ 8,27 ≈ 1,29). Oturumun tamamında fark çok daha küçük: en kötü satırla en iyi satır arasında yüzde 4.

![Üç yatay çubuk, 1.024 token'lık aynı pencereyi üç ayrı içerikle gösteriyor; en yeni metin sağda. Birinci çubukta yalnız bu oturum var, solu boş; perplexity 9,37. İkinci çubuğu önceki oturumların ham metni ile bu oturum birlikte dolduruyor. Pencerenin soluna taşan kesik çizgili parça "kesilen" diye adlandırılmış: yanıtların yüzde 80'inde geçmişin başı dışarıda kalıyor; perplexity 9,16. Üçüncü çubukta önceki oturumların insan yazımı özeti kısa bir blok olarak bu oturumun hemen solunda duruyor, kalan yer boş; perplexity 9,02. Altta, ortalama bir sohbetin sonunda 1.226 token'ın 202'sinin kesildiği ve özet bloğunun boyunun ölçekli olmadığı yazıyor.](assets/ayni-butce-uc-icerik.svg "Şekil 1 — Aynı pencere, üç farklı doldurma biçimi")

Özet ham konuşmadan daha az bilgi taşır. Neden daha iyi sonuç veriyor? İlk akla gelen, ham metnin kesilmesi, özetin kesilmemesi (Şekil 1). Bu nedenin yalnız bir parçası. İkinci oturumda geride tek bir kısa oturum var ve hiçbir şey kesilmiyor, ama insan özeti yine önde: 9,04'e karşı 9,18. Demek ki seçimin kendisi de kazandırıyor. Ham sohbette işe yarayacak cümle selamların ve onayların arasında durur; iyi bir özet yalnız onu bırakır.

Kazanç seçimden geliyorsa, seçenin iyi seçmesi gerekir. Notu model yazınca özetin açılıştaki üstünlüğü 0,33'ten (8,27 − 7,94) 0,07'ye (8,27 − 8,20) düşüyor, yani beşte birine. 21\. makaledeki uyarı burada sayıya dönüşüyor: bir asistanda özeti yazan da modeldir ve onun nota almadığı bilgi sonraki oturumlara hiç ulaşmaz.

Kısa bir notun ikinci kazancı hesaptadır. 26\. makaledeki anahtar-değer önbelleği, dizinin başı aynı kaldıkça eski hesabı yeniden kullanır. Not başta sabit durur ve bunu bozmaz. En eski turu atarak ilerlediğinde ise dizinin başı her turda değişir ve ondan sonraki hesabın hepsi baştan yapılır.

## Sohbetler arasında: bellek bir depoya dönüşüyor

Notlar da birikir. Aynı ölçümde bütçe 512 token'a inince, dördüncü oturumdaki yanıtların yüzde 36'sında özetli geçmiş bile pencereye sığmadı. Dört oturumun notunu taşıyabilirsin, beş yüz oturumunkini taşıyamazsın. O noktada notların hepsini her seferinde modelin önüne koymak yerine dışarıda tutmak ve soruya göre birkaçını getirmek gerekir.

Di Wu ve arkadaşlarının ICLR 2025'te sunduğu çalışma bu düzeni sade bir çerçeveye oturtuyor. **Kalıcı bellek** (long-term memory), anahtar-değer çiftlerinden oluşan bir depodur ve üç aşamada çalışır:

- **yazma** (indexing): biten her oturum bir ya da birkaç kayda dönüştürülür;
- **getirme** (retrieval): yeni soru için bir sorgu kurulup en ilgili kayıtlar toplanır;
- **okuma** (reading): toplanan kayıtlar isteme konur ve model cevabı üretir.

Buradaki anahtar ve değerin dikkatteki vektörlerle ilgisi yok. Anahtar, kaydın neyle aranacağıdır; değer, modele ne gösterileceği.

Ortadaki aşama 29\. makalede kurduğumuz işin kendisi. Yani sohbetler arası bellek yeni bir mekanizma değil, bir getirme problemidir; yazma onu hazırlar, okuma sonucunu kullanır. O makalenin uyarısı da onunla birlikte gelir: kaçırılan kayıt ses çıkarmaz. Model, önüne gelmeyen notun eksik olduğunu göremez ve onsuz cevap verir.

![Yan yana üç kutu. Soldaki bağlam penceresinde sistem istemi, getirilen kayıtlar ve bu sohbet duruyor; altında "3 · okuma burada olur" ve "her çağrıda baştan okunur" yazıyor. Ortadaki anahtar-değer önbelleğinde token'ların anahtar ve değer vektörleri var; altında yalnız aynı metin yeniden gelirse işe yaradığı yazıyor. Sağdaki vurgulu dış bellek deposunda geçmiş oturum kayıtları ve çıkarılmış olgular var; sohbet bitince de kalıyor. Üstten geçen "1 · yazma" oku pencereden depoya, alttan geçen "2 · getirme" oku depodan pencereye gidiyor. Ortadaki kutuya bağlı ok yok. Altta, depodaki bilginin modele ancak pencereye girerse ulaştığı yazıyor.](assets/bellegin-uc-katmani.svg "Şekil 2 — Bilginin durduğu üç yer ve aralarındaki yol")

Şekil 2'deki üç yeri ayırmak için şunu sor: aynı metni yeniden göndermezsem geriye ne kalır? Pencereden hiçbir şey. Önbellekte, sunucu onu bir süre tutsa bile, yalnız o metnin hesabı vardır; metin yeniden gelmezse o hesap kullanılmaz. Yalnızca dış depodaki bilgi kalıcıdır. Bedelleri de ayrıdır: penceredeki bilgi için arama gerekmez ama her çağrıda baştan okunur, depodaki bilgi ise modele ancak bulunup pencereye konursa ulaşır.

## Hepsini okutmak ne zaman yetmez

Depo kurmadan, bütün geçmişi her soruda pencereye koysan ne olur? Wu ve arkadaşlarının hazırladığı LongMemEval sınavı bunu da ölçüyor. 500 soruluk küme, uzun sohbet geçmişleri üzerinde beş yeteneği ayrı soru türleriyle sınıyor: bilgiyi çıkarma, birden çok oturum üzerinde akıl yürütme, zaman üzerine akıl yürütme, güncellenen bilgiyi izleme ve cevabı bilmediğinde çekimser kalma. Sonuncusu için 30 sorunun cevabı geçmişte hiç yok.

Aynı sorular iki koşulda soruluyor. Birincisinde modele **yalnızca** cevabın geçtiği oturumlar veriliyor; buna kusursuz getirme koşulu diyelim. İkincisinde yaklaşık 50 oturumluk, 115 bin token'lık geçmişin tamamı veriliyor ve ilgili yeri modelin kendisi bulmak zorunda.

| Model | kusursuz getirme | 115 bin token'lık geçmiş | göreli düşüş |
|---|---|---|---|
| GPT-4o | 0,870 | 0,606 | %30,3 |
| Llama 3.1 Instruct 70B | 0,744 | 0,334 | %55,1 |
| Llama 3.1 Instruct 8B | 0,710 | 0,454 | %36,1 |
| Phi-3 128k Instruct 14B | 0,702 | 0,380 | %45,9 |
| Phi-3.5 Mini Instruct 4B | 0,660 | 0,342 | %48,1 |

![Beş modelin her biri için yan yana iki çubuk: soldaki yalnız ilgili oturumlar verildiğindeki, sağdaki 115 bin token'lık geçmişin tamamı verildiğindeki doğruluk. GPT-4o 0,870 ve 0,606; Llama 3.1 70B 0,744 ve 0,334; Llama 3.1 8B 0,710 ve 0,454; Phi-3 14B 0,702 ve 0,380; Phi-3.5 Mini 0,660 ve 0,342. Her modelde sağdaki çubuk daha kısa. Her çiftin altında soldaki çubuğa göre düşüş yazıyor: yüzde 30,3, 55,1, 36,1, 45,9 ve 48,1. En alttaki not, soruların ve modelin aynı kaldığını, değişenin gereken oturumların çevresindeki metin olduğunu söylüyor.](assets/kusursuz-getirme-ve-tam-gecmis.svg "Şekil 3 — Aynı soru, aynı model: gereken oturumlar yığına karışınca")

Tabloda ve Şekil 3'te iki ayrı kayıp var. Doğru oturumlar önündeyken bile GPT-4o soruların yüzde 13'ünü, Phi-3.5 yüzde 34'ünü kaçırıyor; bu, okuma kaybı. Geçmişin tamamı eklenince üstüne 26 ile 41 puan daha gidiyor; bu da aramayı modele bırakmanın bedeli. Beş modelin üçünde ikinci kayıp birinciden büyük. Modelin büyük olması da korumuyor: Llama'nın 70B'si ilgili oturumlarla 8B'den iyi, tam geçmişte ondan kötü. Çalışma bunun nedenini açıklamıyor.

Gereken metin aynı, çevresindeki yığın büyümüş. Çare de yığını küçültmek, yani aramayı modelden almak. Aynı 115 bin token'lık geçmişte Mistral-Nemo her şeyi okuyunca 0,162, cevaptan önce ilgili yerleri not alınca 0,286 alıyor. Depodan getirilen birkaç turu okuyunca **0,666**'ya çıkıyor.

Geçmiş kısayken sonuç tersine dönüyor. Aynı ekip Ağustos 2024'te, yalnız üç ile altı oturumluk geçmişlerle, iki ticari asistana elle 97 soru sordu. Bütün geçmişi okuyan GPT-4o yüzde 91,8 aldı. Aynı modelle çalışan ama kendi tuttuğu notlara bakan ChatGPT yüzde 57,7'de, Coze yüzde 33,0'da kaldı. Hata çoğu kez daha yazarken oluşmuştu: ChatGPT sohbet ilerledikçe önemli bilginin üzerine yazıyor, Coze dolaylı söyleneni kaydetmiyordu. Sayılar iki ürünün o günkü hâline ait, ama gösterdikleri sınır genel: geçmiş pencereye rahatça sığıyorsa seçmenin kazandıracağı bir şey yoktur, yanlış seçmenin kaybettireceği vardır. Bir yılın konuşmalarından genel bir eğilim çıkarmak gibi, geçmişin bütününü isteyen işlerde de soruya en çok benzeyen birkaç kayıt yetmez.

## Neyle aranacak, ne saklanacak

Uzun geçmişte depo gerekiyorsa sıra onu iyi kurmakta. Bir kaydın **anahtarı** ile **değeri** aynı şey olmak zorunda değildir. Değer, isteme konacak metindir; anahtar ise o kaydın bulunmasını sağlayan şey. LongMemEval'in yazarları hattın her aşamasındaki kararları ayrı ayrı değiştirip ölçtü.

**Yazarken, değer.** Bütün oturumu tek kayıt yapmak yerine her turu ayrı kayıt yapmak GPT-4o'da belirgin biçimde daha iyi: aynı token bütçesine daha çok aday sığıyor. Llama 3.1 8B'de iki boy birbirine yakın. Ham turun yerine ondan çıkarılmış bir özet ya da olgu koymak ise genel başarıyı düşürüyor.

Yukarıda özet ham metni geçmişti, burada geride kalıyor, çünkü iş değişti. Sohbeti sürdürmeye ana noktalar yeter. Ama özeti yazan, ileride hangi ayrıntının sorulacağını bilemez. Adyasha Maharana ve arkadaşlarının ACL 2024'teki ölçümünde oturum özetleri getirildiğinde doğru özet yüzde 84,7 oranında bulunuyor, cevaplar 100 üzerinden 32,0 alıyor. Ham konuşma satırları getirildiğinde doğru satır daha seyrek bulunuyor (yüzde 76,7), cevaplar 41,0 alıyor. Doğru özet gelmiş, sorulan ayrıntı içinde yok.

Bu bir ödünleşme. LongMemEval'de turu olgulara bölmek, cevabı birkaç oturuma dağılmış sorularda düzenli olarak yarıyor. Parçalar küçüldükçe birleştirme kolaylaşır, bağlam ise zayıflar.

**Yazarken, anahtar.** 29\. makaledeki ikili kodlayıcıda belge, **sorgunun ne olduğu bilinmeden** kodlanır; onlarca konu geçen bir oturum tek bir vektöre sığmak zorundadır. Yine de ham metin iyi bir başlangıç: doğru oturumlar ilk beşte yüzde 71 oranında bulunuyor. Anahtar olarak onun yerine yalnız çıkarılmış olguları koyarsan oran 64'e iniyor, olguları ham metnin yanına eklersen 73'e çıkıyor. Bu eklemenin cevap doğruluğuna yansıması, on iki ölçümün ortalamasında 3,2 puan.

**Getirirken, zaman.** "Geçen ay ne almıştım" gibi bir soruda önce tarih aralığını çıkarıp yalnız o aralıktaki kayıtlarda aramak, zaman sorularında bulma oranını göreli olarak yüzde 6,8 ile 11,3 arasında artırıyor. Aralığı GPT-4o çıkardığında böyle. Llama 3.1 8B ise "domatesi mi önce ektim, kadifeçiçeğini mi" gibi tarih içermeyen bir soruya da on günlük bir aralık uyduruyor. Doğru kayıt aralığın dışında kalınca aramaya hiç girmiyor ve bulma oranı, süzgeçsiz aramanın altına düşüyor.

**Okurken, not.** Doğru kayıtlar modelin önündeyken bile iş bitmiyor. Kayıtları düzenli bir biçimde verip modelden önce her birinden işe yarayanı not etmesini istemek, GPT-4o'nun doğruluğunu yüzde 86,2'den 92,4'e çıkarıyor.

## Neyi geri çağıralım

Soruya en çok benzeyen kayıt, cevap için en gerekli kayıt olmayabilir. Asistana "akşama ne pişireyim" diye sorduğunu düşün. Depodaki "mantarlı makarna tarifini beğendi" notu soruya çok yakın. "Fıstığa alerjisi var" notu o kadar yakın değil, ama yanlış cevabı önleyecek olan o.

Joon Sung Park ve arkadaşlarının UIST 2023'te sunduğu çalışma, yirmi beş yapay karakterin yaşadığı bir kasaba benzetimi için üç terimli bir puan önerdi:

puan = tazelik + önem + ilgi

**Tazelik**, kaydın en son ne zaman kullanıldığına bakan üstel bir sönümdür; kullanılmadan geçen her saat onu 0,995 ile çarpar. **Önem**, kayıt yazılırken modele "bu ne kadar kayda değer" diye sorularak 1–10 arasında bir sayıya çevrilir; çalışmanın örneklerinde "odayı toplamak" 2, "hoşlandığın kişiye çıkma teklif etmek" 8 alıyor. **İlgi**, kaydın ve sorgunun embedding'leri arasındaki kosinüs benzerliğidir, yani iki vektörün aynı yöne ne kadar baktığı. Vektörlerin boyu 1'e eşitse 29\. makaledeki nokta çarpımla aynı sayı çıkar.

Makarna notu üç gün önce, alerji notu dün kullanılmış olsun. Önem ve ilgi değerlerini biz seçtik; çalışma üç terimi de o anki kayıtlar arasında 0 ile 1 arasına yayıyor, burada sönümü olduğu gibi alıyoruz.

| Kayıt | tazelik | önem | ilgi | toplam |
|---|---|---|---|---|
| mantarlı makarna | 0,995⁷² ≈ 0,70 | 0,20 | 0,90 | 1,80 |
| fıstık alerjisi | 0,995²⁴ ≈ 0,89 | 0,80 | 0,55 | 2,24 |

Yalnız ilgiye bakan sistem makarnayı öne koyar, üçlü puan alerjiyi. Sırayı çeviren terim önem: onu çıkarırsan toplamlar 1,60 ve 1,44 olur, makarna yine öne geçer. Tazeliği çıkarırsan alerji önde kalır (1,10'a karşı 1,35).

Bu bir tasarım önerisi. Çalışma üçlü puanı yalnız ilgiye bakan bir sıralamayla karşılaştırmadı; LongMemEval'in yukarıdaki bulma oranlarında da önem ve tazelik yok: sıralama benzerlikle, zaman sorularında bir de tarih süzgeciyle yapıldı. Önem terimi, alerji gibi atlanması pahalı bilgilerde yerini hak eder.

Bazı soruların cevabı ise hiçbir kayıtta tek başına yazmaz. Kasabadaki bir karaktere, tanıdıklarından biriyle bir saat geçirecek olsa kimi seçeceği soruldu. Yalnız gözlem kayıtlarını gören karakter, yurtta sık karşılaştığı ama derin bir konuşma yapmadığı komşusu Wolfgang'ı seçti. Çözüm olarak önerilen katman **yansıma**: model belirli aralıklarla kendi kayıtlarını okuyup daha üst düzey çıkarımlar yazıyor ve o çıkarımlar da depoya giriyor. Yansımaları da gören aynı karakter, kendisi gibi araştırmaya emek veren Maria'yı seçti. Karşılaşmaları saymak bu cevabı vermezdi; ortak ilgi ancak kayıtlar birleştirilince ortaya çıkıyor.

## Bellek eskiyince

Üç ay önce "İstanbul'da oturuyorum", üç gün önce "Ankara'ya taşındım" dedin. Depoda artık iki kayıt var ve ikisi de doğru, biri geçmiş için. "Nerede oturuyorum" sorusu yenisini ister, "iki ay önce nerede oturuyordum" eskisini. Getirme ikisini de bu sorulara yakın bulur; ayıran, kaydın **tarihidir**. Eski kaydın üzerine yazmak seçimi kolaylaştırır ama ikinci soruyu cevapsız bırakır.

Puandaki tazelik bu işi görmez. O, kaydın en son ne zaman kullanıldığını söyler, hâlâ doğru olup olmadığını söylemez. Eski adresin dün bir cevapta kullanıldıysa 0,89 alır; yeni adres yazıldığından beri hiç çağrılmadıysa 0,70'te kalır.

Tek bir bilgi değiştiğinde yeni kaydın yazılması, gelmesi ve eskisine üstün tutulması gerekir. Bunu her düzen beceremiyor. Yukarıdaki kısa geçmişli denemede GPT-4o ile çalışan ChatGPT en yüksek puanını güncelleme sorularından almıştı: 0,833. Aynı modelle çalışan Coze ise aynı sorularda 0,208'de kaldı. Yeni kayıt hiç yoksa tarih de yardım etmez: taşınınca aile hekimin de değişir, ama bunu söylemediysen depoda yalnız eski not durur.

Cevap birkaç güncel bilgiyi birbirine bağlamayı istediğinde iş daha da zorlaşır. Eşin iş değiştirdi, yeni işyeri de sonradan başka semte taşındı diyelim. "Eşimin işyeri hangi semtte" sorusu önce şimdiki işyerini, sonra onun şimdiki adresini bulmayı ister; iki halkadan birinde eski kayıt kullanılırsa cevap yanlış çıkar.

Yuanzhe Hu ve arkadaşlarının ICLR 2026'da yayımlanan ölçümü iki tür soruyu da soruyor. Metinde değişen her olgunun yeni hâli yazıyor ve hangisinin yeni olduğu sıra numarasından belli. Depo kullanan düzenler tek olguluk sorularda en çok yüzde 54, zincirli sorularda en çok yüzde 7 aldı. Bütün metni okuyan modellerin en iyisi de yüzde 78'den 28'e indi. İki grup farklı modellerle çalıştı, bu yüzden 54'ü 78'le karşılaştırma; her grubun kendi içindeki düşüşe bak. Zinciri metnin uzunluğu da bozuyor: ayrıca denenen bir akıl yürüten model bu sorularda 6 bin token'lık metinde 80, 32 bin token'da 14 aldı.

Depo büyüdükçe de doğru kaydı bulmak zorlaşır, çünkü modele giden yer sabittir; diyelim on kayıt. Eski adres, vazgeçilen ev, annenin adresi, yazlığın adresi: hepsi "adresim ne" sorusuna yakındır ve biriktikçe on yeri doldurur. Mistral-Nemo'nun yukarıdaki 0,666'sı, geçmiş 50 oturumdan 500'e çıkınca aynı depo düzeniyle 0,598'e iniyor.

Soruya benzeyip cevabı içermeyen kayıtlar modelin susmasını da zorlaştırır. Maharana ve arkadaşları, cevabı konuşmada hiç geçmeyen tuzak sorular da sordu. GPT-3.5-turbo, önüne 5 konuşma satırı getirildiğinde bu sorularda 21,5, 50 satır getirildiğinde 9,9 aldı; insanlar 89,4. Getirme her soruya bir şey döndürür. Dönenin soruyu cevaplamadığını görüp "bunu bilmiyorum" diyebilmek bu yüzden ayrı bir yetenek olarak ölçülüyor.

Eskimiş kayıt ise 17\. makaledeki iki uydurmanın ikisine de girmeyen bir yanlış doğurur. Cevap kayıtla çelişseydi içsel, kayıtta olmayanı ekleseydi dışsal uydurma olurdu. Burada model kayıtta yazanı doğru aktarır ve cevap yine yanlıştır. Cevabı kayıtla karşılaştıran bir denetim bunu yakalayamaz; kaydın tarihine de bakması gerekir.

## Belleğin disiplini

**Model hatırlamaz; sistem hatırlatır.** Yanlış hatırlanan bir şeyin nedeni de hattın üç halkasında aranır. Baştaki dişçi sorusuna dön; asistan bu kez Ankara'dan değil, eski şehrin İstanbul'dan birini önersin. Sırayla bak:

1. **Yazıldı mı?** Depoda Ankara kaydı yoksa aramayı iyileştirmek bir şey değiştirmez.
2. **Bu soruda geldi mi?** Kayıt vardır ama aramada yalnız eski adres gelmiş, taşınma notu dişçi sorusuna daha uzak kaldığı için pencereye konmamıştır. Çare anahtarda ve sıralamada.
3. **Doğru okundu mu?** İki adres birlikte gelmiş, model eskisini kullanmıştır. Çare kayıtları tarihleriyle vermek ve cevaptan önce not aldırmak.

Son iki halka da önemsiz değil. LongMemEval'in 500 oturumluk geçmişinde, en iyi depo düzeniyle GPT-4o soruların yüzde 13'ünü doğru kayıtlar gelmemişken, yüzde 15'ini hepsi önündeyken yanlış cevapladı. Yalnız aramayı iyileştirmek bu hataların yarısına dokunmaz.

## Kaynakça

- Xu, J., Szlam, A. & Weston, J. (2022). *Beyond Goldfish Memory: Long-Term Open-Domain Conversation*. ACL 2022, s. 5180–5197. [Bağlantı](https://aclanthology.org/2022.acl-long.356/)
- Wu, D., Wang, H., Yu, W., Zhang, Y., Chang, K.-W. & Yu, D. (2025). *LongMemEval: Benchmarking Chat Assistants on Long-Term Interactive Memory*. ICLR 2025. [Bağlantı](https://openreview.net/forum?id=pZiyCaVuti)
- Maharana, A., Lee, D.-H., Tulyakov, S., Bansal, M., Barbieri, F. & Fang, Y. (2024). *Evaluating Very Long-Term Conversational Memory of LLM Agents*. ACL 2024, s. 13851–13870. [Bağlantı](https://aclanthology.org/2024.acl-long.747/)
- Park, J. S., O'Brien, J. C., Cai, C. J., Morris, M. R., Liang, P. & Bernstein, M. S. (2023). *Generative Agents: Interactive Simulacra of Human Behavior*. UIST 2023. [Bağlantı](https://dl.acm.org/doi/10.1145/3586183.3606763)
- Hu, Y., Wang, Y. & McAuley, J. (2026). *Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions*. ICLR 2026. [Bağlantı](https://arxiv.org/abs/2507.05257)
