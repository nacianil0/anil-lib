---
article_id: article_04339cdc-e5a8-423a-b152-fe02b31222cc
title: "Birleşik Modeller: Her Şey Token mı?"
slug: birlesik-modeller-her-sey-token-mu
category: multimodal-and-future
level: intermediate
reading_order: 84
summary: "Dil modeli görüntüyü okuyabiliyor ama üretemiyor, çünkü yalnız sözlüğündeki satırlardan seçim yapıyor. Bu yazı görüntüye sözlükte yer açmanın nasıl yapıldığını, bunun bedelini ve tek gövde için ortak sözlüğün gerçekten gerekip gerekmediğini inceliyor."
tags:
  - birlesik-modeller
  - gorsel-tokenlestirme
  - kuantizasyon
  - erken-kaynasma
  - kisitli-uretim
content_hash: sha256:348ece87fccbefdba83735f706598dc6225ed70a2567f022d94ad04cfd1d4362
classification_version: 1
classification_batch: 20
revised_at: "2026-12-24"
revision_note: "Defteri büyütmek üretimi kendiliğinden iyileştirmez; dil modeli 256 pikselde difüzyonu geçmedi, yakaladı. Tarama sırasının zararı ve Transfusion ile Chameleon farkının nedeni de düzeltildi."
---
## İki üretim düzeni, tek gövde olabilir mi

81\. makalede bir dil modeline görüntü okutmuştuk. Görüntü modele vektörler olarak giriyordu, çıktı hep metindi. Aynı modelden bir yaprak çizmesini istersen son katmanda takılırsın: o katmanın çıktısı sözlükteki satırlar üzerinde bir olasılık dağılımıdır ve satırların hepsi metin parçasıdır. Görüntü diye seçebileceği bir şey olmadığı için model görüntüyü okur ama üretemez.

83\. makale üretme işini bambaşka bir düzene, bütün tuvali gürültüden başlayıp adım adım düzelten difüzyona verdi. İkinci bir düzen kurmadan, görüntüyü de sesi de bir sözlüğe indirip her şeyi tek bir dizi modeline yaptırmak mümkün mü? Bu iddianın adı "her şey token". Çekici yanı açık: bütün modaliteler (metin, görüntü, ses gibi veri türleri) aynı sözlükten çekilen dizilere dönüşürse tek kayıp ve tek bağlam penceresi yeter, dil modelleri için kurulmuş altyapının büyük bölümü devralınır. Model de bir cümlenin ortasında görüntü üretip sonra cümleye dönebilir.

## Görüntüyü sözlüğe sokmak

Gereken şey, görüntü parçalarına sözlükte birer numara vermek. Görüntü parçası sürekli değerli bir vektördür, olası vektörlerin sonu yoktur; sözlük ise sonludur. Aradaki geçişi **kuantizasyon** yapar: vektörü, sonlu bir kod defterindeki en yakın girdiyle değiştirmek. 27\. makalede aynı adla modelin ağırlıklarını yuvarlamıştık; burada yuvarlanan, görüntünün kendisi.

Düzenin çoğu 83'teki gizil ızgaradan tanıdık. Bir kodlayıcı görüntüyü küçük bir ızgaraya indirir ve her hücre için bir vektör üretir; bir çözücü o ızgaradan görüntüyü geri çizer. Yeni olan ortadaki adım. 43\. makalede belge vektörlerine yaptığımız gibi, her hücrenin vektörü öğrenilmiş bir defterdeki en yakın koda yuvarlanır ve geriye yalnız kodun numarası kalır. Bu numaraya **görüntü kodu** diyelim.

Küçük bir örnek kuralım. Defterde dört kod olsun: 1 numara (1; 0), 2 numara (0,5; 0,5), 3 numara (0; 1), 4 numara (0; 0). Bir hücrenin vektörü (0,7; 0,4) çıkmış olsun. Kodlara kare uzaklıkları sırasıyla 0,25, 0,05, 0,85 ve 0,65. En yakını ikinci kod olduğu için diziye yalnız "2" yazılır. Çözücü artık (0,7; 0,4) yerine (0,5; 0,5) görür. Aradaki (0,2; −0,1) farkı atılmıştır ve numaradan geri çıkarılamaz.

Defterin öğrenilmesi de ayrı bir çözüm ister, çünkü yuvarlama gradyanı durdurur: vektörü azıcık oynattığında seçilen kod ya hiç değişmez ya da birden atlar, izlenecek bir eğim yoktur. Aaron van den Oord ve arkadaşlarının 2017'de kurduğu düzende çözücüden gelen düzeltme sinyali, arada yuvarlama yokmuş gibi kodlayıcıya geçirilir; defterdeki kodlar da kendilerine düşen vektörlere doğru çekilir.

Kazanç hesaplanabilir. Kod defteri 512 girdiliyse her hücre yalnızca dokuz bit taşır, çünkü 512 seçenek dokuz bitle numaralanır. Aynı çalışma 128×128×3 boyutundaki bir görüntüyü 32×32'lik bir ızgaraya indiriyor. Görüntü 128 × 128 × 3 değer çarpı 8 bit, yani 393.216 bit; ızgara 32 × 32 hücre çarpı 9 bit, yani 9.216 bit; oran 42,67 (kaynak bunu 42,6 diye kesiyor). Bu oran ne kadar sıkıştırıldığını söyler, neyin kaybolduğunu söylemez. Komşu pikseller birbirine çok benzediği için az bit, az bilgi demek değildir; daha az bitle daha iyi geri çizen kodlayıcılar vardır.

Neyin saklanacağını eğitimin sınavı belirler. Geri çizilen görüntüyü aslıyla piksel piksel karşılaştırırsan bulanıklığı ödüllendirirsin: bir kenarın yerinden emin olmayan çözücü için en düşük hata, iki rengin ortalamasıdır. Patrick Esser ve arkadaşları 2021'de piksel hatasının yerine iki sınav koydu. Görüntüler, hazır bir görüntü ağının çıkardığı özelliklerde karşılaştırılıyor (algısal kayıp); ikinci bir ağ da gerçek parçayı geri çizilmiş olandan ayırmaya çalışıyor. Defter, bu iki sınavı geçiren kenarı ve dokuyu saklamayı öğreniyor.

## Sözlüğün kalitesi tavanı belirliyor

Çözücü yalnız kodları görür. Koda sığmayan ayrıntı, dizi modeli bütün kodları kusursuz tahmin etse de geri gelmez. Bunu modele hiç sormadan sınayabilirsin: bir görüntüyü kodla, hemen geri çöz ve bak. Tabeladaki yazı bulanık döndüyse, modelin eğitimde gördüğü kodlarda da o yazı yoktur. Aşağıda göreceğimiz birleşik model Chameleon'un yazarları bunu kendi kodlayıcıları için söylüyor: bol yazı içeren görüntüler iyi geri kurulamıyor, bu da yazı okuma işlerinde modele üst sınır koyuyor.

Akla gelen çare defteri büyütmek. Daha çok kod, her hücrede daha küçük yuvarlama hatası demek. Ama dizi modeli de artık yüzlerce yerine on binlerce seçenek arasından doğru kodu tahmin etmek zorunda. Emu3 adlı birleşik modelin ekibi bu iki etkiyi farklı defter boylarıyla ölçtü. Ölçü 83'teki FID, yani gerçek görüntü kümesine uzaklık; düşük iyidir. "Geri çizim" kodlanıp çözülen görüntüleri, "üretim" modelin kendi ürettiklerini ölçüyor.

| Defterdeki kod sayısı | Kullanılan pay | Geri çizim FID'i | Üretim FID'i |
| --- | --- | --- | --- |
| 4.096 | %100 | 0,478 | 2,506 |
| 16.384 | %100 | 0,425 | 2,586 |
| 32.768 | %100 | 0,388 | 2,468 |
| 65.536 | %68 | 0,417 | 3,014 |

İlk üç satırda geri çizim düzenli olarak iyileşirken üretim neredeyse yerinde sayıyor. Son satırda defterin üçte biri hiç kullanılmıyor; ikisi de bozuluyor, üretim daha çok. İyi geri çizim, tek başına iyi üretim demek değildir.

Büyük bir defterin işe yaraması için kodların tahmin edilebilir de olması gerekir. Lijun Yu ve arkadaşlarının ICLR 2024'te sunduğu çalışma en yakın kodu aramayı bırakıyor ve hücrenin vektöründeki her sayının yalnız işaretine bakıyor. (0,7; −0,2; 1,3) vektörünün işaretleri +, −, +; bunu 101 diye yazarsan 5 numaralı kodu elde edersin. Aranacak bir tablo kalmaz. Üç işaret 8 kod verir, 18 işaret 2¹⁸ = 262.144 kod. Yazarların gerekçesi, tek bir kodun taşıyabildiği bilgiyi kısmanın geniş bir sözlüğü öğrenmeyi kolaylaştırdığı.

262 bin seçeneğe birden puan vermek pahalı olduğu için 18 bitlik numaranın iki yarısı aynı konumda ayrı ayrı tahmin ediliyor; model iki kez 512 seçeneğe puan veriyor. Şekil 1'in altındaki geri çizim sayıları bu iki değişikliğin, işarete bakmanın ve defteri büyütmenin payını gösteriyor.

Kodların payını en temiz gösteren ölçüm videoda. Aynı ekibin aynı türden ve boydaki modelinde kodlar yenilenince video hatası (FVD, FID'in video karşılığı) 9,9'dan 5,2'ye iniyor. Görüntüde ise çalışma, dil modellerinin difüzyonun gerisinde kaldığı kanısıyla açılıyor: ImageNet 256×256'da en iyi dil modeli 3,41, en iyi difüzyon modeli 1,79 FID. İki sayının koşulu aynı değil. 1,79, 83'teki kılavuzlukla ölçülmüş; aynı difüzyon modeli kılavuzluksuz 6,23 veriyor. 3,41 ise kılavuzluksuz. Yeni kodlarla eğitilen model kılavuzlukla 1,78'e indi, hem de yarısından küçük bir gövdeyle ve 250 yerine 64 adımda. Bu boyda fark kapandı; 512×512'de ise model öne geçti (1,91'e karşı 2,65). Buradaki "dil modeli" soldan sağa yazmıyor, boş ızgarayı turlar hâlinde dolduruyor.

![Soldan sağa beş kutuluk akış: piksel ızgarası, kodlayıcı, kuantize edici, tek sözlüklü dizi modeli, çözücü; aralarında sağa bakan oklar. Altında her aşamanın bedeli: kodlayıcı görüntüyü küçük bir ızgaraya indirir ve ayrıntıyı atar; kuantize edici en yakın koda yuvarlar, bu kayıp geri alınamaz; dizi modelinde metin ile görüntü aynı ağırlıkları ve aynı softmax'ı paylaşır; dizi modeli bir sıra varsayar, görüntüde o sıra icat edilmiştir. En altta iki ölçüm: 512 kodlu defterle 128×128 görüntü 32×32 ızgaraya iner, 42,6 kat az bit; geri çizim FID'i arama gerektirmeyen kuantizasyonla 2,65'ten 2,48'e, defter 262 bin koda çıkınca 1,34'e iner, düşük iyidir.](assets/goruntuyu-sozluge-sokmak.svg "Şekil 1 — Pikselden ortak sözlüğe: her aşamanın bedeli")

Aynı kodlar bir **sıkıştırma biçimi** olarak da kullanılabiliyor. 2023'te yapılan küçük bir insan değerlendirmesinde (30 video, 16 kişi) HEVC video standardını geçtiler, VVC ile başa baş kaldılar; piksel piksel sadakatte ise ikisinin de gerisindeler. 82\. makaledeki sinir ses kodlayıcısı da böyleydi: kodlayıcı, kuantize edici ve çözücüden oluşan bir düzen, hem sıkıştırma hem üretim için kullanılabilen tek bir temsil üretiyordu.

## Sıra icat edilmiştir

Şekil 1'in dördüncü kutusu bir varsayım taşıyor: dizi modeli, token'ların bir sırası olduğunu varsayar. Metinde bu varsayım bedava, çünkü sıra verinin kendi sırası. Görüntüde değil; soldan sağa, yukarıdan aşağıya taramak bizim kararımız.

Bunun zararı ilk akla geldiği yerde değil. "Hücre sağındaki komşuyu göremez, o ilişki kaybolur" diye düşünebilirsin. Ama sıra sağdakine geldiğinde o hücre soldakini görür ve ilişki orada kurulur. İki komşu hücre eşit olasılıkla siyah ya da beyaz olsun ve yüzde 90 aynı renkte çıksın. Önce soldakini üret, ikisinin de siyah olma olasılığı 0,5 × 0,9 = 0,45. Önce sağdakini üret, yine 0,45.

Bu eşitlik, olasılıkları kusursuz bilen bir model için geçerli. Eğitilmiş model onları yaklaşık bilir ve her sıra aynı zorlukta değildir; zarar buradan doğar. Tarama sırasında bir hücre hep üstünden ve solundan gelen ipuçlarıyla tahmin edilir, resmin üstü, altında ne olacağı bilinmeden çizilir. Rastgele sırada ise birkaç adım sonra tuvalin her yanında ipucu vardır. Bir kısıt da 7\. makaledeki nedensel maskeden gelir: önceden üretilmiş hücreler, kendilerinden sonra gelenlere bakıp temsillerini yenileyemez. Tianhong Li ve arkadaşları 2024'te bu iki kısıtı aynı boyda modellerde, aynı kodlarla ve yine her adımda tek hücre üreterek gevşetti. Tarama sırasında FID 19,58. Hücreler rastgele sırayla üretilince 16,22. Üretilmiş hücreler birbirini iki yönde de görebilince 8,75. Kaynak yalnız farkları ölçüyor; ipuçlarıyla kurduğumuz açıklama bizim okumamız.

İkinci zarar hız. 16×16'lık bir ızgara 256 ardışık adım demektir ve 26\. makalede gördüğümüz gibi, tek bir istek varken her adım ağırlıkların tamamını bellekten yeniden okutur. Adım sayısını azaltmanın iki ayrı yolu var.

**Maskeli üretim** sırayı içerikten çıkarır. Model boş bir ızgarayla başlar, bütün hücreleri paralel tahmin eder, en emin olduklarını sabitler, kalanları yeniden boşaltıp tekrar dener. Huiwen Chang ve arkadaşları 2022'de 256 adımı sekiz tura indirdi ve 48 kata varan hızlanma bildirdi. Toplam iş azalmış değil: sekiz turun her birinde 256 hücrenin hepsi işlenir, bu 2.048 hücre eder; önbellekli tarama toplam 256 hücre işler. Hız, işin yan yana yapılmasından geliyor.

**Ölçek ölçek üretim** sırayı korur ama adımın ne olduğunu değiştirir: sonraki token yerine sonraki ölçek. Model önce kaba bir çözünürlükte bütün görüntüyü üretir, sonra daha ince bir ölçekte, sonra daha da ince. Keyu Tian ve arkadaşlarının 2024'teki ölçümünde, boyu yaklaşık aynı iki modelde üretim düzeni bu biçime çevrilince FID 18,65'ten 5,22'ye, süre yüzde 1,3'üne iniyor.

## Tek gövde: erken kaynaşma ve ölçülmüş bedeli

81'de görüntüyü önce ayrı eğitilmiş büyük bir görüntü ağı işliyor, dil modeli onun sonucunu okuyordu. Tek sözlükte ise kodlar doğrudan gövdeye girer; görmeyi de üretmeyi de aynı ağırlıklar öğrenir. Bu düzene **erken kaynaşma** (early fusion) deniyor. 2024 tarihli Chameleon bunun en saf örneği: 512×512'lik bir görüntü 8.192 kodluk bir defterden 1.024 token'a çevriliyor, metinle aynı dizide yer alıyor ve tek bir Transformer tek bir softmax ile ikisini birden üretiyor. Ortak sözlüğün 65.536 satırından 8.192'si görüntü kodlarına ayrılmış. Eğitim kümesinde 2,9 trilyon token'lık metin ve 1,4 milyar metin-görüntü çifti var.

Ayrı eğitilmiş parçaların birbirine bağlandığı yere dikiş diyelim. Burada gövdenin içinde dikiş yok, ama iki ucunda var: görüntüyü ayrı eğitilmiş bir kodlayıcı numaralıyor, ayrı bir çözücü geri çiziyor.

Bedeli gövde ödüyor. İki modalite bütün ağırlıkları paylaşıyor, istatistikleri ise farklı. Bir veride sıradaki token çoğu zaman birkaç adaya iner; başka birinde çok sayıda aday birbirine yakın olasılık alır. Bu yayılmışlığa entropi denir. Chameleon'un yazarları, entropileri çok farklı iki modalitenin ortak ağırlıklar üzerinde **yarıştığını**, her birinin vektörlerin uzunluğunu (normunu) azar azar büyüttüğünü ve sonunda eğitimin ıraksadığını, yani kaybın toparlanamayacak biçimde bozulduğunu anlatıyor.

Büyümeyi kendiliğinden durduran bir şey yok, çünkü softmax puanların düzeyini değil aralarındaki farkı görür. (2; 1; 0) puanları ile (102; 101; 100) puanları aynı olasılıkları verir: 0,665, 0,245 ve 0,090. Düzey yavaşça yükselirken kayıp değişmez, uyarı da gelmez. Sorun, sayılar saklandıkları biçime sığmayınca başlar. Eğitimde yaygın kullanılan bf16 biçiminde 256 ile 512 arasında yalnız çift sayılar yazılabilir. (302; 301; 300) puanları orada (302; 300; 300) olur ve olasılıklar 0,787, 0,107, 0,107'ye kayar. Bu iki hesap bizim; kaynak nedeni söylüyor, örneği vermiyor.

Kararsızlık model 8 milyar parametrenin, veri 1 trilyon token'ın üstüne çıkınca, çoğu kez eğitimin geç aşamalarında görüldü. Görüntü üretimi kapatılan denemelerde görülmedi. Çare, softmax'a giren büyüklükleri tutmak oldu: dikkatte sorgu ve anahtarlar normalleştirildi, çıktı puanlarının düzeyine küçük bir ceza eklendi, 34 milyarlık modelde blok içindeki normalleştirmenin yeri de değişti. Bu ve benzeri önlemlerle 7 ve 34 milyar parametreli iki modelin eğitimi de tamamlandı.

Diziye giren her görüntü bağlam penceresinde de yer kaplar ve bu yeri kodlayıcı belirler. AnyGPT bir görüntüyü 32 token'a indiriyor, Chameleon 1.024'e, Emu3 512×512'lik bir görüntüyü 4.096'ya. Chameleon'un 4.096 token'lık penceresine üç görüntü koyduğunda metne ancak bin token kalır.

Ses bu düzene daha hazır geldi. 82'deki akustik token'lar sıkıştırma için zaten ayrıktı. Jun Zhan ve arkadaşlarının ACL 2024'te sunduğu AnyGPT metin, görüntü, konuşma ve müziği ayrık dizilere çevirip hepsini tek bir dil modelinden geçiriyor. Modelin yapısı değişmiyor, yalnız sözlüğü genişliyor. Ama 32 kodluk kaba taslaktan görüntüyü ayrı bir difüzyon modeli çiziyor, konuşmanın ayrıntısını da başka bir model ekliyor.

İddianın en ileri hâli Emu3: 2024'te ön baskı, 2026'da *Nature*'da hakemli yayın. Sonraki token tahminiyle eğitilen model, görüntü üretiminde ve görüntü-dil anlamada 2023 ve 2024'ün bilinen uzman modelleriyle (SDXL, LLaVA-1.6) eşit başarım bildiriyor. Ön baskı bu modelleri geçtiğini söylüyordu; hakemli sürümün iddiası eşitlik. Ortak olan ön eğitim; üretim ve anlama için ardından ayrı son eğitimler yapılıyor.

## Görüntü nerede başlar, nerede biter?

Tek dizide çalışan bir model, görüntünün nerede başlayıp nerede bittiğini nereden biliyor? Geçişi kendisi bildiriyor: görüntüye başlayacağı yerde özel bir işaret token'ı üretiyor. Chameleon'un üretim kodu metin yazılırken her token'a bakıp bu işareti arıyor. Yalnız görüntü istendiğinde de 30\. makaledeki kısıtlı üretimi kullanıyor: görüntü kodu olmayan token'lar maskeleniyor.

Bitişi bilmenin iki yolu var. Chameleon bütün görüntüleri 512×512'ye getirdiği için boy sabit, 1.024 kod. Emu3'te boy değişebiliyor; çözünürlük, kodlardan önce kısa bir metin olarak diziye yazılıyor.

30'daki kısıtın neyi garanti ettiği burada da aynı: token dizisinin gerçekten bir görüntüye çözülebilmesi. Garanti etmediği şey, görüntünün istenen görüntü olması. Oradaki alt-kelime sınırı sorunu ise burada doğmuyor, çünkü her görüntü kodu tek bir token. Kalan duyarlılık sınırda: Chameleon'da başlangıç işaretinden sonra 1.024'ten az ya da çok kod üretilirse dizi bir görüntüye çözülemez. Bu bizim çıkarımımız, kaynak bunu ayrıca ölçmüyor.

## Ayrık olmak zorunda mı?

Ayrık kod ne kazandırıyordu? Sonlu bir listede softmax iki şeyi hazır verir. Her seçeneğin bir olasılığı olur, yani 5\. makaledeki gibi doğru cevaba verilen olasılıktan bir kayıp hesaplanır. O olasılıklara göre çekiliş yapılır, yani elinde bir örnekleyici de vardır. Dizi modeline gereken bu ikisidir: her konumda, öğrenilebilen ve içinden çekiliş yapılabilen bir dağılım.

Sürekli bir vektörde "en yakın sayıyı tahmin et" demek ikisini de vermez. Bir yer yarı yarıya siyah (0) ya da beyaz (1) olabiliyorsa, kare hatayı en küçük yapan tek tahmin 0,5'tir. Model, gerçekte hiç görülmeyen bir gri çizer.

Sürekli değerlerin dağılımını öğrenmenin yolunu 83'te görmüştük: difüzyon. Tianhong Li ve arkadaşları onu bütün görüntüden tek bir parçaya indiriyor. Gövde her konum için bir vektör çıkarıyor; küçük bir ağ o vektöre bakıp yalnız o parçayı gürültüden temizliyor. Kayıp, parçaya eklenen gürültünün ne kadar yanlış tahmin edildiği; gövde ile küçük ağ bu kayıpla birlikte eğitiliyor. Aynı yerden bazen siyah, bazen beyaz çekiliyor. Kuantize ediciye gerek kalmıyor, dizi modeli yerinde duruyor. Yukarıda andığımız deney, sırayı ve hücrenin nasıl yazıldığını aynı boydaki modellerde ayrı ayrı değiştiriyor. Sürekli sütunda kodlayıcı da başka: baştan yuvarlamasız eğitilmiş ve görüntüyü daha iyi koruyor, geri çizim FID'i 5,87 yerine 1,43. Tablodaki sayılar kılavuzluksuz üretim FID'i (ImageNet 256×256):

| Sıra ve bakış | Kodla | Sürekli parçayla |
| --- | --- | --- |
| Tarama sırası, tek yönlü | 19,58 | 19,23 |
| Rastgele sıra, tek yönlü | 16,22 | 13,07 |
| Rastgele sıra, iki yönlü | 8,75 | 3,43 |

İlk satırda sürekli parçaya geçmek neredeyse hiçbir şey değiştirmiyor. Kazanç, sıra da gevşetilince ortaya çıkıyor. Bunu şöyle okuyabiliriz: model hücreleri kötü tahmin ederken kaybolmuş ayrıntı göze batmaz; tahmin iyileştikçe sınırı kodlayıcının koruduğu ayrıntı koymaya başlar.

Eldeki kodlayıcıda yuvarlamayı atlamak bu kazancı getirmeye yetmiyor. Aynı çalışma, her adımda birden çok hücre üreten düzende araya bir basamak koydu: kodlar için eğitilmiş kodlayıcı aynı kaldı, yuvarlamadan önceki vektörleri difüzyon kaybıyla öğrenildi. FID 8,79'dan ancak 7,82'ye indi. Yuvarlamasız eğitilmiş kodlayıcıya geçilince 3,50 oldu. Yazarlar bu ikinci farkı, o kodlayıcının görüntüyü çok daha iyi geri çizmesine bağlıyor.

Chunting Zhou ve arkadaşlarının ICLR 2025'te sunduğu Transfusion aynı fikri metinle birleştiriyor: tek bir Transformer, tek dizi, iki kayıp. Metin token'larında sonraki token tahmini, görüntü parçalarında difüzyon kaybı. Dikiş bu kez kaybın kendisinde. Şekil 2 üç düzeni dikişin yerine göre karşılaştırıyor. Transfusion'ın karşısına Chameleon'un tarifiyle eğitilmiş modelleri koyuyorlar; beş ayrı boyda, 0,5 trilyon token'la:

- Eşit işlem sayısında, metinden görüntü üretiminde yaklaşık **iki kat** daha iyi FID (7 milyar parametrede 16,8'e karşı 29,6).
- Görüntüden metne üretimde Chameleon düzeninin başarısına, işlemin yalnızca **yüzde 21,8**'iyle ulaşılıyor.
- **Metinden metne** üretimde bile eşitlenme, işlemin yüzde 50 ile 60'ında geliyor.

Bu farkı da yalnız yuvarlamaya yazma. Karşılaştırılan iki paket: bir yanda kod, ortak kayıp, tek yönlü bakış ve kararlılık önlemleri; öbür yanda sürekli parça, ayrı kayıp ve görüntünün parçaları arasında iki yönlü bakış. Son maddenin payı tek başına büyük. Görüntü parçalarını, bu karşılaştırmadaki gibi basit bir doğrusal katmanla alan 0,76 milyarlık Transfusion modelinde iki yönlü bakış kapatılınca FID 20,3'ten 61,3'e bozuluyor.

Metindeki kayıp da göründüğünden başka bir yerden geliyor. Yine 0,76 milyar parametrede, 5'teki perplexity ile (düşük iyi) ölçülmüş: yalnız metinle eğitilen model 10,1. Aynı metin, Chameleon'un kararlılık önlemleriyle 11,0. Görüntü kodları da eklenince 11,8. Kaybın yaklaşık yarısı diziye tek bir görüntü girmeden, eğitimi ayakta tutan önlemlerden doğuyor. Kalanının nedeni ölçülmedi. Transfusion'ın metin sonucu 10,4; o da bir şey kaybediyor, ama daha az.

Ters yönde bir ölçüm de var. Emu3 ekibi 1,5 milyar parametreli iki modeli aynı veriyle eğitti; kod kullanan model, eşit hesapta istenen nesnelerin doğru çizilip çizilmediğini ölçen GenEval'de difüzyonla aynı düzeyde kaldı. İki grubun sonucu birbirini tutmuyor; kodlayıcıları, hesapları ve ölçütleri de farklı olduğu için buradan tek bir kazanan okunamıyor.

![Üç satırlı karşılaştırma; sütunlar düzen, ne ortak, dikiş nerede, ne biliniyor. Tek ortak sözlük (Chameleon): gövde, sözlük ve kayıp ortak; dikiş uçlarda, ayrı kodlayıcı ve çözücüde; eğitim ıraksadı, norm önlemleriyle tamamlandı, görüntü üretimi kapalıyken ıraksama yok. Kodları yazan dil modeli ve ayrı çizici (AnyGPT): gövde ve sözlük ortak; dikiş çıktıda, görüntüyü ayrı bir difüzyon modeli çizer; görüntü başına 32 kod. Tek gövde, iki kayıp (Transfusion): gövde ve dizi ortak, görüntü sürekli kalır; dikiş kayıpta, metinde token tahmini, görüntüde difüzyon; Chameleon tarifine karşı eşit işlemde FID 16,8'e karşı 29,6. Altta not: üçüncü satırın farkı yalnız yuvarlamadan gelmiyor, iki eğitim tarifi karşılaştırılıyor.](assets/birlestirmenin-uc-yolu.svg "Şekil 2 — Birleştirmenin üç yolu: dikiş nerede, ne biliniyor")

## Modaliteler yarışır da yardımlaşır da

Aynı gövdeyi paylaşmak her zaman zarar mı? Armen Aghajanyan ve arkadaşlarının ICML 2023'te sunduğu çalışma 9\. makaledeki ölçek yasalarını karışık modaliteli modellere taşıyor ve yasaya, tek tek modalitelerin katkılarının yanına bir **etkileşim terimi** ekliyor. Terim, iki modalitenin ortak modelde, ayrı iki modeldekinden daha kötü mü daha iyi mi öğrenildiğini gösteriyor.

Bu terimin işareti ölçekle değişebiliyor. Konuşma ile metin için yasa, sınırın yaklaşık 28 milyar parametre ve 45 milyar token'da aşılacağını öngörüyor: altında birbirlerinin öğrenmesini bozuyorlar, üstünde yardım ediyorlar. 30 milyar parametreli deney öngörüyü doğruladı. Sayılar bu çifte ait; görüntü ile metin için ayrıca ölçmek gerekir. Bu yarışı Chameleon'daki norm büyümesiyle karıştırma: orada eğitim bozuluyordu, burada eğitim yürüyor ama iki veri türü ortak modelde, ayrı ayrı olduğundan daha kötü öğreniliyor.

Ölçme tarafında birleşik modeller iki ayrı cetvelle birden sınanmak zorunda: üretimde 83'teki nesne odaklı hizalama ölçütleri, anlamada 81'deki çok modlu sınavlar. Hangi ölçütleri seçtiğin sıralamayı değiştirir; 71\. makale buna ölçüt piyangosu demişti. "Birleşik model uzmanı geçti" cümlesi, hangi tarafın ölçüldüğü söylenmeden bir şey ifade etmiyor.

## Birleşik modellerin disiplini

Her şey token mı? Dizinin öğesi anlamında evet: görüntü de ses de parçalara ayrılıp metinle aynı diziye girebilir. Sözlüğün satırı anlamında hayır: parçanın bir numarası olması gerekmez. Numara, modele her konumda bir olasılık dağılımı vermenin en kolay yoludur; difüzyon kaybı aynı işi numarasız yapar. Hangisinin önde olduğu ise kapanmış bir soru değil. Kodlar iyileştikçe fark daralıyor ve sonuç kodlayıcıya, hesaba, ölçüte göre değişiyor.

Bir iş için seçim yapıyorsan önce çıktıya bak. Çıktı yalnız metinse bunların hiçbirine gerek yok, 81'deki bağlantı yeter. Görüntü de üretilecekse modele hiç dokunmadan kendi görüntülerinden birkaçını kodlayıp geri çöz ve neyin kaybolduğuna bak; o kayıp senin işinde önemliyse o kodlayıcı üzerine kurulmuş model de işini görmez. Önce ayrıntıyı daha iyi koruyan bir kodlayıcı dene; kayıp yuvarlamadan geliyorsa yuvarlamasız eğitilmiş bir kodlayıcıyla numarasız yola geç. Sonra aynı hesapla yalnız metin eğitilmiş bir modele göre metin başarısının ne kadar düştüğünü sor.

### Sırada ne var

Bu makale boyunca bir şeyi sabit tuttuk: modelin her token için bütün parametrelerini çalıştırdığını. Maliyet üzerine söylediğimiz her şey buna dayanıyor. Peki parametre sayısı ile her token için harcanan hesabı birbirinden ayırmak mümkün olsaydı?

## Kaynakça

- van den Oord, A., Vinyals, O. & Kavukcuoglu, K. (2017). *Neural Discrete Representation Learning*. NeurIPS 2017. [Bağlantı](https://papers.nips.cc/paper_files/paper/2017/hash/7a98af17e63a0ac09ce2e96d03992fbc-Abstract.html)
- Esser, P., Rombach, R. & Ommer, B. (2021). *Taming Transformers for High-Resolution Image Synthesis*. IEEE/CVF CVPR 2021. [Bağlantı](https://openaccess.thecvf.com/content/CVPR2021/html/Esser_Taming_Transformers_for_High-Resolution_Image_Synthesis_CVPR_2021_paper.html)
- Chameleon Team (2024). *Chameleon: Mixed-Modal Early-Fusion Foundation Models*. Hakemli bir yerde yayımlandığı doğrulanamadı; okunan sürüm arXiv:2405.09818. [Bağlantı](https://arxiv.org/abs/2405.09818)
- Emu3 Ekibi: Wang, X., Cui, Y., Wang, J., Zhang, F., Wang, Y. ve ark. (2026). *Multimodal learning with next-token prediction for large multimodal models* (ön baskı adı: *Emu3: Next-Token Prediction is All You Need*). Nature, 650, s. 327–333. [Bağlantı](https://doi.org/10.1038/s41586-025-10041-x)
- Yu, L., Lezama, J., Gundavarapu, N. B., Versari, L., Sohn, K., Minnen, D., Cheng, Y., Gupta, A., Gu, X., Hauptmann, A. G., Gong, B., Yang, M.-H., Essa, I., Ross, D. A. & Jiang, L. (2024). *Language Model Beats Diffusion — Tokenizer is Key to Visual Generation*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/036912a83bdbb1fd792baf6532f102d8-Abstract-Conference.html)
- Li, T., Tian, Y., Li, H., Deng, M. & He, K. (2024). *Autoregressive Image Generation without Vector Quantization*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/66e226469f20625aaebddbe47f0ca997-Abstract-Conference.html)
- Chang, H., Zhang, H., Jiang, L., Liu, C. & Freeman, W. T. (2022). *MaskGIT: Masked Generative Image Transformer*. IEEE/CVF CVPR 2022. [Bağlantı](https://openaccess.thecvf.com/content/CVPR2022/html/Chang_MaskGIT_Masked_Generative_Image_Transformer_CVPR_2022_paper.html)
- Tian, K., Jiang, Y., Yuan, Z., Peng, B. & Wang, L. (2024). *Visual Autoregressive Modeling: Scalable Image Generation via Next-Scale Prediction*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/9a24e284b187f662681440ba15c416fb-Abstract-Conference.html)
- Zhan, J., Dai, J., Ye, J., Zhou, Y., Zhang, D., Liu, Z., Zhang, X., Yuan, R., Zhang, G., Li, L., Yan, H., Fu, J., Gui, T., Sun, T., Jiang, Y. & Qiu, X. (2024). *AnyGPT: Unified Multimodal LLM with Discrete Sequence Modeling*. ACL 2024. [Bağlantı](https://aclanthology.org/2024.acl-long.521/)
- Zhou, C., Yu, L., Babu, A., Tirumala, K., Yasunaga, M., Shamis, L., Kahn, J., Ma, X., Zettlemoyer, L. & Levy, O. (2025). *Transfusion: Predict the Next Token and Diffuse Images with One Multi-Modal Model*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/12678c3948153f4bc391f51e2082bd6e-Abstract-Conference.html)
- Aghajanyan, A., Yu, L., Conneau, A., Hsu, W.-N., Hambardzumyan, K., Zhang, S., Roller, S., Goyal, N., Levy, O. & Zettlemoyer, L. (2023). *Scaling Laws for Generative Mixed-Modal Language Models*. ICML 2023. [Bağlantı](https://proceedings.mlr.press/v202/aghajanyan23a.html)
