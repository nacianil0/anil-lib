---
article_id: article_70332652-9902-4d4d-81e2-5e294088cf60
title: "Düşünce Zinciri: Ara Adımların Gücü ve Sınırı"
slug: dusunce-zinciri-ara-adimlarin-gucu-ve-siniri
category: reasoning-and-memory
level: intermediate
reading_order: 32
summary: "Modele cevaptan önce ara adımları yazdırmak bazı sorularda puanı katlıyor, bazılarında hiçbir şey değiştirmiyor. Kazancın fazladan yazmaktan mı, yazılanın kendisinden mi geldiğini deneylerle ayırıyor; hangi işte ve hangi modelde bittiğini gösteriyor."
tags:
  - dusunce-zinciri
  - ara-adimlar
  - sirali-hesap
  - gosterim-tasarimi
  - olcek
content_hash: sha256:0a8bb73f219bf13a506a19d1d2badcda376cb1b5c176de68bbf0f390f595400a
classification_version: 1
classification_batch: 7
revised_at: "2026-12-24"
revision_note: "Üç kural düzeldi: küçük model de adım yazmayı öğrenmişse çok kazanır, sıralı iş paralelleşmeyen iş demek değildir, hesabı programa vermek her soruda daha iyi değildir."
---
## Ara adımların adı

Aynı modele aynı matematik sorularını iki kez sor. İlkinde cevabı hemen iste, ikincisinde önce ara adımları yazdır. 2022'nin büyük modellerinden birinde doğru cevapların payı böylece %17,9'dan %56,9'a çıktı. Modelin içinde hiçbir ağırlık değişmemişti. 31\. makaledeki ölçüm ise ara adımların cevabın gerçek gerekçesi olmak zorunda olmadığını göstermişti. O hâlde kazanç nereden geliyor?

Modelin cevaptan önce yazdığı ara adımlara **düşünce zinciri** (chain of thought) denir. Bunu yazdırmanın bir yolu, 23\. makaledeki örnekle öğrenmedir: isteme konan çözülmüş örneklerde yalnız cevap değil, cevaba giden adımlar da durur ve model o biçimi sürdürür. Tek bir cümleyle istemek ya da modeli buna eğitmek de olur.

## Somut bir zincir

Bir rafta 3 kutu var, her kutuda 12 kalem. Hepsi boşaltılıp kalemler 9 kişiye eşit dağıtılıyor. Kişi başına kaç kalem düşüyor?

Cevabı hemen istersen model, sorunun son token'ından sonra doğrudan 4'ü üretmek zorunda. Önce çarpması, sonra çıkan sonucu bölmesi gerekir ve ikisi de tek bir ileri geçişin içinde olur. İki küçük işlem büyük bir modelin geçişine sığabilir. Ama aynı soruya sekiz işlem daha eklersen art arda yapılacak iş büyür, modelin katman sayısı aynı kalır.

Ara adımlı düzende hesap parçalara yayılır: "3 kutu boşaltıldı, yani 3 × 12 = 36 kalem", sonra "36 kalem 9 kişiye bölünüyor", sonra "36 ÷ 9 = 4". Model ilk adımda 36'yı yazar yazmaz o sayı bağlama girer ve sonraki adımın girdisi olur. Model 36'yı yeniden hesaplamak zorunda değil; **okuyor**. "36 ÷ 9 =" görünce "4" demek, sorunun tamamına bakıp "4" demekten kolaydır.

Okumanın bir bedeli de var. İlk adımda 36 yerine 38 yazılsaydı bölme de büyük olasılıkla 38'le yapılırdı; sonraki adım yazılanı çoğunlukla doğru sayar. Yine de yanlışın hangi satırda başladığını görebilirdin.

15\. makalede modele uzun bir sayıyı önce virgüllü yazdırmak da böyle bir ara adımdı. Model sayının doğru bölünmüş hâlini bağlama koyuyor, hesabı onun üzerinden yapıyordu.

## Kazanç modele ve göreve bağlı

Jason Wei ve arkadaşlarının NeurIPS 2022'de sunduğu çalışma kazancı ölçtü. İsteme elle yazılmış sekiz çözülmüş örnek kondu, her adımda en olası token seçildi, modeller hazır hâliyle kullanıldı. PaLM ve LaMDA, Google'ın o dönemki iki model ailesi; aynı ailenin satırlarında değişen, modelin boyu. İlkokul matematiği sorularında (GSM8K) doğru cevap yüzdesi:

| Model | doğrudan cevap | ara adımlarla |
|---|---|---|
| PaLM 8B | 4,9 | 4,1 |
| PaLM 62B | 9,6 | 29,9 |
| PaLM 540B | 17,9 | 56,9 |
| LaMDA 420M | 2,6 | 0,4 |
| LaMDA 137B | 6,5 | 14,3 |
| GPT-3 175B (talimatla eğitilmiş) | 15,6 | 46,9 |

Büyük modellerin çoğunda puan üçe katlanırken 420 milyon parametreli modelde 2,6'dan 0,4'e **düşüyor**. 8 milyarlık modeldeki 0,8 puanlık fark ise 1.319 soruda on kadar soru demek, gürültüden ayrılmıyor.

İlk bakışta bu ters görünür: küçük modelin tek geçişe sığdırabildiği iş daha azdır, ara adıma daha çok ihtiyacı olmalı. Ama zincirdeki her adımı da aynı model yazar. Adım başına %95 isabetli bir model, dört adımın hepsini 0,95 × 0,95 × 0,95 × 0,95, yani %81 olasılıkla doğru bitirir. Adım başına %45 isabetli modelde bu olasılık %4'e iner (kendi hesabımız, adımlar birbirinden bağımsız sayılarak). 8 milyarlık model ise adım yazmadan da soruların %4,9'unu tutturuyordu; %4 olasılıkla hatasız biten bir zincir ona bir şey katmazdı. Zincir, bütün adımların doğru çıkma olasılığı doğrudan cevabın isabetini geçtiğinde kazandırır. Çalışmanın hata incelemesi de buna uyuyor: küçük modeller akıcı ama mantığı tutmayan zincirler yazıyordu. LaMDA 137B'nin yanlış cevaba varan elli zincirinin %46'sı ise neredeyse doğruydu; bir işlem hatası, karışmış bir sembol ya da atlanmış tek bir adım cevabı bozmuştu.

Buradan "küçük modelde işe yaramaz" kuralı çıkmaz. Zayne Sprague ve arkadaşlarının ICLR 2025'te sunduğu ölçümde 8 milyar parametreli Llama 3.1, aynı kümede örnek gösterilmeden 18,5'ten 85,4'e çıktı. Bu kuşağın modelleri ara adımlı çözümleri eğitimde bolca görüyor. Tablodaki GPT-3 de talimatla eğitilmiş sürümdü. Takeshi Kojima ve arkadaşlarının NeurIPS 2022'deki ölçümünde, başka bir matematik kümesinde ve örnek gösterilmeden, zincir bu sürümü 17,7'den 78,7'ye, aynı boydaki ham sürümü ise ancak 3,3'ten 19,0'a çıkardı. Adımı güvenilir yazmayı boy da eğitim de sağlayabiliyor.

Kazancın model büyürken bir eşikte **aniden** mi belirdiği ayrı ve tartışmalı bir soru, çünkü cevap kısmen hangi ölçütle puanladığına bağlı. 9\. makalede başlayan bu tartışma 78\. makalede sürüyor.

İkinci eksen görevin kendisi. Aynı çalışma, bir başka matematik kümesinin sorularını işlem sayısına göre ayırdı. 540 milyarlık modelde puan tek işlemli sorularda 94,1'de kaldı, çok adımlı sorularda 42,2'den 94,7'ye çıktı. İlk sayı tek başına az şey söyler: 94,1 alan modelin kazanabileceği zaten en çok 5,9 puan vardır. Tavana uzak duran LaMDA 137B'de de ayrım aynı. Tek işlemlide 73,2'den 76,2'ye, çok adımlıda 7,6'dan 44,9'a çıkıyor. Tek işlemde yazılıp sonra okunacak bir ara sonuç yoktur.

![İki panelli çubuk karşılaştırması. Bütün çubuklar doğru cevap yüzdesini aynı ölçekte gösterir. Sol panelde model boyu değişir, sorular ilkokul matematiğidir: 8B modelde doğrudan cevap 4,9, ara adımlarla 4,1; 62B modelde 9,6 ve 29,9; 540B modelde 17,9 ve 56,9. Sağ panelde model hep 540B, görev değişir: tek işlemli sorularda iki çubuk da 94,1; çok adımlı sorularda doğrudan cevap 42,2, ara adımlarla 94,7. Altta kazancın, taşınacak bir ara sonuç varsa ve model adımı güvenilir yazabiliyorsa geldiği ve modellerin 2022'den olduğu yazar.](assets/kazancin-iki-ekseni.svg "Şekil 1 — Kazanç iki eksende birden değişiyor")

Şekil 1'deki iki koşul birbirine karşı da çalışır. Adım çoğaldıkça doğrudan cevap zorlaşır, ama zincirin hatasız bitme olasılığı da düşer. Adım başına %95 isabetle yirmi adımın hepsi ancak %36 olasılıkla doğru çıkar.

## Kazanç neyden gelmiyor

Belki kazanç ara sonuçtan değil, bambaşka bir şeyden geliyordur. Wei ve arkadaşları böyle üç açıklamayı **ablasyonla** sınadı: bir parçayı bozar ya da çıkarır, sonucun değişip değişmediğine bakarsın. Karşılaştırma noktası, PaLM 540B'nin aynı ilkokul sorularında doğrudan cevapla aldığı 17,9.

**Yalnızca denklem.** Belki kazanç, modelin problemi bir denkleme çevirmesinden geliyordur. Modelden ara adım yerine yalnızca çözülecek denklemi yazması isteniyor. Puan ancak 21,7 oluyor. Bir iki adımlı sorularda ise denklem de iş görüyor, bazı kümelerde zincire yakın kazandırıyor. Yazarlara göre uzun soruyu doğrudan denkleme çevirmek zor. Bizim okumamızla bir neden daha var: "3 × 12 ÷ 9 = 4" yazmak 36'yı hiç yazmaz, iki işlem yine tek seferde yapılır.

**Yalnızca nokta.** Belki kazanç, modelin zor problemde daha fazla token üretmesinden, yani daha çok hesap harcamasından geliyordur. Bunu sınamak için modelden ara adım yerine, gereken denklemin karakter sayısı kadar nokta üretmesi isteniyor. Puan 17,7; doğrudan cevaptan farksız.

**Cevaptan sonra gerekçe.** Belki çözülmüş örnekleri görmek, modelin ön eğitimde öğrendiği ilgili bilgiyi harekete geçiriyordur. Bu kez örneklerdeki çözümler yerinde duruyor, yalnız cevabın **arkasına** alınıyor. Model konuyu ve çözüm yolunu yine görüyor. Puan 18,0; yine farksız. Adımlar cevaptan önce yazılınca aynı deneyde 56,5 (bu bölümdeki sayılar çalışmanın Nisan 2022 ön baskısının tablosundan; son sürüm onları yalnız grafikle veriyor).

![Beş çubukta 540 milyar parametreli PaLM'in ilkokul matematiğindeki doğru cevap yüzdesi. Doğrudan cevap 17,9. Yalnızca denklem 21,7; altında ara sonuç yok yazar. Yalnızca nokta 17,7; altında sonuç taşımıyor yazar. Cevaptan sonra gerekçe 18,0; altında sıra ters yazar. Ara adımlar cevaptan önce 56,5; altında sonuç taşıyor yazar. İlk dört çubuk birbirine yakın, sonuncusu yaklaşık üç kat uzundur.](assets/uc-ablasyon.svg "Şekil 2 — Üç ablasyonun ölçülen puanları")

Şekil 2'deki dördüncü çubuk, 30\. makalede ölçtüğümüz alan sırasıyla aynı şeyi gösteriyor: içerik duruyor, sıra değişiyor ve cevap önce gelince kazanç kalmıyor. Sebebi 10\. makaledeki üretim döngüsü. Model her adımda kendi ürettiği metne koşullanır, dolayısıyla cevaptan sonra yazılan hiçbir şey cevabı etkileyemez.

Nokta deneyi daha ince bir soru bırakıyor. Model noktaları yazarken de soruyu görür ve her noktada katmanlarını bir kez daha çalıştırır; bu neden yetmiyor? Çünkü çıkan token "." olduğunda sonraki geçiş hazır bir sonuçla başlamaz. 36 yazıldığında başlar.

Fazladan token büsbütün değersiz de değil. Aralık 2026 tarihli bir ölçümde yeni modellerin neredeyse hepsi, soruyla cevap arasına konan ve yeni bilgi taşımayan metinden (nokta ya da sayı dizisi, sorunun yinelenmesi gibi) kazanç sağladı; kazanç çoğunda küçük, birkaçında belirgindi. Böyle metin modele aynı anda yapılabilecek hesap için yer açıyor, ama yazılmış bir ara sonucun yerini tutmuyor.

Ablasyonlardan iki koşul çıkıyor: yazılan şey cevaptan önce gelmeli ve sonraki adımın kullanacağı bir sonuç taşımalı. Noktalar birinciyi, cevaptan sonraki gerekçe ikinciyi sağlıyor; ikisi de tek başına yetmedi.

Çözülmüş örnek ise şart değil. Kojima ve arkadaşları isteme yalnızca "adım adım düşünelim" cümlesini eklemişti; 22\. makalede de gördüğün 17,7'den 78,7'ye çıkış bununla oldu. İlkokul matematiğinde puan 10,4'ten 40,7'ye çıktı. Aynı modele çözülmüş örnek de verilince bunun üstüne 14 ve 8 puan daha geldi.

## Birinci açıklama: sabit derinlik ve sıralı hesap

7\. makaledeki Transformer sabit sayıda katmandan oluşur. Tek bir token üretilirken yapılan hesabın derinliği bu katman sayısıyla sınırlıdır ve girdi uzadıkça artmaz. Yani model bir token'lık zamanda ancak sabit sayıda ardışık dönüşüm yapabilir. Problem büyüdükçe art arda yapılması gereken iş de büyüyorsa, sayısı sabit katmanlar bir yerde yetmez. Böyle işe **sıralı hesap** (serial computation) deniyor.

Masada beş bardak olsun, biri bardakların yerini arka arkaya değiştirsin. Sonunda hangi bardak nerede? Hamleleri baştan sona tek tek izleyebilirsin. Daha kısa bir yol da var: komşu hamleleri ikişer ikişer tek hamlede birleştirir, çıkanları yeniden ikişer ikişer birleştirirsin. 8 hamle böyle 3 turda, 1.024 hamle 10 turda biter. İşin bir bölümü aynı anda yapılabiliyor, ama tur sayısı hamlelerle birlikte yine büyüyor. Katman sayısı büyümüyor.

Zhiyuan Li ve arkadaşlarının ICLR 2024'te sunduğu çalışma, ara adımın bu sınırı nasıl kaldırdığını ispatlıyor. Fikir şu: hesabı, her biri bir iki girdiden tek bir çıktı üreten küçük kapılara böl. Model her ara adımda bir kapının sonucunu yazarsa `T` kapılı hesabı yaklaşık `T` adımda yürütür ve hiçbir adımda küçük bir işten fazlasını yapmaz. Teoreme göre `T` kapıyla çözülebilen her problem için, uygun ağırlıklarla bunu yapan sabit derinlikli bir model vardır. Tek koşul, kapıların sıra numarası sığsın diye vektörlerin girdiyle birlikte biraz genişlemesi.

Aynı derinlikteki model, sayıları sabit hassasiyetle tutuyorsa ve ara adım yazmıyorsa çok daha azını yapabilir. Uzun bir 0–1 dizisinde 1'lerin sayısı tek mi, çift mi? Dizi yeterince uzayınca bunu bile bulamaz. Ara adımla ise diziyi soldan sağa geçer ve her adımda o ana kadarki durumu yazar: 1, 0, 1, 1 için tek, tek, çift, tek.

Teorem böyle ağırlıkların var olduğunu söyler, eğitimin onları bulacağını söylemez. 31\. makalede bütün ara adımlarıyla çözülmüş sorular üzerinde eğitilen model, eğitimde görmediği büyüklükte yine çöküyordu.

![Solda, cevap hemen isteniyor başlığı altında tek bir geçiş: soru kutusundan çıkan ok katman 1, 2 ve 3'ten oluşan yığına girer, üstünden 4 çıkar. Sağda, önce ara sonuç yazılıyor başlığı altında aynı yığın iki kez çalışır. İlkine soru girer, 36 çıkar. 36'dan çıkan ok ikinci yığının altına iner; oraya soru ile 36 birlikte girer ve üstten 4 çıkar. Altta solda çarpmanın da bölmenin de tek geçişin katmanlarına sığmak zorunda olduğu, sağda ikinci geçişin 36'yı hazır bulup yeniden birinci katmandan başladığı yazar.](assets/derinlik-ve-sirali-hesap.svg "Şekil 3 — Derinliği zamana çevirmek")

Şekil 3, 10\. makaledeki üretim döngüsüne başka bir gözle bakıyor. Orada döngü bir üretim mekanizmasıydı; burada bir hesap mekanizması. Her yeni token, sabit derinlikli yığının bir kez daha çalıştırılması demek ve önceki token'ların hepsi bağlamda durduğu için yığın bir önceki adımın sonucunu girdi olarak alabiliyor. Katmanlara sığmayan hesap böylece zaman eksenine yayılıyor.

Aynı çalışma bunu sıfırdan eğittiği küçük modellerde de sınadı. Beş nesnenin yer değiştirmelerini art arda birleştiren görevde, ara adım yazmayan model yaklaşık yüzde 20'de kaldı; beş seçenek arasından rastgele seçim yapmakla aynı. Ara adım yazınca görev çözüldü. Ama ara adımlarla eğitilen model daha çok etiket görür, kazanç bundan da gelebilir. Bunu ayıklamak için üçüncü bir düzen kuruldu. Ara adımlar modele **ipucu etiketi** olarak öğretildi, ama cevap yine tek seferde istendi. Bu düzen tabandan daha iyi çıktı; sıralı hesap gerektiren üç görevde ise ara adım **yazmak** ikisini de belirgin farkla geçti ve fark derinlik azaldıkça büyüdü. Yani üstünlüğün asıl kaynağı fazladan etiket değil, çıkarım anında adım üretmenin kendisi.

## İkinci açıklama: verinin yerel yapısı

Fransa'nın başkentinin iklimi nasıldır? Burada bölünecek uzun bir hesap yok, ara adım yine de yardım edebilir. Modelin okuduğu bir metin Fransa'nın başkentini, bir başkası Paris'in iklimini anlatır; ikisini birleştiren cümle seyrektir. Model önce "Paris" yazarsa önünde iki tanıdık adım kalır.

Ben Prystawski ve arkadaşları NeurIPS 2023'te bu fikri kontrollü bir dünyada sınadı. Yüz değişkenli yapay ağlar kurdular; değişkenler birbirini, yağmurun yolu ıslatması ve ıslak yolun fren mesafesini uzatması gibi etkiliyor (benzetme bizim). Her ağdan bir milyon örnek üretip bunlarla sıfırdan küçük bir model eğittiler. Sonra sordular: eğitimde hiç yan yana görülmemiş iki değişkenden birini bilen model, ötekinin ne kadar olası olduğunu ne kadar doğru buluyor? Düzenden düzene değişen, eğitim örneklerinde **hangi** değişkenlerin birlikte göründüğüydü.

- **Yerel öbekler.** Yağmur ile ıslak yol birlikte, ıslak yol ile fren mesafesi birlikte görülüyor. Yağmur ile fren mesafesi yan yana gelmiyor. Ara adım ıslak yoldan geçerek ikisini bağlıyor ve doğrudan tahminden isabetli çıkıyor.
- **Ağın neredeyse tamamı.** Her örnekte değişkenlerin çoğu var. Doğrudan tahmin de zincir de aynı hızda iyileşiyor, zincirin ek getirisi kalmıyor.
- **Yanlış öbekler.** Birlikte görülen değişkenler birbirini neredeyse hiç etkilemiyor. Basamak olacak bir ilişki öğrenilmediği için zincir de kazandırmıyor.

Yerel öbeklerde model, yan yana hiç görmediği bir çift sorulunca tutunacak bir şey bulamaz ve genel bir tahmine düşer. Ara adımlar aynı yolu iyi bildiği kısa sıçramalara böler. Bu sıçramalar kusursuz değildir; tek bir zincir ara adımda yanlış bir değer seçip ona kilitlenebilir. Deneyde kısa sıçramaların üstünlüğü on zincirin tahmini ortalanarak ölçüldü; bir iki zincirle hata yüksek kalıyordu.

Ara adım olarak hedefle ilgisiz rastgele değişkenler ürettirilince kazanç kayboluyor. Nokta deneyinde ara adım boştu, burada dolu ama ilgisiz; ikisi de kazandırmıyor. Ara adımın **içeriği** işin merkezinde.

Bunlar yapay dünyalarda ölçüldü. Yazarlar insan metniyle eğitilen büyük modellerde de benzer bir etki bekliyor, ama bunu doğrudan ölçmediler.

İki açıklama birbirini dışlamıyor. Birincisi hesabın neden bölünmesi gerektiğini, ikincisi ayrı ayrı bilinen şeylerin neden adım adım birleştiğini açıklıyor. Kalem sorusunda ilki, başkentin iklimi sorusunda ikincisi iş görüyor. İkisinde de uzak bir sonuç, modelin tek tek yapabildiği kısa adımlara bölünüyor.

Baştaki soru da burada kapanıyor. Zincir hesap taşıdığı yerde çoğu zaman gerçekten kullanılır; 36 yanlış yazılırsa bölme de büyük olasılıkla yanlış sayıyla yapılır. Ne kadar kullanıldığı göreve göre değişir, bunun ölçümü 67\. makalede. Üstelik cevabı etkileyen her şey zincirde yazmak zorunda değildir. 31\. makalede kullanıcının "bence cevap (A)" sözüyle cevabını değiştiren model, o sözü zincirinde neredeyse hiç anmıyordu.

## Gösterimlerdeki adımlar doğru olmak zorunda mı

Ara adımlar bir hesabı taşıyorsa, isteme konan örnek zincirlerin doğru olması gerekmez mi? Boshi Wang ve arkadaşlarının ACL 2023'te sunduğu çalışma bunu, örnekleri kasten bozarak sınadı. Kalem sorusu isteme konan örnek olsaydı düzenler şöyle görünürdü (uyarlama bizim):

- **Doğru:** "3 × 12 = 36 kalem var, 36 ÷ 9 = 4. Cevap 4."
- **Geçersiz:** "3 kutuda 12 kalem var, 12 + 3 = 15 eder. 9 kişi paylaşınca 15 − 11 = 4 kalır. Cevap 4."
- **Sırası bozuk:** "36 ÷ 9 = 4 kalem var, 3 × 12 = 36. Cevap 4."
- **İlgisiz:** "5 sepette 20 elma var, 20 ÷ 5 = 4. Cevap 4."

Geçersiz örnekte sorunun kendi sayıları, konusu ve doğru son cevap yerinde duruyor; bozulan, aradaki çıkarımlar. Modele asıl sorulan sorular hiç değişmiyor. Tablonun son sütunu iki olguyu birleştiren bilgi sorularına ait; F1, modelin cevabının beklenen cevapla ne kadar örtüştüğünü 100 üzerinden puanlıyor.

| Örneklerdeki ara adımlar | İlkokul matematiği (doğru %) | İki olgulu bilgi sorusu (F1) |
|---|---|---|
| ara adım yok | 15,4 | 20,6 |
| doğru | 48,5 | 45,2 |
| geçersiz | 39,5 | 39,4 |
| sırası bozuk | 23,1 | 33,8 |
| ilgisiz | 11,0 | 23,9 |

Geçersiz akıl yürütmeyle bile kazancın yaklaşık dörtte üçü kalıyor: matematikte 33,1 puanın 24,1'i. Bu, birinci açıklamayı çürütmüyor, çünkü ortada iki ayrı zincir var. Bozulan, istemdeki örnek. Hesabı taşıyan ise modelin yeni soru için kendi yazdığı zincir ve o büyük ölçüde sağlam kalıyor. Model, çözümde geçmesi gereken ara sayıların doğru örneklerle %44'ünü, geçersiz örneklerle %40'ını yazıyor. Örnek ona işin düzenini gösteriyor: sorudaki sayıları kullan, sırayla yaz, sonra cevapla.

Bu düzen bozulunca kazanç da gidiyor. Sıra bozulduğunda matematikteki kazancın dörtte birinden azı, bilgi sorularındakinin yarısı kadarı kalıyor. Adımların soruyla **ilgisi** koparıldığında matematikte puan ara adımsız düzenin bile altına düşüyor, bilgi sorularında onu ancak üç puan geçiyor.

23\. makalede de etiketlerin hepsi yanlışken kazancın çoğu kalıyordu, çünkü örnekler modele yapmayı bildiği işi tarif ediyordu. Tarife duyulan ihtiyaç eğitimle azalıyor: ara adımlı çözümlerle eğitilmiş bir modelde ilgisiz örneklerle alınan puan (64,5), doğru örneklerdekinin (63,8) altına inmedi.

## Kazanç nerede yok

22\. makalede gördüğün Sprague çalışmasında kazanç sembolik işlerde 14,2, matematikte 12,3, mantıkta 6,9 ve **diğer bütün görevlerde 0,7** puandı. Aynı ayrım tek bir sınavın içinde de çıkıyor. Yazarlar çok konulu MMLU'nun sorularını, soruda ya da modelin cevabında eşittir işareti geçip geçmemesine göre ayırdı. İşaret soruların yalnız onda birinde geçiyor, ama on dört modelin toplam kazancının %57'si o sorulardan geliyor (toplama bizim); bir modelde bu pay %94. Matematik dışında kazancın ne zaman geleceğini önceden söyleyen hiçbir özellik bulunamadı.

Çalışma, kazancın işin hangi aşamasında doğduğuna da baktı. Kalem sorusunda planı kurmak "kalem = 3 × 12, pay = kalem ÷ 9" yazmaktır; yürütmek, önce 36'yı sonra 4'ü bulmaktır. GPT-4o Mini ilkokul matematiğinde doğrudan cevapla 32,8 alıyor. Planı yazıp hemen cevap verince 39,3'e, aynı planı adım adım yürütünce 92,0'a çıkıyor. Düz zincir 94,2. Kazancın büyük kısmı işi kurmaktan değil, ara sonuçları yazarak yürütmekten geliyor. Birinci açıklamanın beklediği de bu.

Yürütmeyi modelden alıp bir programa vermek de mümkün: plan, örneğin Python kodu olarak yazılır ve hesabı yorumlayıcı yapar. Planı kurmak kolay, yürütmek zorsa bu yol açık ara iyi. Aynı sorulardaki sayılar büyütülünce denenen dört model programla 44–70, düz zincirle 20–52 puan aldı. Sayılar küçükken dört modelin üçünde düz zincir öndeydi. Soruyu programa çevirmek zorsa çözücü de kurtarmıyor. Günlük dille yazılmış mantık sorularında çözücü planların bir bölümünü okuyamadı ve düz zincir dört modelin dördünde de öndeydi.

Bu yazıdaki kanıtlar iki ayrı türden. Kazanç ölçümleri, hazır modellere yalnız **istemle** yazdırılan ara adımlara ait. İki açıklamanın deneyleri ise sıfırdan eğitilmiş küçük modellerden; büyük dil modellerinde de aynı nedenlerin işlediği, bu deneylerin desteklediği bir çıkarım. Ölçümlerin çoğu da 2022'nin modellerine ait. 2025'te zor fen sorularıyla ölçülen sohbet modelleri adımları çoğu zaman istenmeden yazıyordu; "adım adım düşün" demek de bunun üstüne az şey kattı. Ara adım yazmak üzere ayrıca eğitilen modeller 34\. makalenin konusu.

## Ara adımların disiplini

**Önce ara sonucu ara.** Kalem sorusunu kendin çözsen kenara 36'yı not edersin. Bir kitabın yazarını hatırlarken not edecek bir şey yoktur; orada zincir yalnız token harcar.

**Adımı cevaptan önce yazdır.** 30\. makaledeki şema kuralının nedeni de budur: gerekçe alanı cevap alanından önce gelmeli.

### Sırada ne var

Ara adım yazan model cevaba varmadan önce yüzlerce, bazen binlerce token üretir. Hepsi 26\. ve 28\. makalelerde muhasebesini çıkardığımız adım adım üretim aşamasında, belleğin darboğaz olduğu tarafta harcanır ve bedel token sayısıyla aşağı yukarı doğru orantılı büyür. Sonraki makale bunu bir bütçe sorusuna çeviriyor: ne kadar düşünme satın almaya değer ve aynı parayı modeli büyütmeye harcamak ne zaman daha iyidir?

## Kaynakça

- Wei, J., Wang, X., Schuurmans, D., Bosma, M., Ichter, B., Xia, F., Chi, E. H., Le, Q. V. & Zhou, D. (2022). *Chain-of-Thought Prompting Elicits Reasoning in Large Language Models*. NeurIPS 2022. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2022/hash/9d5609613524ecf4f15af0f7b31abca4-Abstract-Conference.html) · [Nisan 2022 ön baskısı](https://arxiv.org/abs/2201.11903v2)
- Sprague, Z., Yin, F., Rodriguez, J. D., Jiang, D., Wadhwa, M., Singhal, P., Zhao, X., Ye, X., Mahowald, K. & Durrett, G. (2025). *To CoT or not to CoT? Chain-of-thought helps mainly on math and symbolic reasoning*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/ead542f13a38179d1b55b88610f959a1-Abstract-Conference.html)
- Kojima, T., Gu, S. S., Reid, M., Matsuo, Y. & Iwasawa, Y. (2022). *Large Language Models are Zero-Shot Reasoners*. NeurIPS 2022, s. 22199–22213. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2022/hash/8bb0d291acd4acf06ef112099c16f326-Abstract-Conference.html)
- Taylor, J., Goldowsky-Dill, N., Read, T. ve ark. (2026). *Evidence and Trends in AI Monitorability*. arXiv:2612.03862. [Bağlantı](https://arxiv.org/abs/2612.03862)
- Li, Z., Liu, H., Zhou, D. & Ma, T. (2024). *Chain of Thought Empowers Transformers to Solve Inherently Serial Problems*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=3EWTEy9MTM)
- Prystawski, B., Li, M. Y. & Goodman, N. D. (2023). *Why think step by step? Reasoning emerges from the locality of experience*. NeurIPS 2023. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2023/hash/e0af79ad53a336b4c4b4f7e2a68eb609-Abstract-Conference.html)
- Wang, B., Min, S., Deng, X., Shen, J., Wu, Y., Zettlemoyer, L. & Sun, H. (2023). *Towards Understanding Chain-of-Thought Prompting: An Empirical Study of What Matters*. ACL 2023, s. 2717–2739. [Bağlantı](https://aclanthology.org/2023.acl-long.153/)
- Meincke, L., Mollick, E., Mollick, L. & Shapiro, D. (2025). *Prompting Science Report 2: The Decreasing Value of Chain of Thought in Prompting*. arXiv:2506.07142. [Bağlantı](https://arxiv.org/abs/2506.07142)
