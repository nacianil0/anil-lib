---
article_id: article_9d3c7b18-5e40-4a2f-8c61-6b2f0e7a4c93
title: "Vaka İncelemesi: Bir Sınır Model Nasıl Yapılır?"
slug: vaka-incelemesi-bir-sinir-model-nasil-yapilir
category: case-studies
level: advanced
reading_order: 114
summary: "Bir sınır modelin yapımında altı büyük karar veriliyor: model boyu, tokenizer, veri, eğitim sistemi, post-training ve yayım. Her birine iki soru soruluyor: hesabın ne kadarını yiyor, yanlış çıkarsa düzeltmek neye mal oluyor?"
tags:
  - vaka-incelemesi
  - sinir-model
  - hesap-butcesi
  - karar-zinciri
  - geri-alinamazlik
content_hash: sha256:1e555946008c4369fedcecf0b073cf83398873654caaec6a807a73fbd75f01e7
classification_version: 1
classification_batch: 27
revised_at: "2026-12-24"
revision_note: "Tokenizer'ın sonradan hiç değişmeyeceği, sızan sorunun sınavı geçersiz kıldığı ve yüzde 1,78'in bugün de geçerli olduğu yazıyordu; üçü de düzeltildi."
---
## Aynı parçalar, bu kez tek bir sıra

Bir sınır model (frontier model), çıktığı günün en yetenekli modelleri arasında yer alan ve en büyük bütçelerle eğitilen modeldir. Böyle bir modeli bitiren ekip aynı gün iki hata bulsun: tokenizer kötü seçilmiş, post-training yanlış örneklerle yapılmış. İkisi de ön eğitimin yanında az hesap isteyen işlerdi. Post-training'i düzeltmek yine az hesap ister. Tokenizer'ı düzeltmek ise bütün ön eğitimi tekrarlamaya kadar gidebilir. **Bir kararın kaça mal olduğuna bakarak, yanlış çıkarsa kaça mal olacağını bilemezsin.**

Burada bir sınır modelin altı büyük kararını verildikleri sırayla izleyip her birine iki soru soruyoruz: bu karar bütçenin ne kadarını yiyor, ve ne zaman değiştirilemez hâle geliyor? 100\. makaledeki harita kavramların birbirine göre yerini gösteriyordu; bu zincir, kararların birbirini hangi sırayla kısıtladığını gösterecek.

Birinci sorunun cevabı için baştan bir ayrım gerekiyor. Bir kararı vermenin kendisi hesap istemez; hesabı, onu denemek için yapılan koşular ve sonunda uygulayan koşu harcar. Aşağıdaki paylar yalnız uygulayan koşuyu sayıyor. İlk dört karar, yani model boyu, tokenizer, veri ve eğitim sistemi, tek bir ön eğitim koşusunda birlikte uygulanır. Beşincinin, post-training'in, kendi koşuları vardır ve çoğu modelde çok daha küçüktür. Altıncı karar, ağırlıkları yayımlamak, koşu istemez.

## Bütçe tek sayıdır ve ilk karar onu ikiye böler

Başlangıç noktası bir FLOP miktarı, yani eğitimde yapılacak işlem sayısı. 8\. makaledeki kestirimle, N parametreli bir modeli D token üzerinde eğitmek yaklaşık 6ND işlem ister. Aaron Grattafiori ve arkadaşlarının Llama 3 raporu (hakemsiz) en büyük model için 405 milyar parametre ve 15,6 trilyon token bildiriyor: 6 × 4,05×10¹¹ × 1,56×10¹³ = 3,79×10²⁵. Raporun kendi verdiği bütçe 3,8×10²⁵.

İlk karar bu sayıyı ikiye bölmek: ne kadar model, ne kadar veri. Jordan Hoffmann ve arkadaşlarının NeurIPS 2022'de sunduğu çalışma, sabit bir bütçede parametre başına yaklaşık yirmi token'ın iyi sonuç verdiğini ölçmüştü. 9\. makalede gördüğümüz gibi dört kat küçük ama dört kattan fazla token görmüş model, elli yedi konulu bir sınavda yüzde 67,6 ile yüzde 60,0'ın önüne geçiyordu. Llama 3 ekibi aynı deneyi kendi verisiyle yaptı, bu bütçe için yaklaşık 41 token buldu ve 38,5'te durdu. Oran veriye göre değişiyor, yöntem aynı kalıyor: küçük modellerde ölç, eğriyi büyük bütçeye uzat. Ekibin en büyük deneme bütçesi 10²² FLOP'tu, asıl koşunun on binde üçü (kendi hesabımız).

Seçilen N bir de ikinci fatura çıkarır. Üretilen her token için modelin çalışan parametreleri bellekten bir kez okunur; aynı anda işlenen istekler bu okumayı paylaşır, ama model büyüdükçe okuma pahalılaşır. Eğitim bir kez ödenir, çıkarım her gün ödenir. 27\. makaledeki kuantizasyon ve 87'deki damıtma bu faturayı sonradan küçültebilir, kaliteden bir şey vererek.

Model boyu dördüncü halkayı, yani eğitim sistemini de baştan kısıtlar. 405 milyar parametre, parametre başına 2 baytla 810 GB tutar; 80 GB'lık sekiz kartın toplam belleği 640 GB'dır. Model tek makineye sığmadığı için onu 107'deki yollarla kartlara bölmek artık bir seçenek değil, zorunluluk.

Değiştirilebilirliği: model boyu ilk eğitim adımında kilitlenir, başka boyda bir model istersen baştan başlarsın. Token sayısı kilitlenmez; koşu uzatılabilir, bitmiş bir eğitim sonradan sürdürülebilir.

## Hiç hesap harcamayan karar

İkinci halka tokenizer, yani metni token'lara bölen sözlük ve kurallar. Onu hazırlamak, bir metin derleminde hangi parçaların yan yana sık geçtiğini saymaktır ve 10²⁵ mertebesindeki bütçenin yanında maliyeti pratikte sıfırdır.

Etkisi sıfır değil. Bir token'ın ne kadar metin taşıyacağını sözlük belirler. Llama 3'ün yeni sözlüğü, İngilizce örnek metinde token başına 3,17 yerine 3,94 karakter taşıyor; 3,94 ÷ 3,17 = 1,24, yani aynı 15,6 trilyon token yüzde 24 fazla metin demek. Bu kazanç faturada "tokenizer" diye görünmez. 15\. makalede gördüğümüz gibi aynı içeriğin hangi dilde kaç token tutacağı da buradan gelir. Sayıların ve kelimelerin nerede bölündüğü ise uzun toplamaları ve bir harfin yerini bulmayı zorlaştırır ya da kolaylaştırır.

Değiştirilebilirliği: ilk eğitim adımına kadar serbest, sonra pahalı. Model her şeyi eski sözlüğün token'ları üzerinden öğrendi; sözlük değişince bu bağların bir kısmı ya da tamamı yeniden öğrenilir. Jimmy Smith ve arkadaşlarının 2026 tarihli, hakemsiz çalışması bunun hafif biçimini ölçtü. 35 trilyon token görmüş, 8 milyar parametreli bir modelin sözlüğünü 65 binden 128 bin girdiye çıkardılar. Eski token'ların çoğu yerinde kaldığı hâlde sınav ortalaması değişim anında 5,8 puan düştü ve bir trilyon token'lık ek eğitimle geri geldi. Eski sözlükten az şey korunursa yeniden öğrenilecek şey çoğalır; en pahalı yol baştan eğitmektir.

Ucuz bir karar bu yüzden pahalı bir karardan daha riskli olabilir. 3,8×10²⁵ FLOP'luk koşunun boyuna karar veren ekip, önünde büyük bir fatura görür ve uzun uzun tartışır. Tokenizer aynı anda kilitlenir, en kötü durumda aynı bedelle düzelir, ama önünde fatura yoktur. Gautier Dagan ve arkadaşları (ICML 2024), yayımlanmış çalışmaların tokenizer'ı çoğu zaman başka bir modelden alıp karşılaştırma yapmadan kullandığını yazıyor. Llama 3 ekibi gibi ölçenler de var.

## Okunan geri okunmaz

Üçüncü halka veri. 8\. makale ham web'den eğitim metnine inen huniyi, 14 o hunideki bir filtrenin kimin metnini attığını göstermişti.

Karışım önce modelin ne bildiğini belirler. Bunun yanında modelin **hangi sınavla ölçülebileceğini** de belirler. Sınav soruları eğitim verisine girdiyse, puanın ne kadarının beceri, ne kadarının ezber olduğu puana bakarak anlaşılmaz. Sızıntının büyüklüğü de bunu söylemez: Llama 3 raporu, 405 milyarlık modelde NaturalQuestions sorularının yüzde 52'sini kirli sayıyor ve bunun puana katkısını 0,8 olarak kestiriyor; HellaSwag'de kirli pay yüzde 85, katkı 14,3 puan. Ayırt etmek için sızan soruları ayıklayıp temiz bölümü ayrıca puanlamak gerekir (72\. makale). Hangi sınavın rahatça kullanılabileceği böylece sınavdan çok önce, veri seçilirken belli olur. Llama 3'ün ön eğitim verisini, kirlenmeyi önlemesi özellikle teşvik edilen ayrı bir ekip hazırlamış.

Değiştirilebilirliği: henüz okunmamış verinin karışımı koşu sırasında ayarlanabilir. Okunmuş verinin etkisi ise ağırlıkların içine dağılır, oradan güvenilir biçimde ayıklanamaz. Hatayı geri almanın yolu, o veriyi hiç okumamış bir kontrol noktasına, yani modelin daha önceki bir kaydına dönmektir. Bedeli, o noktadan sonra yapılmış bütün eğitimdir; hata ne kadar geç fark edilirse o kadar büyür. GPT-3 ekibi (Tom Brown ve arkadaşları, NeurIPS 2020), sınav sorularını eğitim metninden ayıklayan süzgecin bir hata yüzünden bazı soruları kaçırdığını yazıyor. Baştan eğitmek çok pahalı olduğu için model öyle kaldı.

## Planın faturaya dönüştüğü yer

Dördüncü halka, 106–109\. makalelerde kurduğumuz eğitim sistemi. Burada modelin ne olacağı seçilmez; ilk karardaki bütçenin kaç güne ve kaça mal olacağı belli olur.

3,8×10²⁵ FLOP'u günlere çevirelim. Llama 3 raporu, 16.384 kartlık düzende kart başına saniyede 400 teraFLOP bildiriyor; bu, kartın tepe hızının yüzde 41'i. Hesaplar bizim:

- Kartlar tepe hızında çalışsaydı koşu yaklaşık 28 gün sürerdi.
- Yüzde 41'le 3,8×10²⁵ ÷ (16.384 × 4×10¹⁴) = 5,8×10⁶ saniye, yani **67 gün** sürer.
- Meta'nın model kartı bu model için 30,84 milyon kart-saat yazıyor. 16.384 karta bölünce 78 gün eder.

Son farkın nedenini model kartı açıklamıyor; kesintiler ve daha az kartla geçen dönemler akla gelen adaylar. Üç satır birlikte şunu gösteriyor: birinci halkada "bütçe" diye yazılan sayı bir niyetti, faturası burada kesiliyor. Bütün koşunun kullanım oranı ikiye katlansa aynı plan yarı sürede biterdi.

Bu hesapta kolay yapılan bir hata, tek bir işlemin hızını koşunun hızı sanmak. 108\. makalede dikkat çekirdeğinin kullanım oranının yüzde 25–40'tan yüzde 50–73'e çıktığını görmüştük (Tri Dao, ICLR 2024). Dikkat, eğitim adımının yalnız bir parçası. Llama 3'te eğitim adımının bütünü, kullanılan düzene göre yüzde 38–43'te kaldı.

Arızalar da payını alır. Bir kontrol noktasını yazmak iki dakika sürüyor ve ortalama üç saatte bir arıza çıkıyorsa, 109'daki hesapla en iyi kayıt aralığı yaklaşık 27 dakikadır. O durumda bile koşunun yüzde 15'i kaydetmeye ve arızadan sonra yinelenen işe gider.

Değiştirilebilirliği: zincirdeki en esnek halka. Dikkat çekirdeği değiştirilebilir, model kartlara yeniden bölünebilir, kayıt aralığı koşu ortasında ayarlanabilir. Bunlar sonucu koruyacak biçimde yapıldığı için modeli değiştirmez, süreyi ve fiyatı değiştirir. Koşu ortasında öğrenme oranını düşürmek ya da veri atlamak öyle değildir; onlar modelin içine işler.

## Yüzde ikinin altındaki karar

Beşinci halka post-training: 11–13\. makalelerde gördüğümüz, ham modeli talimat izleyen bir asistana çeviren denetimli ince ayar ve tercih eğitimi. Long Ouyang ve arkadaşlarının NeurIPS 2022'de sunduğu InstructGPT çalışması faturayı açıkça yazıyor. 175 milyar parametreli modelin denetimli ince ayarı 4,9 petaflop/s-gün, tercih eğitimi 60 petaflop/s-gün tutmuş; aynı boydaki ham modelin ön eğitimi 3.640. (Bir petaflop/s-gün 8,64×10¹⁹ FLOP eder; bu ön eğitim, yukarıdaki Llama 3 bütçesinin yaklaşık yüz yirmide biridir.)

Kendi hesabımız: (4,9 + 60) ÷ 3.640 = **yüzde 1,78**. Gösterimleri yazan ve cevapları sıralayan insanların emeği, ödül modelinin eğitimi ve denemeler bu sayının dışında.

Aynı çalışmada etiketleyiciler, bu işlemden geçmiş 1,3 milyar parametreli bir modelin çıktılarını 175 milyar parametreli ham modelin çıktılarına tercih etti. Yüz kattan fazla küçük bir model nasıl öne geçebiliyor? Daha çok şey bildiği için geçmiyor. Ham modele bir soru yazınca cevap da gelebilir, benzer soruların bir listesi de; ön eğitimde ikisinin de örneğini gördü. Post-training yeni bilgi yüklemekten çok, bunlardan hangisinin öne çıkacağını değiştirir ve 12\. makalede gördüğümüz gibi bunun için az örnek yeter. Bir ilacın yan etkisini bilmek ön eğitimden gelir. O bilgiyi sorulan soruya cevap olarak, uyarısıyla birlikte söylemek post-training'den.

Bu iş bölümü zincirin bir kısıtıdır: ham modelin hiç okumadığı bir alanı birkaç bin örnekle ona öğretemezsin. Akıl yürütme eğitiminin yeni beceri ekleyip eklemediği ise 34\. makalede gördüğümüz gibi tartışmalı.

Değiştirilebilirliği: ürünün ne olduğunu belirleyen kararlar içinde en kolay geri alınan bu. Ham modelin ağırlıkları saklandığı sürece aynı noktadan, başka örneklerle ve başka ilkelerle yeniden başlanır; bedel yalnız o koşudur. Bu kolaylık son karara bağlı. Eski sürümün ağırlıkları yayımlandıysa yenisi çıkar, ama eskisi de ortada kalır.

## Binadan çıkan karar

Altıncı halka: ağırlıklar yayımlanacak mı? Öteki halkalarda "yanlış karar verdik" demenin bir bedeli vardır ve bu bedel ödenebilir. Burada ödenecek bir bedel yok, çünkü geri çekme diye bir işlem yok: dosya çoğaltılmıştır ve kopyalar başkalarının elindedir. 20\. makalede gördüğümüz bu özellik, yayımı zincirde **geri alınması kurumun elinde olmayan tek karar** yapıyor.

Ağırlığı indiren kişi, içine konmuş korumayı da sökebilir. 68'de, modelden silindiği düşünülen tehlikeli bilginin konuyla ilgisiz on örnekle büyük ölçüde geri geldiğini görmüştük. Etki o modelle sınırlı da kalmaz: 63'te gördüğümüz gibi açık bir modelde bulunan saldırı kapalı modellerde de işleyebiliyor.

Yine de seçenek ikiden fazla. Modeli önce ölçülü bir arayüzden açmak, geri dönüşü olan bir denemedir: kötüye kullanım görülürse erişim kapatılır. Ağırlığı vermek bu denemeyi bitirir. Kod, veri ve belge de aynı kurala uyar; bir kez yayımlanınca geri toplanamaz.

Kararı tartmak için Sayash Kapoor ve arkadaşlarının ICML 2024'te sunduğu çerçeve şu soruyu sorar: o model olmasaydı saldırgan nerede olurdu? Buna marjinal risk deniyor. Yayım geri alınamadığı için bu sorunun cevabı karardan önce elde olmalıdır. Geri alınabilir kararlarda deneyip görmek meşru bir yöntemdir; burada değil.

## Zincirin şekli

Yayım dışındaki beş karar tek bir kurala uyuyor: **bir kararı geri almanın bedeli, ona dayanarak yapılmış işi yeniden yapmaktır.** Model boyu ve tokenizer pahalıya düzelir, çünkü bütün eğitim onlara dayanır. Post-training en sonda gelir, üstüne kurulmuş başka eğitim yoktur; ucuza düzelir. Eğitim sistemi erken kurulduğu hâlde ucuza değişir, çünkü modelin öğrendikleri ona dayanmaz. Yayım kuralın dışında kalır: işi yinelemek kopyaları geri getirmez.

Geri alma maliyetini böylece hesapla aynı birimde yazabiliriz. Ön eğitim bütçesini 100 birim sayalım; post-training, InstructGPT'deki payıyla o bütçenin yüzde 1,78'i, yani 1,78 birim. Şimdi iki "yanlış yaptık" cümlesini fiyatlandıralım. Post-training yanlışsa yeniden yapılır: 1,78 birim. Tokenizer yanlışsa ve model baştan eğitilerek düzeltilirse her şey yeniden yapılır: 100 + 1,78 = 101,78 birim. Oran 101,78 ÷ 1,78 ≈ **57**. Bu sayı tokenizer'a özgü değil; model boyu da koşu başlarken kilitlendiği için aynı bedeli taşır.

Veri ikisinin arasında bir yere düşer. Hata koşunun yüzde 60'ında girdiyse ve hemen öncesinin kaydı duruyorsa, 40 birim ön eğitim ve post-training yinelenir: 41,78. Şekil 1 aynı hesabı altı karar için gösteriyor.

![Yatay eksen yapılan iştir: 100 birimlik ön eğitim, sonunda 1,78 birimlik post-training, en sonda yayım. Altı satırın her biri bir kararın verildiği yeri ve yanlış çıkarsa yeniden yapılacak işi çubukla gösterir. Model boyu en baştadır, çubuğu bütün işi kaplar: 101,78. Tokenizer da baştadır ve baştan eğitilirse 101,78 tutar. Veri, hata koşunun yüzde 60'ında girdiyse, oradan sona uzanır: 41,78. Sistem satırında çubuk yoktur, yeniden eğitim gerekmez. Post-training'in çubuğu sondaki ince dilimdir: 1,78. Ağırlıkları yayımlamak en sondadır, çubuğu yoktur ve geri alınamaz yazar. Altta post-training payının InstructGPT'den (2022) alındığı ve hesapların bize ait olduğu yazılıdır.](assets/karar-zinciri.svg "Şekil 1 — Kararın bedeli, ona dayanarak yapılmış iş kadardır")

57, post-training'in payı küçük olduğu için bu kadar büyük. Pay büyüdükçe fark kapanıyor:

| Model | Post-training ÷ ön eğitim | Baştan eğitmek, post-training'i yinelemenin kaç katı |
|---|---|---|
| InstructGPT, 2022 | %1,8 | 57 |
| DeepSeek-V3, 2024 | %0,2 | yaklaşık 530 |
| DeepSeek-R1, 2025 | %5,5 | 19 |
| OLMo 3 Think 32B, 2025 | %10 | 11 |
| Beam, 2026 | en az %170 | en çok 1,6 |

Bölmeler bizim. İlk satır işlem sayısından, ötekiler kart-saatten geliyor; pekiştirmeli öğrenmede kartların bir kısmı cevap üretilmesini beklediği için kart-saat işlem sayısıyla aynı şey değil. Beam'in sayıları şirketin kendi bildirimi: ön eğitim 6.144 kartta dört haftadan kısa, pekiştirmeli öğrenme 10.500 aynı tür kartta dört hafta; bu en az 1,7 kat eder. DeepSeek-R1 satırında onunla birlikte eğitilen R1-Zero da var, OLMo satırında ara eğitim ön eğitimden sayıldı. Sohbet için ayarlanan modelde pay yüzde birin altında kalabiliyor, uzun bir akıl yürütme eğitimi eklenince ön eğitimi geçebiliyor. O zaman model boyu, tokenizer, veri ve post-training birbirine yakın bedelle düzelir. Kararın sırası dikkatin nereye gideceğini artık söylemez; hangisinin yanlış çıkma olasılığının yüksek olduğuna bakarsın.

Aradaki fark büyükse pratik sonuç şu: bir kararın ne kadar dikkat hak ettiğini maliyeti değil, **geri alma maliyeti** belirler. Paya bakarak bu bedeli tahmin edemezsin. Tokenizer'ın payı sıfır ve pahalıya düzeliyor, post-training'in payı küçük ve ucuza düzeliyor, yayımın payı sıfır ve hiç düzelmiyor. Bedel tek başına da yetmez: yanlış çıkma olasılığı çok düşük bir karar, pahalı da olsa fazladan inceleme istemez.

> **Kendini yokla:** Elinde sabit bir bütçe var ve yalnızca bir halkaya fazladan bir ay ayırabiliyorsun. Zincirin neresine ayırırsın?

Yanlışı pahalıya düzelen ve küçük ölçekte denenebilen bir karara: model boyuna, tokenizer'a ya da veri karışımına. O ay küçük modellerde deneme koşularıyla geçer. Gerçek ekipler de böyle harcıyor; Jacob Morrison ve arkadaşlarının dökümüne göre OLMo 3 ailesinde toplam kart-saatin yüzde 82'si geliştirmeye gitti, onun da dörtte üçü ön eğitim ve veri karışımı denemelerine (dörtte üç kendi hesabımız). Post-training bekleyebilir: sonucu beğenmezsen aynı ham modelden yeniden başlarsın. Yayım kararı ise küçük ölçekte denenemez; onun ayı güvenlik değerlendirmesine gider.

Beşinci halkanın iki girdisi hesap defterinde hiç görünmez: iki cevaptan hangisinin daha iyi olduğunu söyleyen insanlar (13\. makale) ve modelin uyacağı ilkeleri yazanlar (64\. makale). Post-training'in ne üreteceğini onlar belirler. Yönergesi yanlış bir etiketlemeyi düzeltmenin bedeli de FLOP'la değil, yeniden toplanacak etiketle ölçülür.

Aynı zincir, 80\. makaledeki model kartlarını ve teknik raporları okurken de işe yarar. Bütçe ve mimari yazılmışsa sonucun yeniden kurulup kurulamayacağını, veri karışımı yazılmışsa hangi ölçüme güvenebileceğini, post-training yazılmışsa modelin neden öyle davrandığını öğrenirsin. Hangisi eksikse o soru cevapsız kalır.

## Şu an dürüstçe söylenebilecekler

**Birimler yalnız son koşuları sayıyor.** Başarısız denemeler, ayar aramaları ve insan emeği 100 birimin dışında. Bir hatayı düzeltmek takvimde de yer tutar; bu hesap onu göstermiyor.

**Tokenizer'ın ucuz yolu az ölçüldü.** Sözlük genişletme sonucu 8 milyar parametrelik tek bir modelden geliyor. Çok daha büyük bir modelde ya da bambaşka bir sözlüğe geçerken bedelin nereye düşeceğini bu ölçüm söylemiyor.

**Zincir bir sadeleştirme.** Gerçek ekipler bu kararları iç içe verir ve sık sık bir öncekine döner. Altı halka da en kısa liste: Aralık 2026 itibarıyla bütçeyle birlikte 85\. makaledeki uzman karışımı gibi bir mimari de seçiliyor, ön eğitimle post-training arasına bir ara eğitim girebiliyor, yayımdan önce 70'teki gibi bir güvenlik eşiği durabiliyor. Eklenen her karar için aynı soru sorulur: bundan sonra ona dayanarak ne kadar iş yapılacak?

### Sırada ne var

Zincirin sonunda elinde bir model var, ama onu kullanan bir ürün yok. Bir sonraki makale aynı iki soruyu masanın öbür tarafında soruyor: hazır bir modelin üzerine ürün kurarken hangi kararlar sonradan düzeltilebilir, hangileri düzeltilemez?

## Kaynakça

- Grattafiori, A. ve ark. (2024). *The Llama 3 Herd of Models*. Meta AI teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2407.21783)
- Hoffmann, J., Borgeaud, S., Mensch, A., Buchatskaya, E., Cai, T., Rutherford, E. ve ark. (2022). *An empirical analysis of compute-optimal large language model training*. Advances in Neural Information Processing Systems 35. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2022/hash/c1e2faff6f588870935f114ebe04a3e5-Abstract-Conference.html)
- Smith, J. T. H., Dakhran, T., Cabrera, A., Lee, S. S., Pak, P., Tadimeti, A. ve ark. (2026). *In-Place Tokenizer Expansion for Pre-trained LLMs*. arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2607.15232)
- Dagan, G., Synnaeve, G. ve Rozière, B. (2024). *Getting the most out of your tokenizer for pre-training and domain adaptation*. Proceedings of the 41st International Conference on Machine Learning, PMLR 235, s. 9784–9805. [Bağlantı](https://proceedings.mlr.press/v235/dagan24a.html)
- Brown, T., Mann, B., Ryder, N., Subbiah, M., Kaplan, J., Dhariwal, P. ve ark. (2020). *Language Models are Few-Shot Learners*. Advances in Neural Information Processing Systems 33. [Bağlantı](https://arxiv.org/abs/2005.14165)
- Meta (2024). *Llama 3.1 Model Card*. Şirket belgesi. [Bağlantı](https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md)
- Dao, T. (2024). *FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning*. International Conference on Learning Representations 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/98ed250b203d1ac6b24bbcf263e3d4a7-Abstract-Conference.html)
- Ouyang, L., Wu, J., Jiang, X., Almeida, D., Wainwright, C., Mishkin, P. ve ark. (2022). *Training language models to follow instructions with human feedback*. Advances in Neural Information Processing Systems 35. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2022/hash/b1efde53be364a73914f58805a001731-Abstract-Conference.html)
- Kapoor, S., Bommasani, R., Klyman, K., Longpre, S., Ramaswami, A., Cihon, P. ve ark. (2024). *Position: On the Societal Impact of Open Foundation Models*. Proceedings of the 41st International Conference on Machine Learning, PMLR 235, s. 23082–23104. [Bağlantı](https://proceedings.mlr.press/v235/kapoor24a.html)
- DeepSeek-AI (2024). *DeepSeek-V3 Technical Report*. Teknik rapor (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2412.19437)
- DeepSeek-AI (2025). *DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning*. arXiv sürümü, eğitim maliyeti Ek B.4.4'te. [Bağlantı](https://arxiv.org/abs/2501.12948)
- Morrison, J., Smith, N. A. ve Strubell, E. (2026). *The Hidden Cost of Thinking: Energy Use and Environmental Impact of LMs Beyond Pretraining*. arXiv ön baskısı. [Bağlantı](https://arxiv.org/abs/2605.01158)
- Reflection (2026). *Introducing Beam*. Şirket duyurusu. [Bağlantı](https://reflection.ai/blog/introducing-beam)
