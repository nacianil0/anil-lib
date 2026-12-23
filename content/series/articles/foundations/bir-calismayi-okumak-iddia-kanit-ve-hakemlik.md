---
article_id: article_c3e7f280-95ab-4d61-8f34-71b0a5e9d4c2
title: "Bir Çalışmayı Okumak: İddia, Kanıt ve Hakemlik"
slug: bir-calismayi-okumak-iddia-kanit-ve-hakemlik
category: foundations
level: advanced
reading_order: 98
summary: "Bir bildirinin özeti ile tabloları her zaman aynı şeyi söylemez. Bir iddiayı hangi ölçümün taşıdığı, o ölçümün nereye kadar geçerli olduğu ve hakemlikten geçmiş olmanın buna ne kadar güvence verdiği nasıl anlaşılır?"
tags:
  - arastirma-pratigi
  - hakemlik
  - iddia-kanit
  - taban-cizgisi
  - on-baski
content_hash: sha256:8597b33cbd7c44b3d0219a495ae55c1a6f39e24c98075ecf8ba7df99c4c01f58
classification_version: 1
classification_batch: 23
revised_at: "2026-12-24"
revision_note: "LSTM'in sonraki mimarileri geçtiği iddiası ölçüldüğü yere daraltıldı. Seçicilik arttıkça öbür komitenin reddinin neden yükseldiği ve ablasyonun neyi göstermediği düzeltildi."
---
## Şimdiye kadar hep başkası okudu

Bir bildirinin girişinde şu yazıyor: tablo verisinin bazı özellikleri, iki model ailesi arasındaki başarı farkını **kısmen** açıklıyor. Aynı bildirinin sonuç bölümünde fark bu özelliklerle **açıklanıyor**. Ölçümler aynı; yalnız bir sözcük düşmüş. Bildiriyi sana aktaran kişi ikinci cümleyi seçtiyse, bir sınır olduğundan haberin olmaz.

Bu seride de bildirileri şimdiye kadar başkası okuyup sana aktardı. O sözcüğü kendin aramak için şunları bilmen gerekir: **bir çalışmanın iddiası tam olarak nerede yazılıdır, o iddiayı hangi kanıt taşır ve ikisi arasındaki bağ koptuğunda bunu nasıl fark ederiz?**

## Bir bildirinin iskeleti

Bir bildirinin her bölümü farklı bir yük taşır. **Özet** (abstract) iddiaları söyler; hiçbirinin kanıtını taşımaz. **Giriş** (introduction) problemi ve katkı listesini kurar; buradaki cümleler çoğunlukla gövdedeki bir bölüme işaret eder ve o işaretin karşılığı olup olmadığı denetlenebilir. **Yöntem** (method) ne yapıldığını anlatır. **Deneyler** (experiments) ölçülen sayıları verir. **Ablasyon** (ablation), yani bir bileşeni çıkarıp aynı ölçümü tekrarlamak, kazancın kaynağını arar. **Sınırlar** (limitations) bölümü yazarın kendi kapsam beyanıdır. **Ekler** (appendix) ve yayımlanan kod ana metne sığmayanı tutar: denenen ayar aralıkları, veri kümelerinin listesi, ispatlar.

Bu iş bölümü okuma sırasını da belirler. Özet neyi arayacağını söyler, tablolar ve şekiller aradığını bulacağın yerdir. Yöntemi ise yalnız güveneceğin iddia için ayrıntısıyla okursun.

Bölümlerin **eksikliği** de bilgidir. Ablasyon yoksa kazancın hangi bileşenden geldiği bilinmiyordur. Sınırlar bölümü yoksa kapsamı okur kendisi çıkarır. Taban çizgisine, yani yeni yöntemin karşılaştırıldığı rakibe, ne kadar ayar yapıldığı yazmıyorsa karşılaştırmanın adil olup olmadığı denetlenemez. Ama "yazmamışlar" demeden önce eklere ve koda da bak; ayrıntı yöntemde, eklerde ve yayımlanan kodda yoksa gerçekten eksiktir.

## İddia özette, kanıt tablodadır

Özeti bir sonuç listesi gibi okumak kolay bir hatadır. Özet bir **iddia listesi**dir ve her iddianın gövdede bir karşılığı olması gerekir. Bu yüzden özetteki her cümleyi ayrı bir iddia olarak yaz, sonra gövdede o iddiayı taşıyan tabloyu ya da şekli bul.

Gábor Melis, Chris Dyer ve Phil Blunsom'un ICLR 2018'de sunduğu çalışmanın özetinden bir cümle alalım: doğru düzenlileştirilmiş standart LSTM'ler daha yeni modelleri geçiyor. LSTM, 5\. makaledeki yinelemeli ağın, neyi tutup neyi sileceğine karar veren kapılarla donatılmış türüdür. Gövdeye bakınca "daha yeni modeller"in iki tane olduğu görülüyor: RHN ve NAS, ikisi de yinelemeli ağ. Üç metin kümesinde ölçülmüşler. İlk ikisinde model sözcük tahmin ediyor ve ölçü perplexity; üçüncüsünde karakter tahmin ediyor ve ölçü karakter başına bit. Hepsinde düşük olan iyi.

| Küme | LSTM | RHN | NAS | Daha önce yayımlanmış RHN |
|---|---|---|---|---|
| Penn Treebank (sözcük) | 58,3 | 62,2 | 59,7 | 65,4 |
| Wikitext-2 (sözcük) | 65,9 | 75,6 | 69,8 | verilmemiş |
| Enwik8 (karakter) | 1,30 | 1,30 | 1,33 | 1,27 |

LSTM, RHN ve NAS sütunları yazarların üç mimariyi aynı otomatik ayarlayıcıdan geçirerek aldığı sonuçlar. İlk iki satır özetteki cümleyi taşıyor. Üçüncüsü taşımıyor: LSTM burada RHN ile aynı yerde, daha önce yayımlanmış RHN ise önde. 7\. makaledeki Transformer da hiçbir satırda yok. Kanıtın taşıdığı cümle şu boyda: üç yinelemeli mimari arasında ve sözcük düzeyindeki iki kümede LSTM önde.

Sonra tersinden git: tabloda olup özette geçmeyen ne var? Bu özet Enwik8 için yalnız güçlü bir taban çizgisi verdiğini söylüyor. LSTM'in orada geçildiğini tablo gösteriyor.

Karşılığı bulunmayan bir cümle yanlış demek değildir; **kanıt yükü henüz ödenmemiştir**. Yazar onu önceki çalışmalara, sezgisine ya da ileride ölçülecek bir şeye dayandırmış olabilir. Senin işin cümleyi hangi güvenle taşıyacağını bilmek: ölçülmüş bir sonuç ile ölçülmemiş bir yorum aynı ağırlıkta aktarılmaz. Karşılığı bulunan cümle de kendiliğinden doğru olmaz. Eşleşme gerekli ama yeterli değil; kanıtın kendisi ya da dayandığı veri yanlış olabilir.

Kanıtı yerinde duran iddialar da eşit güçte değildir. Girişteki örneği, Léo Grinsztajn, Edouard Oyallon ve Gaël Varoquaux'nun 97\. makalede kullandığımız çalışmasını açalım. Çalışma, birçok karar ağacının cevabını birleştiren ağaç topluluklarının orta boy tablo verisinde sinir ağlarını geçtiğini ölçüyor, sonra bunun nedenini arıyor.

![Beş iddialık bir tablo. İncelenen çalışma, Grinsztajn ve arkadaşlarının tablo verisi karşılaştırması. Sütunlar: iddia ve bildirideki yeri, kanıt ve kapsamı, kanıtın türü. Birincisi, ağaç toplulukları önde: özet ve bölüm 4; 45 küme, eşit arama bütçesi, sınıflandırma ve regresyon; doğrudan ölçüm. Sonraki üçünün kapsamı yalnız sayısal öznitelikli sınıflandırma, türü kontrollü bozma. Ağlar düzgün çözümlere eğilimli: bölüm 5.2, hedefi yumuşatma deneyi. Boş öznitelikler MLP türü ağları daha çok vuruyor: bölüm 5.3, öznitelik atma ve ekleme deneyi. Tablo verisinde yön önemli: bölüm 5.4, rastgele döndürme deneyi. Vurgulu beşinci satır, farkı bu üç özellik açıklıyor: bölüm 1 kısmen diyor, bölüm 6 çekincesiz; her birinin etkisi ölçülmüş, toplam payları ölçülmemiş; çıkarım. Alttaki kutu: kanıtın taşıdığı cümle, bu üç özellik farkı kısmen açıklıyor.](assets/iddia-kanit-haritasi.svg "Şekil 1 — Hangi cümleyi hangi bölüm taşıyor")

**Doğrudan ölçümde** tablo iddianın kendisini sayar: "ağaçlar önde" için iki ailenin puanları yan yana konur. **Kontrollü bozmada** tek bir şey değiştirilir ve sonucun oynayıp oynamadığına bakılır. Veri rastgele döndürülünce sıralama tersine dönüyorsa, verinin yönü bu farkta rol oynuyordur; bu yüzden kontrollü bozma neden hakkında konuşabilir. **Çıkarımda** ise ölçümlerin hepsi doğru olsa bile cümleye akıl yürütmeyle geçilir ve o geçişin ayrıca sorgulanması gerekir.

Şekil 1'in son satırı bir çıkarım. Üç özelliğin her birinin farkı oynattığı ölçüldü; üçünün birlikte farkın ne kadarını ürettiği ölçülmedi. Girişteki "kısmen" bu boşluğu söylüyor. Deneyler o cümleyi taşıyor, sonuç bölümündeki çekincesiz cümleyi taşımıyor.

Kapsam da bildirinin bütününe değil, tek tek iddialara aittir. "Kim önde" karşılaştırması sınıflandırmayı da regresyonu da, renk ya da şehir gibi kategorik öznitelikleri olan kümeleri de içeriyor. "Neden" deneyleri ise yalnız sayısal öznitelikli, orta boy sınıflandırma kümelerinde yapılmış ve yazarlar bunu açıkça yazıyor. İkinci grubun bulgusunu bir regresyon işine taşırsan, kanıtın bittiği yeri geçmiş olursun.

Tek bir özet yan yana iki farklı güçte cümle de taşıyabilir. 96\. makaledeki rastgele etiket deneyinin özeti, derin ağların rastgele etiketleri kolayca ezberlediğini söylüyor ve kanıtı doğrudan tabloda: eğitim hatası sıfır. Bir önceki cümle ise çok daha büyük: geleneksel yaklaşımlar bu ağların neden genellediğini açıklamıyor. Bunun kanıtı bir **çıkarım zinciri**. Aynı ağ testte gerçek etiketle yüzde 85,75, rastgele etiketle yüzde 9,78 doğruluk alıyor. Ağın kapasitesini ölçen bir sayı iki durumda da aynı kalıyor. Öyleyse o sayı, genelleyen ağı ezberleyenden ayırt edemez. Zincir sağlam, ama açık bir halkası var: daha dar kurulmuş bir ölçü ikisini ayırabilir mi? Tablodan okunan sayının böyle bir halkası yoktur.

## Hakemlik ne ölçüyor

"Hakemli bir mecrada yayımlandı" cümlesini seri boyunca bir güven işareti olarak kullandık. Bu işaret ne kadar bilgi taşıyor?

Büyük bir yapay zekâ konferansında bir bildiriyi birkaç hakem okuyup puanlar, bir alan sorumlusu bunlardan bir öneri çıkarır, kararı program başkanları bağlar. Kabul edilenlerin çoğu poster olur. Küçük bir bölümü öne çıkarılır (spotlight), daha da küçüğü kürsüde sunulur (oral): NeurIPS 2021'de 2.334 kabulün 260'ı öne çıkan, 55'i sözlü sunumdu.

NeurIPS bu sürecin tutarlılığını iki kez ölçtü. 2014'te program başkanları Corinna Cortes ve Neil Lawrence hakem havuzunu rastgele ikiye ayırdı ve gönderilerin yüzde 10'unu iki komiteye birden verdi. 2021'de incelemede kalan 8.765 bildirinin 882'si iki komiteye gitti ve komitelere bundan söz edilmedi. Burada kullandığımız iki rapor da hakemlikten geçmedi.

![İki tablo. Üstteki, aynı bildirileri iki komiteye veren NeurIPS deneylerini karşılaştırır. Çift değerlendirilen bildiri: 2014'te 166, 2021'de 882. Kararda anlaşmazlık: yüzde 25,9 ve yüzde 23,0. Anlaşmazlıkta kuraya göre iyileşme: yüzde 31 ve yüzde 35. Vurgulu satır, bir komitenin kabul ettiklerinden öbürünün reddettiği: yüzde 49,5 ve yüzde 50,6. Alttaki tablo 2021'de eşik değişseydi ne olacağını dört satırda verir; sütunlar kabul oranı, öbür komitenin reddi, kura çeken komitenin reddi ve iyileşme. Yalnız sözlü ve öne çıkanlar: 3,1; 88,8; 96,9; 8. Sınırdaki posterler de reddedilse: 16,0; 63,2; 84,0; 25. Gerçek eşik, vurgulu: 22,7; 50,6; 77,3; 35. Sınırdaki retler de kabul edilse: 34,4; 42,7; 65,6; 35. Altta kaynak notu: kura sütunu, yüz eksi kabul oranıdır.](assets/hakemligin-tutarliligi.svg "Şekil 2 — Aynı bildiriler, iki komite")

Bir komitenin kabul ettiği bildirilerin yaklaşık **yarısını** öbür komite reddetti: 2014'te yüzde 49,5, 2021'de yüzde 50,6. 2014'ün oranı 43 ve 44 kabule dayanıyor; bu kadar az örnekle gerçek değer yüzde 38 ile 62 arasında herhangi bir yerde olabilir. İki sayının yakınlığı bu yüzden sürecin aynı kaldığını kanıtlamaz, yalnız değiştiğine dair kanıt bulunmadığını gösterir.

"Yarı"nın ne kadar kötü olduğunu anlamak için bir kıyas noktası gerekiyor. Raporun taban çizgisi, aynı oranda bildiriyi kurayla kabul eden bir komite. 2021'de çift değerlendirilen bildirilerin yüzde 22,7'si kabul edildi; kura çeken bir komite, öbürünün kabul ettiklerinin yüzde 77,3'ünü reddederdi. Ölçülen yüzde 50,6 bunun yaklaşık üçte bir altında: 1 − 50,6 ÷ 77,3 ≈ yüzde 35. Şekildeki "iyileşme" sütunu bu kıyastır.

Daha seçici olmak sonucu düzeltmiyor. Sınırdaki retler de kabul edilip oran yüzde 34,4'e çıksaydı, öbür komite kabul edilenlerin yüzde 42,7'sini reddederdi. Gerçek eşikte bu 50,6; sınırdaki posterler de reddedilip oran yüzde 16'ya inseydi 63,2 olurdu. Bunun için hakemlerin daha kararsız olması gerekmiyor. Yüksek puanlara çıkıldıkça bildiriler hızla seyrekleşir; bu yüzden eşik yükseldikçe kabul edilenlerin daha büyük bölümü sınırın hemen üstünde kalır ve aynı büyüklükte bir puan oynaması daha çoğunu düşürür. Kuranın reddi de birlikte yükseldiği için iyileşmeye ayrıca bak: kabul oranı yüzde 22,7'den yüzde 16'ya inince 35'ten 25'e düşüyor, oran yükselince ise 35'te kalıyor.

Yalnız sözlü ve öne çıkan sunumlar kabul edilseydi öbür komite yüzde 88,8'ini reddeder, iyileşme yüzde 8'e inerdi. Bu satırda eşikle birlikte kararın türü de değişiyor: hangi çalışmanın geniş bir kitleyi ilgilendireceği de tartılıyor ve bu, bir bildiriye puan vermekten daha öznel bir iş.

Buraya kadarki sayılar **tutarlılığı** ölçüyor: iki komite aynı karara varıyor mu? İyi olanı seçiyorlar mı sorusu **isabettir** ve ayrı bir ölçüm ister. Yalnız kaynakça uzunluğuna bakarak seçen iki komite hep anlaşır, ama iyi bildirileri seçmiş olmaz. Cortes ve Lawrence isabet için hakem puanlarını bildirilerin sonradan aldığı atıfla karşılaştırdı; atfın kusurlu bir ölçü olduğunu kendileri de yazıyor. Kabul edilenlerde puanın atıfla ilişkisi yok denecek kadar azdı. Korelasyon, yani iki sayının birlikte oynama derecesi, 0,05 çıktı (0 ilişki yok, 1 tam birlikte demek). Reddedilenlerde 0,22 ile zayıf bir ilişki vardı. Vardıkları sonuç, sürecin **kötü bildirileri elemekte iyi, iyi bildirileri seçmekte zayıf** olduğu. Hakemlik kaba bir eleme sağlıyor; kabul edilenleri değerlerine göre sıralamıyor.

Hakemin ne gördüğü de kararı etkiliyor. Andrew Tomkins, Min Zhang ve William Heavlin'in PNAS'ta 2017'de yayımladığı çalışma, kabul oranı yüzde 15,6 olan bir konferansta her gönderiyi aynı anda iki tek-kör (single-blind) ve iki çift-kör (double-blind) hakeme verdi. Tek-körde hakem yazarları görür, çift-körde görmez. Adı gören hakemler tanınmış yazarların ve kurumların bildirilerini daha sık kabule önerdi. NeurIPS adları gizlediği için bu sonuç Şekil 2'ye taşınmaz.

İki çalışma çelişen sonuçlar bildirdiğinde hangisinin hakemli mecrada yayımlandığına bakmak bu yüzden yetmez. Bakılacak yer kurulum: aynı ölçüyü mü kullanıyorlar, aynı kapsamda mı ölçüyorlar, taban çizgilerine aynı ayarı mı vermişler? 97\. makaledeki üç tablo çalışması birbirini yalanlıyor gibi görünüyordu; aslında farklı kümelere bakıyorlardı.

## Kanıtın tarafgirliği: ayar bütçesi

Yeni bir yöntem öneren ekip, kendi yönteminin ayarlarını haftalarca arar; karşılaştırdığı taban çizgisini ise önceki makalede bildirilen ayarlarla çalıştırmakla yetinebilir. O zaman puan farkında yöntemin payı ile ayarın payı karışır ve tablo hangisinin ne kadar olduğunu göstermez.

LSTM örneği bunun ne kadar büyük olabildiğini gösteriyor. Penn Treebank'te yayımlanmış sayılara bakan biri 2014'ün LSTM'ini 78,4'te, 2016'nın RHN'ini 65,4'te görüyordu: yeni yöntem 13,0 puan önde. 2016'nın daha iyi düzenlileştirilmiş bir LSTM'i 69,0'a inmişti; ona göre de fark 3,6. Mimariler aynı kurulumda aynı otomatik ayarlayıcıdan geçince LSTM 58,3'e, RHN 62,2'ye indi ve eski yöntem 3,9 puan öne geçti.

LSTM'in 78,4'ten 58,3'e inişi yalnız ayardan gelmiyor: 2014'ten sonra yeni düzenlileştirme teknikleri bulundu ve 69,0'a inen LSTM bunlardan zaten yararlanıyordu. O LSTM'e göre bile kazanç 10,7 puan, RHN'inki ise 3,2. Yazarların daha olası bulduğu açıklama, RHN'in yayımlanmış sayısının baştan daha çok ayarlanmış olması. Yayımlanan her sayının arkasında farklı miktarda ayar bulunduğu için, yayımlanmış farktan sabit bir "ayar payı" düşüp yöntemin payını bulamazsın; yöntemleri aynı koşulda yeniden ölçmek gerekir. O da son söz değildir: yazarlar, kendi kurulumlarının LSTM'i kayırmış olmasını dışlayamadıklarını yazıyor.

![Üç bloklu bir liste. Başlık: taban çizgisine de aynı ayar verilince. Birinci blok dil modelleme, Penn Treebank perplexity değeri, düşük olan iyi: 2016'nın yayımlanmış sayılarıyla LSTM 69,0, RHN 65,4 ve yeni yöntem önde; aynı ayarlayıcıyla LSTM 58,3, RHN 62,2 ve eski yöntem önde. İkinci blok metrik öğrenme: bildirilere göre yeni yöntemler on yıl öncekileri iki kattan fazla geçiyor; aynı ağ ve aynı ayar yordamıyla 2006 ile 2019 yöntemleri yaklaşık aynı yerde. Üçüncü blok kelime vektörleri, ilişki testi, yüksek olan iyi: ayarlı skip-gram 0,623, ayarsız sayım 0,540; aynı ayarlar sayıma da verilince 0,688. İstisna: MSR analoji kümesinde skip-gram önde kalıyor. Alttaki kutu: puan farkında yöntemin payı ile ayarın payı karışır; tablo hangisinin ne kadar olduğunu göstermez.](assets/ayar-butcesi-asimetrisi.svg "Şekil 3 — Aynı karşılaştırma, eşit bütçeyle")

Kevin Musgrave, Serge Belongie ve Ser-Nam Lim'in ECCV 2020'de sunduğu çalışma, benzer görüntüleri embedding uzayında yakın, farklıları uzak tutmayı öğreten metrik öğrenmede aynı denetimi yaptı. Son dört yılın bildirileri, on yıl öncesinin yöntemlerini çoğu kez iki kattan fazla geçtiklerini yazıyordu. Aynı ağ, aynı embedding boyu ve test kümesine bakmadan yapılan aynı ayar aramasıyla 2006'nın yöntemleri ile 2019'unkiler yaklaşık aynı yere düştü. Eski yöntemlerin düşük sayılarının bir bölümü kusurlu bir uygulamadan geliyor görünüyordu; sonraki bildirilerin çoğu bu sayıları yeniden ölçmeden aktarmıştı.

Şekil 3'ün üçüncü bloğu sana tanıdık. 91\. makalede Omer Levy, Yoav Goldberg ve Ido Dagan'ın Transactions of the ACL'de 2015'te yayımladığı karşılaştırmanın sonucunu görmüştük: kelime vektörlerindeki kazançların büyük bölümü algoritmadan değil, tasarım ve hiperparametre seçimlerinden geliyordu. Kelimelerin ne kadar ilişkili olduğunu soran bir testte ayarlı skip-gram 0,623, ayarsız sayım yöntemi 0,540 alıyordu; aynı ayarlar sayım yöntemine de verilince o 0,688'e çıktı. Analojide ise sonuç kümeye göre değişti: her yöntem kendi en iyi ayarındayken Google'ın kümesinde fark neredeyse kapandı, MSR kümesinde skip-gram 0,535'e karşı 0,645 ile önde kaldı. O zaman bunu embedding'lerin matematiği hakkında bir bilgi olarak okumuştuk; burada bir **okuma dersi** olarak duruyor. Ayarı eşitlemek her üstünlüğü silmez, hangisinin ayardan bağımsız olduğunu gösterir.

97\. makaledeki taban çizgisi kuralı okurken de geçerli: bir tablodaki fark, taban çizgisinin ne kadar ciddiye alındığı bilinmeden okunamaz. Makalede aranacak cümle "her iki yöntem için de aynı arama bütçesi kullanıldı" türündendir. Neyin eşitlendiğini de sor. Aynı sayıda deneme, koşusu pahalı olan yönteme daha çok hesap harcatır; aynı hesap süresi ise ona daha az deneme bırakır. Biri sağlanınca öbürü sağlanmış olmaz.

## Dört yaygın kopma biçimi

Ayar bütçesi, iddia ile kanıt arasındaki bağın koptuğu tek yer değil. Zachary Lipton ve Jacob Steinhardt'ın ACM Queue'da 2019'da yayımladığı inceleme alanda tekrarlanan dört deseni adlandırıyor. Her biri bir okuma denetimine çevrilebiliyor.

**Açıklama ile varsayımın karışması (explanation, speculation).** Bir çalışma bir olguyu ölçer, sonra neden olduğuna dair bir hikâye anlatır. İkisi aynı cümlede geçtiğinde okur ikisini birden ölçülmüş sanır. Denetim: hikâyenin kendisini sınayan bir deney var mı?

**Kazancın kaynağının gösterilmemesi.** Yeni bir mimari önerilir, puan yükselir; ama yükselişin mimariden mi yoksa aynı anda değişen ayarlardan mı geldiği ölçülmez. Denetim: yükselişi ürettiği söylenen parça tek başına sınanmış mı? Parçayı çıkarıp yeniden ölçmek, yani ablasyon, bunun bilinen yolu. Taban çizgisinin az ayarlandığını ise ablasyon göstermez; orada gereken, aynı ayarı ona da vermektir.

**Süsleme matematiği (mathiness).** Sonucun kurulmasında rol oynamayan gösterişli bir biçimselleştirme ya da teknik ile teknik olmayan kavramların aynı sembollerle karıştırılması. Denetim: teorem hangi iddiayı taşıyor, varsayımı deneyin koşulunda sağlanıyor mu? 95\. makaledeki Adam'ı öneren bildiride bir yakınsama teoremi vardı, ama dışbükey, yani çanak biçimli kayıplar içindi. Sinir ağının kaybı öyle değildir; yöntemin oradaki başarısını deneyler taşıyordu.

**Dilin kötüye kullanımı (misuse of language).** Gündelik çağrışımı olan sözcüklerin teknik terim olarak seçilmesi ya da yerleşik bir terime yeni bir anlam yüklenmesi. Denetim: terimi ölçülen işin adıyla değiştir; iddia hâlâ aynı büyüklükte mi? "Model okuduğunu anlıyor" yerine "model şu soru kümesinde doğru parçayı işaretliyor" yazınca küçülür.

Yazarlar kendi bildirilerinden de örnek veriyor; liste bir suçlama değil, öz-denetim çağrısı. Desenlerin alan büyüdükçe arttığını düşünüyor, ama bunun bir varsayım olduğunu da yazıyorlar.

Bir kopma biçimi daha var ve tek bir bildiriye bakarak hiç görülmez. İşe yaramayan 20 fikrin denendiğini ve her birinin rastlantıyla işe yarar görünme olasılığının yüzde 5 olduğunu düşün. Denemeler birbirinden bağımsızsa en az birinin işe yarar görünme olasılığı 1 − 0,95²⁰ ≈ yüzde 64 (hesap bizim). Yalnız o biri yayımlanırsa okur öbür 19'u bilmez. John Ioannidis'in PLoS Medicine'de 2005'te savunduğu düşünce buna dayanıyor: aynı soruyu kovalayan ekipler ve denenen çözümlemeler arttıkça, sınanan hipotez baştan daha az makul oldukça, tek bir bulgunun doğru olma olasılığı düşer. **Bir sonucun tek başına ne kadar ikna edici olduğu, kaç şeyin denendiği bilinmeden okunamaz.**

## Aynı çalışmanın iki sürümü

Bir çalışmanın ön baskısı (preprint), yani hakemlikten önce herkese açılan metni, hakemlikten geçmiş sürümüyle **aynı belge olmayabilir**. Şekil 1'deki çalışmanın ön baskısı, başlığında ağaçların "tablo verisinde" önde kaldığını söylüyor. Hakemli sürümün başlığına "tipik" (typical) sözcüğü girmiş: iddia daralmış. Kanıt da büyümüş; sayısal sınıflandırma karşılaştırması 15 yerine 16 kümeyle yapılmış.

Farkı görmek için ön baskının sürüm geçmişine, sonra konferansın ya da derginin kendi sayfasına bak: başlık, özet ve ana tablo aynı mı? İkinci adımı atlama. Şekil 1'deki çalışmanın arXiv sayfasında Aralık 2026 itibarıyla tek sürüm var ve hakemli başlık orada yok. Bir sonucu aktarırken hangi sürümü okuduğunu yaz, çünkü öbür sürüm başka bir iddia taşıyor olabilir.

Hakemli sürüm de son söz değildir. Adam'ı öneren çalışma ICLR 2015'te hakemlikten geçti; yakınsama teoreminin ispatındaki hata üç yıl sonra, yine ICLR'da yayımlanan başka bir çalışmayla gösterildi. Teorem bildirinin gövdesinde, ispatı ekindeydi. İddiayı kanıtıyla eşleyen okur bir boşluk bulmazdı, çünkü yanlış olan kanıtın kendisiydi. Yöntem ise bu üç yıl boyunca yaygın biçimde kullanıldı ve işe yaradı. Burada iki ayrı iddia var: Adam'ın işe yaradığını deneyler ve kullanım gösterir, teoremin doğruluğunu ancak ispatın denetlenmesi. Hakemlik bir okuma turudur: dikkatli, ama sonlu.

## Okumanın disiplini

Bu makalenin çıktısı bir kontrol listesi değil, bir sıra. İlkinden sonraki her soru, daha önce bulduğun bir cevaba dayanıyor.

**Bu, hangi sürüm?** Ön baskı mı, hakemli sürüm mü. İddianın metni buna bağlı olduğu için önce gelir.

**İddia nerede ve kaç tane?** Özetteki cümleleri ayır, çünkü her biri ayrı bir kanıt ister.

**Her iddiayı hangi tablo taşıyor?** İddialar ayrılmadan aranacak şey belli olmaz. Bulduğun kanıtın türünü de yaz: doğrudan ölçüm, kontrollü bozma ya da çıkarım.

**Ölçülen sayı mı, türetilen sayı mı?** Kanıt diye bulduğun sayılara sorulur, çünkü bir bildirideki her sayı ölçüm değildir: bazıları başka sayılardan hesaplanmış oranlar, bazıları veriye oturtulmuş kestirimlerdir. 9\. makaledeki ölçek yasası eğrileri bunun görünür bir örneğiydi: ölçülen şey birkaç yüz nokta, çizilen şey içinden geçirilmiş bir regresyondu.

**Kapsam cümlesi nerede?** Hangi veri, hangi ölçek, hangi ölçüt. Kapsamı kanıt belirler, bu yüzden kanıttan sonra sorulur. Bildiride yazmıyorsa sonucu aktarırken sen yazarsın: "şu kümelerde ölçüldü".

**Taban çizgisine ne kadar bütçe verilmiş?** Bu soru yalnız iddia bir karşılaştırmaysa gerekir. Ayar bütçeleri eşit değilse farkın yöntemden geldiği söylenemez.

Bu sıranın çalışmadığı bir yer de var: kanıtın kendisi yayımlanmamışsa sorular boşa döner. Kapalı bir modelin raporunda eğitim verisi, ayar bütçesi ve değerlendirme protokolü verilmiyorsa, yalnız raporu okuyarak iddia ile kanıt arasındaki bağı kurmak ilkece mümkün değildir. 20\. makaledeki açıklık eksenlerinden hangisinin kapalı olduğu, hangi iddiaların denetlenemeyeceğini de söyler.

## Kaynakça

- Melis, G., Dyer, C. & Blunsom, P. (2018). *On the State of the Art of Evaluation in Neural Language Models*. ICLR 2018. [Bağlantı](https://openreview.net/forum?id=ByJHuTgA-)
- Grinsztajn, L., Oyallon, E. & Varoquaux, G. (2022). *Why do tree-based models still outperform deep learning on typical tabular data?* NeurIPS 2022, Datasets and Benchmarks Track (ön baskı, "typical" sözcüğü olmadan: arXiv:2207.08815). [Bağlantı](https://openreview.net/forum?id=Fp7__phQszn)
- Zhang, C., Bengio, S., Hardt, M., Recht, B. & Vinyals, O. (2017). *Understanding deep learning requires rethinking generalization*. ICLR 2017. [Bağlantı](https://openreview.net/forum?id=Sy8gdB9xx)
- Cortes, C. & Lawrence, N. D. (2021). *Inconsistency in Conference Peer Review: Revisiting the 2014 NeurIPS Experiment*. Hakemli olmayan çalışma (arXiv:2109.09774). [Bağlantı](https://arxiv.org/abs/2109.09774)
- Beygelzimer, A., Dauphin, Y. N., Liang, P. & Wortman Vaughan, J. (2023). *Has the Machine Learning Review Process Become More Arbitrary as the Field Has Grown? The NeurIPS 2021 Consistency Experiment*. NeurIPS 2021 program başkanlarının raporu; hakemlikten geçmemiştir (arXiv:2306.03262). [Bağlantı](https://arxiv.org/abs/2306.03262)
- Tomkins, A., Zhang, M. & Heavlin, W. D. (2017). *Reviewer bias in single- versus double-blind peer review*. Proceedings of the National Academy of Sciences 114(48), 12708–12713. [Bağlantı](https://doi.org/10.1073/pnas.1707323114)
- Musgrave, K., Belongie, S. & Lim, S.-N. (2020). *A Metric Learning Reality Check*. ECCV 2020. [Bağlantı](https://arxiv.org/abs/2003.08505)
- Levy, O., Goldberg, Y. & Dagan, I. (2015). *Improving Distributional Similarity with Lessons Learned from Word Embeddings*. Transactions of the ACL 3, 211–225. [Bağlantı](https://aclanthology.org/Q15-1016/)
- Lipton, Z. C. & Steinhardt, J. (2019). *Troubling Trends in Machine Learning Scholarship*. ACM Queue 17(1), 45–77 (hakemli değil, editoryal inceleme). [Bağlantı](https://doi.org/10.1145/3317287.3328534)
- Ioannidis, J. P. A. (2005). *Why Most Published Research Findings Are False*. PLoS Medicine 2(8), e124. [Bağlantı](https://doi.org/10.1371/journal.pmed.0020124)
- Reddi, S. J., Kale, S. & Kumar, S. (2018). *On the Convergence of Adam and Beyond*. ICLR 2018. [Bağlantı](https://openreview.net/forum?id=ryQu7f-RZ)
