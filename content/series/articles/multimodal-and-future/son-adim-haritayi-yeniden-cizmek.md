---
article_id: article_6dc26760-97db-40ea-843a-7ab16e3d4cdf
title: "Son Adım: Haritayı Yeniden Çizmek"
slug: son-adim-haritayi-yeniden-cizmek
category: multimodal-and-future
level: advanced
reading_order: 118
summary: "Okuduğun sayılar birkaç yılda eskir. Yeni bir iddiayla ya da geri dönüşü zor bir kararla karşılaştığında hangi soruyu önce sorarsın, hangi cevap işi orada bitirir? Serinin son yazısı bu soruların sırasını kuruyor ve iki örnekte işletiyor."
tags:
  - sentez
  - okuma-yordami
  - arastirmaci-ve-muhendis
  - geri-alma-maliyeti
  - hatirlama-pratigi
content_hash: sha256:705601c7f3689ea3db01b132cf2928a8d76b531e9ddfc61eb0f18bda5beaa071
classification_version: 1
classification_batch: 28
revised_at: "2026-12-24"
revision_note: "GPT-4 örneğinde aptallaştı okumasını durduran şey puanın şansa inmesi değil, hep aynı cevabın gelmesi. Denetimi olmayan karar, geri alınabilse de büyütülmez. Karmaşık malzeme deneylerle sınanmış."
---
## Haritalar eskir

Görev ufku, bir modelin yarı yarıya başarabildiği işlerin bir uzmana aldığı süreydi. 40\. makaledeki ölçümde bu ufuk 207 günde bir ikiye katlanıyordu, yüzde 95 aralık 166–240 gündü. Aynı ekip Kasım 2026'da, daha yeni modeller ve daha zor görevlerle 110 gün buldu; bu kez aralık yaklaşık 63–150 gündü (aydan güne çevirme bizim). İki aralık örtüşmüyor.

İlk ölçüm yanlış değildi. Aralık, 2019–2025 eğiliminin ne kadar iyi kestirildiğini söylüyordu; eğilimin aynı hızla süreceğini söylemiyordu. "Bu aralık neyi kapsıyor?" diye soran biri 207'yi de 110'u da yerinde kullanır. Sayılar eskir; bir şeyin neden öyle olduğu ve onu sınayan sorular daha uzun yaşar. Haritayı yeniden çizmek, eskiyen sayının yerine yenisini aynı sorulardan geçirerek koymaktır.

Bu soruların bir sırası var, çünkü cevaplar birbirine bağlı. Bir sorunun cevabı okumayı bitirebiliyor, sıradaki işi ya da elde kalan sonucun adını değiştirebiliyor. Soruların bu biçimde dizilmiş hâline **yordam** diyeceğiz. İki kolu var: bazen bir iddiayla karşılaşırsın ve onu kullanıp kullanmayacağını seçersin, bazen bir karar verirsin.

![İki sütunlu akış şeması, on iki soru. Solda bir iddia okurken: ölçülmüş mü, türetilmiş mi; türetilmişse varsayımını yaz. Hangi koşulda; yazılı değilse dur. Kıyas adil mi, bilmeyen ne alır; kazanana fazla ayar verildiyse dur. Fark gürültüden büyük mü; değilse ölçemedik de, dur. Ölçülen şey bir vekil mi; vekilse ölçülenin adıyla an. Kim yeniden elde etti; denenmediyse tek sonuç say, tutmadıysa bekle. Sonunda koşuluyla kullan. Sağda bir sistem kurarken: birim ne; arayüz neye izin veriyor. Ortak kutuda dönebilir miyim, fark edebilir miyim; ikisi de varsa dene, yalnız dönüş varsa küçük tut, yalnız denetim varsa önce denetle, ikisi de yoksa yapma. Hangi güvenilirlik çıtası. Sonra dene ve ölç. En altta, bir sorun çıkıp kapandıysa: düzeltme mi, açıklama mı; nedenini ayrı sına.](assets/iki-kollu-yordam.svg "Şekil 1 — Bazı cevaplar okumayı bitirir, bazıları sıradaki işi değiştirir")

## Bir iddia okurken

Temmuz 2023'te yayımlanan bir ölçüm "GPT-4 üç ayda aptallaştı" diye okundu. Önce iddiayı ve onu taşıyan sayıyı yan yana yaz. İddia modelin genel yeteneği hakkında. Sayı ise tek bir sınavdan. Sınavın sonradan genişletilen, 115\. makalede gördüğümüz hâlinde modeller yarısı asal, yarısı bileşik (asal olmayan) bin sayıyı ayırıyor; doğruluk Mart sürümünde yüzde 84,0, Haziran sürümünde 51,1. Aradaki mesafeyi Şekil 1'in sol kolundaki altı soru tartıyor.

**Ölçülmüş mü, türetilmiş mi?** Ölçülmüş sayının yanında kaç soru ya da kaç koşu olduğu yazar. Türetilmiş sayı bir bölmeden, bir formülden ya da veriye oturtulmuş bir eğriden gelir ve iki şey taşır: girdilerinin gürültüsünü ve onları birleştiren varsayımı. Yanındaki aralık genellikle yalnız birincisini gösterir; 207 günde olan buydu. Bu yüzden türetilmiş sayıda önce varsayımı bulup yanına yazarsın. Asal sayı sınavındaki iki sayı ölçülmüş: bin soru soruldu, doğru cevaplar sayıldı.

**Hangi koşulda?** Hangi sürüm, hangi sorular, hangi istem? Bunlar yazılmamışsa burada durursun: eksik olanı söyler, sayıyı kıyasa sokmazsın. Burada yazılmış ve ilk ipucu da orada. İki sürüme aynı istem verilmişti: adım adım düşün, sonra cevapla. Mart sürümü ortalama 638 karakterle hesabını yazdı. Haziran sürümü dört karakterle yalnız cevabı verdi. İstem aynıydı, yapılan iş aynı değildi. Adım adım düşünme istenmeden yapılan ölçümde Mart 59,6, Haziran 51,0 aldı; fark 33 puandan 9 puana iniyor (çıkarmalar bizim).

**Neye göre?** Burada iki şeye bakarsın. İlki rakibin hangi ayarla koştuğu. Fazladan ayar denemesi kazanan tarafa verilmişse kazancın ne kadarının yöntemden geldiği bilinemez ve okuma durur. Kaybeden tarafa verilmişse sonuç zayıflamaz, güçlenir: 99\. makaledeki evrensel Transformer yirmi beş ayar denemesiyle bile taban çizgisine yetişememişti. Asal sayı sınavında iki sürüme aynı sorular aynı istemle soruldu, hiçbirine fazladan ayar verilmedi; kıyas bu yönden adil. Hesabı yazmayı bırakmak da modelin kendi davranışı, yani düşüşün bir parçası.

İkincisi, hiçbir şey bilmeyen birinin bu sınavdan ne alacağı. Yarısı asal olan kümede her sayıya "bileşik" diyen biri 500 ÷ 1.000 = yüzde 50 alır. Bu taban sınavın bileşimine bağlı. Aynı ölçümün ilk sürümünde küme yalnız asal sayılardan oluşuyordu; orada hep "bileşik" diyen 0, hep "asal" diyen 100 alırdı. Düşüş de 97,6'dan 2,4'e, yani 95 puan görünüyordu. Bileşik sayılar eklenince 33 puana indi. Modeller aynıydı, sınav değişti.

**Fark gürültüden büyük mü?** Doğruluk yüzde 50 dolayındayken n soruluk bir sınavda tek bir puanın yüzde 95 aralığı kabaca ±1 ÷ √n'dir: 100 soruda ±10 puan, 1.000 soruda ±3. İki puanın farkı daha da oynaktır, çünkü iki tarafın gürültüsünü birden taşır; burada yaklaşık ±4 puan (hesap bizim, iki sürümün cevapları eşleştirilmeden). 33 puan bunun çok üstünde, yani düşüş gerçek ve okuma sürüyor.

Okumayı bitiren bir örnek de görelim. 500 soruluk bir sınavda A modeli 71,2, B modeli 70,8 almış. Fark iki soru, aynı hesapla belirsizlik ±5,6 puan. Burada durursun, çünkü açıklanacak bir fark yok; neyi ölçtüğünü ya da kimin yeniden elde ettiğini sormak boşuna. Söylenecek söz "ikisi eşit" de olamaz. Doğrusu "ölçemedik"tir. Aynı soruları gören iki modeli soru soru eşleştirmek (101\. makale) ya da daha çok soru sormak okumayı yeniden açabilir.

**Ölçülen şey bir vekil mi?** Merak ettiğin, modelin asal sayıyı tanıyıp tanımadığı. Ölçtüğün, cevabının doğru çıkma oranı. Merak ettiğinin yerine ölçtüğün şey bir vekil (13\. makale), ve ikisi ayrılabilir. Ayrılıp ayrılmadığını şu soruyla ararsın: bu puanı, aranan beceri olmadan almanın bir yolu var mı? Soruları eğitim verisinde görmüş olmak bir yol, hep aynı cevabı vermek başka bir yol.

51,1, hep "bileşik" diyenin alacağı 50'nin hemen üstünde. Bu, modelin asal sayıları unuttuğunu gösterir mi? Puan tek başına göstermez, çünkü unutup yazı tura atan da 50 alır, bildiği hâlde hep aynı cevabı veren de. İkisini ayıran, cevapların dağılımı. Yazı tura atan, sayıların yarısına "asal" derdi. Haziran sürümü bin sayının 987'sine "bileşik" dedi (şekildeki iki hücrenin toplamı 98,7; kaynağın metnindeki 99,7 bir toplama hatası). Böyle davranan bir modelin puanı, konuyu bilse de bilmese de 50 dolayında kalır. O yüzden bu puan bilgi hakkında bir şey söylemiyor.

Vekil ayrıldığında sonucu ölçülenin adıyla söylersin: "Bu sınavda ve bu istemle doğruluk düştü, çünkü model aynı adın altında davranış değiştirdi: hesap yazmayı bırakıp neredeyse hep aynı cevabı verdi. Bilgi kaybı bu ölçümle gösterilmedi." Yazarlar da düşüşün bir bölümünü modelin adım adım düşünme isteğine artık uymamasına bağlıyor.

**Kim yeniden elde etti?** Üç cevabı var. Başkası başka bir düzenekte elde etmişse kullanırsın. Kimse denememişse tek bir sonuç olarak anarsın. Deneyen olmuş ve tutmamışsa iki sonucu birlikte yazar, aralarındaki koşul farkını bulana kadar üstüne karar kurmazsın. Örneğimiz ilk ve son cevabı birlikte veriyor. Arvind Narayanan ile Sayash Kapoor, ilk sürümde eksik olan 500 bileşik sayıyı modellere kendileri sordu ve hakemli olmayan bir yazıda yayımladı. Haziran sürümünün "bileşik" alışkanlığı yeniden çıktı. Mart sürümü ise onların denemesinde neredeyse hep "asal" diyordu; ilk ekibin sonradan yayımladığı tabloda bileşiklerin yüzde 70'ini doğru tanıyor (35,2 ÷ 50). Haziran'daki davranışa güvenebilirsin. Mart'ın ne kadar iyi olduğu, bu fark açıklanana kadar açık.

## Bir sistem kurarken

Bir karar düşün: müşteri postalarına yanıt yazan bir araç taslak mı bıraksın, yanıtı kendisi mi göndersin? Örnek kurmaca, sorular seriden.

**Birim ne, sınır nerede?** Posta başına model ücreti çok küçük görünür. Oysa ödediğin, doğru yanıt almış müşteri başına toplam bedeldir ve taslağı okuyan çalışanın dakikaları ile yanlış yanıtın düzeltilmesini de içerir. Birim yanlışsa, doğru yapılmış bir hesap seni yanlış yeri iyileştirmeye götürür. 108\. makalede bir dil modelinin tek bir katmanındaki işlemlerin yüzde 0,2'si sürenin yüzde 39'unu yiyordu; işlem sayan biri o yüzde 39'u hiç görmezdi.

**Arayüz neye izin veriyor?** İstediğin şey, modele verdiğin eylemlerle yapılabilir mi? İstemediğin şey yapılabiliyor mu? Cevap için deney gerekmez, tanımı okumak yeter. 111\. makaledeki robotun hareket aralığı 256 kutuya bölünmüştü; model ne kadar iyi olursa olsun bir kutudan ince bir hareket yapamazdı. Kısıt senin için de çalışır: araca gönderme eylemi verilmezse yanlış yanıtı kendi başına gönderemez.

**Yanlış çıkarsa dönebilir miyim? Yanlış çıktığını fark edebilir miyim?** Bu iki soru birlikte sorulur. Geri alabilmek tek başına yetmez, çünkü yanlışı görmezsen geri döneceğin an hiç gelmez. Fark edebilmek de tek başına yetmez; gönderilmiş bir postanın yanlış olduğunu bilmek onu geri getirmez.

| | Yanlışı fark edebiliyorsun | Fark edemiyorsun |
|---|---|---|
| **Geri alabiliyorsun** | Dene, ölç, gerekirse dön | Küçük tut; denetimi kurmadan büyütme |
| **Geri alamıyorsun** | Önce denetle, sonra yap | Yapma; denetimi kur ya da kararı geri alınabilir parçalara böl |

Bir çalışanın okuduğu taslak sol üstte: kötüyse silinir. Kimsenin okumadığı otomatik gönderim sağ altta. İkisinin arasında geçilebilecek basamaklar var; örneğin araç yalnız çalışanın onayladığı yanıtları gönderir ve karar sol alta taşınır.

Denetimin var olması, işini yaptığını göstermez. 113\. makaledeki robotik laboratuvar ürünlerini kendisi, hızla denetliyordu. Yazarlar ölçümleri sonradan elle yeniden çözümleyince, başarı diye bildirilen 40 üründen dördünde ne yapıldığına karar veremedi. Denetimine bilerek bozuk birkaç yanıt ver; hepsine "uygun" diyorsa elinde bir denetim yok.

**Hangi güvenilirlik çıtası?** Yüzde 90 başarı kulağa iyi geliyor. Ama aracı on kez kullanan birinin hiç hata görmeme olasılığı 0,9¹⁰ ≈ yüzde 35 (hesap bizim, denemeler birbirinden bağımsız sayılarak). Kendisi gönderen araçta ölçmen gereken bu: 47\. makaledeki gibi, denemelerin hepsinin tutması. Yanlışları güvenle ayıklayan bir denetimin varsa hesap tersine döner: aynı postaya on yanıt ürettirirsin, birinin tutması yeter ve bunun olasılığı aynı varsayımla neredeyse 1'dir. Yani çıtayı önceki sorunun cevabı belirliyor.

**Düzeltme mi, açıklama mı?** Bu soru, sistem yanlış yapıp sen sorunu giderdikten sonra gelir. 109\. makalede eğitim kaybı bir anda fırlayınca PaLM ekibi eski bir kayda döndü, o sıradaki verileri atladı ve kayıp aynı yerde bir daha fırlamadı. Demek veri bozuktu? Aynı verileri modelin daha eski bir hâline verdiler, sıçrama olmadı. Düzeltme işe yaramıştı, akla ilk gelen açıklama yanlıştı. İstemini değiştirdiğinde yanlış yanıtlar kesildiyse nedenini öğrenmiş sayılmazsın; aynı sorun başka bir postada dönebilir. O yanıtları sınama kümene ekle ki dönerse göresin.

## Sıra neden bu

Soruların çoğu, kendinden öncekinin cevabına ihtiyaç duyuyor. Sayının türü önce gelir, çünkü hangi koşulları arayacağını o belirler: ölçülmüş sayıda sürüme, sorulara ve isteme bakarsın, türetilmiş sayıda bunlara girdiler ve varsayım eklenir. Koşul kıyastan önce gelir, çünkü iki sayının hangi sorularla ve hangi istemle alındığını bilmeden kıyasın adil olup olmadığını soramazsın. Kıyas gürültüden önce gelir, çünkü haksız bir rakibe karşı bulunan farkın büyüklüğü bir şey anlatmaz. Gürültü vekilden önce gelir, çünkü var olduğu gösterilmemiş bir farkın neyi ölçtüğü sorulamaz.

Yeniden elde etme sonda, çünkü ilk beş soru bildirinin içinden cevaplanır, bu ise dışarıdan kanıt ister. İçeriden görünmeyen bir hatayı, örneğin sınama verisinin eğitime sızmasını, çoğu zaman ancak başkasının denemesi ortaya çıkarır. Bir soruya takılan iddia da çöpe gitmez. Gürültüye takılan daha çok soruyla, haksız kıyasa takılan eşit ayarla yeniden ölçülür.

Sağ kolda birim başta, çünkü işin sınırını o çizer: yanıtı okuyan çalışan bu sınırın içindeyse araca gönderme eylemi vermen gerekmeyebilir. Arayüz hangi eylemlerin var olduğunu, dolayısıyla hangilerinin geri alınamayacağını söyler. Dönüş ve denetim çıtayı seçer.

98\. makaledeki sıra bir bildirinin tamamı içindi; hangi sürümü okuduğunu, kaç iddia olduğunu ve her birini hangi tablonun taşıdığını sorarak başlıyordu. Buradaki, elinde tek bir sayı ve onu taşıyan tek bir iddia kaldığında başlar. Bu sıranın en iyisi olduğunu ölçen bir çalışma bilmiyoruz. Dayanağı, soruların çoğu arasındaki bu bağımlılık.

## Bundan sonra ne okumalı

Seri bir okuma listesiyle bitmiyor, çünkü liste de eskir. Onun yerine, eline geçen çalışmanın ne tür bir iş yaptığını sor; okurken önce neye bakacağını bu belirler.

- **Ölçüm aracı kuran çalışma.** 96\. makaledeki rastgele etiket testi, bir ağın ne kadar ezberleyebildiğini ölçülebilir kılmıştı. Aracın gerçekten o şeyi ölçüp ölçmediğine bak.
- **Açıklamaları ayıran çalışma.** PaLM ekibinin aynı veriyi başka bir kayıttan geçirmesi böyleydi: "veri bozuktu" açıklaması sıçrama bekliyordu, sıçrama olmadı. Açıklamaların o deneyde gerçekten farklı sonuç beklediğini denetle.
- **Çelişen ölçümlerin koşulunu ayıran çalışma.** 14\. makalede model çöküşü, sentetik veri gerçeğin yerine geçtiğinde görülüyor, onun yanına eklendiğinde görülmüyordu. İki tarafın aynı düzende ölçülüp ölçülmediğine bak.
- **Başkasının sonucunu yeniden sınayan çalışma.** Narayanan ile Kapoor'un yaptığı buydu. Neyi aynı tuttuklarını, neyi değiştirdiklerini ara.

Bir sistemi anlatan belgede ise neyin yazılmadığını ara. Teknik rapor eğitim bütçesini anlatıp veri karışımını yazmıyorsa, hangi sınavın o model için hâlâ geçerli olduğunu ondan öğrenemezsin; sorular eğitimde görülmüş olabilir.

Okumakla yetinmek istemediğinde küçük bir şeyi yeniden kur. 103–105\. makalelerde bir dil modelini elle kurarken yaptığımız buydu. Bir yöntemi yazarın koduna bakmadan yazmaya çalışmak, tarifin nerede eksik kaldığını ve senin neyi anlamadığını aynı anda gösterir.

## Öğrendiğini nasıl tutarsın

Son okuduğun yazıyı kapat ve ne anlattığını üç cümleyle yaz. Sonra aç, eksik kalanı bul. Birkaç gün sonra bir daha dene.

Bunun neden yeniden okumaktan iyi olduğunu Henry Roediger ile Jeffrey Karpicke 2006'da ölçtü. 180 öğrenci üç gruba ayrıldı ve kısa metinler çalıştı. Bir grup metni dört kez okudu, bir grup bir kez okuyup üç kez hafızasından yazdı, üçüncüsü ikisinin arasındaydı. Beş dakika sonra okuyanlar öndeydi: yüzde 83'e 71. Bir hafta sonra sıra tersine dönmüştü: yüzde 40'a 61. Üstelik bir hafta sonra ne kadar hatırlayacağı sorulduğunda en yüksek tahmini dört kez okuyanlar vermişti. Yeniden okurken gelen akıcılık, öğrendiğinin kötü bir vekili (bu benzetme bizim).

Deneyde kimseye doğru cevap gösterilmemişti. Shana Carpenter ve arkadaşlarının 2022 derlemesine göre denemenin ardından doğru cevabı görmek kazancı genellikle artırıyor; yazarlar bunun büyük olasılıkla eksik ya da yanlış hatırladığın yerlerden geldiğini düşünüyor. Oturumları günlere, haftalara yaymak da kalıcılığı artırıyor. Cevaba hemen bakman gerekmiyor. Andrew Butler ve arkadaşlarının 2007'deki ikinci deneyinde, çoktan seçmeli bir sınavın doğru cevaplarını bir gün sonra görenler bir hafta sonraki sınavda soruların yüzde 70'ini, hemen görenler yüzde 60'ını bildi.

Kısa metinde görülen şey, bu serideki gibi parçaları birbirine bağlı bir konuda da görülür mü? Ülke ve başkent listesinin her satırı tek başına öğrenilir; bir denklemin çözümünde her satır bir öncekine dayanır. Bu ikinci türü bilerek deneyen çalışmalar ters yönleri gösteriyor. José Hanham ve arkadaşlarının 2017'deki altı deneyinde, bağlantısı sıkı malzemede hemen yapılan sınavda kazanç küçüldü, yeniden okuyanların öne geçmesi de olası hâle geldi; sınav geciktirilince bu ters sonuç kaybolabiliyordu. Jason Chan'ın 2009'daki iki deneyinde ise cümleleri anlamlı bir sırayla, birbirine bağlayarak çalışanların kazancı, aynı cümleleri karışık sırayla görenlerinkinden büyük çıktı. Farkın anlamlılığı ilk deneyde sınırda kaldı, ikincisinde netti.

İkinci soruyu burada da sor. Hanham'ın ekibi hafızadan yazmayı ikinci kez okumakla, Chan ise o metne bir daha hiç dönmemekle karşılaştırdı; malzemeleri ve sınavları da ayrı. İki sonuç bu yüzden birbirini çürütmüyor. Karmaşık malzemeyi haftalara yayan ve uygulamayı ölçen bir çalışma sana daha yakın: Douglas Larsen ve arkadaşlarının 47 tıp öğrencisi dört klinik konuyu dört hafta boyunca haftada bir çalıştı. Altı ay sonraki uygulama sınavında hafızadan cevaplayarak çalıştıkları konularda yüzde 36, özet kâğıdını okuyarak çalıştıklarında yüzde 20 aldılar. Uzun bir yazı dizisini kendi başına okuyan birini sınayan bir ölçüme ise rastlamadık.

## Serinin bıraktığı

GPT-4'ün 2023'teki puanı bugün hiçbir kararına yaramaz. Sınavın bileşiminin, hiçbir şey bilmeyenin puanını belirlemesi ise her modelde geçerli.

Yordamın yetmediği üç yer var. Koşul, kıyas ya da kanıt yayımlanmamışsa sorular cevapsız kalır; o zaman yapabileceğin, eksik olanı söyleyip sayıyı kullanmamaktır. İddia ölçülebilir bir sayıya bağlanmıyorsa sol kol hiç başlamaz: 117\. makalede "yapay genel zekâ geldi" cümlesi, hangi tanımın kastedildiği söylenmeden sınanamıyordu. On iki soru güvenliği de kapsamaz. Kimin hangi veriye, hangi kanaldan ulaşabileceği 58\. makalenin sorusuydu ve bir sistem kurarken ayrıca sorulur.

Sıradaki adım senin. Bu hafta karşılaştığın bir iddiayı sol koldan, üzerinde çalıştığın bir kararı sağ koldan geçir. Birkaç gün sonra bir başkasını bu sayfaya bakmadan dene, takıldığın soruya dön. Birkaç hafta sonra yinele.

## Kaynakça

- METR (2026). *Q4 2026 Capability Update*. 20 Kasım 2026; ikiye katlanma süresi 3.C.1 bölümünde (hakemli değildir). [Bağlantı](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- Chen, L., Zaharia, M. & Zou, J. (2024). *How Is ChatGPT's Behavior Changing Over Time?* Harvard Data Science Review, 6(2). [Bağlantı](https://doi.org/10.1162/99608f92.5317da47)
- Chen, L., Zaharia, M. & Zou, J. (2023). *How Is ChatGPT's Behavior Changing over Time?* arXiv ön baskısı 2307.09009; yalnız asal sayılı küme v1'de (18 Temmuz 2023), bin sayılık küme, yanıt uzunluğu ve cevap dağılımı v3'te. [Bağlantı](https://arxiv.org/abs/2307.09009)
- Narayanan, A. & Kapoor, S. (2023). *Is GPT-4 getting worse over time?* 19 Temmuz 2023 (blog yazısı, hakemli değildir). [Bağlantı](https://www.normaltech.ai/p/is-gpt-4-getting-worse-over-time)
- Szymanski, N. J., Rendy, B., Fei, Y., Kumar, R. E., He, T. ve ark. (2026). *Author Correction: An autonomous laboratory for the accelerated synthesis of inorganic materials*. Nature, 650(8100), s. E1. [Bağlantı](https://doi.org/10.1038/s41586-025-09992-y)
- Roediger, H. L., III & Karpicke, J. D. (2006). *Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention*. Psychological Science, 17(3), s. 249–255. [Bağlantı](https://doi.org/10.1111/j.1467-9280.2006.01693.x)
- Carpenter, S. K., Pan, S. C. & Butler, A. C. (2022). *The science of effective learning with spacing and retrieval practice*. Nature Reviews Psychology, 1, s. 496–511. [Bağlantı](https://doi.org/10.1038/s44159-022-00089-1)
- Butler, A. C., Karpicke, J. D. & Roediger, H. L., III (2007). *The Effect of Type and Timing of Feedback on Learning From Multiple-Choice Tests*. Journal of Experimental Psychology: Applied, 13(4), s. 273–281. [Bağlantı](https://doi.org/10.1037/1076-898X.13.4.273)
- Hanham, J., Leahy, W. & Sweller, J. (2017). *Cognitive Load Theory, Element Interactivity, and the Testing and Reverse Testing Effects*. Applied Cognitive Psychology, 31(3), s. 265–280; özetinden aktarıldı. [Bağlantı](https://doi.org/10.1002/acp.3324)
- Chan, J. C. K. (2009). *When does retrieval induce forgetting and when does it induce facilitation? Implications for retrieval inhibition, testing effect, and text processing*. Journal of Memory and Language, 61(2), s. 153–170. [Bağlantı](https://doi.org/10.1016/j.jml.2009.04.004)
- Larsen, D. P., Butler, A. C. & Roediger, H. L., III (2013). *Comparative effects of test-enhanced learning and self-explanation on long-term retention*. Medical Education, 47(7), s. 674–682; özetinden aktarıldı. [Bağlantı](https://doi.org/10.1111/medu.12141)
