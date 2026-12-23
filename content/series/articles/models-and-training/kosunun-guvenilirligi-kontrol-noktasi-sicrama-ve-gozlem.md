---
article_id: article_4e7a5f67-ff81-4cdb-9395-e487916747ff
title: "Koşunun Güvenilirliği: Kontrol Noktası, Sıçrama ve Gözlem"
slug: kosunun-guvenilirligi-kontrol-noktasi-sicrama-ve-gozlem
category: models-and-training
level: advanced
reading_order: 109
summary: "Binlerce kartta haftalarca süren bir eğitim koşusu birkaç saatte bir kesilir. İlerlemenin ne sıklıkta kaydedileceğini, bir arızanın nasıl çabuk fark edileceğini ve görünür bir arıza yokken yükselen kaybın nasıl soruşturulacağını gösterir."
tags:
  - egitim-operasyonu
  - kontrol-noktasi
  - hata-toleransi
  - kayip-sicramasi
  - gozlem
content_hash: sha256:c13a2dc42fc0d079e9a8f47e85af0ace85149e1b89cd105bf08cd32a1868ab41
classification_version: 1
classification_batch: 26
revised_at: "2026-12-24"
revision_note: "Kaydın boyu, yavaş makineyi bulan ölçüm, gradyanın sıçramadan önce uyarması ve verinin sıçramadaki payı düzeltildi; küçük modellerdeki yavaş ıraksama kayıp sıçramasından ayrıldı."
---
## Hızlı adım, uzun koşu

Llama 3'ü eğiten ekip 54 günlük bir kesitte 419 beklenmedik kesinti saydı. Bu, ortalama üç saatte bir düşen bir koşu demek. On altı bin kart birlikte çalışıyor ve her adımın sonunda gradyanlar hepsinden toplanıyor; tek kartın bozulması koşunun tamamını durdurmaya yetiyor. Böyle bir koşu haftalarca nasıl ilerler?

Düştükçe geri dönerek. Dönülen yer bir **kontrol noktasıdır** (checkpoint): ağırlıkların ve koşuyu kaldığı yerden sürdürmek için gereken eniyileyici durumunun diske yazılan kopyası. Bir arızanın kaça mal olacağını, kopyayı ne sıklıkta aldığın ve dönmen gerektiğini ne kadar çabuk anladığın belirler. Görünürde hiçbir şey bozulmamışken eğitim kaybı yukarı fırladığında ise aynı dönüş, sebebi aramaya da yarar.

## Ne sıklıkta kaydedersin

Kayıt alınırken koşu durur, öyleyse sık kaydetmek pahalı. Seyrek kaydedersen de her arıza daha çok iş siler. En iyi aralık bu iki bedelin arasında bir yerde.

Birincisi kaydın bedeli. Her kontrol noktası koşuyu `δ` dakika durduruyorsa ve `T` dakikada bir kaydediyorsan, sürenin `δ/T` kadarı kayda gider. İkincisi arızanın sildiği iş. Arıza gelince son kayda dönersin ve ondan sonra yapılan her şey silinir. Arıza aralığın rastgele bir yerine düştüğü için silinen iş ortalama `T/2` dakikadır. Arızalar ortalama `M` dakikada bir geliyorsa her dakikanın `(T/2)/M`, yani `T/(2M)` kadarı böyle gider. Boşa giden toplam pay:

`f(T) = δ/T + T/(2M)`

Aralığı biraz uzattığını düşün. Kayıt bedelinden kazandığın pay aralık kısayken büyük, aralık uzadıkça küçük; arızanın sildiği işe eklediğin pay ise her uzunlukta aynı. En iyi nokta bu iki etkinin birbirini götürdüğü yer. Orayı yüzdeyle bulabilirsin: aralığı yüzde 1 uzatınca `δ/T` kendi değerinin yüzde 1'i kadar azalır, `T/(2M)` kendi değerinin yüzde 1'i kadar artar. Terimlerden biri büyükse onu küçülten yöne gitmek hâlâ kazandırır. Kazanç ancak ikisi **birbirine eşit** olunca biter. `δ/T = T/(2M)` eşitliğini çözünce:

**T\* = √(2δM)** ve bu aralıkta kaçınılmaz kayıp, yani boşa giden en küçük pay, **f(T\*) = √(2δ/M)**

İkinci formül birincisinden hemen çıkıyor: en iyi noktada iki terim eşit olduğu için toplam, birinin iki katıdır, yani `2δ/T*`. Türevi sıfıra eşitlemek de (`−δ/T² + 1/(2M) = 0`) aynı sonucu verir. John Young bu yaklaşık çözümü 1974'te, uzun süren bilgisayar hesapları için buldu.

Sayı koyalım. 54 gün 77.760 dakika eder; 419 beklenmedik kesintiye bölününce ortalama arıza aralığı **185,6 dakika** çıkar, yani yaklaşık üç saat. Aynı kesitteki 47 planlı duruşu saymadık, çünkü planlı bir duruştan hemen önce kayıt alınabilir ve iş silinmez. Şimdi kaydın koşuyu durdurduğu süreyi değiştirip sonuca bakalım:

| Kaydın durdurduğu süre δ | En iyi aralık T\* | Boşa giden süre |
|---|---|---|
| 10 saniye | 7,9 dakika | %4,2 |
| 2 dakika | 27,2 dakika | %14,7 |
| 10 dakika | 60,9 dakika | %32,8 |

Kaydı on dakikadan on saniyeye indirmek, yani altmış kat ucuzlatmak, boşa giden süreyi yalnız sekiz kat düşürüyor. Nedeni karekök: √60 ≈ 7,7. Yine de asıl kazanç burada, çünkü aralığı ince ince ayarlamak neredeyse hiçbir şey getirmiyor.

![Bir çizgi grafiği. Yatay eksen kayıt aralığı T, 0'dan 120 dakikaya; dikey eksen boşa giden süre, yüzde 0'dan 60'a. Kesikli iki eğri: kaydın bedeli δ bölü T soldan hızla iner, arızanın sildiği iş T bölü 2M sıfırdan düz bir çizgiyle yükselir. Kalın üçüncü eğri ikisinin toplamıdır, U biçimindedir ve dibi yassıdır. Kesikli eğriler 27,2 dakikada kesişir, orada ikisi de yüzde 7,3'tür. Toplamın en küçük noktası aynı aralıkta, yüzde 14,7'dedir. Altta formül: δ bölü T eşittir T bölü 2M, buradan T yıldız eşittir karekök 2δM ve boşa giden pay karekök 2δ bölü M. Kayıt: δ 2 dakika, M 185,6 dakika; eğriler formülden çizildi, ölçüm değildir.](assets/kontrol-noktasi-araligi.svg "Şekil 1 — En iyi aralık, iki bedelin eşitlendiği yer")

Şekil 1 tablonun ikinci satırını çiziyor. Toplamın dibi, iki kesikli eğrinin kesiştiği aralığın tam üstünde duruyor ve yassı: 27 dakika yerine 20 ya da 40 dakikada bir kaydetmek yüzde 14,7'yi ancak 15,4'e ya da 15,8'e çıkarıyor. Aralığı kabaca tutturman yeter. Dibin kendisini aşağı çekmek için ya kaydı ucuzlatırsın ya arızayı seyreltirsin. `δ`'yı yarıya indirmek ile `M`'yi iki katına çıkarmak aynı sonucu verir: yüzde 14,7, yüzde 10,4 olur.

Bu yüzdeleri somutlaştıralım. Aynı 54 günlük kesitte iki dakikalık bir kayıt, sekiz güne yakın bir süreyi hiçbir şey öğrenmeden geçirmek demek; on saniyelik bir kayıt iki buçuk günden azına mal olur. Aradaki beş buçuk gün, on altı bin kartın beş buçuk günüdür.

Hesapta bir kalem eksik: arızanın fark edilip koşunun yeniden yürümesine kadar geçen süre. Buna `R` diyelim. Her arızada bir kez ödendiği için boşa giden paya `R/M` ekler; `T`'ye bağlı olmadığından en iyi aralığı değiştirmez. Toplamı arıza başına söylersen formül akılda kalır bir hâl alır. `√(2δ/M)` payını `M` dakikayla çarpınca `√(2δM)`, yani `T*`'ın kendisi çıkar. Demek ki en iyi aralıkta **her arıza ortalama `T* + R` kadar süreye mal olur**; `T*`'ın yarısı kayıtlara, yarısı silinen işe gider.

Llama 3 raporu, eğitimin genelinde **etkin eğitim süresinin**, yani geçen sürenin işe yarar adımlarla dolu kısmının yüzde 90'ı aştığını yazıyor. Aynı oran 54 günlük kesitte de tutuyorsa 185,6 dakikada bir gelen her arızanın bütçesi en çok 18,6 dakika. Kayıt koşuyu iki dakika durdursaydı her arıza, dönüş daha başlamadan 27,2 dakikaya mal olur ve bütçeyi aşardı. On saniye durdurursa bedel 7,9 dakikaya iner, fark edip dönmeye 10,7 dakika kalır. Bu bölüştürme bizim hesabımız, ama kaydın da tanının da neden kısa tutulduğunu gösteriyor.

Kaydın ne kadar sürdüğü, hacminin bant genişliğine bölümüdür. Kontrol noktası ağırlıkları **ve** eniyileyici durumunu tutar. 106\. makaledeki dökümde 32 bitlik ağırlık kopyası, gradyanın ortalaması ve gradyan karesinin ortalaması parametre başına 12 bayt ediyordu; gradyan her adımda yeniden hesaplandığı için kayda girmez. 405 milyar parametrede bu 4,86 TB eder. Saniyede 2,5 GB taşıyan bir uzak depoya yazmak yarım saati aşar. Llama 3 ekibinin saniyede 2 TB taşıyabilen deposu tam hızla çalışırsa üç saniyeden kısa sürer.

Kaydı ucuzlatmanın öteki yolu onu ikiye bölmek. Ziheng Jiang ve arkadaşlarının NSDI 2024'te sunduğu, on iki binden fazla kartlı bir üretim sistemini (MegaScale) anlatan çalışma kaydı **iki aşamaya** ayırıyor: birinci aşamada her kart kendi durumunu makinenin ana belleğine yazıyor ve eğitime devam ediyor; ikinci aşamada bir arka plan süreci o kopyayı dağıtık dosya sistemine taşıyor. Koşuyu durduran yalnız birinci aşama ve yazarlar onu birkaç saniyeye indirdiklerini bildiriyor. Bu kadar kısalabiliyor, çünkü durum zaten kartlara bölünmüş hâlde. 4,86 TB'ı 16.384 karta eşit bölersen kart başına 0,3 GB düşer; 106\. makaledeki ana bellek hızıyla, saniyede 12,8 GB'la, bunu yazmak saniyenin küçük bir kesridir. Ölçülen birkaç saniyeye verinin yazılacak biçime çevrilmesi de giriyor.

Bedel yine de bütünüyle kaybolmuyor. Makine düşerse belleğindeki kopya da gider. Kopya dosya sistemine varana kadar güvenli kayıt bir öncekidir; arıza o sırada gelirse ona dönersin. Taşıma beş dakika sürüyorsa bu gecikme boşa giden süreye yaklaşık 5 ÷ 185,6, yani 2,7 puan ekler. Taşıması bitmemiş bir kaydın üstüne yenisini almak da işe yaramaz, dolayısıyla aralık taşıma süresinin altına inemez.

Formül iki şeyi varsayıyor. Birincisi `δ`'nın `M`'nin yanında küçük olması. Tablonun üçüncü satırı bu sınırı zorluyor. John Daly'nin 2006'daki daha ayrıntılı modeliyle hesaplayınca on dakikalık kayıtta en iyi aralık 61 yerine 54 dakika çıkıyor, ama 61 dakikayla yetinmek toplam süreyi yalnız binde 2 uzatıyor. Yani formülün önerdiği aralık burada bile işe yarar; boşa giden payı ise yaklaşık say, ayrıntılı model yüzde 32,8 yerine 29 dolayını veriyor.

İkincisi arızaların birbirinden bağımsız ve rastgele gelmesi. Kesintileri hep aynı makine çıkarıyorsa daha sık kaydetmek yalnız silinen işi azaltır; makine koşuyu kesmeyi sürdürür ve her kesintide `R` yeniden ödenir. Çare o makineyi bulup çıkarmak. Meta'nın araştırma kümelerini inceleyen Apostolos Kokolis ve arkadaşları, sürekli arıza çıkaran makineleri ayıklamanın 512 ve daha çok kart kullanan işlerde arıza oranını yüzde 14'ten 4'e indirdiğini bildiriyor.

## Ne kadar sürede fark edersin

Kayıt ucuzlayınca en büyük kalem `R` olur. On dakikalık bir dönüş boşa giden süreye 5,4 puan ekler; on saniyelik kaydın bütün payı ise 4,2. On iki bin kartta koşan bir işte bir kartın bozulduğunu kimse elle görmez, ve iş durmadan da bozulabilir.

MegaScale'de duran makineyi **kalp atışı** iletileri ele veriyor: her makine düzenli aralıklarla durumunu bildiriyor, ileti gelmezse koşuyu yöneten süreç koşuyu askıya alıp tanı sınamalarını başlatıyor. Sınamalar kasten hafif tutulmuş: kartlar arası bant ölçümü, komşu makinelerle bir hepsi-indirge denemesi. Uzun bir tanı `R`'yi büyütür, fazla kabası da sağlam makineyi eler. Sorunlu makineler dışlanıyor, yerlerine sağlıklıları geliyor ve koşu son kontrol noktasından devam ediyor. Bildirilen süreler: arızayı bulup tanı sınamalarını çalıştırmak ortalama **on dakikadan az**, kesinti öncesindeki ilerlemeyi yakalamak **on beş dakika içinde**. Yakalama, silinen işin yeniden yapılmasıdır; bundan kayıtların da on beş dakikadan seyrek alınmadığını çıkarabiliriz. Sonuçta etkin eğitim süresi burada da yüzde 90'ın üstünde kalıyor.

Fakat her bozulma bir durma değil. Fark edilmesi en zor olan **geride kalan** (straggler): çalışmaya devam eden ama ötekilerden yavaş bir makine. Gradyanlar adımın sonunda bütün kartlardan toplandığı için kimse en yavaş kart bitmeden ilerleyemez. Bu yüzden adım süresine bakmak suçluyu göstermez. Dört kart hesabını 2,0 · 2,0 · 2,0 · 2,2 saniyede bitiriyorsa dördünün de adımı 2,2 saniye sürer; ilk üçü 0,2 saniyeyi bekleyerek geçirir. Yavaş olanı ancak her kartın beklemeye geçmeden önce **kendi hesabına** harcadığı süre ele verir.

MegaScale ekibi bu süreyi çipin kendi zamanlayıcılarıyla kart kart ölçüp bütün kümeyi tek bir ısı haritasına çiziyor. Belirli makinelerin aynı ileri hesabı ötekilerden yaklaşık **yüzde 10 daha yavaş** yaptığı böyle bulunmuş. O makineler çıkarılınca kullanım oranı, yani çipin tepe hızının işe yarayan payı, yaklaşık yüzde 0,7 iyileşmiş. Dört kartlık örneğe bakıp yüzde 10'a yakın bir kazanç bekleyebilirdin; ama buradaki yüzde 10 adımın bütününde değil, yalnız ileri hesapta ölçülmüş ve çalışma iki sayı arasındaki farkı açıklamıyor. Küçük bir payın götürdüğü süre de uzun koşuda birikir. Yavaşlayan makine hiçbir hata günlüğüne düşmediği için uzun süre fark edilmeyebilir: yüzde 1'lik bir yavaşlama 54 gün görülmezse 13 saat eder.

![Dört sütunlu, üç satırlık bir tablo ve altında bir kutu. Sütunlar: nasıl anlaşılır, neyi yakalar, ne kadar sürede, sonra ne olur. Kalp atışı kesilir: duran makineyi yakalar, koşu durur ve sınama başlar. Tanı sınaması: bozuk kart ya da bağı yakalar, makine değişir ve son kayda dönülür; ikisi birlikte ortalama 10 dakikadan az sürer. Vurgulu üçüncü satır, kart başına hesap süresi: yavaş makineyi yakalar, bakılmazsa hiç görünmez, makine çıkarılır. Kutu ölçüm sıklığını verir: adım başına kayıp, gradyanın büyüklüğü, öğrenme oranı ve kart başına hesap süresi; saniyede genel sağlık, ağ ayarları ve kopan bağlar; milisaniyede ağ tıkanıklığı ve aktarımın fiziksel sınırı. En altta, ilk üç adım göstergesinin bizim eklememiz olduğu yazılıdır.](assets/gozlemin-uc-katmani.svg "Şekil 2 — Ne ölçülür, ne yakalar, ne kadar sürede")

Neyi ne sıklıkta ölçeceğin de aradığın arızaya bağlı; Şekil 2'nin alt kutusu bunu özetliyor. Adım başına bakılanlar koşunun matematiğine ait: kayıp, gradyanın büyüklüğü (gradyan normu) ve öğrenme oranı. Bu üçünü biz ekledik, çalışmanın izleme sınıflamasında yer almıyorlar; kart başına hesap süresi de adım adım toplanıyor. Saniye başına bakılanlar makinenin sağlığına ait: genel durum, ağın doğru ayarlanıp ayarlanmadığı, kopan bağlar. Milisaniye çözünürlüğünde bakılanlar ağa ait: tıkanıklık ve aktarımın fiziksel sınıra dayanıp dayanmadığı.

Ağın milisaniye istemesinin nedeni, trafiğin kısa patlamalarla gelmesi. Bir bağ her saniyenin 50 milisaniyesinde tam dolu, kalanında boşsa saniyelik ortalama yüzde 5 gösterir; sıkışma görünmez. Ölçüm, aradığın olaydan daha sık yapılmalı. Olay da ölçtüğün katmanda geçmeli: bir gösterge hangi katmandan geliyorsa o katmanın arızasını yakalar, kayıp eğrisine bakarak bozuk bir ağ arayüzü bulunamaz.

Aynı çalışmanın anlattığı bir ağ arızası bunu gösteriyor. Bir ağ arayüzü düşüp birkaç saniye içinde geri kalkıyor. O aralıkta yoldaki bütün paketler kayboluyor ve kartların birbirine veri yollamasını sağlayan yazılım, varsayılan bekleme süresi dolduğu için arayüz geri gelmeden işi hatayla bitiriyor. Çalışmanın iki dersi var: bekleme süresini açıkça büyütmek ve kök neden olan ağ kartı, kablo ve anahtar arasındaki zayıf bağı donanım düzeyinde denetlemek.

## Kayıp sıçradığında

Aylarca düzgün inen bir eğitim kaybı eğrisi, görünürde hiçbir arıza yokken birkaç adım içinde yukarı kopabilir. Buna **kayıp sıçraması** (loss spike) deniyor. Dönecek bir kontrol noktan var, ama bu kez neyin bozulduğunu bilmiyorsun.

En açık kayıt PaLM çalışmasında. Aakanksha Chowdhery ve arkadaşları en büyük modelin eğitiminde kaybın **yaklaşık yirmi kez** sıçradığını bildiriyor. Üstelik gradyan kırpma açıkken: kırpma gradyanın boyuna tavan koyduğu için böyle bir taşmayı önlemesi beklenirdi. Aralıklar düzensiz, bazıları eğitimin geç bir noktasında, ve aynı düzenle eğitilen **küçük modellerde hiç görülmüyor**.

Ekip, sıçramanın başladığı noktadan yaklaşık yüz adım önceki kontrol noktasına dönüp sıçramadan önce ve sıçrama sırasında görülen 200–500 veri yığınını **atlayarak** devam etmiş. Kayıp aynı noktada bir daha sıçramamış.

Buradan "demek ki veri bozuktu" sonucu çıkar gibi görünüyor, ama çıkmıyor, çünkü ekip bunu sınamış. Aynı veri yığınlarını alıp **daha eski, farklı bir kontrol noktasından** başlayarak eğitmişler; sıçrama olmamış. Veri aynıydı, modelin geldiği yer farklıydı.

![İki satırlı, iki sütunlu bir tablo. Sütunlar koşunun başladığı kayıt: sıçramadan önceki kayıt ve daha eski bir kayıt. Satırlar veri: aynı yığınlar ve atlanmış yığınlar. Sıçramadan önceki kayıt ile aynı yığınlar: sıçrama var. Daha eski kayıt ile aynı yığınlar, vurgulu: sıçrama yok, veri tek başına yetmiyor. Sıçramadan önceki kayıt ile atlanmış yığınlar: aynı noktada sıçrama yok, modelin durumu tek başına yetmiyor. Dördüncü hücre, daha eski kayıt ile atlanmış yığınlar: bildirilmemiş. Altta: sıçrama, belirli yığınlar belirli bir parametre durumuyla buluşunca çıkıyor. Kayıt: deneyler PaLM ekibinindir; sol üst hücre ayrı bir deney değil, eğitimin bit düzeyinde yinelenebilmesinden çıkar.](assets/sicramanin-tanisi.svg "Şekil 3 — Veriyi ya da başlangıç kaydını değiştirmek")

Şekil 3 sonuçları yan yana koyuyor. Aynı kayıttan başlayıp yığınları değiştirince sıçrama gelmiyor; öyleyse modelin durumu tek başına yetmiyor. Aynı yığınları başka bir kayıttan geçirince de gelmiyor; öyleyse veri tek başına yetmiyor. Geriye ikisinin **bileşimi** kalıyor: belirli veri yığınları, belirli bir parametre durumu. Daha eski kayıt yalnız ağırlıkları değiştirmez, eniyileyicinin biriktirdiği ortalamalar ve adıma bağlı öğrenme oranı da başkadır. Bunlardan hangisinin belirleyici olduğu ayrı ayrı sınanmamış.

Bu karşılaştırmanın bir önkoşulu var ve kolayca gözden kaçıyor: aynı kayıttan aynı veriyle başlayan koşu her seferinde aynı sonucu vermeli. PaLM'de hangi adımda hangi yığının görüleceği baştan belli ve eğitim herhangi bir kontrol noktasından bit düzeyinde aynı biçimde yinelenebiliyor. 102\. makalede aynı kod ve aynı veriyle yeniden çalıştırmayı bir sonucu denetlemenin yolu olarak görmüştük; burada aynı özellik bir tanı aracı. Veri sırası belli olmasa neyi atlayacağını bilemezdin. Aynı kayıt ve aynı veriyle sıçrama yinelenmeseydi de şüphe donanıma dönerdi: Llama 3'ün 419 kesintisinden 6'sının nedeni, hiçbir hata bildirilmeden bozulan veriler.

Aynı yığın neden bir durumda taşırıp ötekinde taşırmasın? Igor Molybog ve arkadaşları 546 milyar parametreli bir modelde benzer sıçramalar görüp bir açıklama öneriyor. 95\. makaledeki Adam, her parametrenin adımını o parametrede son zamanlarda görülen gradyanların tipik büyüklüğüne böler. Kimi katmanların gradyanı uzun süre çok küçük kalırsa bölen de küçülür ve o katmanı birden zorlayan bir yığın orantısız bir adım attırır. Bizim hesabımızla, gradyanı uzun süre 0,001 dolayında kalmış bir parametreye birden 1 gelirse Adam'ın yaygın katsayılarıyla adım, öğrenme oranının 3,2 katı olur. Parametre 1 büyüklüğünde gradyanlara alışık olsaydı aynı gradyanın adıma katkısı öğrenme oranının onda birinde kalırdı. Kırpma bunu durdurmayabilir, çünkü gradyanın bütününe bakar, tek bir katmanın böleninin küçüldüğünü görmez.

Bileşim fikri veriyi aklamıyor. OLMo 2 ekibi sıçrama anlarındaki yığınlarda uzun, yinelenen dizilere sık rastlamış; bunları ayıklayınca sıçramalar ortalamada seyrelmiş. Ama aynı dizi büyük modeli sıçratırken küçüğünü sıçratmayabiliyor, veri yeniden karıştırılınca da etkisini yitirebiliyor. Sıçrama anındaki yığınların içine bakmak bu yüzden gerekli, ama orada yinelenen bir dizi bulman tek başına sebebi göstermez.

Kayıp gözünün önünde sıçradığında ne yapacağın için, yayımlanmış kayıtlardan şöyle bir sıra çıkıyor:

1. **Önce bekle.** 546 milyar parametreli koşuda sıçramaların çoğu on adım dolayında kendiliğinden inmiş. PaLM'in ortalama hızıyla on adım dört dakikadan kısa; yüz adım geri dönmek ise 36 dakikalık hesabı yeniden yapmak demek (hesap bizim).
2. **İnmiyorsa geri dön ve atla.** Sıçramadan önceki kayda dönüp o yığınları geç. Kaydı seçerken gradyanın büyüklüğüne bak: OLMo 2'de gradyandaki büyük sıçramalar çoğu kez kayıptakinden önce gelmiş, GLM-130B'de de çöküş, gradyandaki sıçramayı genellikle birkaç adım geriden izlemiş. Bu kadarı sıçramayı önlemeye çoğu zaman yetmez, ama bozulmanın nerede başladığını söyler.
3. **Yeni noktalarda yineleniyorsa öğrenme oranını düşür.** Susan Zhang ve arkadaşlarının OPT raporunda kayıp ıraksadığında öğrenme oranı düşürülüp daha eski bir kontrol noktasından yeniden başlanmış. Aynı raporun sık anılan "iki ayda en az otuz beş elle yeniden başlatma" sayısı donanım arızalarına ait, ıraksamalara değil.
4. **Yine sürüyorsa sorun modelin tasarımındadır** ve çaresi çoğu zaman bir sonraki koşuya kalır.

Dördüncü basamağa götüren belirti sıçrama olmayabilir. Kayıp binlerce adıma yayılarak bozulur ve geri dönmezse buna yavaş ıraksama denir; orada atlanacak bir yığın yoktur. Mitchell Wortsman ve arkadaşları ICLR 2024'te sundukları çalışmada bunu küçük modellerde öğrenme oranını yükselterek üretti. Buldukları nedenlerden biri dikkat skorlarının büyümesi: skorlar büyüdükçe softmax neredeyse bütün ağırlığı tek bir token'a verir. Sorgu ve anahtarları normalleştirmek skorları sınırlıyor ve ıraksamayı önlüyor. Yazarlar kayıp sıçramalarını incelemediklerini açıkça belirtiyor; bu neden sıçramalar için gösterilmiş sayılmaz.

Büyük ölçek sıçramayı kaçınılmaz da kılmıyor. Llama 3 ekibi 405 milyar parametreli koşuda az sıçrama gördüğünü ve ıraksama için müdahale etmediğini yazıyor. Kimi K2 ekibi 2025'te, dikkat skorlarını sınırlayan bir ekle, bir trilyon parametreli bir modeli 15,5 trilyon token boyunca hiç sıçrama görmeden eğittiğini bildirdi. Yine de Aralık 2026 itibarıyla yayımlanan kayıtlarda, hangi yığının hangi durumda sıçratacağını önceden söyleyen bir göstergeye rastlamadık.

Bir düzeltme bir açıklama değildir. Öğrenme oranını düşürüp eski bir kayıttan başladın ve sıçrama bir daha gelmedi diyelim. İki şeyi birden değiştirdin; hangisinin işe yaradığını da sıçramanın nereden geldiğini de bilmiyorsun. Sebebi görmek için tek bir şeyi değiştirip gerisini aynı tutan ayrı bir koşu gerekir. PaLM ekibi yığınları atlayarak koşusunu sürdürdü, "veri bozuktu" açıklamasını ise o ayrı koşularla eledi. Sıçramaları baştan önleyecek ilkeli bir yöntemi, en büyük modeli eğitmenin maliyeti yüzünden belirleyemediğini de yazıyor.

## Kaynakça

- Grattafiori, A. ve ark. (2024). *The Llama 3 Herd of Models*. Meta AI teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2407.21783)
- Young, J. W. (1974). *A First Order Approximation to the Optimum Checkpoint Interval*. Communications of the ACM, 17(9), s. 530–531. [Bağlantı](https://doi.org/10.1145/361147.361115)
- Jiang, Z., Lin, H., Zhong, Y., Huang, Q., Chen, Y., Zhang, Z., Peng, Y., Li, X., Xie, C., Nong, S. ve ark. (2024). *MegaScale: Scaling Large Language Model Training to More Than 10,000 GPUs*. NSDI 2024. [Bağlantı](https://www.usenix.org/conference/nsdi24/presentation/jiang-ziheng)
- Daly, J. T. (2006). *A Higher Order Estimate of the Optimum Checkpoint Interval for Restart Dumps*. Future Generation Computer Systems, 22(3), s. 303–312. [Bağlantı](https://doi.org/10.1016/j.future.2004.11.016)
- Kokolis, A., Kuchnik, M., Hoffman, J. ve ark. (2025). *Revisiting Reliability in Large-Scale Machine Learning Research Clusters*. HPCA 2025. [Bağlantı](https://arxiv.org/abs/2410.21680)
- Chowdhery, A., Narang, S., Devlin, J. ve ark. (2023). *PaLM: Scaling Language Modeling with Pathways*. Journal of Machine Learning Research, 24(240), 1–113. [Bağlantı](https://www.jmlr.org/papers/v24/22-1144.html)
- Molybog, I., Albert, P., Chen, M. ve ark. (2023). *A Theory on Adam Instability in Large-Scale Machine Learning*. Hakemli olmayan çalışma (arXiv:2304.09871). [Bağlantı](https://arxiv.org/abs/2304.09871)
- Team OLMo, Walsh, P., Soldaini, L., Groeneveld, D., Lo, K. ve ark. (2025). *2 OLMo 2 Furious*. Teknik rapor (arXiv:2501.00656). [Bağlantı](https://arxiv.org/abs/2501.00656)
- Zeng, A., Liu, X., Du, Z. ve ark. (2023). *GLM-130B: An Open Bilingual Pre-trained Model*. ICLR 2023. [Bağlantı](https://arxiv.org/abs/2210.02414)
- Zhang, S. ve ark. (2022). *OPT: Open Pre-trained Transformer Language Models*. Meta AI teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2205.01068)
- Wortsman, M., Liu, P. J., Xiao, L., Everett, K., Alemi, A., Adlam, B., Co-Reyes, J. D., Gur, I., Kumar, A., Novak, R., Pennington, J., Sohl-Dickstein, J., Xu, K., Lee, J., Gilmer, J. & Kornblith, S. (2024). *Small-Scale Proxies for Large-Scale Transformer Training Instabilities*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/d848cb2c84f0bba7f1f73cf232734c40-Abstract-Conference.html)
- Kimi Team (2025). *Kimi K2: Open Agentic Intelligence*. Teknik rapor (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2507.20534)
