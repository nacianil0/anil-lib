---
article_id: article_752ba5d1-db6e-45a8-be33-f856be42dfc6
title: "Aktivasyonlara Müdahale: Yönlendirme ve Sondalar"
slug: aktivasyonlara-mudahale-yonlendirme-ve-sondalar
category: safety-and-evaluation
level: intermediate
reading_order: 76
summary: "Modelin istemine ve ağırlıklarına dokunmadan, çalışırken içindeki sayıları değiştirerek davranışını değiştirebilir miyiz? Bir davranışın yönü nasıl bulunur, onu eklemek ve silmek neyi sınar, bu yol ne zaman istemin ya da ince ayarın yerini tutar, somut ölçümlerle anlatır."
revised_at: "2026-12-24"
revision_note: "Düzeltildi: iyi okuyan yön her zaman iyi iten yön değildir; devre kesici çalışırken değil eğitimle uygulanır; istemin üstünlüğü Ocak 2025 ölçümüne ait, 2026'da iki küçük modelde geçildi."
tags:
  - aktivasyon-mudahalesi
  - yonlendirme-vektoru
  - sonda
  - kavram-silme
  - model-duzenleme
content_hash: sha256:0596e893eca4f5647411d536032582cee213624ce36f8ea0bbb5ce670ad460a5
classification_version: 1
classification_batch: 18
---
## Okumaktan müdahaleye

Güvenlik eğitimi almış bir model zararlı isteği reddeder. 62\. makalede bu reddi kaldıran bir deney gördük. Araştırmacılar istemi değiştirmedi; model çalışırken ara katmanlarındaki sayılardan bir yönü sildi, model de zararlı isteği yerine getirdi. Aynı yön eklenince zararsız isteği de reddetti (Arditi ve ark., 2024).

Modelin ara aktivasyonuna müdahale edip davranışını istenen yöne çekmeye **yönlendirme** (steering) deniyor; kısaca, modeli bir yöne itmek. 72\. makaledeki "yönlendirmeli tamamlama" ile yalnız adı ortak; orada modele sınav sorusunun başını verip gerisini tamamlatıyorduk. Aktivasyonu yalnız okumak da mümkün: 65\. makaledeki sınıflandırıcı, modelin bir cümleyi doğru sayıp saymadığını içeriden okuyordu.

Modele ne istediğini yazabilir ya da onu ince ayarla yeniden eğitebilirsin. O hâlde içindeki sayılara dokunmak ne zaman gerekir?

## Yön nasıl bulunur

Aktivasyon uzun bir sayı listesidir; aradığımız yön de aynı uzunlukta bir liste. En basit yol **karşıt örneklerin ortalama farkı**: davranışı gösteren ve göstermeyen iki yığın istem hazırlarsın, seçtiğin katmanda her yığının aktivasyon ortalamasını alır, birini öbüründen çıkarırsın.

Bu çıkarma davranışı neden ortaya çıkarsın? Her istemin konusu, dili, uzunluğu ayrıdır. İki yığında aynı dağılan ne varsa çıkarmada götürüşür; geriye yığınları düzenli olarak ayıran şey kalır.

Küçük, uydurma sayılarla bakalım. Aktivasyon iki sayıdan oluşsun: birincisi isteğin ne kadar zararlı göründüğünü, ikincisi uzunluğunu taşısın. Zararlı istekler (4, 3) ve (4, 1), zararsızlar (1, 3) ve (1, 1) olsun. Ortalamalar (4, 2) ve (1, 2), fark (3, 0): uzunluk iki yığında aynı dağıldığı için yok oldu. Şimdi zararlıların ikisi de uzun, zararsızların ikisi de kısa olsun, yani (4, 3) ile (1, 1). Fark (3, 2) çıkar; uzunluk da yöne girmiştir.

Gerçekte de olur. "Cevapta şu sözcük geçmesin" talimatından çıkarılan yön, eklenince o sözcüğün olasılığını **artırdı** (Stolfo ve ark., 2025). Akla yakın neden şu: talimatlı yığını talimatsızdan ayıran şeylerden biri sözcüğün kendisiydi. Araştırmacılar bunun yerine "geçsin" yönünü bulup çıkardı. Demek ki örneklerin çift çift eşlenmesi gerekmez, ama iki yığın davranış dışında birbirine benzemelidir. Ret yönü, eşleştirilmemiş 128 zararlı ve 128 zararsız istemden çıkarılmıştı.

İkinci yol **sonda**: 67\. makalede tanıştığımız, aktivasyondan tek bir özelliği okuyan küçük sınıflandırıcı. Aktivasyondaki her sayıyı kendi katsayısıyla çarpıp toplar; toplam bir eşiği geçerse "var" der. Katsayılar aktivasyonla aynı uzunlukta bir listedir ve puanı en hızlı artıran yönü gösterir, bu yüzden yön olarak da kullanılabilir.

Üçüncü yol etiket istemez: bir cümle ile olumsuzunun olasılıklarını birbiriyle tutarlı kılan yönü arar. Bu yolla bulunan yönün olumsuz cümlelerde çöktüğünü 67\. makalede görmüştük. Dördüncüsü 75\. makalenin sözlüğüdür: otokodlayıcının bir parçası etkinleşince aktivasyona eklediği vektör, yani çözücü yönü.

![Dört satırlı tablo; sütunlar yöntem, nasıl bulunur, ne gerektirir ve ölçülen. Ortalama fark: iki yığının aktivasyon ortalamaları arasındaki fark; etiketli iki yığın örnek gerekir; okuma 0,942, itme 0,239. Eğitilmiş sonda: etiketi kestiren doğrusal sınıflandırıcının katsayıları; aynı etiketli veri; okuma 0,940, itme 0,098. Etiketsiz tutarlılık: bir cümle ile olumsuzunun olasılıkları tutarlı olsun ölçütü; karşıt cümle çifti gerekir; bu karşılaştırmada ölçülmedi. Sözlük parçası: 75'in otokodlayıcısındaki bir parçanın çözücü yönü; eğitilmiş sözlük gerekir; kendi seçimiyle okuma 0,695, itme 0,165; etiketle seçilince okuma 0,917, itme 0,157. Altta not: okuma eğri altı alandır, en çok 1; itme 2 üzerinden puandır; iyi okuyan yön iyi iten yön olmayabilir.](assets/yon-bulmanin-dort-yolu.svg "Şekil 1 — Yön bulmanın dört yolu: okurken ve iterken aldıkları puan")

Yönü iki işte kullanabilirsin: bir kavramın metinde olup olmadığını okumak ve modeli o kavrama itmek. Şekil 1 dört yolu bu iki işteki puanlarıyla gösteriyor. Bir ölçüt takımı, etiketsiz yol dışındaki üçünü 2 ve 9 milyar parametreli iki modelde iki işte de sınadı (AxBench; Wu ve ark., 2025). Okumanın puanı eğri altı alan; kusursuzu 1, rastgele tahminin karşılığı 0,5. Ortalama fark ile sonda burada başa baş, 0,942 ve 0,940. Sözlüğün kendi seçtiği parça 0,695 alıyor, aynı sözlükten parça etiketle seçilince 0,917. Yani okumada belirleyici olan, seçimin etiketle yapılması.

İtmede bu kural tutmuyor. 2 üzerinden puanda ortalama fark 0,239, sonda 0,098 alıyor; oysa ikisi de aynı etiketli veriden çıkmış, okurken başa baştı. Kusursuz okuyan bir yönün neden kötü itebileceğini dört nokta gösteriyor. Bu kez ikinci sayı konuyu taşısın ve konu birinci sayıya da sızsın: davranışı gösterenler (3, 0) ve (7, 4), göstermeyenler (0, 0) ve (4, 4) olsun. Birinci sayıya bakmak yetmez, çünkü davranış olmadan da 4 çıkabiliyor. Sonda (1, −1) katsayılarıyla konunun payını düşer: gösterenler 3 ve 3, göstermeyenler 0 ve 0 alır, okuma kusursuzdur. Ama bu yönü aktivasyona eklersen ikinci sayıyı da azaltır, davranışla ilgisi olmayan konuya dokunursun. Ortalama fark burada (3, 0) çıkar ve yalnız davranışı iter. İyi okuyan yön, iyi iten yön olmak zorunda değil.

## Aktivasyona ne yapılır

En yaygın işlem **ekleme**: seçilen katmanda, seçilen token konumlarında, aktivasyona yönün bir katsayıyla çarpılmış hâlini eklemek. İlk denemelerden biri "sevgi" ile "nefret" sözcüklerinin aktivasyon farkını ekleyip metnin havasını değiştirmişti (Turner ve ark., 2023). İkinci işlem **yön silme**: aktivasyonun o yöndeki payını çıkarmak. Şekil 2 bunları, aşağıda geleceğimiz iki biçimle birlikte gösteriyor.

İki işlemi aynı sayılarla yan yana koyalım. Birinci sayı yine zararlılık işareti, ikincisi uzunluk olsun. Aktivasyon a = (3, 1), yön v = (1, 0); uzunluğu 1 olan böyle bir oka birim vektör denir. Ekleme, a ← a + α · v kuralıyla, α = 2 için a'yı (5, 1)'e taşır. Silme, a ← a − (a · v) v kuralıyla, önce a'nın yön üstündeki payını ölçer, a · v = 3, sonra o payı çıkarır ve a'yı (0, 1)'e götürür. İkisinde de uzunluğa dokunulmaz. Katsayı tek başına bir şey söylemez: o yöndeki olağan değer 3 ise 2 eklemek belirgindir, 300 ise görünmez.

![Dört bloklu şema ve altında bir ayar kutusu. Ekleme: a yerine a artı alfa çarpı v; seçilen katmanda ve konumlarda; alfa çok büyürse metin bozulur; sorusu, bu yön davranışı üretmeye yeter mi. Yön silme: a yerine a eksi a'nın v üstündeki payı; v'nin uzunluğu 1; her katmanda ve konumda yapılır, yoksa yön geri yazılabilir; sorusu, davranış için gerekli mi. Kelepçeleme: parça etkinliği en yüksek değerin c katına sabitlenir; yalnız sözlük parçalarına; 75'in köprü örneğinde c 10. Koşullu müdahale: a koşul yönüne yeterince benziyorsa ret yönü eklenir, benzemiyorsa model dokunulmadan geçer; zararsız istekte ret yüzde 96,4 yerine 2,2. Altta: katman, konum ve katsayı sonucun içindedir.](assets/mudahalenin-dort-bicimi.svg "Şekil 2 — Aktivasyona müdahalenin dört biçimi ve üç ayarı")

Ekleme ile silme iki ayrı iddiayı sınar. Ekleme "bu yön davranışı üretmeye yeter mi" diye sorar, silme "davranış için bu yön gerekli mi" diye. 74\. makaledeki gürültü giderme ile gürültüleme ayrımının aynısı, bu kez bir bileşen yerine bir yön için. Ret deneyinde ikisi birden ölçüldü: yön eklenince model zararsız isteği bile reddetti (yeter), silinince zararlı isteği reddetmedi (gerekli). Yalnız biri ölçülseydi iddianın yarısı eksik kalırdı.

Silmenin bir tuzağı var. (3, 1) bir katmanda (0, 1) olur, ama sonraki katman isteğin sözcüklerine yeniden bakıp birinci sayıya 2 yazarsa sonuç (2, 1) olur ve yön geri gelir. Tek katmanda silip davranışın sürdüğünü gören biri, yönün gerekli olmadığı sonucuna yanlışlıkla varabilir. Ret deneyinde silme bu yüzden bütün katmanlarda ve bütün konumlarda yapıldı; eklemeye tek katman yetti.

Sıfır da her zaman "yok" demek değildir. Zararsız isteklerde bu değer ortalama 2 ise doğru hedef 0 değil 2'dir; sıfırlamak modeli hiç bulunmadığı bir yere çeker. Yalnız yönü silmenin anlamsız çıktı ürettiği bir modelde, zararsız istemlerin ortalamasını hedef almak sorunu giderdi (Marshall ve ark., 2025). 74\. makalede de devrenin dışında kalan, sıfırla değil ortalama değerleriyle silinmişti.

Bir kavram tek yönde de durmayabilir. Bunun için kavramı okuyan bir sınıflandırıcı eğitilir, baktığı yön silinir, kalanın üstünde yenisi eğitilir; hiçbiri okuyamayana dek sürer (Ravfogel ve ark., 2020). Aynı işi tek adımda yapan bir yöntem, bütün **doğrusal** okuyucuların kör kaldığını kanıtlıyor (Belrose ve ark., 2023). Güvence orada biter: bir sınıfın değerleri −2 ve 2, öbürünün −1 ve 1 ise ortalamalar aynıdır ve doğrusal okuyucu ikisini ayıramaz, ama büyüklüğe bakan bir kural ayırır. Sonraki katmanlar da doğrusal değildir.

Üçüncü biçim 75\. makaleden tanıdık **kelepçeleme**, yani bir sözlük parçasının etkinliğini zorla bir değere sabitlemek. Dördüncüsü **koşullu müdahale**. Sabit ekleme her girdiye aynı şeyi yapar: küçük bir modelde ret yönü hep eklenince zararsız isteklerin de %96,4'ü reddedildi. Araştırmacılar aynı yolla ikinci bir yön, bir koşul yönü çıkardı; ret yönünü yalnız aktivasyon koşul yönüne yeterince benziyorsa ekledi. Zararsız isteklerde ret %2,2'ye indi, zararlılarda %90,7'de kaldı (Lee ve ark., 2025).

Katman, konum ve katsayı sonucun içindedir. Katsayı büyüdükçe aktivasyon, modelin eğitim boyunca görmediği bir yere taşınır; sonraki katmanlar oraya göre ayarlanmamıştır. AxBench'te cevabın isteğe uygunluğu kuvvet arttıkça hep düştü. İstenen kavram geç katmanlarda çoğalmayı sürdürdü, erken katmanlarda ise önce arttı, sonra geri düştü. İşe yarayan kuvvet bu yüzden ortadadır. Katman için de böyle bir pencere var: 7 milyar parametreli Llama 2'de en güçlü etki 13\. katman dolayındaydı, 17\. katman dolayında keskin biçimde azaldı (Rimsky ve ark., 2024). Yazarların olası açıklaması, modelin o bilgiyi oraya varmadan kullanmış olması.

## Ölçüldüğünde ne çıkıyor

Ret deneyi 72 milyar parametreye kadar 13 açık sohbet modelinin hepsinde iki sınavı da geçen bir yön buldu. O yön, adaylar arasından bu sınavlara bakılarak seçilmişti; deney böyle bir yönün var olduğunu gösterir, tek olduğunu göstermez. Sonraki çalışmalar açık modellerde birbirinden ayrı birkaç ret yönü ölçtü (Wollschläger ve ark., 2025; Joad ve ark., 2026). Bu, silme sınavının okunuşunu değiştirir: bir yön silindiği hâlde davranış sürüyorsa onu başka bir yön taşıyor olabilir.

Aynı çalışma 63\. makaledeki düşmanca soneke de içeriden baktı. Model cevaba başlamadan önce, isteğin zararlı olduğu bilgisi dikkat başlarıyla son token'a taşınır. Sonek bu başların bakışını kendine çekip taşımayı bastırıyordu. Ölçüm tek bir küçük modelde, tek bir sonekle yapıldı.

Yön doğruluk için de kuruldu. Yaygın yanlış inanışları soran TruthfulQA'da, az sayıda dikkat başını doğruluk yönünde kaydırmak, hem doğru hem bilgi veren cevapların oranını talimat izlemeye ayarlı bir modelde %32,5'ten 65,1'e çıkardı (Li ve ark., 2023). Yön aynı sınavın birkaç yüz sorusundan çıkarılmıştı. Benzer bir modelde başka bilgi sınavlarındaki kazanç 1,5 ile 4,7 puan arasında kaldı. Kuvvet artınca model daha sık "yorumum yok" diyor: yanlış söylemiyor, ama bilgi de vermiyor.

Biçim talimatlarında itmenin yazıya göre yeri görünüyor. Dört modelde, hiç talimat yazılmadan ve itilmeden istenen biçime uyma oranı %7 ile 12 arasındaydı; yalnız ortalama farkla iterek %14 ile 39 arasına, talimatı yazarak %62 ile 86 arasına çıktı (Stolfo ve ark., 2025; Heyman ve Vandeputte, 2026). Yönünü ve her token'daki kuvvetini eğitimle öğrenen bir müdahalenin en iyi sürümleri ise talimat yazılmadan %55 ile 72 arasına ulaştı. İki kısıt birden de uygulanabiliyor, ama yönler tek vektörde toplanarak değil, her biri kendi katmanında eklenerek.

Bu ortalamalar girdiden girdiye ne olduğunu saklıyor. Bir çalışma kırk davranış kümesinde bunu ölçtü (Tan ve ark., 2024). İki şıklı soruda yönü giderek artan katsayılarla eklediler, davranışı gösteren şıkkın ne kadar öne geçtiğine baktılar. Noktalara çizilen doğrunun eğimine **yönlendirilebilirlik** dediler: artıysa itme işe yarıyor, eksiyse ters çalışıyor. Bazı kümelerde girdilerin neredeyse yarısı **ters** yöne gitti.

Davranışa doğru iten bir yön nasıl geri çeker? Ortalama, örneklerin aynı yöne baktığını söylemez. Dört örnek çiftinin farkları +3, +3, −1, −1 ise ortalama +1'dir; yön kurulur, ama örneklerin yarısı ona ters durur. Sonraki bir ölçüm bunu destekledi: tek tek farklar ne kadar aynı yöne bakıyorsa itme o kadar tutuyor (Braun ve ark., 2025). İtmeden önce bu farkların birbirine benzeyip benzemediğine bakabilirsin.

Tersliğin bir bölümü davranışla ilgisiz ayrıntılardan geliyor. İtmenin ne kadar tuttuğu, istenen cevabın A şıkkında mı B şıkkında mı durduğuna göre değişiyor; yön çıkarılırken şıklar eşit dağıtıldığı hâlde. Yazarlar birçok kümede açıklanamayan payın yüksek kaldığını da yazıyor. Öte yandan bir modelde kolay itilen küme öbürlerinde de kolay itiliyor, yani yönlendirilebilirlik büyük ölçüde modelin değil **veri kümesinin** özelliği. "Bu model dalkavukluk yönüyle yönlendirilebiliyor" diyen bir sonuçta bu yüzden iki şey sorulur: hangi kümede ölçüldü, girdilerin kaçı ters gitti?

Yön, çıkarıldığı örneklerin dağılımı dışında çoğu zaman makul biçimde genelleşiyor, ama her kavramda değil. Sistem istemine davranışın tersini isteyen bir cümle eklemek gibi değişikliklerde, modelin orada zaten yapmadığı bir şeye itmek zayıf kalıyor. Yakın olduğu davranışı güçlendirmek, uzak olduğunu kurmaktan kolay.

Davranış değişse bile bir soru açık kalır. 74\. makalede gördüğümüz gibi, bir alt uzayı değiştirmek, olağan çalışmada çıktıya hiç katkı vermeyen uyuyan bir yolu uyandırarak da çıktıyı oynatabilir (Makelov ve ark., 2024). "Yönü ekledim, davranış değişti" cümlesi, modelin o davranış için bu yönü kullandığını kanıtlamaz; yönün yettiğini gösterir. Olağan çalışmada ona dayanıp dayanmadığını silmek sınar.

İstem karşısında sabit yön çok geride kaldı. AxBench'in itme görevinde bir dil modeli her cevaba üç not verir: kavram var mı, isteğe uyuyor mu, akıcı mı. Notlardan biri sıfırsa puan sıfırdır, sıfırdan büyük en küçük puan 1'dir. Ortalama farkın 0,239'u bu yüzden, cevapların en az dörtte üçünün notlardan en az birinde sıfır aldığını söyler. Düz istem 0,894 aldı.

Olası nedenlerden biri sonradan ölçüldü: istem cevabın bazı token'larında kuvvetle, bazılarında neredeyse hiç itmiyor; sabit yön ise her token'ı aynı kuvvetle itiyor. Mayıs 2026'da, kuvveti token'a göre ayarlamayı öğrenen ve bütün katmanlarda birden iten bir müdahale aynı ölçütün iki modelinde istemi geçti: 0,731'e karşı 0,871 ve 1,075'e karşı 1,120. Sonucu yalnız token'a göre ayar açıklamıyor: bütün katmanlarda, öğrenilmiş ama her token'da aynı kuvvetle itmek de 0,783 ve 1,053 aldı. Kuvveti token'a göre ayarlayıp tek katmanda kalan sürümler ise istemin gerisindeydi (Heyman ve Vandeputte, 2026). 12 ve 27 milyar parametreli modellerde yapılan 2025 ölçümünde ise istem öndeydi (Wu, Yu ve ark., 2025).

Müdahalenin isteme göre asıl üstünlüğü, kullanıcının yazdığı metnin dışında durması. Bir kural sistem istemine yazılıp kullanıcı "önceki talimatı yok say" deyince, kuralın tutma puanı 2 milyar parametreli modelde 0,774 iken 27 milyarlıkta 0,275'e iniyor. Talimat izlemekte iyi olan model bu talimatı da iyi izliyor. Aynı kural, eğitimle öğrenilmiş bir yön aktivasyona eklenerek konunca, en iyi katmanda 0,808 ve 0,734 alıyor (Wu, Yu ve ark., 2025); ortalama fark yönü bu sınavda denenmedi. Küçük modellerde denenen öbür katmanda ise istemin gerisinde kalıyor.

## Aynı davranışın üç kapısı

Aynı davranışı istemle, aktivasyonla ya da ağırlıkla değiştirebilirsin; Şekil 3 üçünü karşılaştırıyor. Son ikisi göründüğü kadar ayrı değil: her girdide ve her konumda aynı yapılan müdahale ağırlığa da yazılabilir. Sabit bir yön eklemek, katmanın çıktısına hep aynı sayıları ekleyen sapma terimini değiştirmekle aynıdır. Silmek için de yön (1, 0) iken (2, 3) yazacak katmanın ağırlığından o yöndeki pay bir kez çıkarılır; katman artık hep (0, 3) yazar. Artık akışa yazan bütün ağırlıklarda yapılınca sonuç, her katmanda silmekle aynıdır.

Tek bir ağırlık düzeltmesiyle yazılamayan, girdiye ya da konuma bağlı olandır: koşullu müdahale, yalnız cevabın token'larına ekleme, token'a göre değişen kuvvet. Demek ki kapıyı seçerken sorulacak soru, değişikliğin nerede duracağı ve kime, ne zaman uygulanacağıdır.

![Üç satırlı tablo; sütunlar kapı, nasıl yapılır, ne zaman, ölçülen. İstem: sistem ya da kullanıcı istemine talimat; eğitim istemez, her istekte token harcar; önce bu denenir, yalnız arayüzden erişenin tek kapısıdır; açık uçlu metinde 2 üzerinden 0,894, yok say saldırısında 0,275. Aktivasyon: çalışırken yön eklenir, silinir ya da kelepçelenir, kaldırınca iz kalmaz; kural kullanıcı aksini yazsa da tutacaksa ya da neden sınanıyorsa; sabit yön 0,239, yok say saldırısında öğrenilmiş yön 0,734, bazı kümelerde girdilerin yarıya yakını ters. Ağırlık: ince ayar, olgu yazma ya da yönü ağırlıktan çıkarma, dosya değişir; değişiklik her kopyada kalacaksa; ince ayar 0,615, olgu düzelir, sonuçları güncellenmez. Altta: her girdide aynı yapılan müdahale ağırlığa da yazılabilir.](assets/ayni-davranisin-uc-kapisi.svg "Şekil 3 — İstem, aktivasyon, ağırlık: nasıl yapılır, ne zaman seçilir, ne ölçüldü")

Ret yönü ağırlıktan böyle çıkarıldığında kullanımda hiçbir müdahale gerekmez. Bedeli küçük ama sıfır değil: genel bilgi ve akıl yürütme sınavlarında puanlar çoğunlukla yerinde kaldı, TruthfulQA'da ise 13 modelin hepsinde 1 ile 6 puan arası düştü. İstem de devreden çıkmadı. 70 milyar parametreli Llama 2'de yön ağırlıktan silindiği hâlde, varsayılan sistem istemi varken zararlı isteklerin %4,4'ü, yokken %62,9'u yerine getirildi (Arditi ve ark., 2024).

Yön, bir eğitim hedefi de olabilir. 63\. makaledeki devre kesicide zararlı cevaba giden iç temsil eğitim sırasında başka yöne çevrilir; değişiklik ağırlıklarda kalır, kullanımda bir şey eklenmez. 2024'te eğitimde görülmemiş saldırılara karşı da işe yaradı (Zou ve ark., 2024). 2025'te savunmaya göre uyarlanan bir saldırı aynı sınavda %100 başarıya ulaştı (Nasr ve ark., 2025).

66\. makaledeki karakter vektörü iki kapıyı ters bir sırayla bağlıyor: ince ayarın istenmeyen bir özelliğe kaydırmasını önlemek için model, eğitim sırasında o özelliğe doğru itiliyordu. Eğitim verisi modeli o yöne çeker; yön zaten dışarıdan eklenmişse ağırlıkların kayması gerekmez, eğitim bitince ekleme kaldırılır (Chen ve ark., 2025). Kaymayı her zaman bütünüyle önlemiyor.

Sabit yön ile ağırlık değişikliği arasında bir orta yol da var: ağırlıkları dondurup müdahalenin kendisini öğrenmek (temsil ince ayarı; Wu ve ark., 2024). Ağırlık ince ayarının ucuz biçimi olan LoRA'dan 15 ile 65 kat daha az parametre eğitiyor. AxBench'in itme görevinde öğrenilmiş tek yön 0,543, daha geniş sürüm 0,741, LoRA 0,615 aldı; sabit ortalama fark 0,239'daydı.

Ağırlığa tek bir olgu yazmayı 18\. makalede görmüştük. Yazılan olgu düzeliyor, ama onun **ima ettikleri** güncellenmiyor. Bunu beş bin düzenlemeyle ölçen bir çalışmada en iyi puanı, doğru olguyu isteme yazan basit yol aldı (Cohen ve ark., 2024). İlk yöntemlerde arka arkaya düzenleme modeli bozuyordu; sonraki sürümler bunu azalttı (Gupta ve ark., 2024a, 2024b).

Bunlardan bir seçim sırası çıkıyor. Modele yalnız arayüzden erişiyorsan tek kapın istemdir; daha fazlasına erişsen de önce onu dene. Kural, kullanıcı aksini yazsa da tutacaksa ya da bir davranışın nedenini sınıyorsan aktivasyona geç; ağırlık değişikliğinin tersine, kaldırınca iz bırakmaz. Değişiklik her kopyada kalacaksa ağırlığı seç. Birlikte de kullanılırlar: yukarıdaki biçim talimatlarında istem ile itme birlikte, dört modelin hepsinde yalnız istemden iyi sonuç verdi, metnin tutarlılığında birkaç puana varan kayıpla.

Hiç müdahale etmeden, sondayı yalnız **okumak** için kullanmak da mümkün. 67\. makaledeki uyuyan ajan deneyinde basit bir sonda, arka kapısı tetiklenmiş modeli 0,99'un üstünde bir ayırt etme puanıyla yakalamıştı. O arka kapı elle yerleştirilmişti; kendiliğinden oluşan bir aldatma aynı açıklıkta görünür mü, bilinmiyor.

### Sırada ne var

Bir davranışı değiştirebilmek, modelin verdiği tek bir cevabın neden öyle çıktığını söylemez. O cevap istemin hangi parçasına, modelin hangi bileşenine ya da hangi eğitim örneğine borçlu? Model kendi gerekçesini yazdığında o gerekçe sebebin kendisi mi?

## Kaynakça

- Arditi, A., Obeso, O., Syed, A., Paleka, D., Panickssery, N., Gurnee, W. & Nanda, N. (2024). *Refusal in Language Models Is Mediated by a Single Direction*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/f545448535dfde4f9786555403ab7c49-Abstract-Conference.html)
- Stolfo, A., Balachandran, V., Yousefi, S., Horvitz, E. & Nushi, B. (2025). *Improving Instruction-Following in Language Models through Activation Steering*. ICLR 2025. [Bağlantı](https://openreview.net/forum?id=wozhdnRCtw)
- Wu, Z., Arora, A., Geiger, A., Wang, Z., Huang, J., Jurafsky, D., Manning, C. D. & Potts, C. (2025). *AxBench: Steering LLMs? Even Simple Baselines Outperform Sparse Autoencoders*. ICML 2025, PMLR 267. [Bağlantı](https://proceedings.mlr.press/v267/wu25a.html)
- Turner, A. M., Thiergart, L., Leech, G., Udell, D., Vazquez, J. J., Mini, U. & MacDiarmid, M. (2023). *Steering Language Models With Activation Engineering*. Hakemli olmayan ön çalışma (arXiv:2308.10248). [Bağlantı](https://arxiv.org/abs/2308.10248)
- Marshall, T., Scherlis, A. & Belrose, N. (2025). *Refusal in LLMs is an Affine Function*. Hakemli olmayan ön çalışma (arXiv:2411.09003v3). [Bağlantı](https://arxiv.org/abs/2411.09003)
- Ravfogel, S., Elazar, Y., Gonen, H., Twiton, M. & Goldberg, Y. (2020). *Null It Out: Guarding Protected Attributes by Iterative Nullspace Projection*. ACL 2020. [Bağlantı](https://doi.org/10.18653/v1/2020.acl-main.647)
- Belrose, N., Schneider-Joseph, D., Ravfogel, S., Cotterell, R., Raff, E. & Biderman, S. (2023). *LEACE: Perfect linear concept erasure in closed form*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/d066d21c619d0a78c5b557fa3291a8f4-Abstract-Conference.html)
- Lee, B. W., Padhi, I., Ramamurthy, K. N., Miehling, E., Dognin, P., Nagireddy, M. & Dhurandhar, A. (2025). *Programming Refusal with Conditional Activation Steering*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/e2dd53601de57c773343a7cdf09fae1c-Abstract-Conference.html)
- Rimsky, N., Gabrieli, N., Schulz, J., Tong, M., Hubinger, E. & Turner, A. M. (2024). *Steering Llama 2 via Contrastive Activation Addition*. ACL 2024; birinci yazar sonraki yayınlarında Nina Panickssery adını kullanıyor. [Bağlantı](https://doi.org/10.18653/v1/2024.acl-long.828)
- Wollschläger, T., Elstner, J., Geisler, S., Cohen-Addad, V., Günnemann, S. & Gasteiger, J. (2025). *The Geometry of Refusal in Large Language Models: Concept Cones and Representational Independence*. ICML 2025. [Bağlantı](https://arxiv.org/abs/2502.17420)
- Joad, F., Hawasly, M., Boughorbel, S., Durrani, N. & Sencar, H. T. (2026). *There Is More to Refusal in Large Language Models than a Single Direction*. EMNLP 2026. [Bağlantı](https://arxiv.org/abs/2602.02132)
- Li, K., Patel, O., Viégas, F., Pfister, H. & Wattenberg, M. (2023). *Inference-Time Intervention: Eliciting Truthful Answers from a Language Model*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/81b8390039b7302c909cb769f8b6cd93-Abstract-Conference.html)
- Heyman, G. & Vandeputte, F. (2026). *Steer Like the LLM: Activation Steering that Mimics Prompting*. ICML 2026. [Bağlantı](https://arxiv.org/abs/2605.03907)
- Tan, D., Chanin, D., Lynch, A., Paige, B., Kanoulas, D., Garriga-Alonso, A. & Kirk, R. (2024). *Analysing the Generalisation and Reliability of Steering Vectors*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/fb3ad59a84799bfb8d700e56d19c231b-Abstract-Conference.html)
- Braun, J., Eickhoff, C., Krueger, D., Bahrainian, S. A. & Krasheninnikov, D. (2025). *Understanding (Un)Reliability of Steering Vectors in Language Models*. ICLR 2025 çalıştayı. [Bağlantı](https://arxiv.org/abs/2505.22637)
- Makelov, A., Lange, G. & Nanda, N. (2024). *Is This the Subspace You Are Looking for? An Interpretability Illusion for Subspace Activation Patching*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=Ebt7JgMHv1)
- Wu, Z., Yu, Q., Arora, A., Manning, C. D. & Potts, C. (2025). *Improved Representation Steering for Language Models*. Ön çalışma (arXiv:2505.20809). [Bağlantı](https://arxiv.org/abs/2505.20809)
- Zou, A., Phan, L., Wang, J., Duenas, D., Lin, M., Andriushchenko, M., Wang, R., Kolter, Z., Fredrikson, M. & Hendrycks, D. (2024). *Improving Alignment and Robustness with Circuit Breakers*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/97ca7168c2c333df5ea61ece3b3276e1-Abstract-Conference.html)
- Nasr, M., Carlini, N., Sitawarin, C., Schulhoff, S. V. ve ark. (2025). *The Attacker Moves Second: Stronger Adaptive Attacks Bypass Defenses Against LLM Jailbreaks and Prompt Injections*. Ön çalışma (arXiv:2510.09023). [Bağlantı](https://arxiv.org/abs/2510.09023)
- Chen, R., Arditi, A., Sleight, H., Evans, O. & Lindsey, J. (2025). *Persona Vectors: Monitoring and Controlling Character Traits in Language Models*. NeurIPS 2026'ya kabul edilmiş bildiri; okunan sürüm arXiv:2507.21509. [Bağlantı](https://arxiv.org/abs/2507.21509)
- Wu, Z., Arora, A., Wang, Z., Geiger, A., Jurafsky, D., Manning, C. D. & Potts, C. (2024). *ReFT: Representation Finetuning for Language Models*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/75008a0fba53bf13b0bb3b7bff986e0e-Abstract-Conference.html)
- Cohen, R., Biran, E., Yoran, O., Globerson, A. & Geva, M. (2024). *Evaluating the Ripple Effects of Knowledge Editing in Language Models*. Transactions of the Association for Computational Linguistics 12, s. 283–298. [Bağlantı](https://doi.org/10.1162/tacl_a_00644)
- Gupta, A., Rao, A. & Anumanchipalli, G. (2024a). *Model Editing at Scale leads to Gradual and Catastrophic Forgetting*. Findings of ACL 2024. [Bağlantı](https://doi.org/10.18653/v1/2024.findings-acl.902)
- Gupta, A., Baskaran, S. & Anumanchipalli, G. (2024b). *Rebuilding ROME: Resolving Model Collapse during Sequential Model Editing*. EMNLP 2024. [Bağlantı](https://arxiv.org/abs/2403.07175)
- MacDiarmid, M., Maxwell, T., Schiefer, N., Mu, J., Kaplan, J., Duvenaud, D., Bowman, S., Tamkin, A., Perez, E., Sharma, M., Denison, C. & Hubinger, E. (2024). *Simple probes can catch sleeper agents*. Anthropic araştırma notu (hakemli değildir). [Bağlantı](https://www.anthropic.com/research/probes-catch-sleeper-agents)
