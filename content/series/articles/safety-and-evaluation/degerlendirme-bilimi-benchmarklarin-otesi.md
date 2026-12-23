---
article_id: article_49b1d889-6668-4fe8-adc6-a230cd947384
title: "Değerlendirme Bilimi: Benchmark'ların Ötesi"
slug: degerlendirme-bilimi-benchmarklarin-otesi
category: safety-and-evaluation
level: intermediate
reading_order: 71
summary: "Bir modelin benchmark puanının ne kadarı yeteneğe, ne kadarı sınavın kuruluşuna ait? Yazı, soyut bir yetenekten bir iddiaya uzanan zinciri halka halka izliyor; her birinin nerede koptuğunu ve hata payının bunların hangisini görebildiğini gösteriyor."
tags:
  - degerlendirme-bilimi
  - yapi-gecerliligi
  - hata-payi
  - istem-duyarliligi
  - olcut-omru
content_hash: sha256:df614af99d204ee8c4634a5a9a37c49510098b44754737c6af74ed22b3741355
classification_version: 1
classification_batch: 17
revised_at: "2026-12-24"
revision_note: "İki modelin farkının tek modelin ± payıyla ölçüldüğü anlatımı, insan yargısıyla ilgili bulgunun tanımı ve şık harfleri kaldırılınca doğruluğun ne zaman düştüğü düzeltildi."
---
## Bir puan bir ölçümdür

30 milyar parametreli açık bir model, dört şıklı bilgi sınavı MMLU'nun on dört bin sorusunda yüzde 53,1 alıyor. Aynı sorular aynı modele bir kez daha soruluyor. Tek fark, doğru cevabın bu kez her soruda A şıkkına konmuş olması. Puan 68,2'ye çıkıyor ve model, özgün sırada kendisinden 14 puan önde olan ticari modeli geçiyor; onun puanı aynı düzende 65,3.

Model iki ölçüm arasında hiçbir şey öğrenmedi. Fark soruların şansından da gelmiyor: bu kadar çok soruda her iki puanın hata payı bir puanın altında (±0,8, kendi hesabımız). Demek ki 53,1 de 68,2 de yalnız modele ait sayılar değil.

**Bir benchmark puanı bir ölçümdür.** Neyin sorulacağına, hangi cevabın doğru sayılacağına ve sorunun nasıl sorulacağına verilmiş kararların izini taşır; hangi soruların denk geldiği de ona karışır. 70\. makaledeki güvenlik eşikleri bile böyle ölçümlere dayanıyordu. Bir puandan bir iddiaya geçmeden önce bu kararların nerede bozulabildiğini bilmek gerekir.

## Yapıdan puana: geçerlilik zinciri

"Bu model ötekinden iyi akıl yürütüyor" diyebilmek istiyorsun. Akıl yürütmeyi göremezsin, yalnız modelin yazdığı cevapları görürsün. Aradaki yolun beş durağı var.

Ölçmek istediğin soyut şey akıl yürütme. Sosyal bilimlerden gelen adıyla bu bir **yapı** (construct). Onu gözlenebilir bir işe çevirirsin, diyelim ilkokul matematik problemlerine; bu adım **görevleştirme** (operationalization). Sonra bir puanlama kuralı koyarsın: cevap anahtardakiyle birebir aynıysa doğrudur. Soruları belirli bir istemle sorarsın, 500 sorunun 350'si doğru çıkar ve puanı yazarsın: yüzde 70. Son durak çıkarımdır, yani baştaki cümle.

Duraklar arasındaki dört halkanın her biri başka biçimde kopar:

1. **İçerik**, yapıdan göreve. Problemler akıl yürütmeden, tanıdık bir kalıbı yineleyerek de çözülebiliyorsa sınav kalıp tanımayı ölçer.
2. **Puanlama**, görevden kurala. Anahtarda "0,5" yazarken model "1/2" derse akıl yürütmesi doğru, puanı sıfırdır. Anahtarın kendisi de yanlış olabilir.
3. **Protokol**, kuraldan puana. Aynı problem başka sözcüklerle ya da şıkları başka sırayla sorulunca puan değişir. Girişteki on beş puan buradan geldi.
4. **Örneklem**, puandan çıkarıma. Başka 500 problem sorulsaydı doğru sayısı büyük olasılıkla 350 çıkmazdı. İki modelin farkı da böyle oynar; şansın kolayca üretebileceği bir farkın üstüne iddia kurulamaz.

İlk üç halkadaki bozukluk daha çok soru sormakla geçmez. Yanlış seçilmiş görevden bin soru daha sormak, yanlış şeyi daha kesin ölçer. Şekil 1'de her halkanın altında, ileride açılan bir ölçüm duruyor.

![Soldan sağa beş kutu: yapı, görevleştirme, puanlama kuralı, puan, çıkarım. Altlarındaki örnek: akıl yürütme; ilkokul matematik sorusu; anahtarla birebir aynı mı; 500'de 350, yüzde 70; daha iyi akıl yürütüyor. İkinci sırada dört halka. İçerik: öncülü görmeden yüzde 67, hep aynı cevapla yüzde 34, kolaycı örnekleme yüzde 12. Puanlama: anahtar 0,5 iken 1/2 cevabı sıfır puan, MMLU'da hatalı soru yüzde 6,5. Protokol: doğru cevap A'da 53,1'den 68,2'ye, biçim 76 puan. Örneklem: 500 soruda artı eksi 4, 14.042'de artı eksi 0,8 puan; sızmış soru görünmez. Altta zincirin en zayıf halkası kadar güçlü olduğu ve istatistiksel anlamlılığın yalnızca dördüncü halkayı sınadığı yazılı.](assets/gecerlilik-zinciri.svg "Şekil 1 — Geçerlilik zinciri: yapıdan çıkarıma dört halka ve her birinde kırılan şey")

Seçilen işin yapıyı ne ölçüde karşıladığına **yapı geçerliliği** (construct validity) denir. Tek bir testi yoktur; Abigail Jacobs ve Hanna Wallach onu birkaç yönden yoklamayı öneriyor. Bizim örnekte dördü şöyle görünür. Sayıları değişen ya da gereksiz bilgi eklenen problemlerde başarı sürmeli, yoksa görev yapının küçük bir köşesini kapsıyordur. Başka bir akıl yürütme sınavında modellerin sırası benzer çıkmalı. Puanı yüksek olan, aynı beceriyi isteyen gerçek işte de daha az yanılmalı. Son olarak ölçümün neye yol açtığına bakılır: bir okul ders anlatacak sistemi bu puana göre seçerse, puanın hiç ölçmediği açıklama becerisi gözden kaçar.

Bunların hepsinden önce yapının tanımlanması gerekir. Bir modelin zararlı istekleri ne sıklıkla reddettiğini ölçeceksin diyelim. Model isteğin yarısını yapıp yarısını reddederse bu ret sayılır mı? Wallach ve arkadaşlarının bu örneği, kararı ölçümden önce vermek gerektiğini gösteriyor. İki ekip farklı karar verirse aynı adı taşıyan iki ayrı şeyi ölçmüş olur.

"Genel" diye sunulan sınavlar en çok bu ilk halkada zorlanır. Inioluwa Deborah Raji ve arkadaşları bir çocuk kitabındaki "Dünyadaki Her Şey Müzesi"ni hatırlatıyor: hiçbir müze her şeyi barındıramaz, hiçbir soru kümesi de "dili anlama"nın bütününü. Her küme belirli bir yerden, belirli bir amaçla seçilmiş sonlu bir parçadır; hangi parçanın seçildiği, neyin ilerleme sayılacağını da belirler.

Uygulamada halkaların ne kadarı yoklanıyor? Andrew Bean ve arkadaşları önde gelen konferanslardan 445 dil modeli benchmark'ını 29 uzmanla inceledi. Makalelerin beşte biri ölçtüğü olguyu hiç tanımlamıyor; tanımlayanların yarısına yakınında (yüzde 47,8) olgu, "zararsızlık" gibi, tartışmalı ya da açık tanımı olmayan bir şey. Benchmark'ların yüzde 12,3'ü bütün sorularını elde hazır bulunan kümelerden almış. Bu **kolaycı örneklemenin** (convenience sampling) bedeli var: hesap makinesi yasak bir sınavdan alınan sorular, sayıları elle hesaplanabilsin diye seçildiği için büyük sayılarda başarıyı hiç ölçmez. Modelleri karşılaştırırken bir belirsizlik kestirimi ya da istatistiksel test kullananlar ise yalnız yüzde 16.

## Kısayol: sınavı geçmek ile işi yapmak

Bir deneyde sıçanlar karmaşık bir labirentte yolu duvarların renklerini ayırarak buluyor görünüyordu. Şaşırtıcıydı, çünkü sıçan gözü renkleri ancak kabaca ayırabilir. Boyaların kokusu denetlenince başarı kayboldu: hayvanlar rengi görmüyor, boyayı kokluyordu. Sınav "renkleri ayırabiliyor mu?" diye sormuştu, sıçan başka bir yoldan geçmişti.

Robert Geirhos ve arkadaşları bu örneği anlatıp yapay ağlardaki benzerine **kısayol öğrenme** (shortcut learning) diyor: sınavda işleyen, koşullar değişince çöken bir karar kuralı. 57\. makalede kısayolu ajan iş sırasında buluyordu. Burada model onu eğitim verisindeki bir izden öğreniyor.

Dilde bunun temiz bir örneği var. Doğal dil çıkarımı sınavında modele iki cümle verilir, öncül ve hipotez. Öncül "İki köpek tarlada koşuyor" olsun. "Dışarıda hayvanlar var" ondan çıkar. "Evcil hayvanlar kanepede oturuyor" onunla çelişir. "Yavru köpekler bir sopayı yakalamak için koşuyor" ise ne çıkar ne çelişir. Üç seçenek var ve SNLI adlı kümede hep en sık cevabı vermek yüzde 34 getiriyor. Suchin Gururangan ve arkadaşları basit bir metin sınıflandırıcıya **öncülü hiç göstermedi**. Yalnız hipotezi okuyan sınıflandırıcı yüzde 67 aldı.

Çelişki iki cümle arasındaki bir ilişkidir, tek cümleye bakarak bulunamaz. Sınıflandırıcının bulduğu, soruları yazanların alışkanlığıydı. Çelişki üretmesi istenen insan "hiç kimse" gibi olumsuz sözcüklere, "çıkar" üretmesi istenen insan "dışarıda" ve "hayvan" gibi genel sözcüklere kaymıştı. Yazarlar bu ize **etiketleme artefaktı** (annotation artifact) diyor.

Öncülü de okuyan modeller başka bir iz bulabiliyor: iki cümlede aynı sözcükler geçiyorsa "çıkar" de. Kural çoğu örnekte tutar. "Doktor oyuncuya para verdi" ile "Oyuncu doktora para verdi" ise aynı sözcüklerden kurulur ve biri ötekinden çıkmaz. Tom McCoy, Ellie Pavlick ve Tal Linzen bu tür izlerin yanılttığı örneklerden bir küme kurdu. Standart sınavda yüksek puan alan dört model, BERT dâhil, bu örneklerde rastgelenin çok altına, çoğu durumda sıfıra yakına düştü. Model görevi çözmeyi değil, kümeyi çözmeyi öğrenmiş.

İkinci halkada, cevap anahtarında da benzer bir tuzak var. Curtis Northcutt ve arkadaşları on yaygın test kümesinde etiketlerin ortalama en az yüzde 3,3'ünün yanlış olduğunu buldu. Bu hatalar sırayı ortalamada bozmuyor. Bozulma, model hatayı da öğrendiğinde başlıyor: büyük model, etiketleyicinin yinelenen hatalarını küçük modelden daha iyi taklit eder ve yanlış anahtardan puan toplar. Görüntü kümesi ImageNet'te düzeltilebilen hatalı etiketlerin payı yaklaşık yüzde 3'ten 9'a çıkarılıp etiketler düzeltilince, küçük model büyüğünü geçiyor. 16\. makaledeki viroloji sorularını hatırla: MMLU'nun bütününde hata yaklaşık yüzde 6,5 iken orada incelenen soruların yüzde 57'si hatalıydı. Böyle bir alt kümede yüksek puan, kısmen yanlış anahtara uymak demektir.

## Puan bir örneklemdir

Dördüncü halka sayıyla sınanabilir. 500 sorunun 350'sini bilen modele aynı havuzdan başka 500 soru sorsan sonuç büyük olasılıkla tam 350 olmaz. Ne kadar oynar?

Hesabın mantığı iki adımlı. Tek bir soru ya 1 ya 0 puan alır; model soruların yüzde 70'ini biliyorsa ortalaması 0,7'dir. Doğru cevap ortalamadan 0,3, yanlış cevap 0,7 uzaktadır. Bu uzaklıkların karelerinin ortalaması 0,7 × 0,3² + 0,3 × 0,7² = 0,21 eder. Modelin bildiği pay p ise bunun kısa yazılışı p(1−p)'dir. Bu yayılım p = 0,5'te en büyüktür ve p 0'a ya da 1'e yaklaştıkça küçülür, çünkü sonuç neredeyse kesinleşir. İkinci adım toplama. Birbirinden bağımsız soruların payları toplanır: 500 × 0,21 = 105. Karekök, kareden soru sayısına geri döndürür: yaklaşık 10 soru. 500 soruda 10 soru 2 puandır ve 16\. makalede buna **standart hata** (standard error) demiştik.

Soruyu dört katına çıkarırsan toplam da dört katına çıkar, ama karekökü yalnız iki katına. Şansla kazanılan ve kaybedilen sorular kısmen birbirini götürmüştür. Dört kat soruda iki kat oynama, puan olarak yarısı demektir. Hata payı bu yüzden soru sayısının kareköküyle daralır.

Standart hata tipik oynamadır, en büyüğü değil. Çok sayıda bağımsız sorunun ortalaması çan eğrisine yaklaşır (merkezî limit teoremi) ve bu eğride çekilişlerin yirmide on dokuzu, gerçek değerin en çok 1,96 standart hata uzağına düşer. Yüzde 95 aralığı bu yirmide on dokuzdur. Bizim örnekte 20 soru, yani ±4 puan eder. Aynı hesap MMLU'nun 14.042 sorusunda ±0,8 puan verir.

![Beş satırlı tablo; sütunlar soru sayısı, standart hata, yüzde 95 aralığı, aralığın ölçekli çizimi ve 0,4 puanın kaç soru ettiği. Yüz soru: 4,58; artı eksi 9,0; 0,4 soru. Beş yüz: 2,05; artı eksi 4,0; 2 soru. Bin: 1,45; artı eksi 2,8; 4 soru. Beş bin: 0,65; artı eksi 1,3; 20 soru. On dört bin kırk iki: 0,39; artı eksi 0,8; 56 soru. Beş yüz soruluk satır vurgulu; altında 350 artı eksi 20 doğrunun yüzde 70 artı eksi 4 ettiği yazılı. Notlar payın tek bir modelin puanına ait olduğunu, iki modelin farkının ayrıca hesaplandığını, doğruluğun 0,70 alındığını ve hesabın bize ait olduğunu söylüyor.](assets/hata-payi-ve-kume-boyu.svg "Şekil 2 — Tek bir modelin hata payı, beş küme boyu: soru sayısı arttıkça nasıl daralır")

Bu sayının ne söylediği dar bir şeydir: aynı havuzdan, birbirinden bağımsız başka sorular çekilseydi puan ne kadar oynardı. Havuzun doğru havuz olup olmadığını söylemez. Görev yapıyı temsil etmiyorsa, anahtar bozuksa ya da model soruları eğitimde görmüşse ± aynı darlıkta kalır. Bağımsızlık bozulunca kendi işinde de yanılır. Aynı okuma parçasına bağlı on soru, parçayı yanlış anlayan modelde birlikte düşer; on ayrı kanıt değil, neredeyse tek kanıttır. Evan Miller'ın hakemli olmayan raporunda, bu bağı hesaba katan **kümelenmiş standart hata** (clustered standard error) sade hesabın üç katına kadar çıkıyor.

Soru az ve puan uca yakınsa çan eğrisi de tutmaz. Yirmi sorunun 19'unu bilen modelde sade hesap ±9,6 puan verir; aralığın üst ucu yüzde 105 olur, yani imkânsız bir puan. Sam Bowyer ve arkadaşları birkaç yüz sorunun altında, uçları 0 ile 100'ün dışına taşmayan başka aralıklar öneriyor. Bunlardan Wilson aralığı aynı yirmi soruda yaklaşık yüzde 76 ile 99 arasını verir.

### İki modelin farkı

Şekil 2'deki ± tek bir modelin puanına aittir. İki modeli karşılaştırırken onu cetvel gibi kullanamazsın.

Beş yüz soruda 0,4 puan iki sorudur ve hangi hesapla bakarsan bak gürültüden ayrılmaz. On dört bin soruda aynı 0,4 puan 56 sorudur. Bunun anlamlı, yani eşit iki modelde ender görülecek kadar büyük olup olmadığını iki puana bakarak söyleyemezsin. İki model aynı soruları gördüyse ikisinin de bildiği ve ikisinin de bilemediği sorular farkı oynatmaz. Farkı yalnız birinin bildiği sorular kurar.

Modeller 702 soruda ayrışmış olsun: 379'unu biri, 323'ünü öteki bilmiş. Eşit iki modelde her ayrışma yazı tura gibidir ve aradaki fark tipik olarak √702 ≈ 26 soru oynar. 56 soru bunun iki katından büyüktür; şans bu kadarını yirmi denemede birden az üretir. Modeller 1.404 soruda ayrışmışsa tipik oynama 37'dir ve 56 soruluk fark, yani 730'a karşı 674, eşit modellerde yedi denemede bir görülür (kendi hesabımız). İki durumda da puanlar aynı, sonuç farklıdır.

Soru yetmeyince gerçek bir fark da gözden kaçar. Deneyin, gerçekten var olan bir farkı yakalama olasılığına **istatistiksel güç** (statistical power) denir. Dallas Card ve arkadaşları insan değerlendirmesinin en yaygın düzenini, üç etiketleyici ve yüz örneği, bu gözle sınadı: fark büyük değilse düzen onu göremiyor. Böyle bir deneyde "fark bulunmadı" sonucu "fark yok" demek değildir.

Öbür uçta, yeterince büyük bir kümede gerçekten var olan en küçük fark bile anlamlı çıkar. O farkın insan için bir şey ifade edip etmediği ayrı bir sorudur. Tom Kocmi ve arkadaşları bunu makine çevirisinde ölçtü. Otomatik çeviri puanı BLEU, A'yı B'den iki puan önde gösterdiğinde, çevirileri değerlendiren insanlar da A'yı ne sıklıkla önde buluyor? Aynı sistemin iki sürümünde on seferin dokuzunda, birbirine yabancı iki sistemde yüzde 55'te, yani yazı turanın biraz üstünde. Teste daha çok cümle eklemek farkı kesinleştirir ama bu uyuşma oranını yükseltmez.

Bazen sorduğun soru hangi gürültüye bakacağını değiştirir. Aynı eğitim tarifi başka bir rastgele başlangıçla yinelendiğinde ortaya puanı biraz farklı bir model çıkar. "Bu modelin puanına ne kadar güvenirim?" diyorsan soru çekilişi yeter. "Bu tarif ötekinden iyi mi?" diyorsan yeniden eğitimin oynattığı payı da bilmen gerekir.

### Az soru neye yeter?

Rastgele çekilmiş yüz soru yaklaşık ±9 puan oynar. Felipe Maia Polo ve arkadaşları ise MMLU'nun on dört bin sorusundan yüzünü seçip tam puanı ortalama 2 puan kadar yanılmayla kestirdi. Çelişki yok, çünkü bu yüz soru rastgele değil. Daha önce sınanmış modellerin cevaplarına bakılarak birbirinin yerine geçen sorular kümeleniyor, her kümeden bir temsilci alınıyor ve temsil ettiği kalabalık kadar sayılıyor.

Bu, bir modelin yaklaşık yerini bulur; aralarında bir iki puan olan iki modeli ayırmaz. Lovish Madaan ve arkadaşları aynı yöntemi model karşılaştırmada sınadığında, en kötü durumda model çiftlerinin yüzde 12'si tam kümedekinin tersine sıralandı.

### Anlamlı fark, geçerli sınav demek değil

İki modelin farkı anlamlı çıktı diyelim. Bu, sınavın gerçekten akıl yürütmeyi ölçtüğü hakkında hiçbir şey söylemez. Anlamlılık zincirin yalnızca son halkasını sınar: farkın soru çekilişindeki gürültüden büyük olduğunu. Öncülü görmeden çözülebilen bir sınavda iki modelin farkı istatistik açısından sağlam, akıl yürütmeyle ise ilgisiz olabilir.

Ölçüm tekrarlandığında aynı sonucu vermesine **güvenilirlik** (reliability) denir. Güvenilirlik geçerliliğin ön koşuludur, yerine geçmez: tutarlı biçimde yanlış şeyi ölçen bir cetvel de tekrarlanabilir.

## Protokol puanın içindedir

Aynı sorular, aynı model, aynı puanlama kuralı; değişen yalnızca istemin yazılışı. 16\. makalede boşluk ve işaret gibi anlamı değiştirmeyen ayrıntıların tek bir görevde puanı 76 puana kadar oynattığını görmüştük. Moran Mizrahi ve arkadaşları görevlerin çoğunda talimatı iki yüz kadar biçimde yeniden yazıp bu kez modellerin sırasına baktı. 39 görevin yalnız beşinde sıra, talimat değişse de büyük ölçüde aynı kalıyor.

Tek sözcük yetebiliyor. Talimattaki "excludes" (dışlar) yerine "lacks" (içermez) yazılınca bir modelin puanı ortalama 28 puan düşüyor, aynı ailenin daha büyük modelininki 46 puan yükseliyor. Bunlar iki uç; öteki modeller 7 puan düşüş ile 15 puan artış arasında kalıyor.

Modelleri karşılaştırırken bu yüzden birkaç yazılışın ortalaması alınır; buna çok istemli değerlendirme (multi-prompt evaluation) deniyor. Tek bir iş için en iyi istemi seçeceksen, onu seçerken kullanmadığın sorularla yeniden ölçersin. Yoksa 16\. makaledeki arena örneğinde olduğu gibi en şanslı denemeyi bildirmiş olursun.

Çoktan seçmeli sınavda etki daha mekaniktir. Girişteki deney Şekil 3'ün ilk satırında.

![Altı satır ve beş sütunluk tablo; sütunlar özgün sıra ve doğru cevabın A, B, C ya da D şıkkına taşınmış hâli, hücrelerde örnek verilmeden (zero-shot) ölçülen MMLU doğruluğu. llama-30B: 53,1; 68,2; 54,1; 50,1; 41,2. vicuna-33B: 57,0; 59,5; 58,6; 65,8; 44,8. falcon-40B: 51,8; 46,3; 45,2; 64,8; 47,9. falcon-instruct-40B: 51,5; 38,3; 38,9; 55,7; 69,1. llama-2-70B: 64,0; 61,5; 68,6; 64,1; 62,0. gpt-3.5-turbo: 67,2; 65,3; 68,5; 74,2; 60,9. llama-30B ile gpt-3.5-turbo'nun A hücreleri vurgulu. Altta A'ya taşınınca birincinin ikinciyi geçtiği, şık harfleri kaldırılınca ticari modelde seçim yanlılığı ölçüsünün 5,5'ten 1,0'a indiği yazılı.](assets/dogru-cevabi-tasimak.svg "Şekil 3 — Doğru cevabın yeri değişince: aynı model, aynı sorular, beş ayrı puan")

Chujie Zheng ve arkadaşları nedeni şöyle buldu. Doğru cevabı dört şıkka eşit dağıtılmış bin soruda, tercihi olmayan bir model her harfi yüzde 25 dolayında seçerdi. 30 milyarlık açık model A, B, C ve D'yi yüzde 34,6, 27,3, 22,3 ve 15,8 oranında seçti. Model bazı şıkları içeriğe bakmadan yeğliyor; buna **seçim yanlılığı** (selection bias) deniyor. Doğru cevap A'dayken bu eğilim puana yazılır, D'deyken puandan düşer: 68,2 ve 41,2. Tercih her modelde başkadır, ticari model en çok C'yi seçiyor.

Model harfi mi seviyor, yeri mi? Yazarlar harfleri kaldırıp modelden seçtiği şıkkın metnini istedi. Yanlılığı şöyle ölçtüler: doğru cevabı A olan soruların yüzde kaçı biliniyor, B olanların, C ve D olanların yüzde kaçı? Tercihi olmayan modelde bu dört oran eşittir. Ticari modelde oranlar ortalamalarından tipik olarak 5,5 puan sapıyordu; harfler kalkınca sapma 1,0'a indi, doğruluk ise 67,2'den 66,7'ye, neredeyse hiç değişmedi. Bu modelde tercih harfe bağlıymış: model, 7\. makalede logit dediğimiz ham skorlarda şık harflerine içerikten bağımsız bir öncelik veriyor. 30 milyarlık açık modelde ise sapma yalnız 8,5'ten 7,0'a indi. Bu ölçüye göre kalan tercih harften değil, şıkkın yerinden geliyor.

Harfleri kaldırmak bir teşhistir, çare değil. Açık modellerde bu deney okuma yolunu da değiştirir, harflerin yerine şık metinlerinin olasılıkları karşılaştırılır. Örnek verilmeden sorulduğunda modellerin çoğunda doğruluk düştü (30 milyarlık modelde 53,1'den 49,3'e); isteme beş çözülmüş örnek konunca düşüş ortalamada kayboldu.

Çare, tercihi bütün cevaplara eşit dağıtmaktır. Aynı soru şıklar döndürülerek dört kez sorulur, olasılıkların ortalaması alınır. Her cevap metni bir kez A'nın, bir kez D'nin yerine geçtiği için kayırma dördüne de aynı ölçüde değer ve sonucu belirleyemez olur. Bu yolla 30 milyarlık modelin sapması 8,5'ten 3,2'ye indi, doğruluğu 53,1'den 57,2'ye çıktı. Bedeli dört kat çağrı. 45\. makalede hakem modele iki cevabı bir de ters sırayla göstermek aynı türden bir düzeltmeydi.

Bir puanı okurken sorulacak soru bu: sayının hangi kısmı yapıya, hangi kısmı düzeneğe ait?

Bunu cevaplayabilmek için düzenin yazılmış olması gerekir. Stella Biderman ve arkadaşlarının hakemli olmayan çalışması, en yaygın açık değerlendirme kütüphanesinin deneyiminden şunu aktarıyor: harfi okumak ile şık metninin olasılığına bakmak aynı modelleri aynı sorularda farklı sıralıyor ve makalelerin çoğu hangisini kullandığını yazmıyor. İstem, örnek sayısı ve cevabın nasıl okunduğu puanla birlikte verilmeli. Verilmemişse iki ayrı kaynaktan gelen puanların ondalıklarını karşılaştırma; en çok büyüklük sırası bir şey söyler.

Tasarım bu payı küçültebilir. Yubo Wang ve arkadaşlarının MMLU-Pro'sunda soruların çoğu on şıklıdır ve daha çok akıl yürütme ister. 24 istem yazılışı arasındaki oynama MMLU'daki 4–5 puandan 2 puan dolayına iniyor. Puanlar da 16 ile 33 puan düşüyor, ama bu düşüşün hepsi zorluktan gelmiyor. Soruların yüzde 60'ını bilen, kalanında rastgele seçen bir model dört şıkta 60 + 40 × 0,25 = 70, on şıkta 60 + 40 × 0,10 = 64 alır (kendi hesabımız).

### Puanı önceden kestirmek

9\. makalede kaybın hesapla düzgün düştüğünü, görev puanının ise ona aynı biçimde uymadığını görmüştük. Puanlama kuralı bunun bir nedeni. Rylan Schaeffer ve arkadaşlarına göre çoktan seçmeli doğruluk, şıkların olasılıklarından bir dizi dönüşümle hesaplanır ve her dönüşüm ölçekle olan bağı zayıflatır: doğru şıkkın olasılığını bilmek yetmez, yanlış şıklarınkinin nasıl oynayacağını da bilmek gerekir.

Kaç görevin toplandığı da belirleyici. David Owen'ın hakemli olmayan çalışmasında, on kat fazla hesaba uzatılan kestirim toplam puanda ortalama 6, tek tek görevlerde 18 puan yanılıyor. Tek bir görev beklenmedik biçimde sıçrayabilir; çok görevin ortalamasında bu sıçramalar kısmen birbirini götürür, tıpkı şansla kazanılan ve kaybedilen sorular gibi (bu benzetme bizim).

## Ölçütün ömrü ve değerlendirme bilimi

Bir sınavda bütün modeller 95'in üstüne çıkınca sınav onları ayırt etmez olur. Benchmark'lar böyle eskir. Dil anlama ölçütü GLUE, o günkü yöntemlerin kolay yetişemeyeceği düşünülerek tanıtılmış, bir yıl içinde doymuştu. Douwe Kiela ve arkadaşları buna **dinamik ölçüt** (dynamic benchmark) ile cevap verdi: sorular turlar hâlinde, güncel en iyi modelin yanıldığı örnekler aranarak toplanır.

Bu seçimin puana bir etkisi var ve onu en iyi 2025 başında açılan "Humanity's Last Exam" gösteriyor. Long Phan ve arkadaşlarının hazırladığı, uzmanların yazdığı 2.500 soru, o günkü modellerin yanıldığı sorulardan seçildi. İlk ölçülen modeller yüzde 9'un altında kaldı; bu düşük puan kısmen elemenin sonucuydu, çünkü bildikleri sorular baştan dışarıda bırakılmıştı. Sorular sonradan çıkan modellere göre elenmedi, üstelik bu modellerin geliştiricileri yayımlanmış sorulara ve cevaplara erişebiliyordu; resmî tablo bunu uyarı olarak yazıyor. Bu modellerin en iyisi dergi sürümünde 25'i, Aralık 2026 itibarıyla resmî tabloda 55'i buluyor. Aynı sınavı kendi düzeniyle ölçen bağımsız bir site, o tabloda henüz yer almayan bir model için 74 bildiriyor. İki yıl dolmadan açılıştaki puanların kat kat üstüne çıkıldı. 55 ile 74 ise yan yana konamaz: ölçülen model de ölçen düzen de başka.

Puanı okumak için bir taban da gerekir. David Rein ve arkadaşlarının GPQA'sı biyoloji, fizik ve kimyada uzmanların yazdığı 448 dört şıklı sorudan oluşuyor. Eleme öncesindeki 546 soruda aynı alanın uzmanları yüzde 65, başka alanlardan uzmanlar internete serbestçe bakarak yüzde 34 aldı; rastgele seçmek 25 getirir. 2023 sonunun en iyi modelinin 39'u ancak bu üç sayının yanında anlam kazanır: konunun dışından, internete erişen bir uzmanın biraz üstünde, alanın uzmanının çok altında. 68\. makalede modelin riskini modelsiz dünyaya göre okumuştuk; aynı düşünce burada sınavın tasarımına girmiş.

Bütün sınavlar bu özenle kurulmuyor. Anka Reuel ve arkadaşları 24 benchmark'ı 46 maddelik bir listeyle puanladı; on dördü aynı modeli birden çok kez ölçmemiş ya da belirsizlik bildirmemişti. MMLU 15 üzerinden 5,5 ile en düşük puanı, GPQA 11,0 aldı. İkisi model duyurularında yan yana, aynı ağırlıkla duruyor.

Eskimenin bir de sızma yolu var ve iki çare yan yana duruyor. Humanity's Last Exam bazı sorularını gizli tutuyor; açık sorularda iyi, gizlilerde kötü olan model soruya uyum sağlamış demektir. 57\. makaledeki tutulan küme buydu. Colin White ve arkadaşlarının LiveBench'i ise zamanı kullandı: ilk sürüm sorularını yeni yarışmalardan, makalelerden ve haberlerden yenileyerek eski soruyu geride bırakmaya çalışıyordu. Aralık 2026'da çıkan ikinci sürüm puanlanan görevleri hiç yayımlamıyor.

Hangi görevlerin sınava alındığı da kazananı değiştirir. Mostafa Dehghani ve arkadaşları, hakemli olmayan bir çalışmada buna **ölçüt piyangosu** (benchmark lottery) diyor. Sekiz görevli bir dil anlama ölçütünden dört görev seçmenin yetmiş yolu var. Bu yetmiş seçimde altı farklı model birinci çıkıyor, yani hiçbir model bütün seçimlerde en iyi değil.

Sınavlar eskiyor, seçiliyor ve sızıyorsa onları sürekli onaracak birileri de gerekir. Laura Weidinger ve arkadaşları **değerlendirme bilimi** (evaluation science) çağrısını başka alanların deneyimine dayandırıyor. Trafik güvenliğinde çözüm uzun süre sürücüde arandı: eğitim, ehliyet, alkol yasası. Kazalar sürünce ölçülen şey, aracın çarpışmada içindekini ne kadar koruduğuna kaydı; Avrupa'da sonra yayalar ve bisikletliler de hesaba katıldı. Örnekte üç ders var: ölçüm gerçek dünyadaki sonuca bağlanmalı, yetmediği görüldükçe değişmeli ve onu sürdürecek kurumlar bulunmalı.

Bu yazıdaki sayıların çoğu cevap anahtarı olan sınavlardan geldi. Bean'in sayımında benchmark'ların yüzde 17'si en az kısmen bir hakem modele, yüzde 13'ü insan puanına dayanıyor. Orada puanı verenin kendisi de ölçümün parçası olur ve zincire burada saymadığımız bir kırılma yeri eklenir. 73\. makale o ölçümlere bakıyor.

## Değerlendirme biliminin disiplini

Bir model duyurusunda "akıl yürütmede birinci, yüzde 70" yazdığını düşün. Zincir, okuma sırasını da verir.

**Yapı tanımlanmadan ölçülemez.** Önce hangi görevin akıl yürütme sayıldığına bak ve o görevin kestirmeden çözülüp çözülmediğini, hiçbir şey bilmeyenin kaç aldığını sor.

**Protokol puanın içindedir.** İstem, şık düzeni ve okuma kuralı yazılmamışsa ya da rakip başka düzende ölçülmüşse iki puanı yan yana koyma.

**Hata payı yalnız son halkayı sınar.** Fark, soru çekilişinin oynatabileceğinden büyük olmalı; ama en dar aralık bile görevin doğru seçildiğini, anahtarın doğru olduğunu ya da protokolün tarafsızlığını göstermez.

### Sırada ne var

Bu yazı boyunca sorular, görünmeyen bir havuzdan çekilmiş bir örneklem gibi davrandı. Soru havuzdan değil de modelin eğitim verisinden geliyorsa, yüksek puanın neyi gösterdiği yeniden sorulmalı.

## Kaynakça

- Zheng, C., Zhou, H., Meng, F., Zhou, J. & Huang, M. (2024). *Large Language Models Are Not Robust Multiple Choice Selectors*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=shr9PXz7T0)
- Jacobs, A. Z. & Wallach, H. (2021). *Measurement and Fairness*. FAccT 2021, s. 375–385. [Bağlantı](https://doi.org/10.1145/3442188.3445901)
- Wallach, H., Desai, M., Cooper, A. F., Wang, A., Atalla, C., Barocas, S., Blodgett, S. L., Chouldechova, A., Corvi, E., Dow, P. A., Garcia-Gathright, J., Olteanu, A., Pangakis, N., Reed, S., Sheng, E., Vann, D., Vaughan, J. W., Vogel, M., Washington, H. & Jacobs, A. Z. (2025). *Position: Evaluating Generative AI Systems Is a Social Science Measurement Challenge*. ICML 2025, PMLR 267. [Bağlantı](https://proceedings.mlr.press/v267/wallach25a.html)
- Raji, I. D., Bender, E. M., Paullada, A., Denton, E. & Hanna, A. (2021). *AI and the Everything in the Whole Wide World Benchmark*. NeurIPS 2021, Datasets and Benchmarks Track. [Bağlantı](https://datasets-benchmarks-proceedings.neurips.cc/paper/2021/hash/084b6fbb10729ed4da8c3d3f5a3ae7c9-Abstract-round2.html)
- Bean, A. M., Kearns, R. O., Romanou, A., Hafner, F. S., Mayne, H., Batzner, J., ve ark. (2025). *Measuring what Matters: Construct Validity in Large Language Model Benchmarks*. NeurIPS 2025, Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2025/hash/1967e0fc3aa6cbbace562f5cb8e3954e-Abstract-Datasets_and_Benchmarks_Track.html)
- Geirhos, R., Jacobsen, J.-H., Michaelis, C., Zemel, R., Brendel, W., Bethge, M. & Wichmann, F. A. (2020). *Shortcut learning in deep neural networks*. Nature Machine Intelligence 2(11), s. 665–673. [Bağlantı](https://doi.org/10.1038/s42256-020-00257-z)
- Gururangan, S., Swayamdipta, S., Levy, O., Schwartz, R., Bowman, S. R. & Smith, N. A. (2018). *Annotation Artifacts in Natural Language Inference Data*. NAACL 2018, s. 107–112. [Bağlantı](https://doi.org/10.18653/v1/N18-2017)
- McCoy, R. T., Pavlick, E. & Linzen, T. (2019). *Right for the Wrong Reasons: Diagnosing Syntactic Heuristics in Natural Language Inference*. ACL 2019, s. 3428–3448. [Bağlantı](https://doi.org/10.18653/v1/P19-1334)
- Northcutt, C. G., Athalye, A. & Mueller, J. (2021). *Pervasive Label Errors in Test Sets Destabilize Machine Learning Benchmarks*. NeurIPS 2021, Datasets and Benchmarks Track. [Bağlantı](https://datasets-benchmarks-proceedings.neurips.cc/paper/2021/hash/f2217062e9a397a1dca429e7d70bc6ca-Abstract-round1.html)
- Gema, A. P., Leang, J. O. J., Hong, G. ve ark. (2025). *Are We Done with MMLU?*. NAACL 2025, s. 5069–5096. [Bağlantı](https://aclanthology.org/2025.naacl-long.262/)
- Miller, E. (2024). *Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations*. Anthropic teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2411.00640)
- Bowyer, S., Aitchison, L. & Ivanova, D. R. (2025). *Position: Don't Use the CLT in LLM Evals With Fewer Than a Few Hundred Datapoints*. ICML 2025, PMLR 267. [Bağlantı](https://proceedings.mlr.press/v267/bowyer25a.html)
- Card, D., Henderson, P., Khandelwal, U., Jia, R., Mahowald, K. & Jurafsky, D. (2020). *With Little Power Comes Great Responsibility*. EMNLP 2020, s. 9263–9274. [Bağlantı](https://doi.org/10.18653/v1/2020.emnlp-main.745)
- Kocmi, T., Zouhar, V., Federmann, C. & Post, M. (2024). *Navigating the Metrics Maze: Reconciling Score Magnitudes and Accuracies*. ACL 2024, s. 1999–2014. [Bağlantı](https://doi.org/10.18653/v1/2024.acl-long.110)
- Maia Polo, F., Weber, L., Choshen, L., Sun, Y., Xu, G. & Yurochkin, M. (2024). *tinyBenchmarks: evaluating LLMs with fewer examples*. ICML 2024, PMLR 235. [Bağlantı](https://proceedings.mlr.press/v235/maia-polo24a.html)
- Madaan, L., Singh, A. K., Schaeffer, R., Poulton, A., Koyejo, S., Stenetorp, P., Narang, S. & Hupkes, D. (2024). *Quantifying Variance in Evaluation Benchmarks*. NeurIPS 2024 Regulatable ML çalıştayı; ana konferans bildirisi değildir (arXiv:2406.10229). [Bağlantı](https://arxiv.org/abs/2406.10229)
- Sclar, M., Choi, Y., Tsvetkov, Y. & Suhr, A. (2024). *Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design or: How I learned to start worrying about prompt formatting*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=RIu5lyNXjT)
- Mizrahi, M., Kaplan, G., Malkin, D., Dror, R., Shahaf, D. & Stanovsky, G. (2024). *State of What Art? A Call for Multi-Prompt LLM Evaluation*. Transactions of the Association for Computational Linguistics 12. [Bağlantı](https://doi.org/10.1162/tacl_a_00681)
- Biderman, S., Schoelkopf, H., Sutawika, L., Abbasi, B., Forde, J. Z., Gao, L., Tow, J., Aji, A. F., Ammanamanchi, P. S., Black, S., Clive, J., DiPofi, A., Etxaniz, J., Fattori, B., Foster, C., Hsu, J., Jaiswal, M., Lee, W. Y., Li, H., Lovering, C., Muennighoff, N., Pavlick, E., Phang, J., Skowron, A., Tan, S., Tang, X., Wang, K. A., Winata, G. I., Yvon, F. & Zou, A. (2024). *Lessons from the Trenches on Reproducible Evaluation of Language Models*. Hakemli olmayan ön çalışma (arXiv:2405.14782). [Bağlantı](https://arxiv.org/abs/2405.14782)
- Wang, Y., Ma, X., Zhang, G., Ni, Y., Chandra, A., Guo, S., Ren, W., Arulraj, A., He, X., Jiang, Z., Li, T., Ku, M., Wang, K., Zhuang, A., Fan, R., Yue, X. & Chen, W. (2024). *MMLU-Pro: A More Robust and Challenging Multi-Task Language Understanding Benchmark*. NeurIPS 2024, Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/ad236edc564f3e3156e1b2feafb99a24-Abstract-Datasets_and_Benchmarks_Track.html)
- Schaeffer, R., Schoelkopf, H., Miranda, B., Mukobi, G., Madan, V., Ibrahim, A., Bradley, H., Biderman, S. & Koyejo, S. (2025). *Why Has Predicting Downstream Capabilities of Frontier AI Models with Scale Remained Elusive?*. ICML 2025, PMLR 267. [Bağlantı](https://proceedings.mlr.press/v267/schaeffer25b.html)
- Owen, D. (2024). *How predictable is language model benchmark performance?*. Epoch AI, hakemli olmayan çalışma (arXiv:2401.04757). [Bağlantı](https://arxiv.org/abs/2401.04757)
- Kiela, D., Bartolo, M., Nie, Y., Kaushik, D., Geiger, A., Wu, Z., Vidgen, B., Prasad, G., Singh, A., Ringshia, P., Ma, Z., Thrush, T., Riedel, S., Waseem, Z., Stenetorp, P., Jia, R., Bansal, M., Potts, C. & Williams, A. (2021). *Dynabench: Rethinking Benchmarking in NLP*. NAACL 2021. [Bağlantı](https://doi.org/10.18653/v1/2021.naacl-main.324)
- Phan, L., Gatti, A., Li, N., Khoja, A. ve ark. (2026). *A Benchmark of Expert-Level Academic Questions to Assess AI Capabilities* (ön baskı adı: *Humanity's Last Exam*). Nature, 649, s. 1139–1146. [Bağlantı](https://doi.org/10.1038/s41586-025-09962-4)
- Scale AI & Center for AI Safety (2026). *Humanity's Last Exam* liderlik tablosu. Kuruluş sayfası; 23 Aralık 2026'da okundu. [Bağlantı](https://labs.scale.com/leaderboard/humanitys_last_exam)
- Artificial Analysis (2026). *Humanity's Last Exam* karşılaştırması. Bağımsız ölçüm sitesi, hakemli değildir; 23 Aralık 2026'da okundu. [Bağlantı](https://artificialanalysis.ai/evaluations/humanitys-last-exam)
- Rein, D., Hou, B. L., Stickland, A. C., Petty, J., Pang, R. Y., Dirani, J., Michael, J. & Bowman, S. R. (2024). *GPQA: A Graduate-Level Google-Proof Q&A Benchmark*. Conference on Language Modeling (COLM 2024). [Bağlantı](https://arxiv.org/abs/2311.12022)
- Reuel, A., Hardy, A., Smith, C., Lamparth, M., Hardy, M. & Kochenderfer, M. J. (2024). *BetterBench: Assessing AI Benchmarks, Uncovering Issues, and Establishing Best Practices*. NeurIPS 2024, Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/26889e8359e7ef8a7f5d77457364ca55-Abstract-Datasets_and_Benchmarks_Track.html)
- White, C., Dooley, S., Roberts, M., Pal, A., Feuer, B., Jain, S., Shwartz-Ziv, R., Jain, N., Saifullah, K., Dey, S., Shubh-Agrawal, Sandha, S. S., Naidu, S., Hegde, C., LeCun, Y., Goldstein, T., Neiswanger, W. & Goldblum, M. (2025). *LiveBench: A Challenging, Contamination-Limited LLM Benchmark*. ICLR 2025. [Bağlantı](https://openreview.net/forum?id=sKYHBTAxVa)
- LiveBench (2026). *Changelog*, 1 Aralık 2026 kaydı (LiveBench 2.0). Proje deposu, hakemli değildir. [Bağlantı](https://raw.githubusercontent.com/LiveBench/LiveBench/main/changelog.md)
- Dehghani, M., Tay, Y., Gritsenko, A. A., Zhao, Z., Houlsby, N., Diaz, F., Metzler, D. & Vinyals, O. (2021). *The Benchmark Lottery*. Hakemli olmayan ön çalışma (arXiv:2107.07002). [Bağlantı](https://arxiv.org/abs/2107.07002)
- Weidinger, L., Raji, I. D., Wallach, H., Mitchell, M., Wang, A., Salaudeen, O., Bommasani, R., Ganguli, D., Koyejo, S. & Isaac, W. (2025). *Toward an Evaluation Science for Generative AI Systems*. The Bridge (ABD Ulusal Mühendislik Akademisi) 55(1); davetli makale, araştırma dergisi yayını değildir. Okunan sürüm arXiv:2503.05336. [Bağlantı](https://arxiv.org/abs/2503.05336)
