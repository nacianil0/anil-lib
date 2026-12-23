---
article_id: article_e00dee46-e208-4e02-b000-44af93c64f76
title: "Enerji, Maliyet ve Çevresel Ayak İzi"
slug: enerji-maliyet-ve-cevresel-ayak-izi
category: multimodal-and-future
level: intermediate
reading_order: 90
summary: "Bir eğitim koşusunun enerjisi ve karbonu nasıl hesaplanır, aynı koşu neden kat kat farklı sayılarla bildirilebilir? İşlem sayısından karbona giden zincir GPT-3 üzerinde adım adım yürünüyor, sonra aynı sorular tek bir isteme soruluyor."
tags:
  - enerji
  - karbon
  - olcum-kosullari
  - cikarim-maliyeti
  - veri-merkezi
content_hash: sha256:280221e2f39d194e836d9afa9238173a8ff3129f6d6537c89f2581bd6a6097b3
classification_version: 1
classification_batch: 21
revised_at: "2026-12-24"
revision_note: "Aynı istemin 0,10 ve 0,24 vat-saatlik iki sonucu yalnız sınıra bağlanıyordu; bir payı bakılan makinelerden. GPT-3 zinciri düzeltildi, ABD'de toplamın 2018 sonrası artışı eklendi."
---
## Vat ve vat-saat

8\. makalede GPT-3'ün eğitimi için iki sayı vermiştik: 1.287 megavat-saat elektrik ve 552 ton karbondioksit eşdeğeri. Aynı koşu 502 ton diye de yazılabilir, 109 ton diye de, ve bu hesapların hiçbirinde çarpma hatası olmaz. Aradaki fark, hesabı yapanın yol boyunca seçtiği girdilerden doğar.

Seçimleri görmek için önce iki birimi ayırmak gerekiyor. **Vat**, elektriğin ne hızla harcandığını söyler; **vat-saat**, sonunda ne kadar harcandığını. 13,8 vat çeken bir telefon bir saatte 13,8 vat-saat harcar, yarım saatte bunun yarısını. Veri merkezinde aynı çarpma kartlar üzerinden yapılır. Bir kartın bir saatlik çalışmasına kart-saati denir; kart çalışırken ortalama 330 vat çekiyorsa bir kart-saati 0,33 kilovat-saat eder. Bin kilovat-saat de bir megavat-saattir.

"Karbondioksit eşdeğeri" ise tek bir gazın miktarı değildir. Metan gibi öbür sera gazları da ısıtma etkilerine göre karbondioksite çevrilip toplama eklenir.

## Bir sayının anatomisi

İşlem sayısından karbona üç çevrimle gidilir ve her birinde birinin seçtiği bir sayı vardır. GPT-3 için zinciri baştan yürüyelim. Girdiler David Patterson ve arkadaşlarının 2021'de yayımladığı, hakemli olmayan çalışmadan geliyor.

**İşlemden kart-saatine.** Eğitim 3,14×10²³ işlem tutmuş; 9\. makaledeki 6ND kestirimi de bu mertebeyi verir. Kartlar bu işte saniyede 24,6 trilyon işleme ulaşmış. Bölünce 12,8 milyar saniye, yani yaklaşık 3,55 milyon kart-saati çıkıyor. Burada seçilen sayı hızdır. Aynı kartın tepe hızı saniyede 125 trilyon işlem; GPT-3 bunun yüzde 20'sine ulaşmış, 89\. makaledeki çok iyi ayarlanmış koşu ise kendi kartının yüzde 52'sine. Tepe hızla hesap yapan, kart-saatini GPT-3'te beş kat az bulur.

Çalışma koşuyu "10.000 kart, 14,8 gün" diye de ifade ediyor, ama kart sayısı bir varsayım, gün sayısı da toplam işin ona bölümü. 1.000 kart 148 gün çalışsa kart-saati aynı olur, enerji de değişmez.

**Kart-saatinden kilovat-saate.** Kart başına 330 vat, ölçülmüş bir değer: kartın kendisine bellek, ağ arabirimi, fanlar ve sunucu işlemcisinden düşen pay eklenmiş. 3,55 milyon × 0,330 kilovat ≈ 1.170 megavat-saat. Ölçüm yoksa çoğu hesap üreticinin bildirdiği tasarım gücünü, yani anma gücünü alır, ve bu iki yöne de yanıltabilir. Burada kartın anma gücü 300 vat; sunucunun geri kalanını saymadığı için gerçeğin altında kalıyor. BLOOM adlı açık modelin kullanıcılara yanıt verdiği bir denemede ise 400 vatlık kartlar yalnızca 78 ile 171 vat arasında çekmiş, çünkü zamanlarının çoğunda yeni istek bekliyorlardı.

Bu, bilgisayarların harcadığı elektrik. Veri merkezi ayrıca soğutma ve güç dağıtımı için harcar. Merkezin çektiği toplam elektriğin bilgisayarlara gidene oranına **PUE** (power usage effectiveness) denir. Büyük eğitim koşularının veri merkezlerinde 1,08 ile 1,2 arasında; ABD'nin 2020 ortalaması 1,59'du. GPT-3 için 1,10 alınmış: 1.170 × 1,10 ≈ **1.287 megavat-saat**.

**Kilovat-saatten karbona.** Şebekenin karbon yoğunluğu, bir kilovat-saat üretilirken salınan gram karbondioksit eşdeğeridir. Kömür ağırlıklı bir şebekede yüksek, hidroelektrik ya da nükleer ağırlıklı birinde düşüktür. Hesapta 429 gram kullanılmış: 1.287.000 × 0,429 kilogram ≈ **552 ton**. Bu 429, koşunun yapıldığı yerin değeri değil. Yer bilinmediği için ABD ortalaması alınmış; aynı çalışmadaki Google koşularında bölge değeri 201 ile 545 gram arasında değişiyor.

Yer bilinse de bir seçim kalır. **Bulunduğu yere göre** sayım, bölgesel şebekenin ortalama karışımını kullanır. **Satın alınan enerjiye göre** sayım, kurumun sözleşmeyle aldığı karbonsuz elektriği düşer. Google'ın 2024 değerleri ilkinde kilovat-saat başına 345, ikincisinde 94 gram. Aynı elektrik, iki sayım, 3,7 kat fark.

Üç çevrimi birden kesen bir karar daha var: **sınır**, Şekil 1'deki kesikli çerçeve. Yalnızca son eğitim koşusu mu sayılıyor, başarısız denemeler de mi? Kartların boşta açık durduğu saatler? Kartların imalatı, veri merkezinin inşası, su?

![Kesikli bir çerçevenin içinde soldan sağa dört kutu ve aralarında üç ok. Kutularda GPT-3 eğitiminin değerleri var: 3,14 çarpı 10 üzeri 23 işlem, 3,55 milyon kart-saat, 1.287 megavat-saat, 552 ton karbon. Birinci ok hıza böler; seçim, ulaşılan 24,6 trilyon ile 125 trilyonluk tepe hız arasındadır. İkinci ok güç ve PUE ile çarpar; seçim, ölçülen 330 vat ile 300 vatlık anma gücü arasındadır, veri merkezi payı 1,10'dur. Üçüncü ok şebekenin yoğunluğuyla çarpar; 429 gram varsayılan ABD ortalamasıdır, sayım yerel ya da satın alınan enerjiye göre olabilir. Çerçevenin altında sınır sorusu yazar: boşta süre, denemeler ve imalat sayılıyor mu?](assets/bir-enerji-sayisinin-zinciri.svg "Şekil 1 — Üç çevrim, her birinde bir seçim")

Her seferinde tek bir girdiyi değiştirince aynı eğitim dört ayrı sayı veriyor. İlk satır kaynağın, öbürleri bizim hesabımız:

| Değişen girdi | Megavat-saat | Ton |
| --- | --- | --- |
| Kaynağın seçimleri | 1.287 | 552 |
| Veri merkezinin payı sayılmıyor | 1.170 | 502 |
| Ulaşılan hız yerine tepe hız | 253 | 109 |
| Şebeke 429 değil 57 gram | 1.287 | 73 |

İlk iki satır yazılarda gerçekten yan yana duruyor: GPT-3 için kimi yerde 552, kimi yerde 502 ton okursun, ve fark yalnızca veri merkezinin payıdır. Üçüncü satırda çarpma doğru, girdi yanlış: kartlar o hızda çalışmadı. Dördüncüsünde değişen şey sayım değil, koşunun yapıldığı yer. Kartların imalatı da sayılsaydı dört sayı birden büyürdü; kaynak bunun için bir değer vermiyor.

## Enerji ile karbon aynı eğri değil

57 gramlık şebeke uydurma bir örnek değil. 176 milyar parametreli BLOOM Fransa'da, bu yoğunluktaki bir şebekede eğitildi. Sasha Luccioni, Sylvain Viguier ve Anne-Laure Ligozat'ın JMLR'de 2023'te yayımladığı çalışma, modelin 433 megavat-saat harcadığını ve 25 ton saldığını hesaplıyor. Benzer boyuttaki bir başka açık model, OPT, yaklaşık 324 megavat-saat harcamış; kendi raporuna göre 75 ton salmış. Yani **daha az enerji harcayan model üç kat karbon salmış**. Sebep, OPT'nin kilovat-saat başına 231 gramlık şebekesi.

433 de 324 de sayaçtan okunmuş değil. BLOOM'da güç koşu sırasında izlenemediği için kart-saati 400 vatlık anma gücüyle çarpılmış; OPT'nin enerjisini de aynı araştırmacılar, modelin raporundaki verilerden çıkarsamış. Karşılaştırma bu kabalığa rağmen ayakta kalıyor, çünkü şebekeler arasında dört kat, enerjiler arasında yalnızca 1,3 kat fark var.

Bir laboratuvar modelini daha temiz bir şebekede eğitip karbonunu beşte birine indirirse model daha verimli olmaz; harcanan enerji aynı kalmış olabilir. İkisi de gerçek bir azaltmadır ama farklı genellenir. Verimlilik kazancı modelle birlikte her yere taşınır, konum kazancı o şebekede kalır.

Aynı çalışma sınırın etkisini de kalem kalem gösteriyor. 25 ton (tam değeriyle 24,7) yalnızca kartların eğitirken harcadığı elektrikti. Kümeyi açık tutan, ağa, depolamaya ve soğutmaya giden elektrik 14,6 ton daha ekliyor; elektriğin tamamı 39,3 ton. Donanımın imalatından düşen pay 11,2 ton. Toplam **50,5 ton**: aynı koşu, ilk sayının iki katı, ve eklenenin yarıdan fazlası yine elektrik.

## Aynı koşunun iki sayısı

Yanlış seçilmiş bir girdinin ne kadar büyük bir sapma doğurabileceğini bir vaka gösteriyor. Aynı işin karbonu önce dışarıdan tahmin edildi, sonra kayıtlarından hesaplandı.

İş, bir **mimari arama**ydı: modelin düzenini elle tasarlamak yerine binlerce aday düzeni kısa denemelerle eğitip en iyisini seçmek. Emma Strubell, Ananya Ganesh ve Andrew McCallum ACL 2019'da böyle bir aramanın 284 ton saldığını tahmin etti. Aynı tabloda bir otomobilin yakıtıyla birlikte ömür boyu salımı 57 tondu. Beş otomobillik bu karşılaştırma başka makalelerde de yinelendi.

Patterson ve arkadaşlarının 2021 çalışması aramayı kendi kayıtlarından yeniden hesapladı ve sayıyı iki adımda indirdi. Denemeler ucuz olsun diye küçültülmüş bir **vekil görev** üzerinde yapılmış, yalnızca bulunan düzen tam boyuta büyütülmüştü. Bunu bilmeyen biri bütün denemeleri tam boy sayar. Bu düzeltme 18,7 katı açıklıyor ve 15,2 ton bırakıyor. Kalan 4,7 kat zincirin öbür halkalarından: tahmin eski bir kart ve ortalama bir veri merkezi varsaymıştı, arama ise daha verimli bir çipte ve daha verimli bir merkezde koşmuştu. Sonuç **3,2 ton**, ilk tahminin 88'de biri. Yazarların önerisi buradan çıkıyor: enerji ve karbon, işi yapanlarca ölçülüp bildirilmeli, başkasının geriye dönük tahminine bırakılmamalı.

Bir de neyin bedeli olduğu sorusu var. Mimari arama her modelde yinelenmez; aynı iş için bir kez yapılır, bulunan düzen defalarca kullanılır. Bunu gözden kaçıran bazı makaleler 284 tonu, bulunan modelin bir kez eğitilmesinin bedeli sandı. Oysa o eğitim 2,4 kilogram salıyordu; yanılgı 120.000 kat. Hesabın öbür tarafında ise kazanç var: aynı düzen tek bir büyük modelin eğitiminde 48,5 ton tasarruf sağlamış, yani aramanın 3,2 tonluk bedelinin on beş katını.

Aynı ekibin IEEE Computer'da 2022'de yayımladığı, bu kez hakemli çalışma azaltmanın nerelerden geldiğini ayırıyor. Verimli bir mimari yapılacak hesabı 5–10 kat, bu iş için tasarlanmış çip aynı hesabın enerjisini 2–5 kat, verimli bir bulut veri merkezi enerjiyi 1,4–2 kat, temiz bir şebeke karbonu 5–10 kat azaltabiliyor. Yazarların kurduğu örnekte, 2017'nin modeli ve kartı 2021'in modeli, çipi ve temiz bir bölgeyle değiştirildiğinde enerji 83, karbon 747 kat düşüyor. Aradaki dokuz kat, taşınmayan parçadır: şebeke.

## Çıkarımın payı

Bir modelin son eğitimi bir kez yapılır, çıkarımın bedeli her istekte yeniden ödenir. Google'ın 2022 tarihli bir çalışması, şirketin makine öğrenmesine harcadığı enerjinin yüzde 60'ını çıkarıma yazıyor. Tek bir model için soru şöyle kurulur: çıkarımın enerjisi eğitiminkine ne zaman yetişir?

Bunun için önce bir isteğin bedelini bilmek gerekir. Luccioni'nin Yacine Jernite ve Emma Strubell ile FAccT 2024'te sunduğu çalışma, on ayrı görevde bin çıkarımın ortalama enerjisini ölçüyor. Metin sınıflandırma 0,002, görüntü sınıflandırma 0,007 kilovat-saat. Metin üretimi bir büyüklük mertebesi yukarıda, 0,047. En üstte görüntü üretimi: **2,907**, en düşüğün 1.450 katından fazla. Ölçek olarak bir telefonu tam şarj etmek 0,022 kilovat-saat. En verimli metin üreten model bin çıkarımda bir şarjın yüzde 9'unu, en verimsiz görüntü üreten model 522 şarjı, yani görüntü başına yaklaşık yarım şarjı harcıyor.

Eşitlik noktası bu iki enerjinin bölümüdür. Aynı çalışmadaki 7 milyar parametreli modelin eğitimi ve ince ayarı 59.257 kilovat-saat, bir çıkarımı 0,0001 kilovat-saat tutmuş: 59.257 ÷ 0,0001 ≈ 593 milyon çıkarım. Ailenin en küçüğünde sonuç 205 milyon; Şekil 2 dördünü de veriyor. Yazarlar bunu günde on milyon sorguyla zamana çeviriyor; küçük model üç haftada, büyüğü iki ayda eşitlenir.

![İki bölmeli tablo. Üstte bin çıkarım için ortalama enerji, kilovat-saat: metin sınıflandırma 0,002, görüntü sınıflandırma 0,007, metin üretimi 0,047, görüntü üretimi 2,907. Ölçek olarak bir telefonu tam şarj etmek 0,022; on görevin en düşüğü ile en yükseği arasında 1.450 kattan fazla fark var. Altta aynı ailedeki dört modelde çıkarım enerjisinin eğitim ve ince ayar enerjisine yetiştiği sayı: 560 milyon parametrede 205 milyon çıkarım, 1 milyarda 292 milyon, 3 milyarda 396 milyon, 7 milyarda 593 milyon. En altta koşul: cevaplar on token'lık, istekler yığınlanmadan tek tek işlenmiş; başka koşulda sayı değişir.](assets/cikarimin-payi.svg "Şekil 2 — Ne zaman eşitleniyorlar")

Bu yüz milyonlar genel bir kural değil. Cevaplar yalnızca on token uzunluğundaydı ve istekler yığınlanmadan, tek tek işlenmişti. Uzun cevap istek başına enerjiyi büyütüp noktayı öne çeker, yığınlama küçültüp geriye atar. Taşınan şey bölmenin kendisi.

İstek hiç gelmediğinde de sayaç durmaz. Yukarıdaki BLOOM denemesinde modeli hazır tutan makine, **neredeyse hiç istek gelmeyen** on dakikada bile 0,28 kilovat-saat harcadı; bütün denemenin enerjisinin yaklaşık dörtte üçü modeli bellekte hazır tutmaya gitti. 28\. makaledeki yığınlama ve çizelgeleme bu yüzden yalnızca hız meselesi değildir: aynı boşta harcama daha çok isteğe bölünür.

## Aynı istem, iki sınır

Google'ın 2025'te yayımladığı, kendi altyapısına dair ve hakemli olmayan teknik rapor, Gemini uygulamasının ortanca metin istemini gerçek kullanımda ölçüyor ve sonucu iki ayrı yordamla iki kez veriyor.

**Dar** yordam, rapora göre yayımlanmış ölçümlerin çoğuna benziyor: yalnızca hızlandırıcının çalışırken çektiği gücü sayıyor ve en verimli yüzde 10'luk veri merkezi dilimine bakıyor. İstem başına 0,10 vat-saat buluyor. **Geniş** yordam bütün filonun ortalamasını alıyor; hızlandırıcıya iş hazırlayan ana işlemciyi ve belleği, arızaya ve ani talebe karşı boşta bekletilen makineleri, veri merkezinin payını da ekliyor. 0,24 vat-saat buluyor.

![Üç sütunlu tablo: kalem, dar yordam, geniş yordam; birim istem başına vat-saat. Bakılan makineler satırında dar yordamda en verimli yüzde 10, genişte bütün filo yazar. Hızlandırıcı 0,10 ve 0,14; ana işlemci ve bellek 0,04 ve 0,06; boşta bekletilen makineler 0,02 ve 0,02; veri merkezi payı 0,01 ve 0,02. Dar yordamda son üç kalem yıldızlıdır: ölçülmüş ama toplama katılmamıştır. Toplam darda 0,10, genişte 0,24. Altta farkın iki parçası yazar: hızlandırıcı satırındaki 1,4 kat hangi makinelere bakıldığından, kalan 1,7 kat hangi kalemlerin sayıldığından gelir.](assets/ayni-istem-iki-sinir.svg "Şekil 3 — Aynı istemin iki toplamı")

Şekil 3'teki iki toplam arasında 2,4 kat var ve bu farkın iki ayrı kaynağı var. Hızlandırıcı satırı iki yordamda da aynı kalemi sayıyor, yine de 0,10'a karşı 0,14: bu 1,4 kat, hangi makinelere bakıldığından geliyor. Kalan 1,7 kat (0,24 ÷ 0,14) hangi kalemlerin sayıldığından. İki ölçümün aynı kalemleri sayması demek ki yetmiyor; aynı türden makinelere de bakmış olmaları gerek. Geniş yordamın da bir sınırı var. Modelin eğitimi, dış ağ ve senin cihazın onun dışında.

"Ortanca" sözcüğü de bir seçim. İstemlerin yarısının altında kaldığı değerdir; az sayıdaki çok ağır istem ortalamayı bunun üstüne çeker. Bu yüzden 0,24'ü günlük istem sayısıyla çarpmak toplamı olduğundan küçük gösterir.

Rapora göre ortanca istemin enerjisi on iki ayda 33 kat düşmüş; yaklaşık 23 katı model ve yazılım iyileştirmelerinden, 1,4 katı makinelerin daha dolu çalışmasından. Karbon ise 44 kat düşmüş. Rapor fazlasını elektriğin temizleşmesine, bunu da iki nedene birlikte bağlıyor: satın alınan karbonsuz elektrik ve işin hangi merkezlerde çalıştırıldığı. İstem başına verdiği 0,03 gram da satın alınan enerjiye göre sayılmış.

Su da aynı sorunu taşıyor. Rapor istem başına 0,26 mililitre veriyor, beş damla kadar. Pengfei Li ve arkadaşları ise GPT-3'ün 150–300 kelimelik bir cevabı için, yere ve zamana göre 10 ile 50 mililitre hesaplamıştı; ABD ortalaması 16,9. Aradaki 65 katı iki çarpana ayırabiliyoruz (kendi hesabımız). Yaklaşık 17 katı istek başına varsayılan enerjiden geliyor: 4 vat-saate karşı 0,24. Kalan yaklaşık 4 kat, kilovat-saat başına sayılan sudan. Li ve arkadaşları santralde elektrik üretilirken harcanan suyu da katıyor, 16,9 mililitrenin 14,7'si bu; Google yalnızca veri merkezindeki suyu sayıyor. Suyu karşılaştırmak bir nedenle daha da zor: su yerel bir kaynaktır. Bir kilovat-saat her yerde bir kilovat-saattir; bir litre su, kurak bir bölgede başka bir şeydir.

## Birim düşerken toplam yükselebilir

İstem başına enerji 33 kat düştüyse veri merkezleri daha az elektrik mi harcıyor? Toplam, birim enerji ile iş sayısının çarpımıdır; hangisinin daha hızlı değiştiğine bakmak gerekir.

Eric Masanet ve arkadaşlarının Science'ta 2020'de yayımladığı çalışma bu çarpımı dünya için hesapladı. 2010'dan 2018'e veri merkezlerinde çalışan iş yükü sayısı yüzde 550 artmış, yani 6,5 katına çıkmış. Toplam enerji ise yalnızca yüzde 6 artıp 205 teravat-saatte, küresel elektrik tüketiminin yaklaşık yüzde 1'inde kalmış. İkisini bölünce iş başına enerjinin 6,2'de birine indiği çıkıyor. Verimlilik talebe neredeyse yetişmiş, tam yetişemediği için toplam biraz büyümüş.

Bu dönemden "verimlilik talebi hep karşılar" diye bir kural çıkmaz. Çalışmanın yazarlarının da imzasını taşıyan 2024 tarihli ABD raporunda ülkedeki veri merkezleri 2018'de 76, 2023'te 176 teravat-saat harcıyor: beş yılda 2,3 kat. (Bu yalnızca ABD, önceki dünya toplamıydı; iki seri birbirine eklenmez.) Haziran 2026'daki güncelleme önceki yılların tahminlerini biraz aşağı çekiyor, 2024 için 192 teravat-saat veriyor ve artışın nedenini açıkça yazıyor: donanım verimlileşmeyi sürdürdü, hesap talebi daha hızlı büyüdü. Üstelik iki çarpan birbirinden bağımsız olmayabilir. Birim ucuzladıkça eskiden değmeyen işler de yapılmaya başlar ve talep, ucuzlamanın kendisiyle büyür.

Elektrik faturasının bu büyümeyi frenlemesini beklemek de zor, çünkü elektrik bir eğitim koşusunun parasında küçük bir kalem. Ben Cottier ve arkadaşlarının 2024'te yayımladığı, hakemli olmayan çalışma, o güne kadar duyurulmuş en pahalı iki koşu için 40 ve 30 milyon dolar hesaplıyor. Bu, donanımın o koşuya düşen payı ile enerjinin toplamı; 40 milyonluk koşunun kartlarını satın almak yaklaşık 800 milyon dolar tutardı. Böyle bir toplamda enerjinin payı ortalama yüzde 9. Araştırmacıların maaşları ve denemeler de eklenince yüzde 2–6'ya iniyor.

"Bu koşuyu yapmak kime kaça mal oluyor" sorusunun cevabı çiplere ve insanlara gider; "bu koşu dünyaya neye mal oluyor" sorusunun cevabı elektriğe ve şebekeye. Fiyat, çevresel bedelin bir ölçüsü değildir.

## Bir enerji sayısını okumanın disiplini

OpenAI'ın yöneticisi Haziran 2025'te ortalama bir ChatGPT sorgusunun yaklaşık 0,34 vat-saat harcadığını yazdı; sayıyı Google'ın raporu da aktarıyor. Google'ın ortanca istemi 0,24. Google'ın modeli daha mı verimli? İki sayıyı yan yana koymadan önce sorulacaklar:

**Sınır nerede çiziliyor, ilk soru budur.** Yalnızca hızlandırıcı mı, ana işlemci, boşta bekleyen makineler ve veri merkezinin payı da mı? 0,34 için bu söylenmemiş.

**Hangi makinelere ve hangi istemlere bakılmış?** Biri ortalama, öbürü ortanca. Ağır istemler ortalamayı yukarı çektiği için ikisi aynı hizmette bile farklı çıkar.

**Ölçülmüş mü, tahmin mi edilmiş?** Tahminse hangi hız ve hangi güç varsayılmış, ona bak.

**Karbon veriliyorsa hangi şebekeyle ve hangi sayımla?** Bulunduğu yere göre ve satın alınan enerjiye göre bulunan gramlar yan yana konmaz.

İlk iki sorunun cevabı 0,34 için eksik ya da farklı; bu iki sayıdan hangi modelin verimli olduğu çıkmaz. Dört cevap da aynı olsaydı fark sayımdan gelemezdi ve gerçekten modeli, çipi ya da şebekeyi anlatırdı.

### Sırada ne var

Serinin dokuzuncu fazı burada kapanıyor. Ölçümleri okumanın altında, henüz açıkça kurmadığımız bir katman kaldı: vektör, matris, olasılık, entropi, gradyan. Bir sonraki makale ilkiyle başlıyor. Bir kelimenin sayı dizisine çevrilmesi tam olarak hangi matematiksel nesneyi kuruyordu?

## Kaynakça

- Patterson, D., Gonzalez, J., Le, Q., Liang, C., Munguia, L.-M., Rothchild, D., So, D., Texier, M. & Dean, J. (2021). *Carbon Emissions and Large Neural Network Training*. Hakemli bir yerde yayımlandığı doğrulanamadı; okunan sürüm arXiv:2104.10350. [Bağlantı](https://arxiv.org/abs/2104.10350)
- Luccioni, A. S., Viguier, S. & Ligozat, A.-L. (2023). *Estimating the Carbon Footprint of BLOOM, a 176B Parameter Language Model*. Journal of Machine Learning Research 24(253), s. 1–15. [Bağlantı](https://www.jmlr.org/papers/v24/23-0069.html)
- Elsworth, C., Huang, K., Patterson, D., Schneider, I., Sedivy, R., Goodman, S., Townsend, B., Ranganathan, P., Dean, J., Vahdat, A., Gomes, B. & Manyika, J. (2025). *Measuring the environmental impact of delivering AI at Google Scale*. Hakemli bir yerde yayımlanmamış kurumsal teknik rapor; okunan sürüm arXiv:2508.15734. [Bağlantı](https://arxiv.org/abs/2508.15734)
- Zhang, S. ve ark. (2022). *OPT: Open Pre-trained Transformer Language Models*. Okunan sürüm arXiv:2205.01068. [Bağlantı](https://arxiv.org/abs/2205.01068)
- Strubell, E., Ganesh, A. & McCallum, A. (2019). *Energy and Policy Considerations for Deep Learning in NLP*. ACL 2019. [Bağlantı](https://aclanthology.org/P19-1355/)
- Patterson, D., Gonzalez, J., Hölzle, U., Le, Q., Liang, C., Munguia, L.-M., Rothchild, D., So, D. R., Texier, M. & Dean, J. (2022). *The Carbon Footprint of Machine Learning Training Will Plateau, Then Shrink*. IEEE Computer 55(7), s. 18–28. [Bağlantı](https://arxiv.org/abs/2204.05149)
- Luccioni, S., Jernite, Y. & Strubell, E. (2024). *Power Hungry Processing: Watts Driving the Cost of AI Deployment?*. FAccT 2024, s. 85–99. [Bağlantı](https://doi.org/10.1145/3630106.3658542)
- Li, P., Yang, J., Islam, M. A. & Ren, S. (2025). *Making AI Less "Thirsty"*. Communications of the ACM 68(7), s. 54–61; okunan sürüm arXiv:2304.03271. [Bağlantı](https://arxiv.org/abs/2304.03271)
- Masanet, E., Shehabi, A., Lei, N., Smith, S. & Koomey, J. (2020). *Recalibrating global data center energy-use estimates*. Science 367(6481), s. 984–986. [Bağlantı](https://doi.org/10.1126/science.aba3758)
- Shehabi, A. ve ark. (2024). *2024 United States Data Center Energy Usage Report*. Lawrence Berkeley National Laboratory, LBNL-2001637. [Bağlantı](https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf)
- Smith, S. J. ve ark. (2026). *United States Data Center Energy Usage Report: 2025 Update*. Lawrence Berkeley National Laboratory. [Bağlantı](https://www.energy.gov/documents/united-states-data-center-energy-usage-report-2025-update)
- Cottier, B., Rahman, R., Fattorini, L., Maslej, N., Besiroglu, T. & Owen, D. (2024). *The rising costs of training frontier AI models*. Hakemli bir yerde yayımlandığı doğrulanamadı; okunan sürüm arXiv:2405.21015. [Bağlantı](https://arxiv.org/abs/2405.21015)
