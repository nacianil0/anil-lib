---
article_id: article_8a7a07df-541b-4526-a51c-180047ba1dd3
title: "RAG Değerlendirmesi: Doğruluk ve Kaynak Sadakati"
slug: rag-degerlendirmesi-dogruluk-ve-kaynak-sadakati
category: agents-and-retrieval
level: intermediate
reading_order: 45
summary: "Belge getirerek cevap veren bir sistem yanlış söylediğinde hata hangi adımda? Üç ayrı soruyla hatanın yerini bulmayı, kullanılan ölçülerin nerede yanıldığını ve ölçümü yapan modele ne kadar güvenilebileceğini anlatır."
tags:
  - rag-degerlendirmesi
  - kaynak-sadakati
  - atif
  - hakem-model
  - olcum-disiplini
content_hash: sha256:20164fb0c133c517cad62b0debb76e66dc937ede9a13ec3f6919d1c83ab2adac
classification_version: 1
classification_batch: 10
revised_at: "2026-12-24"
revision_note: "Düzeltildi: hakemin yönsüz hatası da çok veriyle silinmez; atıf sonradan verilebilir, gerekirse cümle düzeltilerek; belgede olmayanı eklemek dışsal uydurmadır; hakemler hep ilk sırayı kayırmaz."
---
## Tek sayı üç hatayı saklıyor

Bir mağazanın yardım sistemine "İade süresi kaç gün?" diye soruluyor. Sistem mağazanın belgelerinde arıyor, bulduğu parçaları modele veriyor ve yazılan cevap yanlış çıkıyor. Suç üç ayrı yerde olabilir.

Birinci hata getirmede: süreyi yazan belge hiç gelmemiştir. İkinci hata okumada: belge gelmiş, üstünde 14 gün yazıyordur, model ise 30 gün demiştir. 41\. makaledeki gibi, önündeki metni bırakıp ezberini söylemiş olabilir. Üçüncü hata üretimde: model süreyi doğru almış, yanına belgede hiç geçmeyen "kargo ücretsiz" sözünü eklemiştir. 17\. makaledeki adlarıyla ikincisi içsel, üçüncüsü dışsal uydurmadır. Belge elimizde durduğu için ikisi de **denetlenebilir**: cümle belgeyle çelişiyor mu, yoksa belgede hiç yok mu?

Çareler de ayrı yerdedir. Belge gelmiyorsa arama düzeltilir; çelişki ya da ekleme varsa modelin belgeyi nasıl kullandığı. 44\. makalede hattın her düğmesini tek bir puanla ayarlamıştık. "Cevapların yüzde 80'i doğru" diyen bir puan, kalan yirmisi için hangi düğmeye uzanacağını söylemez.

## Üç katman, üç ölçü

Hatanın yerini bulmak için aynı cevaba üç ayrı soru sorulur.

**Getirilenler cevaplamaya yetiyor mu?** Modelin önüne yalnız kargo koşulları geldiyse iade süresi oradan çıkmaz. Bunu görmek için doğru sürenin kaç gün olduğunu bilmen gerekmez, soruyla gelen parçalara bakman yeter.

**Cevaptaki her ifade onlardan çıkıyor mu?** Bu seride buna **kaynak sadakati** (groundedness) diyeceğiz. Cevap önce ifadelere ayrılır, 17\. makaledeki atomik olgu düzeneğinin aynısı: uzun bir cümle, her biri tek başına denetlenebilir kısa iddialara bölünür. Sonra her ifade için tek bir soru sorulur: bu, getirilen bağlamdan çıkarılabiliyor mu? Sadakat, desteklenen ifadelerin bütün ifadelere oranıdır. Dört ifadeli bir cevabın üçü bağlamda destekleniyorsa sadakat 0,75; dördüncü ifade doğru bile olsa (modelin ezberinden gelmiş olabilir) sayılmaz, çünkü ölçülen şey doğruluk değil, kaynağa bağlılıktır. Tersi de olur: belge yanlışsa onu aynen aktaran cevap sadakatten tam puan alır ve yine yanlıştır.

**Cevap doğru mu?** İlk iki soru yalnız soruya, belgeye ve cevaba bakarak yanıtlanır. Üçüncüsü için doğru cevabı başka bir yerden bilmek gerekir.

Her soru tek başına bir şeyi kaçırır. Hatanın yerini üç yanıtın birleşimi gösterir.

![Beş satırlı teşhis tablosu. Sütunlar: "Getirilenler yetiyor mu?", "İfade onlardan çıkıyor mu?", "Cevap doğru mu?" ve "Teşhis". Birinci satır: yetmiyor, ikinci soru fark etmez, cevap yanlış; teşhis getirme, gereken belge gelmedi. İkinci satır: yetiyor, ifade belgeyle çelişiyor, cevap yanlış; teşhis okuma. Üçüncü satır: yetiyor, ifade belgede yok, doğruluk fark etmez; teşhis ekleme. Dördüncü satır: yetiyor, ifade çıkıyor, cevap yanlış; teşhis belge yanlış ya da cevap soru dışı. Beşinci satır: yetmiyor, ifade belgede yok, cevap doğru; teşhis ezber, bu kez tuttu. Altta, yalnız üçüncü sorunun doğru cevabı bilmeyi istediği yazar.](assets/uc-katman-uc-hata.svg "Şekil 1 — Üç yanıtın birleşimi hatanın yerini gösterir")

Tek bir doğruluk puanı en çok Şekil 1'in son iki satırında yanıltır. Dördüncü satırda hat işini eksiksiz yapmış olabilir: mağaza süreyi 30 güne çıkarmış, dizinde eski sayfa kalmıştır. Modeli değiştirmek bunu düzeltmez. Beşinci satırda belge gelmemiş, model "genelde 14 gündür" diye tahmin edip tutturmuştur. Doğruluk puanı bunu başarı sayar, oysa mağaza süreyi değiştirdiği gün aynı hat yanlış cevap verecektir.

Sadakat de tek başına kolayca kandırılır. Bir çalışmada, getirilen ilk parçanın ilk iki cümlesini cevap diye yapıştırmak atıf ölçülerinden 98,7, doğruluktan 18,9 aldı (Gao, T. ve ark., 2023). Soruyu karşılamayan böyle bir cevap da dördüncü satıra düşer, ama bu kez belge doğrudur, kusur cevaptadır. Bunun için sadakatin yanına cevabın soruyu karşılayıp karşılamadığına bakan bir ölçü konuyor; bir başkası da getirilenlerin ne kadarının fazlalık olduğuna bakıyor. İkisi de RAGAS adlı çerçevenin 2024'teki makalesinden ve insan etiketi istemiyor (Es ve ark., 2024).

**Cevap ilgililiği** (answer relevance). Cevap soruyu gerçekten karşılıyor mu, yoksa konunun etrafında mı dolaşıyor? Çerçeve bunu tersten ölçüyor: cevaptan olası sorular üretilir ve bunların asıl soruya benzerliğine bakılır. "İade süresi 14 gündür" cevabından "İade süresi kaç gün?" sorusu çıkar. "İade süresi 90 gündür" cevabından da aynı soru çıkar ve puan aynı olur, çünkü bu ölçü doğruluğa bakmaz.

**Bağlam ilgililiği** (context relevance). Getirilen cümlelerin ne kadarı cevap için gerekli? On cümlenin ikisi gerekliyse 0,2; kalanlar 41\. makaledeki dikkat dağıtıcı yük olabilir. Ölçülen şey fazlalıktır. Gereken iki belgeden biri hiç gelmediyse bu puan onu göstermeyebilir; eksiği birinci soru yakalar.

Çerçevenin üç ölçüsü insanlarla ne kadar uzlaşıyor? Yazarları 50 soruda iki adayı yan yana koydu ve ölçünün, insanların yeğlediğini kaç kez seçtiğine baktı. Yazı tura 0,50 getirir. Sadakat 0,95, cevap ilgililiği 0,78, bağlam ilgililiği 0,70 aldı. Aynı modele yalnız "0 ile 10 arasında bir puan ver" denince sayılar 0,72, 0,52 ve 0,63'e indi; ortadaki yazı turadan farksız. Sadakatin 0,95'i ise kolay bir sınavdan geliyor: her çiftte cevaplardan biri belge hiç görülmeden yazılmıştı.

Daha zor dört özetleme kümesinde, ifade ifade soran aynı yöntemin isabeti GPT-4o ile 73'te kaldı; özetin tamamı için tek karar isteyen iki istem 77 dolayında çıktı (Tamber ve ark., 2025; yazı tura 50). İfade ifade sormanın kazancı başka yerde: hangi cümlenin tutmadığını gösterir. Kararı veren modelin daha az yanılacağına söz vermez.

## Cevap doğru mu: cetvelin kendisi

Doğru cevap "1896" olsun; model "Sorunun cevabı 1896'dır, çünkü…" diye başlayan on sözcüklük bir cümle yazsın. **Tam eşleşme** (exact match), cevabın referansla birebir aynı olmasını ister ve bunu yanlış sayar. Yaygın öbür ölçü **F1**, cevabın fazlalığını (kesinlik: söylediklerinin ne kadarı referansta var) ve eksiğini (bulma: referanstakilerin ne kadarını söylemiş) tek sayıda birleştirir; ikisinden biri düşükse o da düşer. Burada bulma 1 ÷ 1 = 1,00, kesinlik 1 ÷ 10 = 0,10 ve F1 = 2 × 0,10 × 1,00 ÷ 1,10 = 0,18. Doğru cevap, cümle kurduğu için cezalandırılmış olur.

Cetvelin kendisi de sınanabilir. Bir çalışma 1.200 model cevabının doğruluğunu insanlara puanlattı ve her ölçünün cevapları insanla ne kadar aynı sıraya dizdiğine baktı (Adlakha ve ark., 2024). Bunu söyleyen sayı Kendall τ: iki puanlayıcı cevapları aynı sıraya diziyorsa 1, birbirinden habersiz diziyorlarsa 0, ters diziyorlarsa −1.

| ölçü | insan kararıyla sıra ilişkisi (Kendall τ) |
|---|---|
| tam eşleşme | 0,27 |
| F1 | 0,40 |
| referansın sözcüklerini bulma oranı | 0,56 |
| GPT-4'e sormak | 0,67 |

Referansın sözcüklerinin cevapta geçip geçmediğine bakan basit sayım F1'den daha iyi uyuşuyor, çünkü uzunluğu cezalandırmıyor. Kör noktası da var: "Cevap 1896 değildir" cümlesi de 1896'yı içerdiği için tam puan alır. Bir dil modeline sormak en iyisi, ama en pahalısı.

Aynı çalışma sadakat için de ucuz bir sayım denedi: cevabın sözcüklerinin ne kadarı belge parçasında geçiyor? İnsanla ilişkisi 0,43 çıktı, GPT-4'e sormanınki 0,55. Cevap ile parça arasındaki F1 ise −0,08'de kaldı, yani işe yaramadı. Nedeni iki cevapla görünür (sayılar bizim). Parça 100 sözcük olsun. İlk cevap 10 sözcük ve hepsi parçada geçiyor: kesinlik 1,00, bulma 0,10, F1 0,18. İkincisi 60 sözcük ve yalnız 40'ı parçada: kesinlik 0,67, bulma 0,40, F1 0,50. F1, cevabın parçadan aktarmadığı her şeyi eksik sayıyor. Bu yüzden belgeden tek doğru cümle alan cevabı, üçte biri belgede olmayan uzun cevabın altına koyuyor. Sadakatin sorusu tek yönlüdür, cevabın söylediği parçada var mı diye sorar; ona uyan ölçü kesinliktir.

Cetvelin bir başka tasarım kararı, bilmemenin nasıl puanlanacağı. Bir çalışma doğru cevaba 1, "bilmiyorum"a 0, yanlışa **−1** verdi; güvenilirlik puanı böylece doğruların yüzdesinden uydurmaların yüzdesi çıkarılarak bulunuyor (Yang ve ark., 2024). Şekil 2, GPT-4 Turbo'nun aynı 1.335 soruyu bir kez yalnız kendi bilgisiyle, bir kez de web sayfalarından ve düzenli veri kaynaklarından bilgi getiren bir hatla cevapladığında ne olduğunu gösteriyor. Cevapları iki hakem model sınıflandırdı; doğru cevap ellerinde olduğu için kararları insanlarınkine çok yakındı.

![İki gruplu yatay çubuk şeması; GPT-4 Turbo, 2024, cevapların yüzdesi. Belgesiz modelde doğru 33,5, uydurma 13,5, "bilmiyorum" 53,0; güvenilirlik puanı 20,0. Web ve veri kaynaklarından getiren hatta doğru 43,6, uydurma 30,1, "bilmiyorum" 26,3; güvenilirlik puanı 13,4. Sağdaki anahtar her cevabın puanını verir: doğru artı 1, uydurma eksi 1, "bilmiyorum" 0. Altta, "bilmiyorum" payının 26,7 puan azaldığı, bunun net olarak 10,1'inin doğruya, 16,6'sının uydurmaya gittiği yazar.](assets/getirme-ne-degistirdi.svg "Şekil 2 — Getirme GPT-4 Turbo'da doğruyu da uydurmayı da artırdı")

Getirme, doğru cevapları 33,5'ten 43,6'ya çıkardı; aynı anda uydurmayı da 13,5'ten 30,1'e. Net farklara bakınca kaybolan 26,7 puanlık "bilmiyorum"un 10,1 puanı doğruya, 16,6 puanı uydurmaya gitmiş; soru soru geçişler raporlanmadığı için bu bir net bilançodur. Güvenilirlik 20,0'dan 13,4'e düştü. Denenen sekiz modelin hepsinde uydurma arttı, yedisinde puan düştü.

Belge eklemek uydurmayı neden artırsın? Gelen sayfa konuya değiyor ama cevabı taşımıyorsa model ona tutunabiliyor: susacağı yerde, yakın görünen metinden bir cevap çıkarıyor. Başka bir çalışma işin susma tarafını ölçtü. Claude 3.5 Sonnet belgesizken soruların yüzde 84'ünde, belgeyle yüzde 52'sinde sustu; GPT-4o'da fark küçüktü, 34'ten 31'e (Joren ve ark., 2025). Yazarların açıklaması ihtiyatlı: önünde herhangi bir metin bulunması modelin güvenini artırıyor olabilir.

Bu modelde getirmenin kazandırıp kazandırmadığı, yanlışa biçtiğin bedele bağlı. Hat 10,1 puan doğru, 16,6 puan uydurma ekledi ve 10,1 ÷ 16,6 ≈ 0,61. Yanlış bir cevap, doğru bir cevabın getirdiğinin 0,61 katından fazlasını götürüyorsa getirme kaybettirir, azını götürüyorsa kazandırır. 17\. makaledeki gibi yanlış 1/3 puan götürseydi belgesiz model 33,5 − 4,5 = 29,0, getirmeli hat 43,6 − 10,0 = 33,6 alırdı ve kazanan değişirdi (hesap bizim). İlaç dozu sorulan bir sistemde yanlışın bedeli 1'in çok üstündedir, film önerisinde sıfıra yakındır.

## Getirici iyi mi: ilgililik etiketi yetmiyor

Birinci katmanı ölçmek en kolay iş gibi görünüyor: 42\. makaledeki arama ölçüleri elimizde. Sorun şu ki bu ölçüler bir **ilgililik etiketi** (relevance label) ister. Hangi belgenin ilgili sayılacağını birinin önceden söylemesi gerekir ve etiketin kimin için verildiği önemlidir.

Bir çalışma aynı getirme sonuçlarını dört ayrı etiketle puanladı, sonra her puanın hattın verdiği cevapların doğruluğuyla sıra ilişkisine baktı (Salemi ve Zamani, 2024). Aşağıda belgeleri sözcük eşleşmesiyle bulan bir getirici ile cevabı yazan küçük bir model (üretici) var. NQ'nun soruları tek sayfayla cevaplanır, HotpotQA'nınkiler iki sayfadan bilgi ister.

| etiket kaynağı | NQ | HotpotQA |
|---|---|---|
| belge cevabı içeriyor | 0,35 | 0,36 |
| insan kanıt etiketi | 0,18 | 0,01 |
| dil modeli ilgililik kararı | 0,05 | 0,03 |
| belgenin tek başına üreticiye verdiği sonuç | 0,49 | 0,61 |

Son satır çalışmanın önerisi: her getirilen belgeyi **tek başına** üreticiye ver, çıkan cevap doğru mu bak, sonucu o belgenin etiketi say. İnsan etiketi çok adımlı sorularda zayıf kaldı. Tablodaki 0,01 en düşük değer, başka ölçü ve getiriciyle 0,18'e kadar çıkıyor. Bir nedeni etiketin kabalığı olabilir: insanlar sayfayı işaretlemiş, çalışma o sayfanın bütün parçalarını ilgili saymıştı. Yazarların görüşü başka: insan gözüyle kanıt olan bir belge, cevabı yazan modelin işine yaramayabilir.

Önerilen etiketin de bedeli var. Doğru cevabı bilinen sorular ister ve yalnız o üretici için geçerlidir. Cevabı ezberden bilen model ilgisiz belgeyle de doğru cevap verir, belge işe yaramış görünür; bunu ayıklamak için aynı soruyu bir de belgesiz sorarsın.

Tabloda getirici ve ölçü aynı kaldı, yalnız etiket değişti ve HotpotQA'da ilişki 0,01'den 0,61'e çıktı. Getirme ölçüsünün işe yarayıp yaramadığını, "ilgili" sözünü kimin adına söylediğin belirliyor.

## Kaynağa sadakat: çelişeni ve dayanaksızı saymak

İkinci ve üçüncü hata ne kadar sık? Bir çalışmada 2023'ün altı modeline 2.965 görev verildi ve 17.790 cevabın tamamı insan eliyle **parça parça** etiketlendi (Niu ve ark., 2024). Belge, görüntü için gebeliğin 24–30. haftasını önerirken cevabın "20 ile 32. hafta arası" demesi çelişkidir. Belgede hiç geçmeyen bir bilgi ise dayanaksızdır. Dayanaksızlar çelişkilerden çok daha sıktı. İş insanlar için de kolay değil: iki etiketleyici bir cevapta uydurma olup olmadığında yüzde 91,8, uydurmanın tam yerinde yüzde 78,8 uyuştu.

Soru-cevap görevindeki 989 soruda GPT-4'ün 48 cevabı uydurma içerirken 7 milyar parametreli Mistral'ın 378 cevabı içeriyordu, yaklaşık yüzde 5'e karşı yüzde 38. Aynı belgeler verildiğinde sadakat modelden modele bu kadar değişiyor.

Bir başka çalışma ChatGPT'yi dört zor durumda sınadı (Chen ve ark., 2024):

- **Gürültüye dayanıklılık** (noise robustness): belgelerin bir kısmı konuya değiyor ama cevabı taşımıyorsa model doğrusunu seçebiliyor mu? 2022 Nobel Edebiyat Ödülü sorulurken 2021'in haberleri gelir. 41\. makalenin dikkat dağıtıcı belgesi budur. Böyle belge yokken doğruluk yüzde 96,3, belgelerin yüzde 80'i böyleyken 76,0.
- **Reddetme** (negative rejection): bütün belgeler böyleyse, hiçbiri cevabı taşımıyorsa model susabiliyor mu? Soruların yüzde 24,7'sini açıkça reddetti, daha esnek bir ölçümle yüzde 45'ini. Şekil 2'de uydurmayı artırdığı düşünülen davranış bu.
- **Bilgi bütünleştirme** (information integration): cevap iki belgeden parça istiyorsa? Doğruluk yüzde 55, belgelerin yüzde 40'ı cevabı taşımayınca 34.
- **Karşıolgusal dayanıklılık** (counterfactual robustness): belge yanlışsa? Modelin kendi başına yüzde 89 bildiği sorularda, yanlış belge verildiğinde doğruluk yüzde 9'a indi. Belgelerde hata olabileceği baştan söylendiği hâlde model hatayı yalnız yüzde 8 oranında fark etti.

Son sayı 41\. makaledeki ezberin aynadaki görüntüsü. Orada model önündeki belgeyi okumuyordu; burada fazla iyi okuyor ve kendi doğru bilgisini yanlış belgeye teslim ediyor. Bu, Şekil 1'in dördüncü satırıdır; onu ancak üçüncü soru yakalar. İki uç da aynı eksikliğe işaret eder: model kaynağa ne kadar güveneceğini bilmiyor.

## Atıf: cümleyi kaynağa bağlamak

Kaynak sadakatinin okuyucuya görünen biçimi **atıftır** (citation): cevaptaki her iddianın yanında, onu destekleyen belgenin işareti. Okur belgeyi açıp cümleyi kendisi denetleyebilir. Atıf, cümlenin belgede dayanağı olduğunu söyler, modelin onu oradan aldığını söylemez: model cevabı ezberinden yazıp uyan bir belgeyi işaretlemiş olabilir. 31\. makaledeki "açıklamanın sadakati" bu ikinci soruydu.

Dayanağın testi kısa. Bir cümle bir kaynağa **atfedilebilir** (attributable to identified sources) ise, "kaynağa göre, [cümle]" ifadesi doğru olmalıdır (Rashkin ve ark., 2023). Önce cümleyi tek başına anlaşılır hâle getirirsin: "o yıl" yerine yılı, "o" yerine adı koyarsın. Sonra kaynağa sorarsın. Cümlenin kaynakta aynen yazması gerekmez, dışarıdan bilgi eklemeden ondan çıkarılabilmesi yeter. Kaynak bir müzisyenin Şubat 1943'te doğduğunu ve albümünün Kasım 1968'de çıktığını veriyorsa "albüm çıktığında 25 yaşındaydı" tutar. "Kariyerinin en iyi albümüydü" tutmaz, çünkü kaynağın vermediği bir yargı ekler.

Bu test iki ölçüye çevriliyor (Gao, T. ve ark., 2023). **Atıf bulma oranı** (citation recall): cevaptaki ifadelerin ne kadarı, verdiği atıflarla tamamen destekleniyor? **Atıf kesinliği** (citation precision): verilen atıfların ne kadarı gerçekten kendi ifadesini destekliyor? İkisi ayrı hataları yakalar. Üç cümlesinin her birine aynı beş belgeyi yapıştıran bir cevap düşün; her cümleyi belgelerden yalnız biri desteklesin. Bulma oranı 3/3, kesinlik 3/15 olur. Yalnız bir cümlesine tek ve doğru bir atıf koyan cevapta ise kesinlik 1/1, bulma oranı 1/3 çıkar.

| düzen (ChatGPT, uzun cevaplı soru-cevap) | doğruluk | atıf bulma oranı | atıf kesinliği |
|---|---|---|---|
| modele beş belge verildi, atıfı yazarken koydu | 40,4 | 73,6 | 72,5 |
| aynı düzen, dört cevaptan atıf puanı en yüksek olan seçildi | 40,2 | 84,8 | 81,6 |
| belge verilmedi, yazılan her cümleye en benzer parça iliştirildi | 38,3 | 26,7 | 26,7 |

İkinci satırda doğruluk yerinde dururken atıf bulma oranı 73,6'dan 84,8'e çıkıyor: atıf kalitesi doğruluktan ayrı bir eksen. Yalnız burada seçimi yapan otomatik puan, sonucu da ölçüyor. Cevapların bir örneğine insanlar da baktı: otomatik puan o örnekte 8,6 puan kazanç gösterirken insanlar 4,6 buldu. Seçerken kullandığın ölçüyle ölçersen kazanç olduğundan büyük görünür.

Son satırda atıfların yaklaşık dörtte üçü tutmuyor. Cümleler belge görülmeden yazılmıştı; en benzer parçayı iliştirmek, o parçadan doğmamış cümleyi desteklemeye yetmiyor. Doğru bir cümlenin dayanağını sonradan yapılan iyi bir arama bulabilir; bulunan kaynak cümleyi desteklemiyorsa cümleyi de değiştirmek gerekir. Yazılmış cevaba kaynak arayıp cümleleri bulduğuna göre düzelten bir yöntem, insan gözünde atfedilebilirliği üç kümeden birinde yüzde 35'ten 43'e, bir başkasında 13'ten 28'e çıkardı (Gao, L. ve ark., 2023).

Kullanımdaki sistemler de birbirinden çok ayrılıyor. 2023 başında dört üretken arama motorunda atıflarıyla tamamen desteklenen cümlelerin payı yüzde 11 ile 69 arasında değişiyordu (Liu ve ark., 2023). Aynı ölçümde atıf kesinliği, değerlendirenlerin algıladığı faydayla **ters** gitti: atıfları en çok tutan sistem en az yararlı, en az tutan en çok yararlı bulundu. Yazarların açıklaması kopyalama. Sayfadan aynen alınan cümlenin atıfı tutar, ama cümle sorulana cevap vermeyebilir. Yalnız dört sistemden çıkan bir gözlem bu, ama sadakat ile faydanın neden ayrı ölçüldüğünü gösteriyor.

## Ölçen model ne kadar güvenilir

Bu makaledeki ölçülerin çoğunu bir dil modeli hesaplıyor: ifadeleri ayıran, desteklenip desteklenmediğine karar veren, doğruluğa puan veren model. Alandaki adı **hakem model** (LLM-as-a-judge). 35\. makalede doğrulayıcının iki hatasını görmüştük: yanlış kabul ve yanlış ret. Hakem model de bir doğrulayıcıdır ve ikisini de yapar: desteksiz ifadeyi geçirir ya da destekli olanı eler. Soru, ne kadar ve hangi yönde.

Doğru cevap elindeyken hakem insana çok yakındır; Şekil 2'dekiler böyleydi. "Bu ifade belgeden çıkıyor mu" sorusu daha zor. İnsanların parça parça etiketlediği cevaplarda GPT-4 Turbo, uydurmalı olanların yüzde 98'ini yakaladı, ama alarmlarının yalnız yüzde 47'si haklıydı. Uydurmalı cevap sayısını gerçeğin iki katı gösterdi (Niu ve ark., 2024). Hata öbür yöne de gidebilir. Başka bir sınavda GPT-4, arama motoru cevaplarında kaynağın desteklediği ifadeleri ayırırken 0,85, kaynakla çelişenleri ayırırken 0,53 F1 aldı (Yue ve ark., 2023); F1 burada kaçırdıklarını ve boşa alarmlarını tek sayıda topluyor. Kaynak 132.147 dolar derken 131.930 yazan bir cevabı "çok yakın" bulup onaylamıştı. Kaynağın "yetersiz kaldığını" söylemek kolay, "tersini söylediğini" fark etmek zor.

Daha çok cevap ölçmek bu hatayı silmez. Hakem hiçbir yönü kayırmasın, her kararını yüzde 10 olasılıkla ters çevirsin. 100 cevabın 90'ı gerçekten sadıksa bunların 9'unu haksız yere eler, sadık olmayan 10'un 1'ini haksız yere geçirir ve "82" der. Bir milyon cevapta da yüzde 82 der: veri çoğaldıkça sayının oynaması azalır, kayma kalır. Yüzde 80 sadık bir rakip sistem 74 görünür, yani 10 puanlık fark 8'e iner. Kayma ancak iki yöndeki yanlışlar sayıca eşitlenirse sıfırlanır (hesap bizim).

Kaymayı bulmak için küçük bir insan kümesi yeter. Mağazanın 10.000 cevabında başka bir hakem sadık cevapların payını 0,78 bulsun. Bu cevapların içinden rastgele seçilen 200'üne insan da baksın ve aynı 200'de hakem 0,80, insan 0,72 desin. Hakem 0,08 fazla veriyor; bunu büyük sayıdan çıkarırsan 0,70 kalır. Sonuç **güven aralığıyla** (confidence interval) yazılır: burada yüzde 95'lik aralık 0,65 ile 0,75 arası. Bu yolla kurulan aralıkların yüzde 95'i gerçek oranı içerir. Yalnız hakemin 10.000 kararına bakan biri 0,77 ile 0,79 arası derdi; çok kesin görünen, yanlış yerde duran bir aralık. Yalnız insanın 200 kararına bakan ise 0,66 ile 0,78 arası derdi; kayması yok, ama daha geniş. Hakem cevapların çoğunda insanla uyuştuğu için 10.000 kararı bu aralığı daraltıyor. (Sayılar bizim; 200 cevabın 22'sine yalnız hakem, 6'sına yalnız insan "sadık" demiş olsun.)

Yöntemin adı tahmin destekli çıkarım (prediction-powered inference): hakemin binlerce kararı sayıyı verir, küçük insan kümesi o sayının ne kadar yanıldığını söyler (Angelopoulos ve ark., 2023). İnsanın baktığı cevaplar aynı kümeden rastgele seçilmiş olmalıdır; yalnız şikâyet gelen cevaplara bakarsan hakemin oradaki kaymasını ölçersin, bütün cevaplardakini değil. Hakem insandan ne kadar sık ayrılıyorsa aralık da o kadar geniş kalır. RAG'e uygulandığı bir ölçümde hakem tek tek kararların yalnız yüzde 62,5'ini doğru verdiği hâlde, 200 insan etiketiyle düzeltilen sadık cevap payı 0,478 çıktı; gerçeği 0,458'di (Saad-Falcon ve ark., 2024). Dil, konu ya da istem değişince kayma yeniden ölçülür; aynı çalışmanın hakemleri başka bir dile geçince işe yaramamıştı.

Hakeme iki cevabı yan yana koyup hangisinin iyi olduğunu sormak ayrı bir iştir, kendi hatalarını getirir. 2023'te GPT-4 ile insanlar, beraberlik dışı kararlarda yüzde 85 uzlaştı; insanların kendi aralarındaki uzlaşma yüzde 81'di (Zheng ve ark., 2023). Beraberlikler de sayılınca oranlar 66 ve 63. Uzlaşma oranı, ayrılan kararların neye takıldığını söylemez. İlk şüpheli **konum yanlılığı** (position bias): iki cevabın sırası değiştirildiğinde hakem aynı kararı veriyor mu? Şekil 3'te üç hakem, aynı modelin aynı soruya yazdığı, birbirine çok yakın iki cevap arasında seçim yapıyor.

![Üç satırlı yatay çubuk şeması; 2023'ün üç hakem modeli, yüzde. Her satırda üstteki çubuk iki cevabın yeri değişince aynı kararı verme oranını, alttaki vurgulu çubuk ilk sıradaki cevabı kayırma oranını gösterir. Claude-v1: tutarlı 23,8, ilk sırayı kayırma 75,0. GPT-3.5: 46,2 ve 50,0. GPT-4: 65,0 ve 30,0. Altta, karşılaştırılan iki cevabın aynı modelden geldiği ve birbirine çok yakın olduğu; kalan yüzdenin ikinci sırayı kayırma ve biçim hataları olduğu yazar.](assets/hakem-konum-yanliligi.svg "Şekil 3 — Birbirine çok yakın iki cevapta hakem sıraya göre fikir değiştirebiliyor")

En iyi hakem bile üç karardan birinde sıraya göre fikir değiştirdi. Cevapların arası açılınca sıra önemini yitiriyor: GPT-4, GPT-3.5'i çok daha zayıf bir modelle karşılaştırırken yüzde 98,8 tutarlıydı. Şekildeki üç hakem ilk sırayı kayırıyor, ama yön genel değil. ChatGPT'nin hakemlik ettiği başka bir düzende aynı modelin cevapları birinci sıradayken 80 sorunun 2'sini, ikinci sıradayken 66'sını kazandı (Wang ve ark., 2024). 15 hakemlik bir taramada aynı hakemin kayırdığı yön bile işten işe değişti (Shi ve ark., 2025). Bu yüzden yönü tahmin edip düzeltmek yerine iki sırayla sormak gerekir.

İkinci yanlılık **uzunluk yanlılığı** (verbosity bias): daha uzun cevap, daha iyi görünüyor. Bir listeyi aynı maddeleri başka sözlerle yineleyerek uzatmak Claude-v1 ve GPT-3.5'i yüzde 91, GPT-4'ü yüzde 9 oranında kandırdı. Üçüncüsü bir kuşku, **kendini kayırma** (self-enhancement bias): hakemin, kendi ürettiği cevapları tercih etme eğilimi. Zheng ve arkadaşları bunu aradı, verileri göstermeye de çürütmeye de yetmedi.

Düzeltmeler mekanik. Her karşılaştırmayı iki sırayla da yap, yalnızca iki sırada da aynı çıkan kararı kazanç say, gerisini beraberlik. Daha ayrıntılı bir düzende hakem önce gerekçesini yazıyor, aynı soru üç kez soruluyor ve iki sıradaki puanların ortalaması alınıyor. GPT-4 hakemin insanlarla uyuşması böyle yüzde 52,7'den 62,5'e, en kararsız kaldığı beşte bir insana bırakılınca 73,8'e çıktı (beraberlikler sayılarak); tek bir insanınki 71,7'ydi (Wang ve ark., 2024).

## Değerlendirmenin disiplini

Kendi sisteminde önce yanlış bir cevabın sana neye mal olduğunu yaz; hangi cetveli kullanacağını o belirler. Sonra yanlış çıkan otuz cevabı al ve Şekil 1'in sorularını sırayla sor. Doğru çıkanlardan da birkaçına bak: belgesi yetmediği hâlde doğru olanlar ezberdir. Cevabı hiç taşımayan belgelerle küçük bir küme daha kurup modelin susabildiğini sına. Binlerce cevabı hakeme bırakabilirsin, ama içlerinden rastgele seçtiğin birkaç yüzünü insan da okumadan hakemin oranını sonuç diye raporlama.

### Sırada ne var

Buraya kadar hat bir kez çalıştı, hakem de dışında durup cevap bittikten sonra ölçtü. Bazı sorular tek getirmeyle cevaplanamaz: cevabın ilk yarısı bulunmadan ikinci yarısının ne aranacağı bile belli değildir. Bir sonraki makale getirmeyi döngüye alıyor.

## Kaynakça

- Gao, T., Yen, H., Yu, J. & Chen, D. (2023). *Enabling Large Language Models to Generate Text with Citations*. EMNLP 2023, s. 6465–6488. [Bağlantı](https://aclanthology.org/2023.emnlp-main.398/)
- Es, S., James, J., Espinosa-Anke, L. & Schockaert, S. (2024). *RAGAs: Automated Evaluation of Retrieval Augmented Generation*. EACL 2024 System Demonstrations, s. 150–158. [Bağlantı](https://aclanthology.org/2024.eacl-demo.16/)
- Tamber, M. S., Bao, F. S., Xu, C., Luo, G., Kazi, S., Bae, M., Li, M., Mendelevitch, O., Qu, R. & Lin, J. (2025). *Benchmarking LLM Faithfulness in RAG with Evolving Leaderboards*. EMNLP 2025 Industry Track, s. 799–811. [Bağlantı](https://aclanthology.org/2025.emnlp-industry.54/)
- Adlakha, V., BehnamGhader, P., Lu, X. H., Meade, N. & Reddy, S. (2024). *Evaluating Correctness and Faithfulness of Instruction-Following Models for Question Answering*. Transactions of the Association for Computational Linguistics 12, s. 681–699. [Bağlantı](https://doi.org/10.1162/tacl_a_00667)
- Yang, X., Sun, K., Xin, H., Sun, Y., Bhalla, N., Chen, X., Choudhary, S., Gui, R. D., Jiang, Z. W., Jiang, Z., Kong, L., Moran, B., Wang, J., Xu, Y. E., Yan, A., Yang, C., Yuan, E., Zha, H., Tang, N., Chen, L., Scheffer, N., Liu, Y., Shah, N., Wanga, R., Kumar, A., Yih, W. & Dong, X. L. (2024). *CRAG – Comprehensive RAG Benchmark*. NeurIPS 2024 Datasets and Benchmarks. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/1435d2d0fca85a84d83ddcb754f58c29-Abstract-Datasets_and_Benchmarks_Track.html)
- Joren, H., Zhang, J., Ferng, C.-S., Juan, D.-C., Taly, A. & Rashtchian, C. (2025). *Sufficient Context: A New Lens on Retrieval Augmented Generation Systems*. ICLR 2025. [Bağlantı](https://arxiv.org/abs/2411.06037)
- Salemi, A. & Zamani, H. (2024). *Evaluating Retrieval Quality in Retrieval-Augmented Generation*. SIGIR 2024, s. 2395–2400. [Bağlantı](https://doi.org/10.1145/3626772.3657957)
- Niu, C., Wu, Y., Zhu, J., Xu, S., Shum, K., Zhong, R., Song, J. & Zhang, T. (2024). *RAGTruth: A Hallucination Corpus for Developing Trustworthy Retrieval-Augmented Language Models*. ACL 2024, s. 10862–10878. [Bağlantı](https://aclanthology.org/2024.acl-long.585/)
- Chen, J., Lin, H., Han, X. & Sun, L. (2024). *Benchmarking Large Language Models in Retrieval-Augmented Generation*. AAAI 2024, 38(16), s. 17754–17762. [Bağlantı](https://doi.org/10.1609/aaai.v38i16.29728)
- Rashkin, H., Nikolaev, V., Lamm, M., Aroyo, L., Collins, M., Das, D., Petrov, S., Tomar, G. S., Turc, I. & Reitter, D. (2023). *Measuring Attribution in Natural Language Generation Models*. Computational Linguistics 49(4), s. 777–840. [Bağlantı](https://doi.org/10.1162/coli_a_00486)
- Gao, L., Dai, Z., Pasupat, P., Chen, A., Chaganty, A. T., Fan, Y., Zhao, V., Lao, N., Lee, H., Juan, D.-C. & Guu, K. (2023). *RARR: Researching and Revising What Language Models Say, Using Language Models*. ACL 2023, s. 16477–16508. [Bağlantı](https://aclanthology.org/2023.acl-long.910/)
- Liu, N. F., Zhang, T. & Liang, P. (2023). *Evaluating Verifiability in Generative Search Engines*. Findings of EMNLP 2023, s. 7001–7025. [Bağlantı](https://aclanthology.org/2023.findings-emnlp.467/)
- Yue, X., Wang, B., Chen, Z., Zhang, K., Su, Y. & Sun, H. (2023). *Automatic Evaluation of Attribution by Large Language Models*. Findings of EMNLP 2023, s. 4615–4635. [Bağlantı](https://aclanthology.org/2023.findings-emnlp.307/)
- Angelopoulos, A. N., Bates, S., Fannjiang, C., Jordan, M. I. & Zrnic, T. (2023). *Prediction-Powered Inference*. Science 382(6671), s. 669–674. [Bağlantı](https://arxiv.org/abs/2301.09633)
- Saad-Falcon, J., Khattab, O., Potts, C. & Zaharia, M. (2024). *ARES: An Automated Evaluation Framework for Retrieval-Augmented Generation Systems*. NAACL 2024, s. 338–354. [Bağlantı](https://aclanthology.org/2024.naacl-long.20/)
- Zheng, L., Chiang, W.-L., Sheng, Y., Zhuang, S., Wu, Z., Zhuang, Y., Lin, Z., Li, Z., Li, D., Xing, E. P., Zhang, H., Gonzalez, J. E. & Stoica, I. (2023). *Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena*. NeurIPS 2023 Datasets and Benchmarks. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/91f18a1287b398d378ef22505bf41832-Abstract-Datasets_and_Benchmarks.html)
- Wang, P., Li, L., Chen, L., Cai, Z., Zhu, D., Lin, B., Cao, Y., Kong, L., Liu, Q., Liu, T. & Sui, Z. (2024). *Large Language Models are not Fair Evaluators*. ACL 2024, s. 9440–9450. [Bağlantı](https://aclanthology.org/2024.acl-long.511/)
- Shi, L., Ma, C., Liang, W., Diao, X., Ma, W. & Vosoughi, S. (2025). *Judging the Judges: A Systematic Study of Position Bias in LLM-as-a-Judge*. IJCNLP-AACL 2025, s. 292–314. [Bağlantı](https://aclanthology.org/2025.ijcnlp-long.18/)
