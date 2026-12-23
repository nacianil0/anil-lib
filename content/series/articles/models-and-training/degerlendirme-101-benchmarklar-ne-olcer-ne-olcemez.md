---
article_id: article_6ad715f2-4c0e-435d-a210-406a82ebb0c5
title: "Değerlendirme 101: Benchmark'lar Ne Ölçer, Ne Ölçemez?"
slug: degerlendirme-101-benchmarklar-ne-olcer-ne-olcemez
category: models-and-training
level: intermediate
reading_order: 16
summary: "Bir modelin sınav puanı neyi ölçer? Aynı modele farklı puan verdiren seçimleri, küçük bir farkın ne zaman şanstan ayrılamadığını ve bir liderlik tablosunu okurken sorulacak soruları gösterir."
tags:
  - degerlendirme
  - benchmark
  - mmlu
  - olcum
  - siralama
content_hash: sha256:592ebada0a4920bf0c582fd1b5785252b10d9bf93bb9ef264018d0977a1b3a65
classification_version: 1
classification_batch: 3
revised_at: "2026-12-24"
revision_note: "Üç düzeltme: anahtarla puanlanabilen istekler yüzde 2,6 değil, 18,5; anahtar hataları her modeli aynı oranda düşürmez; MMLU'nun ilk ölçümünde en yüksek puan GPT-3'ün değildi."
---
## Cetvel arayışı

A modeli bir sınavda 71,2, B modeli 70,8 almış. Hangisi daha iyi? Cevap vermeden önce sınavda kaç soru olduğunu, soruların modele nasıl yazıldığını ve cevapların nasıl okunduğunu bilmen gerekir. 15\. makalede aynı GPT-3.5, aynı doksan toplamada, sayılar düz yazılınca yüzde 75,6, virgüllü yazılınca yüzde 97,8 almıştı. Model aynıydı, sorular aynıydı; yalnız sayıların yazılışı değişmişti.

Akla gelen ilk cetvel perplexity, çünkü model zaten gerçek metne daha yüksek olasılık vermek için eğitiliyor. 5\. makalede iki perplexity'nin ancak aynı metinde, o metni eğitimde görmemiş ve aynı tokenizer'ı kullanan modeller arasında karşılaştırılabileceğini söylemiştik. Tokenizer koşulu bozulunca ne olduğunu sayıyla görelim.

Orada perplexity'yi, modelin gerçekleşen token'lara verdiği olasılıkların geometrik ortalamasının tersi olarak kurmuştuk. Bir token'ın kaybı, olasılığının logaritmasının eksi işaretlisidir; logaritma da çarpmayı toplamaya, kök almayı bölmeye çevirir. Bu yüzden aynı sayı, token başına ortalama kaybın üstel karşılığıdır. Ortalama bir bölmedir ve paydası token sayısıdır. 15\. makaledeki ölçümde aynı Türkçe madde GPT-4'ün tokenizer'ında 60, GPT-4o'nunkinde 46 token tutuyordu. Şimdi iki modelin bu maddenin **tamamına** aynı olasılığı verdiğini varsayalım: ikisi de madde karşısında eşit derecede şaşkın. Madde boyunca toplam kayıp ikisinde de 120 olsun (sayı açıklama amaçlıdır). Token başına ortalama birinde 120 ÷ 60 = 2,0, öbüründe 120 ÷ 46 = 2,61; perplexity *e*^2,0 ≈ 7,4 ile *e*^2,61 ≈ 13,6 çıkar. Biri öbürünün neredeyse iki katı. Fark modelde değil paydada: metni daha ince bölen tokenizer aynı şaşkınlığı daha çok adıma yayar.

Bu yüzden perplexity, aynı tokenizer'ı paylaşan modelleri aynı metinde karşılaştırmak için iyi, farklı tokenizer'lı modelleri karşılaştırmak için kullanılamaz bir cetveldir. Yaygın çare, kaybı token yerine karakter ya da bayt başına ölçmektir, çünkü o payda tokenizer'a bağlı değildir. Madde 160 karakter olduğundan iki modelde de karakter başına kayıp 120 ÷ 160 = 0,75 çıkar ve fark kaybolur.

Tokenizer aynı olsa bile bu cetvel yetmeyebilir. Perplexity **içsel** bir ölçüdür; yalnız tahminin kendisine bakar, modelin bir işi iyi yapıp yapmadığına bakmaz. 12\. makalede InstructGPT'nin talimatla eğitim koşusunda doğrulama kaybı birinci epoktan sonra yükselirken insan tercih puanları yükselmeye devam ediyordu; LIMA ekibi de perplexity'nin üretim kalitesiyle bağlantılı çıkmadığını yazmıştı. İşi ölçmek için modele iş vermek gerekir.

## Çoktan seçmeli sınav

En yaygın yol, modele sınav yapmaktır. **Benchmark**, soruları ve cevap anahtarı sabitlenmiş bir sınavdır; Türkçede "değerlendirme kümesi" de denir. Soruyu hangi sözcüklerle soracağın ve modelin cevabını nasıl okuyacağın ise çoğu kez ölçümü yapana kalır.

En çok anılan benchmark, Dan Hendrycks ve arkadaşlarının ICLR 2021'de tanıttığı MMLU: temel matematikten ABD tarihine, bilgisayar bilimlerinden hukuka kadar 57 konuda, dört şıklı, yaklaşık 14 bin test sorusu. Dört şıkta hiçbir şey bilmeyen model de ortalama 25 alır, bu yüzden puan sıfırdan değil 25'ten başlayarak okunur. İlk ölçümde küçük modeller bu tabanın çevresinde kaldı, en büyük GPT-3 43,9, en yüksek puanı alan model 48,9 aldı. Yazarların uzmanlar için tahmini yaklaşık 90'dı.

Böyle bir sınav ucuzdur, makineyle puanlanır ve tek bir sayı verir. 14\. makalede FineWeb-Edu'nun etkisini bununla ölçmüştük: MMLU'da yüzde 33'ten 37'ye, ARC'de yüzde 46'dan 57'ye. MMLU'da tabanın üstünde kalan pay 8 puandan 12'ye çıkmış. Bu karşılaştırma geçerliydi, çünkü iki model yalnız eğitim verisinde ayrılıyordu; modelin boyu, okuduğu token sayısı, sorular ve puanlama aynıydı. Bu koşullardan biri bozulunca fark artık yalnız modeli anlatmaz.

Modelin "seçtiği şık" nasıl okunuyor? Yaygın yollar iki aileye ayrılır ve ikisi aynı şeyi ölçmez. Birinci aile şıkkın **harfine** bakar: ya modelin yazdığı harf okunur ya da hiçbir şey yazdırılmadan A, B, C ve D'nin olasılıkları karşılaştırılır. MMLU'nun özgün yolu ikincisidir. Harf yazdırılıyorsa 10\. makaledeki üretim kuralları da devreye girer; açgözlü seçimle örnekleme farklı cevap verebilir. İkinci aile şıkkın **metnine** bakar: model her şıkkın bütün metnine bir olasılık verir, en yüksek olasılıklı şık cevap sayılır.

Metne bakan yolun bir yan etkisi var. Her olasılık 1'den küçüktür, bu yüzden her ek token çarpımı küçültür. Üç token'lık bir şıkta her token 0,5 olasılık alırsa şıkkın olasılığı 0,5³ = 0,125 olur; altı token'lık bir şıkta her token 0,6 alırsa 0,6⁶ ≈ 0,047. Model uzun şıkkı her adımda daha olası buluyor, yine de kısa şık kazanıyor. Düzeltmek için çarpımın token sayısı kadarıncı kökü alınır; logaritmayla çalışılıyorsa toplam, token sayısına bölünür. Böylece token başına tipik olasılıklar karşılaştırılır: 0,125'in küp kökü 0,5, 0,047'nin altıncı kökü 0,6. Bu kez uzun şık kazanır.

Okuma yolu birinciyi bile değiştirebilir. Hugging Face ekibi 2023'te aynı MMLU sorularını yaygın değerlendirme kodlarıyla puanladı. Modelin yazdığı harfi okuyan kodda LLaMA-65B 63,7, Falcon-40B 57,1 aldı; şık metnine bakan kodda 48,8 ve 52,7. İki kodun soruyu sorma biçimi de birkaç sözcük farklıydı. Yol değişince bütün modeller aynı kadar düşseydi sıra değişmezdi. Ama LLaMA-65B 14,9, Falcon-40B yalnız 4,4 puan düştü ve üçüncülükten birinciliğe çıktı (Şekil 1).

![İki sütunda aynı beş modelin aynı MMLU sorularındaki puanları. Solda modelin yazdığı harf okunur: LLaMA-65B 63,7, LLaMA-30B 58,3, Falcon-40B 57,1, LLaMA-13B 47,1, LLaMA-7B 33,9. Sağda şık metninin olasılığına bakılır: Falcon-40B 52,7, LLaMA-65B 48,8, LLaMA-30B 45,7, LLaMA-13B 37,7, LLaMA-7B 34,2. Çizgiler aynı modeli birleştirir; Falcon-40B üçüncülükten birinciliğe çıkar, LLaMA-65B ikinciliğe iner.](assets/ayni-model-farkli-siralama.svg "Şekil 1 — Sıralamayı değiştiren şey modeller değil")

Sınavın kapsamı da bir sınır koyar. 11\. makalede bir dil modeline gelen isteklerin dağılımına bakmıştık: yüzde 57'si metin ya da fikir üretmekti, tek bir doğru cevabı olabilecek işler, yani sınıflandırma ile iki soru-cevap türü, birlikte yüzde 18,5'ti. Bu oranlar GPT-3'ün erken kullanıcılarına ait. MMLU dört şıktan doğru olanı seçmeyi ölçer; kullanıcıların istediği ise çoğunlukla metin üretmek, düzenlemek, biçimlendirmek. Makineyle puanlamak için şık şart değildir: yazılan kod testlerden geçirilir, bir matematik sonucu eşitlikle denetlenir. Ama ortada bir anahtar, test ya da kural olmalıdır ve bir mektubun iyi olup olmadığını denetleyen kural yoktur. Yüksek puan "bu dilimde iyi" demektir, "her şeyde iyi" demek değil.

## Cetvelin kendisi bozuk olabilir

Sınavın kapsamı dar olabilir; peki kapsadığı yerde doğru mu?

Aryo Pradipta Gema ve on beş arkadaşının NAACL 2025'te sunduğu çalışma bu soruyu MMLU'ya sordu. Ekip 57 konunun her birinden 100, toplam 5.700 soruyu elle yeniden etiketledi. Kümenin bütününde hatalı soru oranı yaklaşık yüzde 6,5 olarak tahmin ediliyor. En sık görülen kusur sorunun anlaşılamaması; birden çok doğru şık, hiç doğru şık olmaması ve yanlış işaretlenmiş cevap da var.

Yüzde 6,5'in çok olup olmadığı puana bağlı. Yüz sorudan 44'ünü bilen model 56 soru kaçırır; bunların en çok altı yedisi sınavın kusurudur. 90'ını bilen modelde ise kaçan on sorunun altısı kadarı modelin değil, sorunun ya da anahtarın kusuru olabilir.

Hatalar konulara eşit dağılsaydı sıra ortalamada değişmez, ama farklar daralırdı. Anahtarının yüzde 6,5'i rastgele yanlış şıkkı gösteren bir sınavda 90 bilen model 84, 50 bilen 48 alırdı (varsayımsal, kendi hesabımız); çok bilenin kaybedecek doğrusu da çoktur. Gerçekte hatalar yığılıyor: virolojide incelenen soruların **yüzde 57'si** hatalı çıktı, en çok da doğru cevabı yanlış işaretlendiği için. Hatalı sorular çıkarılıp puan yeniden hesaplanınca on modelin virolojideki puanı yüzde 55–60'tan 86–93'e çıktı. Modeller aynıydı; eski puan bu konuda büyük ölçüde anahtarın bozukluğunu ölçüyordu. Hata öbür yöne de çalışır, model anahtardaki yanlışı tekrarlarsa puanı yükselir.

Ölçüm aracının kendisi bir hata kaynağıdır ve bu hata, ölçülen şeyle karışır. Neyin sorulacağını ve hangi cevabın doğru sayılacağını birileri seçmiştir; cetvel bir tasarım ürünüdür.

## Aynı model, farklı biçim

Diyelim sınav kusursuz. Sorular doğru, cevaplar doğru. Aynı modele aynı soruyu iki kez, yalnızca biçimini değiştirerek sorsak ne olur?

Melanie Sclar ve arkadaşlarının ICLR 2024'te sunduğu çalışma bunu sistematik olarak ölçtü. Değiştirdikleri şey içerik değildi: iki nokta üst üste yerine tire kullanmak, boşluk eklemek, şıkları farklı işaretlemek. Bir görevde soru `Passage::{} Answer::{}` kalıbıyla yazılınca (süslü ayraçların yerine metin gelir) doğruluk yüzde 7,6 çıktı. İşaretlerden sonra birer boşluk konunca, `Passage:: {} Answer:: {}`, yüzde 63,8 oldu.

Senin için iki yazım aynıdır. Model ise metni token token görür; boşluk token dizisini değiştirir ve sonraki token'ın olasılığı dizinin tamamına bağlıdır. Bu, puanın neden değişebildiğini açıklar, neden bu kadar çok değiştiğini açıklamaz. Örnek de uçlardan seçilmiş. Tipik bir görevde on biçim arasındaki fark yedi sekiz puandı; en uçta, ağırlıkları herkesçe indirilebilen 13 milyar parametreli LLaMA-2'de, tek bir görevdeki aralık **76 puana** kadar çıktı. Duyarlılık modeli büyütünce, isteme konan çözülmüş örnekleri çoğaltınca ya da modeli talimatla eğitince kaybolmuyor.

Tek biçimle ölçülmüş bir puan bu yüzden yanıltabilir. İki modeli birkaç biçimde ölç; aradaki fark biçimin oynattığından küçükse sıra kurma. Puanı biçimle çok oynayan bir model kullanımda da güvenilmezdir, çünkü insanlar aynı soruyu hep aynı biçimde yazmaz.

Biçim de her modeli farklı miktarda etkiler, dolayısıyla sırayı oynatır. Norah Alzahrani ve arkadaşlarının ACL 2024'te yayımladığı çalışma on bir modeli MMLU'da yeniden sıraladı. Doğru cevap hep B şıkkına konunca bir model onunculuktan ikinciliğe çıktı, yani **sekiz basamak** oynadı. Bilgisi değişmemişti; modeller bazı harfleri içeriğe bakmadan yeğliyor ve doğru cevap yeğlenen harfe denk gelince puan artıyor.

Modelleri puanlarına göre dizen bir liderlik tablosunda (leaderboard) gördüğün sıra, modellerin yeteneklerinin yanı sıra ölçümü yapan ekibin biçim tercihlerini de taşır. İki farklı ekip aynı modelleri aynı sınavla ölçüp farklı sıralamalar yayımlayabilir ve ikisi de teknik olarak doğru olabilir.

## Hata payı olmayan sayı

Şimdiye kadarki kusurlar soru sayısını artırınca geçmez. Bozuk bir anahtar ya da başka bir okuma yolu, sınavı bin kez tekrarlasan da puanı aynı yana çeker. Sıradaki sorun başka türden: düzen kusursuz olsa bile puan, hangi soruların çekildiğine göre oynar. Değerlendirme sonuçları ise çoğu zaman tek bir sayı olarak, belirsizlik aralığı olmadan yayımlanıyor. "A modeli yüzde 71,2, B modeli yüzde 70,8" cümlesi bir sıralama gibi okunuyor.

Oysa bir değerlendirme, özünde bir deneydir. Soruları, sorulabilecek benzer soruların oluşturduğu görünmeyen bir havuzdan çekilmiş bir örneklem gibi düşünelim; başka bir çekilişte başka sorular gelirdi. Evan Miller'ın 2024 tarihli, hakem sürecinden geçmemiş teknik raporu değerlendirmelere bu gözle bakıyor ve deneysel istatistiğin standart araçlarını öneriyor.

Sayıyla görelim. Beş yüz soruluk bir değerlendirme kümesinde her soru toplam puanın 1 ÷ 500 = 0,002'sini, yani yüzde 0,2'sini taşır. Yüzde 71,2 ile yüzde 70,8 arasındaki 0,4 puanlık fark, bu kümede **iki soru** demektir: 356 doğruya karşı 354.

İki sorunun ne kadar olduğunu görmek için tek bir modelin ne kadar oynadığına bak. Soruların ortalama yüzde 71'ini bilen bir model, 500 soruluk her çekilişte tam 355 doğru yapmaz; tipik olarak on soru yukarı ya da aşağı düşer. Hesap şu: √(500 × 0,71 × 0,29) ≈ 10,1 soru. 0,71 × 0,29 çarpımı tek bir sorunun ne kadar belirsiz olduğunu tartar; model her soruyu bilseydi ya da hiçbirini bilmeseydi çarpım sıfır olurdu ve puan hiç oynamazdı. Karekök, şansla kazanılan ve kaybedilen soruların birbirini kısmen götürmesinden gelir: soru sayısı dört katına çıkınca oynama iki katına çıkar. On soru, 500 soruda yaklaşık 2 puandır. Aynı sonuç √(0,71 × 0,29 ÷ 500) ≈ 0,020 diye de yazılır ve buna **standart hata** (standard error) denir.

İki model karşılaştırılınca ikisinin de şansı işe karışır. Eşit güçte iki modelden birinin bir soruyu bilmesi öbürünün bilip bilmediğini hiç etkilemiyorsa, 500 soruyu on seferin yaklaşık dokuzunda en az iki soru farkla bitirirler. Çoğunlukla aynı soruları kaçırıp yalnız yirmi kadarında ayrışsalar bile bu, dört seferin yaklaşık üçünde olur (kendi hesabımız). Tabloda birinin iki soru önde görünmesi, ikisi eşit olsaydı da beklenen şeydir.

Buradan çıkan kural sade: bir farkın anlamlı, yani yalnız şansla açıklanması zor sayılması, kümenin büyüklüğüne bağlıdır. Aynı modelin standart hatası 100 soruda 4,5, 500 soruda 2, MMLU'nun 14 bin sorusunda 0,4 puandır. Anlamlı fark önemli fark demek değildir; çok soruyla yakalanan yarım puan gerçek olabilir ama hiçbir işini değiştirmeyebilir.

Hata payının söylemediği de var. LLaMA-65B aynı MMLU sorularında 63,7 ve 48,8 alırken her iki puanın standart hatası da yarım puanın altındaydı; aradaki 15 puanı hiçbir hata payı haber vermezdi. Soruların havuzu senin işlerine benzemiyorsa dar bir pay da seni kurtarmaz. Cevap örneklemeyle üretiliyorsa ikinci bir oynama eklenir: aynı soru ikinci denemede başka cevap alabilir, bu yüzden her soru birkaç kez sorulup ortalaması alınır. Ölçümün disiplinini — hangi farkın anlamlı sayılabileceğini, kaç örneğin gerektiğini, güven aralığının nasıl kurulacağını — 101\. makalede biçimsel olarak kuracağız.

## İnsana sormak

Bir mektubu puanlayacak anahtar yok, ama insana sorulabilir. Chatbot Arena (Aralık 2026'daki adıyla Arena) bunu ölçekte yapan platform oldu: kullanıcı bir soru yazar, iki isimsiz model cevap verir, kullanıcı hangisinin daha iyi olduğunu seçer. Wei-Lin Chiang ve arkadaşlarının ICML 2024'te yayımladığı çalışma, yüz binlerce oyla kurulan bu düzeni tarif ediyor. Oyları tek bir sıralamaya çeviren araç tanıdık: 13\. makaledeki **Bradley-Terry modeli**. Orada insanın hangi cevabı seçeceğini tahmin eden bir model kuruyorduk; burada hangi modelin daha çok seçildiğini sayıyoruz. Aynı matematik, iki farklı iş.

Soruyu kullanıcı kendisi yazar ve puanlanan şey serbest metindir. Arena bu iki yönden gerçek kullanıma şıklı sınavdan daha yakındır ve tek doğrusu olmayan soruları da puanlayabilir. Ama soranlar arenaya gelenlerdir; çalışmanın yazarları, kitlenin ağırlıkla dil modeli meraklıları ve araştırmacılar olduğunu söylüyor.

İnsan tercihi de bir ölçüdür ve ölçtüğü şey doğruluk değil, beğenidir. 13\. makalede gördüğümüz gibi uzun ve kendinden emin bir cevap, kısa ve temkinli bir cevabı yenebilir. Puanlamayı insan yerine başka bir modele yaptırmanın ne kadar güvenilir olduğu 73\. makalenin konusu.

Oylar dürüstçe toplansa bile neyin yayımlandığı puanı çarpıtabilir. Shivalika Singh ve arkadaşlarının NeurIPS 2025 Datasets and Benchmarks izleğinde yayımlanan çalışması bunu bir deneyle gösterdi. Aynı modelin birebir aynı iki kopyasını arenaya soktular; biri 1052, öbürü 1069 aldı. Yalnız 1069'u açıklasalardı, hiç değişmemiş bir modeli 17 puan yükseltmiş olurlardı. (Bu farkın kendisi küçüktür; arena puanında 17 puan, karşılaşmaların yaklaşık yüzde 52'sini kazanmak demektir.) Bir puanın içinde modelin gücü de vardır, o ölçümdeki şansı da. En yüksek puanı seçen, şansı yüksek olanı da seçmiş olur (Şekil 2); deneme sayısı arttıkça bu şans payı büyür. Yayımlanan puan artık sıradan bir ölçüm değil, birçok denemenin **maksimumu**dur.

![Aynı modelin on iki özdeş kopyasının arena puanları, ortak gerçek güçlerini gösteren yatay kesikli çizginin üstüne ve altına dağılmıştır. En yüksek nokta vurgulanır ve "tabloya yazılan puan" kutusuna bağlanır. Ondan aşağı inen bir ok, aynı kopyanın yeni oylarla çizgiye yaklaştığını gösterir. Noktalar temsilîdir.](assets/secici-yayimlama.svg "Şekil 2 — Yayımlanan puan bir maksimumdur")

Çalışma, Ocak–Mart 2025 verisinde bir sağlayıcının, modelini tabloda ikinci sıraya yerleştirmeden önce 27 özel sürüm denediğini ve yalnız birini açıkladığını saptadı. Platform etkinin küçük olduğunu savundu: kendi hesabıyla 50 deneme ve 3.000 oyda yaklaşık 11 puan. Eylül 2026'da güncellenen kuralı çok sürüm denemeyi serbest bırakıyor, ama böyle gelen puanı, model yayımlandıktan sonra yeterince yeni oy birikene kadar geçici diye işaretliyor. Yeni oylar işe yarar, çünkü seçilirken puana karışan şans onlara taşınmaz.

Aynı çalışma ikinci bir çarpıklık ölçtü. Arenada toplanan veri eşitsiz dağılıyordu: iki büyük sağlayıcının her biri tahminen yüzde 19,2'sini ve yüzde 20,4'ünü alırken, 83 açık ağırlıklı model toplamda yüzde 29,7'sini alıyordu. Bu veriyle çalışmak arenada işe yarıyor. Araştırmacılar bir modelin ince ayar verisinin yüzde 70'ini arenadan alınca, arena tipi sorularda kazanma oranı yüzde 23,5'ten 49,9'a çıktı (hakem insan değil, bir dil modeliydi). MMLU puanı ise 66,5'ten 65,9'a geldi. Kazanç arenaya özgü kalmıştı.

## Tek sayı yetmez

Bir okuduğunu anlama sınavında doğrulukta üçüncü olan bir model, sorulara yazım hatası gibi küçük bozulmalar girince yüzde 72,6'dan 38,9'a düştü. Yalnız doğruluğu yazan bir tabloda bu görünmez (Şekil 3). Örnek, Percy Liang, Rishi Bommasani ve büyük bir ekibin 2023'te TMLR'de yayımladığı HELM çalışmasından. HELM, 16 çekirdek senaryoyu, ölçülebildiği her yerde yedi ölçüyle birden raporluyor: doğruluk; kalibrasyon (calibration), yani modelin kendi güveninin gerçek doğrulukla ne kadar örtüştüğü; dayanıklılık, yani küçük bozulmaların puanı düşürüp düşürmediği; adillik, yani soru başka bir lehçeyle yazılınca puanın düşüp düşmediği; taraflılık, yani üretilen metinde hangi grubun nasıl anıldığı; toksik dil; verimlilik, yani süre ve enerji. İlk ölçümde doğruluk, dayanıklılık ve adillik çoğunlukla birlikte yükseldi; baştaki model bu eğilimin istisnasıydı. Öbür dört ölçüyü ise doğruluğa bakarak kestiremezsin: bir sınavda doğruluk arttıkça kalibrasyon iyileşirken başka birinde kötüleşti.

![Solda tek sütunlu bir liderlik tablosunun gösterdiği tek kutu: doğruluk. Sağda HELM'in yedi ölçüsü alt alta: doğruluk, kalibrasyon, dayanıklılık, adillik, taraflılık, toksik dil, verimlilik. Yalnız doğruluk vurgulanır; kalan altısının yanında "tabloya girmeyen altı ölçü" yazar.](assets/tek-sayi-yetmez.svg "Şekil 3 — Tabloya giren ölçü, girmeyen altısı")

Hangi sütunu yayımladığın, alanın neyi iyileştirmeye çalışacağını belirler. Yaygınlaşan bir değerlendirme kümesi bu yüzden güvenilirliğini yitirmeye başlar: ölçü hedefe dönüşür. 13\. makalede aşırı optimizasyonu kurarken bu yasayı görmüştük; bir vekil ölçü fazla kovalanınca gerçek ölçütle bağı kopar. Hugging Face'in liderlik tablosunda bazı ekipler modellerini tablonun soru biçimine, örneğin soru ile cevabı ayıran işaretlere uyacak biçimde ince ayarladı. Böyle bir ayar, model yeni bir şey öğrenmeden puanı artırabilir.

Kümelerin bir ömrü de var. MMLU'da en büyük GPT-3 43,9 almıştı; Mart 2023'te GPT-4 86,4 aldı, 2025 başında en iyi modeller 90'ı, yani baştaki uzman tahminini geçti. Puan, modeller öğrendiği için de yükselir, sınava çalıştırıldıkları için de; yalnız bu puana bakarak ikisi ayrılamaz, aynı zorlukta ve hiç görülmemiş sorular gerekir. İki durumda da tavana dayanan sınav en iyi modelleri artık birbirinden ayırmaz ve alan yeni bir küme kurar. Bir kümenin hangi aşamada olduğunu bilmeden puanını okumak yanıltıcıdır.

Buna bir de 14\. makalede tanıştığımız kirlilik ekleniyor. Değerlendirme sorularının eğitim derlemine sızması, sınavı ezberlenmiş bir sınava çevirir; kirliliğin nasıl ölçüldüğü ve ne kadar yaygın olduğu 72\. makalenin konusu.

Bir değerlendirme sonucu okurken sorulacak sorular şunlar:

- Hangi görev dilimi ölçüldü?
- Hangi istem biçimi kullanıldı ve cevap nasıl okundu?
- Anahtar denetlendi mi?
- Kaç soru vardı ve fark gürültüden ayırt edilebilir mi?
- Puanı kim verdi: anahtar mı, insan mı, başka bir model mi?
- Yayımlayan kaç deneme arasından seçti?
- Sorular eğitim verisine sızmış olabilir mi?

Baştaki A ile B'ye uygulayalım. Sınav 500 soruluksa fark iki sorudur ve eşit güçte iki model de böyle ayrılabilirdi. Sorma ve okuma biçimi yazmıyorsa iki puanın aynı şeyi ölçtüğü bile belli değildir. Bu tablodan sıra çıkmaz. FineWeb-Edu karşılaştırmasında ise düzen aynıydı ve 4 puanlık fark, MMLU'nun bütününde yarım puanı bulmayan standart hatanın çok üstündeydi; o sıra okunabilirdi. Soruların hiçbiri "sayıya güvenme" demiyor; hepsi "sayının neyi ölçtüğünü bil" diyor.

### Sırada ne var

Puanlamanın bir ayrıntısı daha var. Adam Tauman Kalai ve arkadaşlarının saydığı on yaygın değerlendirmenin dokuzu ikili puanlıyor: doğru cevap bir puan, yanlış cevap sıfır. "Bilmiyorum" da sıfır. Yani bilmediği bir soruda tahmin etmek modele hiçbir şey kaybettirmez. Yıllarca böyle ölçülen ve bu puana göre seçilen modeller, bilmedikleri bir şey sorulunca ne yapar?

## Kaynakça

- Ouyang, L., Wu, J., Jiang, X. ve ark. (2022). *Training language models to follow instructions with human feedback*. NeurIPS 2022. [Bağlantı](https://arxiv.org/abs/2203.02155)
- Zhou, C., Liu, P., Xu, P. ve ark. (2023). *LIMA: Less Is More for Alignment*. NeurIPS 2023. [Bağlantı](https://arxiv.org/abs/2305.11206)
- Hendrycks, D., Burns, C., Basart, S., Zou, A., Mazeika, M., Song, D. & Steinhardt, J. (2021). *Measuring Massive Multitask Language Understanding*. ICLR 2021. [Bağlantı](https://arxiv.org/abs/2009.03300)
- Penedo, G., Kydlíček, H., Ben Allal, L. ve ark. (2024). *The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale*. NeurIPS 2024, Datasets and Benchmarks Track. [Bağlantı](https://arxiv.org/abs/2406.17557)
- Fourrier, C., Habib, N., Launay, J. & Wolf, T. (2023). *What's going on with the Open LLM Leaderboard?*. Hugging Face blog yazısı, 23 Haziran 2023 (hakemli değildir). [Bağlantı](https://huggingface.co/blog/open-llm-leaderboard-mmlu)
- Gema, A. P., Leang, J. O. J., Hong, G. ve ark. (2025). *Are We Done with MMLU?*. NAACL 2025, s. 5069–5096. [Bağlantı](https://aclanthology.org/2025.naacl-long.262/)
- Sclar, M., Choi, Y., Tsvetkov, Y. & Suhr, A. (2024). *Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design or: How I learned to start worrying about prompt formatting*. ICLR 2024. [Bağlantı](https://arxiv.org/abs/2310.11324)
- Alzahrani, N., Alyahya, H., Alnumay, Y. ve ark. (2024). *When Benchmarks are Targets: Revealing the Sensitivity of Large Language Model Leaderboards*. ACL 2024. [Bağlantı](https://aclanthology.org/2024.acl-long.744/)
- Miller, E. (2024). *Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations*. Anthropic teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2411.00640)
- Chiang, W.-L., Zheng, L., Sheng, Y. ve ark. (2024). *Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference*. ICML 2024. [Bağlantı](https://proceedings.mlr.press/v235/chiang24b.html)
- Singh, S., Nan, Y., Wang, A. ve ark. (2025). *The Leaderboard Illusion*. NeurIPS 2025, Datasets and Benchmarks Track. [Bağlantı](https://papers.neurips.cc/paper_files/paper/2025/hash/70a93f260a51123b3c0e33ecd1b4de97-Abstract-Datasets_and_Benchmarks_Track.html)
- Arena (2025). *Our Response to 'The Leaderboard Illusion' Writeup*. Platformun kendi yazısı, 9 Mayıs 2025 (hakemli değildir). [Bağlantı](https://arena.ai/blog/our-response)
- Arena (2026). *Arena Leaderboard Policy*. Son güncelleme 1 Eylül 2026. [Bağlantı](https://arena.ai/blog/policy)
- Liang, P., Bommasani, R., Lee, T. ve ark. (2023). *Holistic Evaluation of Language Models*. Transactions on Machine Learning Research. [Bağlantı](https://arxiv.org/abs/2211.09110)
- Biderman, S., Schoelkopf, H., Sutawika, L. ve ark. (2024). *Lessons from the Trenches on Reproducible Evaluation of Language Models*. Ön baskı, arXiv:2405.14782. [Bağlantı](https://arxiv.org/abs/2405.14782)
- OpenAI (2023). *GPT-4 Technical Report*. Sağlayıcı teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2303.08774)
- Phan, L., Gatti, A., Li, N., Khoja, A. ve ark. (2026). *A Benchmark of Expert-Level Academic Questions to Assess AI Capabilities* (ön baskı adı: *Humanity's Last Exam*). Nature, 649, s. 1139–1146. [Bağlantı](https://doi.org/10.1038/s41586-025-09962-4)
- Kalai, A. T., Nachum, O., Vempala, S. S. & Zhang, E. (2025). *Why Language Models Hallucinate*. Ön baskı, arXiv:2509.04664; Nature'da 2026'da *Evaluating large language models for accuracy incentivizes hallucinations* başlığıyla yayımlandı. [Bağlantı](https://arxiv.org/abs/2509.04664)
