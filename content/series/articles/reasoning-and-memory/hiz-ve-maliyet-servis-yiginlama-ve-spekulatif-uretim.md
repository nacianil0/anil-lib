---
article_id: article_a4244401-5d43-47ed-9e0a-ffe4b3634e36
title: "Hız ve Maliyet: Servis, Yığınlama ve Spekülatif Üretim"
slug: hiz-ve-maliyet-servis-yiginlama-ve-spekulatif-uretim
category: reasoning-and-memory
level: intermediate
reading_order: 28
summary: "Bir dil modeli cevap yazarken çip, zamanının çoğunu ağırlıkların bellekten okunmasını bekleyerek geçirir. Bu bekleyişe başka istekleri, yeni istemlerin parçalarını ve cevabın devamına dair tahminleri sığdırmanın ne kazandırdığını ve nerede bittiğini gösterir."
tags:
  - surekli-yiginlama
  - spekulatif-uretim
  - parcali-on-dolum
  - is-hacmi
  - gecikme
content_hash: sha256:faccf7c2a4a99df0595dfade180863790208a09ee341d395823120c564ff341c
classification_version: 1
classification_batch: 6
revised_at: "2026-12-24"
revision_note: "Modeli küçültmenin tek kullanıcıyı da hızlandırdığı, sürekli yığınlamanın yalnız boş yerleri doldurarak kazandırmadığı, taslak modelin nasıl seçileceği ve çipin ne zaman dolduğu düzeltildi."
---
## Boştaki çip

13 milyar parametreli bir model, tek bir kullanıcıya cevap yazarken saniyede en çok 46 token üretebiliyor. Aynı çipte aynı modele on altı kişi birden yazdırınca toplam 738'e kadar çıkıyor ve kişi başına akış neredeyse aynı kalıyor. Model de çip de aynıyken aradaki on altı kat nereden geliyor?

Hesabı 26\. makaledeki çiple yapalım: yavaş belleğinden saniyede 1.200 gigabayt okuyor, saniyede 275 trilyon işlem yapıyor. Cevap token token yazılırken her adımda ağırlıkların tamamı bir kez okunur. 16 bitlik ağırlıklar 26 gigabayt tuttuğu için bu okuma 26 ÷ 1.200 saniye, yani 21,7 milisaniye sürer. Bir token'ın hesabı ise parametre başına bir çarpma ve bir toplama, toplam 26 milyar işlemdir ve 0,1 milisaniyeden kısa sürede biter. Çip okurken hesabı da sürdürür; bu yüzden adımın süresi ikisinin toplamı değil, uzun olanıdır. Tek kullanıcıda adım 21,7 milisaniye sürer, saniyeye 46 adım sığar ve hesap birimleri bu sürenin neredeyse tamamında boş durur.

On altı kişinin hesabı 1,5 milisaniye ister ve o da okuma sürerken biter. Adım uzamaz, ama aynı okumadan bir yerine on altı token çıkar. Bir okuma süresine yaklaşık 229 token'lık hesap sığar. 26\. makalede türettiğimiz oran da budur: çip, okuduğu her bayt için 229 işlem yapabilir, 16 bitlik ağırlıklarla bir token ise bayt başına bir işlem ister. 229 dolana kadar eklenen hesap okumanın gölgesinde kalır ve süreye bir şey eklemez.

Burada iki ayrı ölçü var. **İş hacmi** (throughput), çipten bir saniyede çıkan toplam iştir ve on altı katına çıktı. **Gecikme** (latency), tek bir kullanıcının beklediği süredir ve değişmedi. Maliyeti birincisi belirler: kart, yani çipi ve belleğini taşıyan parça, saatle kiralanır ve bir okumanın parası o okumayı paylaşanlara bölünür. Aynı kart saatinden on altı kat token çıkınca token başına maliyet on altıda bire iner.

Bu hesap yalnız ağırlıkları sayıyor. Her kullanıcının anahtar-değer önbelleği de her adımda okunur. 300'er token'lık on altı sohbette okuma 26 gigabayttan 30'a çıkar, kişi başına akış da 46'dan 40'a iner. Sohbetler uzadıkça bu pay büyür ve çipin dolacağı nokta 229 istekten daha uzağa kayar.

## Sabit yığının israfı

En basit servis düzeni şudur: gelen istekleri bir süre topla, bir yığın oluştur, modeli çalıştır, sonuçları döndür, sonraki yığına geç. Görüntü sınıflandırma gibi tek geçişli işlerde bu düzen kusursuz çalışır; her istek bir kez modelden geçer ve biter.

Üretim öyle değil. 10\. makaledeki otoregresif döngü yüzünden bir istek, üreteceği token sayısı kadar geçiş ister. Aynı yığındaki iki istekten biri yirmi token, öbürü beş yüz token üretebilir. Sabit yığında bunun iki bedeli var: erken biten istek, en yavaş isteği beklemeden kullanıcıya dönemez; ve yığın çalışırken gelen yeni istek, bütün yığın bitene kadar kuyrukta bekler.

Bu bekleyişleri yaratan, kimin çalışacağına ne sıklıkla karar verildiğidir. Bu karara **çizelgeleme** (scheduling) denir ve sabit düzende yığın başına bir kez verilir. Gyeong-In Yu ve arkadaşlarının Orca adlı sistemi kararı **istek** düzeyinden **yineleme** düzeyine indirdi. Bir yineleme, modelin bütün katmanlarını bir kez çalıştırmak, yani yığındaki her istek için birer token üretmektir. Çizelgeleyici her yinelemeden sonra devreye girer. Biten istek hemen çıkar; yığında yer varsa yeni gelen yalnız bir yineleme bekler, yoksa ilk bitenin yerini alır. Bu düzene **sürekli yığınlama** (continuous batching) deniyor.

![Aynı sekiz isteğin iki zaman şeması alt alta. Üstte sabit yığın: 1–4 numaralı istekler dört yerde birlikte başlar, kısa olanların kalan süresi kesik çizgili "boşta" kutularıdır. 5–8 ilk yığının bitmesini kuyrukta bekler ve ikinci yığın olarak birlikte başlar. Altta sürekli yığınlama: birinci yerde 1'in ardından 6, üçüncü yerde 3'ün ardından 5 ve 7, dördüncü yerde 4'ün ardından 8 hemen başlar; ikinci yerde baştan sona 2 çalışır. Yalnız birinci yerin sonunda, bekleyen istek kalmadığı için etiketsiz bir boşluk vardır. İşin tamamı alttaki düzende daha erken biter.](assets/sabit-ve-surekli-yiginlama.svg "Şekil 1 — Aynı sekiz istek, iki çizelgeleme düzeni")

Şekil 1'de aynı sekiz istek 1,4 kat daha erken bitiyor. Gerçek ölçüm çok daha büyük çıktı. 175 milyar parametreli, yani GPT-3 boyutundaki bir modelde, token başına ortanca gecikme 190 milisaniyede tutulurken eski düzen saniyede 0,185, yeni düzen 6,81 istek taşıdı: iş hacmi 36,9 kat arttı.

Bu farkın ilk kaynağı, cevap üretmeden geçen adımlardır. O denemede cevaplar 1 ile 128, istemler 32 ile 512 token arasındaydı. Eski düzen yığındaki bütün istemleri önce en kısasının boyu kadar okuyor, uzunların kalanını adım adım tamamlıyordu. Yığındaki bir yer, istemi tamamlanırken de cevabı erken bitince de cevap üretmez. Böyle sekizlik bir yığında her yerin her adımını ayrı sayarsan bunların ancak yedide birinden cevap token'ı çıkar (kendi hesabımız); hepsini işe koşmak iş hacmini en çok yedi katına çıkarır.

Geri kalan farkta beklemenin payı vardır. Sabit düzende yığını büyütmek, daha çok isteği en uzun sürene bağlar; gecikmeye bir sınır konunca yığın küçük kalmak zorundadır. Her yinelemede girilip çıkılabilen yığın ise kimseyi bekletmeden büyür ve her okumayı daha çok istek paylaşır.

İş hacmi bu kadar artarken tek bir kullanıcının cevabı neden aynı ölçüde hızlanmıyor? Sürekli yığınlama iki beklemeyi kaldırır: yeni gelenin kuyruktaki beklemesini ve erken bitenin en yavaşı beklemesini. Kaldıramadığı şey, her yeni token için bir tam okumadır. Yanındaki istek sayısı bunu değiştirmez. Aynı nedenle, gölgede yer varken yığına eklenen bir istek de, aynı soruya yan yana üretilen ikinci bir cevap da öbürlerinin akışını pek yavaşlatmaz.

Yığının ne kadar büyüyebileceği ise bir çizelgeleme sorunu değil. Her ek isteğin kendi anahtar-değer önbelleği var ve o önbellek, ağırlıkların yanında kalan yerden yeniyor. Tavanı bellek belirler. Örneğimizdeki çipin belleği 32 gibibayt; ağırlıklardan kalan yere 2.048 token'lık ancak dört sohbet sığar. O anda yığın doludur, ama hesabın 229'da dördü kullanılıyordur.

27\. makaledeki küçültme burada iki ayrı kazanç verir. Ağırlıklar dört bite inince okuma dörtte bir sürer: adım 5,4 milisaniyeye iner ve tek kullanıcı kâğıt üstünde saniyede 46 yerine 185 token alır. Boşalan belleğe daha çok isteğin önbelleği sığar; bunu da toplam üretim görür. Okuma kısaldığı için gölgesi de kısalır ve çipi doldurmaya 229 yerine 57 istek yeter; yine de tek kullanıcıda çip zamanının yüzde 98'inde bekler. Önbelleği küçültmenin asıl etkisi ise yığına açtığı yerdir.

## Ön dolumun devam eden üretimi durdurması

Sürekli yığınlama bir sorunu çözerken bir yenisini açıyor. Yığına yeni bir istek girdiğinde önce onun ön dolumu yapılmalı: istemin bütün token'larının tek geçişte işlenmesi. Beş bin token'lık bir istem, tek token üreten bir adımdan kat kat fazla iş demektir.

Bu asimetriyi sayıya dökerken iki soruyu ayırmak gerekir: ne kadar **iş** var ve bu iş ne kadar **sürer**?

İş sorusu kolay. N parametreli bir model bir token için yaklaşık 2N işlem yapıyordu. 5.000 token'lık bir istemin ön dolumu 5.000 × 2N işlem; aynı anda on altı isteğe hizmet veren bir yığının tek bir üretim adımı 16 × 2N işlem. İş oranı 5.000 ÷ 16 ≈ 312.

Ama süre işlem sayısından değil, darboğazdan çıkar ve iki aşamanın darboğazı farklıdır. Üretim adımı bellekle sınırlıdır: süresi, ağırlıkların tamamını bir kez okumanın süresidir ve yığındaki 16 isteğin hesabı bu okumanın gölgesinde neredeyse bedavaya yapılır. O okuma sürerken yaklaşık 229 token'lık hesap yapılabilirdi. Ön dolum ise hesapla sınırlıdır: 5.000 token'ın hesabı, çip tam verimle çalışsa bile, 5.000 ÷ 229 ≈ **22** üretim adımı kadar sürer. Yani iş 312 kat, süre yaklaşık 22 adım; örneğimizdeki modelde yarım saniye. Bu bizim kaba hesabımız. Önbelleğin okunmasını ve dikkatin payını yok sayıyor, gerçek verim de yüzde yüz değil, ama bunlar sonucun yönünü değiştirmiyor: bu yirmi küsur adım boyunca yığındaki on altı isteğin hiçbiri token almaz. İstem uzadıkça ve kuyrukta birden çok yeni istek biriktikçe bu boşluk da uzar.

Kullanıcı bunu, akan metnin ortada takılması olarak görür. Amey Agrawal ve arkadaşları 2024'te, yaygın bir servis sisteminde ve iki kart üzerinde çalışan 34 milyar parametreli bir modelde birkaç saniye süren duraklamalar ölçtü. Yük arttıkça token'lar arası sürenin yüzde 99'luk değeri (P99) hızla büyüyordu; bu değer, her yüz aralıktan doksan dokuzunun altında kaldığı süredir. Ortalama aynı işi görmez. Beş yüz token'lık bir cevapta 22 adımlık tek bir duraklama, ortalama aralığı yalnız yüzde 4 oynatır, en uzun aralığı ise yirmi üç katına çıkarır.

İlk çözüm, istemi üretim adımlarının boş hesabına yerleştirir. On altı istek, bir okumanın gölgesine sığan 229 token'lık hesabın 16'sını kullanıyor; geriye 213 kalıyor. Her adıma önce süren cevapların birer token'ı, kalan yere istemin bir parçası konur. 5.000 ÷ 213 = 23,5 olduğuna göre istem 24 adımda okunur ve bu adımların hiçbiri uzamaz. Bu yönteme **parçalı ön dolum** (chunked prefill) deniyor. İkinci çözüm iki işi ayrı kartlara verir. Şekil 2 ikisini, istemin öne alındığı düzenle yan yana koyuyor.

![Üç şeritli bir şema; ilk iki şeritte her dar kutu bir üretim adımıdır. Kutunun dibindeki ince dilim on altı isteğin birer token'ı, üstündeki kesik çizgili bölüm o adımda boş kalan hesaptır. Üstte 5.000 token'lık istemin ön dolumu adımların arasına tek blok olarak girer ve süren bütün cevaplar 22 adım bekler. Ortada istem 24 adımın boş hesabına dağılmıştır: her adımın içinde hem on altı isteğin birer token'ı hem istemin 213 token'a kadar bir parçası vardır, kimse beklemez. Altta ayrıştırma: yalnızca ön dolum yapan kart ile yalnızca üretim yapan kart arasında anahtar-değer önbelleği aktarılır.](assets/on-dolum-catismasi.svg "Şekil 2 — Aynı çatışmaya üç farklı cevap")

Parçalamanın bedelini yeni gelen öder: çipi artık tek başına kullanmadığı için ilk kelimesi biraz geç gelir. Aynı çalışmada, 34 milyarlık modelin sohbet yükünde istem bölünmeden süren cevaplarla aynı yığına konunca ilk token'ın ortancası 0,53, token'lar arası sürenin yüzde 99'luğu 0,68 saniyeydi. Bölününce ilki 0,76'ya çıktı, ikincisi 0,14'e indi. Aynı gecikme sınırları tutturularak taşınabilen istek hızı da, istemi öne alan o yaygın sisteme göre, tek kart üzerindeki 7 milyarlık bir modelde 2,6 kata, iki kart üzerindeki 34 milyarlıkta 3,7 kata kadar arttı.

Parça boyunun kendisi bir ayar. Parçalar çok büyükse gölgeye sığmaz, adım uzar ve duraklamalar geri gelir. Çok küçükse istem daha çok adıma yayılır: 213 yerine 50 token'lık parçalarla yeni istek 24 değil 100 adım bekler ve boş hesabın çoğu yine boş kalır. Aranan nokta, bir yinelemenin çipi doyuracak kadar büyük, akışı takmayacak kadar küçük olduğu yerdir.

**Ayrıştırma** (disaggregation) ise tam tersini yapıyor: iki aşamayı ayrı kartlara koyuyor. Ön dolum kartları istemleri işleyip anahtar-değer önbelleğini üretiyor, üretim kartları o önbelleği devralıp cevabı akıtıyor. İki iş birbirini durduramıyor ve her aşama ayrı ayarlanabiliyor. Yinmin Zhong ve arkadaşlarının sohbet işindeki ölçümünde, iki gecikme sınırını birden tutturan istek hızı, parçalı ön dolum kullanan bir sisteme göre kart başına 1,6 ile 7,4 kat arasında arttı. Artan, çipten çıkan toplam token değil, zamanında yetişen cevap.

Bedeli iki kalemdir. Önbellek kartlar arasındaki bağdan geçmek zorundadır; çok uzun bir sohbette on gigabaytlar tutabilir ve bağ yavaşsa yeni darboğaz bu olur. İkinci kalem, üretim kartlarının boş hesabıdır: oraya konacak istem parçası artık başka kartta işlendiği için gölge yeniden boş kalır. Kart azsa ya da amaç toplam üretimse parçalamak, çok kart ve iki sıkı gecikme sınırı varsa ayırmak öne çıkar.

İki çözüm, 26\. makalede ayırdığımız iki bekleyişi farklı paylaştırıyor ve bu bekleyişlerin birer adı var. **İlk token süresi** (time to first token), isteği gönderdiğin andan ilk token'a kadar geçen süredir; içinde kuyruk da ön dolum da vardır. **Çıktı token'ı başına süre** (time per output token), akış başladıktan sonra token başına düşen ortalama süredir; ortalama olduğu için takılmaları gizleyebilir. Bir sistem birini iyileştirirken öbürünü bozabilir, ve bir hizmet vaadi ancak ikisi birden söylendiğinde anlamlıdır.

## Boştaki hesabı tahmine harcamak

Tek bir kullanıcı varken okumayı paylaşacak başka istek yoktur ve 229 token'lık yerin biri kullanılır. Yine de oraya konabilecek bir şey var: o kullanıcının kendi cevabının devamı, yeter ki önceden tahmin edilebilsin.

Yaniv Leviathan, Matan Kalman ve Yossi Matias'ın 2023'te sunduğu yöntem bunu iki modelle yapıyor. Büyük modelin yanına küçük ve hızlı bir **taslak model** (draft model) koy. Taslak model sıradaki birkaç token'ı kendi başına, art arda üretsin; bu sayıya γ diyelim. Sonra büyük model bu γ tahmini **tek bir geçişte** değerlendirsin, yani her konum için kendi dağılımını hesaplasın. Yöntemin adı **spekülatif üretim** (speculative decoding).

Büyük model yedi token'ı tek geçişte yazamaz ama tek geçişte denetleyebilir. Yazmak sıralıdır: her token bir öncekine bağlıdır ve o henüz yazılmamıştır. Denetlerken yedi token'ın hepsi eldedir. Büyük model onları istem okur gibi, hepsini birden işler.

Bu geçişin maliyeti neden düşük? Büyük modelin bir adımının süresi, ağırlıklarının tamamını bellekten okumaktan ibaret. Yedi öneriyle birlikte onların ardından gelecek konumu da, yani bir konum yerine sekiz konumu birden değerlendirmek okunan baytı değiştirmez, yalnızca yapılan işlemi artırır. İşlem zaten boştaydı: 229'luk yerin sekizi kullanılır.

Küçük modelin tahminlerinin büyük modelin cevabını bozmasını kabul kuralı önler. Büyük model önerilen token'a taslaktan az olasılık vermiyorsa öneri kabul edilir. Daha az veriyorsa öneri, büyük modelin verdiği olasılığın taslağınkine oranı kadar bir olasılıkla kabul edilir. Reddedilen yerde yeni token, iki dağılımın farkından, yani taslağın eksik bıraktığı token'lardan çekilir.

Üç token'lık bir dilde deneyelim. Büyük model A, B ve C'ye yüzde 50, 30 ve 20 veriyor; taslak 70, 20 ve 10. Taslak yüz denemenin yetmişinde A'yı önerir. Bunların yedide beşi kabul edilir ve geriye tam 50 A kalır. B ve C önerilerinin hepsi kabul edilir: 20 B, 10 C. Geri çevrilen 20 deneme, taslağın onar eksik önerdiği B ile C'ye eşit bölünür. Toplam 50 A, 30 B, 20 C eder ve bu büyük modelin dağılımıdır. Aynı denkleştirme her taslakta tuttuğu için **çıktının dağılımı, büyük modelin tek başına ürettiği dağılımla birebir aynıdır**. Kötü bir taslak cevabı bozmaz, yalnız daha çok önerisi geri çevrilir. Aynı kalan dağılımdır; 10\. makaledeki gibi zarla seçim yapılıyorsa iki çalıştırma yine farklı metinler verebilir.

İlk reddedilen öneriden sonrakiler atılır, çünkü onlar artık yazılmayacak bir token'ın devamıydı.

![Üç satırlı bir adım şeması. Üst satırda küçük taslak modelin art arda ürettiği yedi token kutusu vardır. Orta satırda büyük modelin yedi öneriyi tek geçişte denetlediği, tek bir geniş kutu ve ona inen yedi dikey çizgiyle gösterilir. Alt satırda sonuç dizilir: ilk dört kutu kabul edilmiş olarak, beşinci kutu reddedilmiş olarak işaretlenir ve onun yerine büyük modelin düzeltilmiş dağılımdan çektiği bir token konur; kalan iki öneri atılır. Şemanın altında bir geçişte üretilen token sayısının en az bir, en çok yedi artı bir olduğu ve çıktının dağılımının değişmediği yazılıdır.](assets/spekulatif-uretim.svg "Şekil 3 — Öner, tek geçişte doğrula, düzelt")

Şekil 3'teki döngünün getirisi iki şeye bağlı: önerilerin ne sıklıkla tuttuğuna ve taslağın ne kadar sürdüğüne. Birincisi **kabul oranı**, yani taslağın önerdiği bir token'ın kabul edilme olasılığı; buna α diyelim. Bu oran taslağın tek başına ne kadar iyi olduğunu değil, büyük modele ne kadar benzediğini ölçer. Üç token'lık örnekte yüz öneriden 50 + 20 + 10 = 80'i tutuyordu, yani α 0,80'di.

Taslak model yedi token önersin (γ = 7) ve kabul oranı 0,62 ölçülmüş olsun. Bir turda bir token her durumda gelir. İkincisi, ilk öneri tutarsa gelir: 0,62. Üçüncüsü ilk iki öneri birden tutarsa: 0,62 × 0,62. Yedisi de tutarsa büyük model bir sonraki konumun dağılımını zaten hesaplamıştır ve sekizinci token oradan çekilir. Sekiz terimin toplamı 1 + 0,62 + 0,62² + … + 0,62⁷ = 2,57 eder. Büyük modelin her geçişinde ortalama 2,57 token çıkıyor. Hesap, her önerinin aynı oranda ve birbirinden bağımsız tuttuğunu varsayıyor.

Bu sayı doğrudan hızlanma değildir, çünkü her turda taslağın yedi adımı da çalışır. Aynı çalışmada taslağın bir adımı, büyük modelin bir adımının yüzde 2'si kadar sürüyor. Yedi adım 0,14 eder, tur 1,14 adım sürer ve beklenen hızlanma 2,57 ÷ 1,14 ≈ 2,3 kat çıkar. Gerçekte ölçülen 2,6 kat. Yazarlar aradaki farkı, karşılaştırdıkları iki yazılımın aynı ölçüde iyileştirilmemiş olmasına ve bağımsızlık varsayımının yalnız yaklaşık olmasına bağlıyor.

## Taslak modeli seçmenin değiş tokuşu

Kabul oranı yüksek olsun istiyoruz. En kolay yol taslağı büyütmek, ama bu hızlanmayı **düşürüyor**. Aynı çalışma bunu 11 milyar parametreli bir büyük modelle, İngilizceden Almancaya çeviride, sıcaklık 1'de, tek istek ve tek çiple ölçtü:

| Taslak model | Bir adımı (büyük modelin adımına oranı) | Öneri sayısı (γ) | Kabul oranı | Hızlanma |
|---|---|---|---|---|
| 77 milyon | 0,02 | 7 | 0,62 | 2,6× |
| 250 milyon | 0,04 | 5 | 0,68 | 2,4× |
| 800 milyon | 0,11 | 3 | 0,71 | 1,4× |

İlk satırla son satırı yan yana koy. 77 milyonluk taslak yedi öneriyle, 800 milyonluk taslak üç öneriyle tur başına aynı 2,57 token'ı veriyor. Ama birincinin yedi adımı büyük modelin 0,14 adımı, ikincinin üç adımı 0,33 adımı kadar sürüyor. Daha isabetli taslak, aynı işi daha uzun bir turda yapıyor.

O hâlde seçilecek şey en isabetli taslak değil, tur başına çıkan token'ın turun süresine oranını en büyük yapan taslaktır. Bir öneri ortalama en çok α token getirir ve taslağın bir adımı kadar süre yer. Taslağın adımı, büyük modelinkine oranla α'dan uzun sürüyorsa hiçbir öneri sayısı kazandırmaz. Oran kaba bir kılavuzdur: 800 milyonluğun geride kalacağını söyler, ama ilk iki taslağı neredeyse eşit gösterir; aralarındaki kararı ölçüm verir. Sayılar işe göre de değişir: aynı taslaklar metin özetlerken 2,3, 2,2 ve 1,7 kat hızlandırdı.

Öteki uçta 5\. makalede elle kurduğumuz **bigram** var: yalnızca bir önceki token'a bakıp sonrakini sayımla tahmin eden model. Aynı çalışma, taslak yerine bigram kullandığında kabul oranının 0,20'ye düştüğünü ölçüyor. Bigram'ın maliyeti bir tablo okumasından ibaret, yani sıfıra yakın; bu yüzden tur başına çıkan token doğrudan hızlanmayı verir. γ = 3 ile 1 + 0,2 + 0,04 + 0,008 ≈ 1,25. Yazarların bildirdiği 1,25 kat da böyle hesaplanmış bir kazançtır, çalıştırılıp ölçülmüş bir süre değil. Beş önerisinden dördü geri çevrilen bir tablo bile, bedava olduğu için kazandırıyor.

Üçüncü değişken 10\. makaleden tanıdık: sıcaklık. Açgözlü seçimde bir öneri, iki modelin ilk tercihi aynıysa tutar, farklıysa tutmaz. Bu çeviri işinde ilk tercihler çoğu kez aynı olduğu için 77 milyonluk taslağın kabul oranı 0,62'den 0,75'e, hızlanması 3,4 kata çıkıyor.

Çıktının dağılımını değiştirmemesi yöntemi bedava yapmaz; bedeli **daha fazla işlem**. Her turda sekiz konum hesaplanıyor, ortalama 2,57 token kalıyor: 2,6 kat hızlanmak için token başına üç kattan çok işlem yapıyorsun. İşlem boşta duruyorsa bunun süreye etkisi yoktur. Çip hesapla doluysa her fazla konum turu uzatır ve yöntemin faydası erir. Yoğun ön dolum sırasında durum budur. Önbelleği küçük olan bir modelde çok sayıda kısa sohbet de çipi doldurabilir; örneğimizdeki çipte 300 token'lık sohbetlerin bile 34'ü belleği bitirir, çipi doldurmaya ise en az 229'u gerekir.

Yığının dolu olması ise çipin dolu olduğunu göstermez. Dört uzun sohbetle belleği dolan çipte hesabın 229'da dördü kullanılıyordu; her biri sekiz konum denetletse bile 32'si dolar ve tahmine yer kalır. Bu dört kişinin her biri, tek kullanıcıyla yaklaşık aynı oranda hızlanır. Tek kullanıcıyı ayıran, boş hesabı doldurmak için elindeki yolun yalnız bu olmasıdır: okumayı paylaşacak başka istek olmadığı için sürekli yığınlama ona bir şey kazandırmaz. İki teknik birbirinin yerine geçmez; yükün farklı bölgelerini kapatır.

## Aynı işi iki kez yapmamak

Buraya kadar boş duran hesabı işe koştuk. Bir de aynı hesabı baştan yapmamak var. 26\. makalede sayfalı dikkatin bir yan kazancını görmüştük: birden çok isteğin ortak bir başlangıcı varsa o kısmın anahtar ve değerleri bir kez hesaplanıp paylaşılabilir.

Lianmin Zheng ve arkadaşlarının SGLang adlı sistemi bunu elle kurulan bir iyileştirme olmaktan çıkarıp otomatik hâle getiriyor. Bütün isteklerin önbellekleri, ortak öneklerin tek bir dalda buluştuğu bir ağaçta tutuluyor; yeni bir istek geldiğinde en uzun ortak önek aranıyor ve bulunan kısım yeniden kullanılıyor. Bellek dolduğunda en uzun süredir kullanılmayan dallar atılıyor. Sistem herkese açık bir sohbet sitesinde bir ay çalıştığında, 33 milyar parametreli bir modelde önbellek isabet oranı yüzde 74'ü buldu ve ilk token ortalama 1,7 kat erken geldi.

Bunun kimin işine yaradığı önceki makalelerden okunuyor. 24\. makaledeki sistem istemi her istekte aynıdır. 23\. makaledeki 997 örnekli istem, yaklaşık 85.000 token, değişmeyen bir önektir. Modelin araç çağırıp sonucunu okuyarak ilerlediği ajan döngülerinde de her tur, bir öncekinin üzerine ekler.

Ağaçta ortak dal, ilk farklı token'da biter. Sistem isteminin başına kullanıcının adını yazan bir uygulama, arkasındaki değişmeyen metni de her kullanıcı için yeniden hesaplatır; değişen alanlar bu yüzden sona konur.

Kazanç yalnız istemin okunmasındadır. 5.000 token'lık ortak başlangıç kaba hesabımızla 22 üretim adımı ediyordu. Bu, elli token'lık bir cevapta toplam sürenin yüzde 30'u, beş yüz token'lık bir cevapta yalnız yüzde 4'üdür.

## Servis ekonomisinin disiplini

**İş hacmi ile gecikmeyi ayrı tut.** Aynı düzende yığını büyütmek birim zamanda hizmet verilen istek sayısını artırır; çip dolmaya yaklaştıkça ve okunacak önbellek büyüdükçe de tek kullanıcının cevabını yavaşlatır. Düzenin kendisi iyileşirse ikisi birden iyileşebilir: sürekli yığınlama ve ortak öneki paylaşmak bunu yapıyor.

**"Saniyede kaç token" yükten bağımsız bir sayı değildir.** Model, okunacak baytı ve böylece adımın en kısa süresini belirler; gerisi sistemin ve yükün işidir. Girişteki model aynı çipte 46 da verdi, 738 de. İlan edilen bir sayının hangi yükte ölçüldüğünü ve tek kullanıcıya mı, çipin tamamına mı ait olduğunu sor.

### Sırada ne var

Dört makaledir pencerenin maliyetini düşürüyoruz ve hep bir şeyi varsaydık: pencereye konacak metin elimizde. Milyonlarca belgenin arasından, kullanıcının sorusuyla ilgili birkaç tanesini bulmak gerekiyor ve kelime eşleştirmek buna yetmiyor.

## Kaynakça

- Yu, G.-I., Jeong, J. S., Kim, G.-W., Kim, S. & Chun, B.-G. (2022). *Orca: A Distributed Serving System for Transformer-Based Generative Models*. OSDI 2022, s. 521–538. [Bağlantı](https://www.usenix.org/conference/osdi22/presentation/yu)
- Agrawal, A., Kedia, N., Panwar, A., Mohan, J., Kwatra, N., Gulavani, B. S., Tumanov, A. & Ramjee, R. (2024). *Taming Throughput-Latency Tradeoff in LLM Inference with Sarathi-Serve*. OSDI 2024, s. 117–134. [Bağlantı](https://www.usenix.org/conference/osdi24/presentation/agrawal)
- Zhong, Y., Liu, S., Chen, J., Hu, J., Zhu, Y., Liu, X., Jin, X. & Zhang, H. (2024). *DistServe: Disaggregating Prefill and Decoding for Goodput-optimized Large Language Model Serving*. OSDI 2024, s. 193–210. [Bağlantı](https://www.usenix.org/conference/osdi24/presentation/zhong-yinmin)
- Leviathan, Y., Kalman, M. & Matias, Y. (2023). *Fast Inference from Transformers via Speculative Decoding*. ICML 2023, PMLR 202. [Bağlantı](https://proceedings.mlr.press/v202/leviathan23a.html)
- Zheng, L., Yin, L., Xie, Z., Sun, C., Huang, J., Yu, C. H., Cao, S., Kozyrakis, C., Stoica, I., Gonzalez, J. E., Barrett, C. & Sheng, Y. (2024). *SGLang: Efficient Execution of Structured Language Model Programs*. NeurIPS 2024. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2024/hash/724be4472168f31ba1c9ac630f15dec8-Abstract-Conference.html)
