---
article_id: article_82f2ddf3-a9a1-438a-9e2f-105292d3b8c9
title: "Tokenizer'ın Gücü ve Tuzağı"
slug: tokenizerin-gucu-ve-tuzagi
category: models-and-training
level: intermediate
reading_order: 15
summary: "Bir harfin kelimedeki yerini bulmak, uzun sayıları toplamak ve Türkçe metin işlemek bir dil modeli için neden beklenenden zor ya da pahalı? Yazı, bunun ne kadarının tokenizer'dan geldiğini ölçümlerle ayırıyor ve sözlüğü büyütmenin bedelini hesaplıyor."
tags:
  - tokenizer
  - tokenizasyon
  - sozluk-boyu
  - aritmetik
  - turkce
content_hash: sha256:bbf134c5bf2ca8ec54b8a8ac02e353f1e8cb602e2d5f75fb4224d34af84a5c2c
classification_version: 1
classification_batch: 3
revised_at: "2026-12-24"
revision_note: "Toplama hatası yönle açıklanıyordu; asıl neden sonucun toplananlardan farklı yerden kesilmesi. Harf sayma ve sözlük boyu üzerine iki iddia yeni ölçümlere göre daraltıldı."
---
## Ölçtüğümüz her şeyin birimi

İnsan Hakları Evrensel Bildirgesi'nin 1. maddesi İngilizcede 170, Türkçede 160 karakter tutuyor. Bir dil modeline girince sıra tersine dönüyor. 4\. makalede ölçmüştük: İngilizcesi 33 token, Türkçesi GPT-4'ün tokenizer'ında 60, GPT-4o'nunkinde 46 token. Kısa olan metin modele daha uzun geliyor; ne kadar uzun geldiği de hangi sözlükle kesildiğine bağlı.

Buraya kadar eğitim verisini hep token'la saydık, eğitimin hesabını da token sayısından çıkardık. Oysa bu birimin boyu sabit değil. Bir token'ın kaç harf taşıyacağını, modelin eğitimi başlamadan önce kurulan sözlük belirliyor ve model her metni o sınırların içinden görüyor. Tokenizer nötr bir ayırıcı değil. Çizdiği sınırların bütününe **token ızgarası** diyelim. Izgara yalnız ödenen faturayı mı değiştiriyor, yoksa modelin neyi yapabildiğini de mi?

## Modelin göremediği harfler

Bir modele şunu sor: "arkadaşlarımla" kelimesinde ş kaçıncı harf? Sen harfleri sayar, yedi dersin. Modelin önünde ise harf yok.

Kelimeyi sorudaki hâliyle, tırnak içinde, OpenAI'ın tiktoken kütüphanesinin sözlükleriyle yerelde böldük. GPT-4'ün tokenizer'ı altı parça çıkarıyor: `ark`, `ada`, `ş`, `ları`, `ml`, `a`. Modele ulaşan ise altı kimlik numarası: 847, 2649, 7370, 46937, 1029, 64. ş'nin kendi numarası var, ama yedinci harf olduğunu bulmak için ondan önceki iki parçanın üçer harf taşıdığını da bilmek gerekiyor: 3 + 3 + 1 = 7. Numaralar parçaların uzunluğunu söylemiyor; model bunu eğitimde öğrenmiş olmak zorunda.

GPT-4o'nun tokenizer'ı aynı kelimeyi dört parçaya bölüyor: `ark`, `adaş`, `ları`, `mla`. Bu kez ş'nin kendi numarası da yok, `adaş` parçasının içinde kalıyor. Cevap yine yedi (3 + 4), ama model artık parçanın içindeki sırayı da bilmek zorunda. Şekil 1'de iki kesim aynı harflerin üstünde ve altında duruyor.

![arkadaşlarımla kelimesinin harfleri bir sırada dizili, altlarında 1'den 14'e sıra numaraları var. Üstte GPT-4'ün 6 parçası: ark, ada, ş, ları, ml, a; yanında 3 + 3 + 1 = 7 yazıyor. Altta GPT-4o'nun 4 parçası: ark, adaş, ları, mla; yanında 3 + 4 = 7 yazıyor. Yedinci harf ş vurgulu: GPT-4'te kendi kutusunda, GPT-4o'da adaş kutusunun içinde.](assets/token-izgarasi-ve-harfler.svg "Şekil 1 — Harfler token sınırlarının içinde kalır")

Sınırlar dilbilgisine göre değil sıklığa göre çiziliyor. Kelime, "arkadaş" ile ona eklenen "-lar", "-ım" ve "-la"dan oluşuyor; bu yazılışta iki tokenizer da bunların hiçbirini olduğu gibi ayırmıyor. İkisinde de `ları` parçası var, çünkü bu dört harf Türkçe metinlerde sık sık yan yana geliyor.

Parçanın içindeki harfler yine de bütünüyle kaybolmuyor. Ayush Kaushal ile Kyle Mahowald, GPT-J adlı modelin embedding vektörleriyle küçük bir sınıflandırıcı eğitip tek bir soru sordu: bu parçada şu harf var mı? Modelin kendi vektörleriyle başarı puanı 100 üzerinden 93,7 çıktı. Vektörlerin yerine rastgele sayılar konunca 48,4'e, yazı tura düzeyine indi. Demek ki harflerin izi vektörde duruyor. Yazarların önerdiği açıklamalardan biri, aynı kelimenin metinde hep aynı yerden kesilmemesi. "arkadaş" GPT-4o'nun sözlüğünde cümle içinde tek parça; satır başında `ark` ve `adaş`; harflerinin arasına boşluk konursa yedi ayrı harf. Bu yazılışlar benzer bağlamlarda geçtikçe model, parçanın hangi harflerden oluştuğunu öğrenebilir. Yazarlar bunu küçük bir modelde denedi: kesim biraz çeşitlenince harf bilgisi bir miktar arttı; çok çeşitlenince, büyük olasılıkla her parça daha az görüldüğü için, yeniden düştü. Büyük modeller için açıklama tahmin düzeyinde.

Harf bilgisinin vektörde durması, sorulunca kullanılabildiği anlamına gelmiyor. Lukas Edman, Helmut Schmid ve Alexander Fraser bunu EMNLP 2024'te sundukları CUTE ile sınadı. Modele verilen yönerge metnine, yani isteme (prompt), aynı işlemin iki hâlini koydular. Harf hâlinde "there" kelimesindeki her e'den sonra b eklemesini istediler; doğru cevap "thebreb". Kelime hâlinde "the sky is blue" cümlesindeki her "the"dan sonra "is" eklemesini istediler. Kelime hâli denetim görevi: model onu yapıyor, harf hâlinde takılıyorsa görevi anlamadığını söyleyemeyiz.

Harf soruları İngilizcenin en sık bin kelimesinden, kelime soruları 3–10 kelimelik basit öykü cümlelerinden kuruldu; böylece iki hâlde işlenen dizinin uzunluğu birbirine yakın kaldı. İstemde dört çözülmüş örnek vardı, cevap doğrudan istendi. Sınanan on üç modelin hepsi kelimeyi harf harf yazmada %82'nin üstündeydi. Harf eklemede en iyisi %15,9'da kaldı. Command-R+ kelime ekleme sorularının %81,7'sini, harf ekleme sorularının %8,9'unu doğru yaptı; arada 72,8 puan var. İki harfin yerini değiştirmek de bu kadar zordu. Harf silmede ise en iyi iki model %74 ve %72'ye ulaştı.

Kelimeyi harf harf yazabilen model ona neden harf ekleyemiyor? Bizim okumamız şöyle. Yazarken her harf çıktıya ayrı bir parça olarak düşüyor ve sonraki adımda girdide duruyor. Ekleme sorusunda harfler hiçbir yerde tek tek yazılmıyor; model parçayı açmayı, yeri bulmayı ve yeni kelimeyi kurmayı bir arada yapmak zorunda. CUTE'un bir ek ölçümü bu okumayı destekliyor. Kelimelerin yerine rastgele ünsüz dizileri konunca bir parçaya ortalama 5,4 yerine 1,6 harf düştü. On üç modelin hepsi harf silmede ve değiştirmede, on biri eklemede daha iyi sonuç aldı; eklemede en iyisi yine de %26'ya ulaşamadı.

Bu ayrımdan bir kullanım çıkıyor. Harfle ilgili bir iş istiyorsan önce harfleri numarasıyla yazdır (1 a, 2 r, 3 k, …), sonra sorunu sor. ş'nin yanında 7 yazacağı için cevap artık metnin içinde. Sonucun kesin olması gerekiyorsa işi bir satır kodla yaptır.

Cevaptan önce uzun uzun düşünen büyük modeller harfleri kendileri açabiliyor. ACL 2026'da yayımlanan SubTokenTest'in bir görevi, silme tuşunu da içeren bir tuş kaydından son metni çıkarmak; örneğin `mera←haba` kaydı "merhaba" eder. GPT-4 bu soruların hiçbirini, GPT-5 hepsini doğru cevapladı. Yazarlar farkı, düşünen modellerin token'ları önce harflerine ayırmasına bağlıyor. Bedeli uzunluk: tuş kaydı görevlerinde üretilen token ortalaması 22'den 1.011'e çıktı. Küçük modelde uzun yazmak yetmedi. Aynı görevlerde 7 ve 32 milyar parametreli iki düşünen model ortalama 1.921 ve 2.311 token yazdı, kayıttan metni çıkarma sorularının ise hiçbirini çözemedi.

Harf sayma bu açıklamaya kolay sığmıyor. "strawberry" kelimesinde kaç r olduğu sorusu genellikle token'lara yorulur. Omri Uzan ile Yuval Pinter'ın CharBench'inde ise GPT-4o'nun sayma başarısı, kelimenin kaç token tuttuğuyla ilişkisiz çıktı (ilişki katsayısı 0,009; 0 ilişki yok, 1 ve −1 tam ilişki demek). Harf kelimede ne kadar çok geçiyorsa başarı o kadar düşüyordu (−0,34). Nan Xu ile Xuezhe Ma sekiz açık modele kelimeyi harf harf ayrılmış parçalar olarak verdi; altısı kötüleşti, ikisi biraz iyileşti. Kötüleşmenin nedenini çalışma açıklamıyor. Cevaptan önce adımlarını yazmaları istenince ise aynı modellerin çoğu belirgin biçimde daha iyi saydı. Zorluğun nedenini token'larda arayanlar da var. Adrian Cosma ve arkadaşları harf işlerinin geç öğrenilmesini onlara bağlıyor, ama küçük modellerle yaptıkları deneyde sayma görevi yok. Bizim yorumumuz, saymada asıl zorluğun tekrar eden harflerin hesabını tutmak olduğu. Harfleri numaralatmak burada yetmeyebilir, çünkü bir harfin yerini gösterir, kaç kez geçtiğini göstermez; sayarken her eşleşmede o ana kadarki sayıyı da yazdır. Yer bulmada parçanın payı daha açık; CharBench'te aranan harfi taşıyan token uzadıkça GPT-4o'nun başarısı düşüyor.

Bu ölçümler İngilizce kelimelerle yapıldı, CUTE'un bir bölümü de Rusça. Rusçada sınanan sekiz modelin hepsi harf harf yazmada İngilizcedekinden geride kaldı, ikisi %10 dolayına indi; yani harfleri önce yazdırma adımı her dilde aynı ölçüde güvenilir değil. Türkçe sınanmadı. "arkadaşlarımla" örneği bir Türkçe kelimenin nereden kesildiğini gösterir; modelin Türkçede bu işi ne sıklıkla doğru yaptığını göstermez.

## Sayılar neden bölünüyor

Izgaranın etkisi toplamada daha açık görülüyor, çünkü bir rakamın değeri sağında kaç basamak durduğuna bağlı.

GPT-4'ün tokenizer'ı `3742` sayısını iki parçaya ayırıyor: `374` ve `2`. Bu kesim kelimelerdeki gibi sıklıktan doğmuyor. GPT-3'ün sözlüğünde öyleydi ve sonuç düzensizdi: 710 tek parçaydı, 711 ise `7` ile `11`. GPT-4'te birleştirmelerden önce uygulanan, elle yazılmış ayrı bir kural var: rakam dizisini soldan başlayarak en çok üçer basamaklık parçalara ayır. Bir, iki ve üç basamaklı bütün diziler sözlükte bulunduğu için bu parçalar yeniden bölünmüyor; artan basamaklar sona kalıyor. `1000000` bu yüzden üç parça: `100`, `000`, `0`. Aaditya Singh ile DJ Strouse, laboratuvarların sayılar için koyduğu bu tür kuralları düzensizliği gidermeye dönük bir çaba olarak yorumluyor.

Kural düzenli, ama parçanın değeri yine yerine bağlı. `374` tek başına üç yüz yetmiş dört demek. `3742`'nin içinde aynı parça üç bin yedi yüz kırk demek. Token aynı; taşıdığı büyüklük, kendisinden sonra kaç basamak geldiğine göre değişiyor.

Bunun ne zaman sorun olduğunu görmek için iki toplamayı yan yana koy. İlki 3742 + 1519 = 5261. Toplananlar `374` `2` ve `151` `9`, sonuç `526` `1` diye kesiliyor. Üç sayıda da kesim birler ile onlar basamağının arasında; ilk parça binler, yüzler ve onlar basamağını tutuyor. Birler 2 + 9 = 11 eder, 1 elde kalır; ilk parçalar 374 + 151 + 1 = 526. Bulunan sayı, sonucun ilk parçasının kendisi.

İkincisi 3742 + 8519 = 12261. Toplananlar aynı biçimde kesiliyor: `374` `2` ve `851` `9`. İlk parçaların toplamı bu kez 374 + 851 + 1 = 1226. Dört basamak tek parçaya sığmıyor; sonuç `122` `61` diye yazılıyor ve 6 ikinci parçaya kayıyor. Onlar basamağı toplananlarda ilk parçada, sonuçta ikinci parçada. Sağdan sayınca kesimin yeri değişmiş: toplananlarda birler ile onlar arasındaydı, sonuçta onlar ile yüzler arasında. Sonucun kesim yerinin iki toplananınkine de uymamasına **hizasızlık** diyelim. Model 1226'yı bulsa bile onu kesip basamakları yeniden dağıtmak zorunda.

Kesim sağdan başlasaydı kayma olmazdı: `3` `742` ile `8` `519`, sonuç `12` `261`. Son parçalar 742 + 519 = 1261 eder; 261 yazılır, 1 elde kalır. Baştakiler 3 + 8 + 1 = 12. Sonuç uzadığında fazla basamak başa eklenir, gerekirse öne yeni bir parça açılır; sağdaki kesim yerleri oynamaz. Şekil 2'de aynı toplamanın iki kesimi alt alta; çerçeveli onlar basamağının kesimin hangi yanında kaldığına bak.

![On binlerden birlere beş basamak sütunu altında aynı toplama iki kez yazılı. Soldan üçer kesimde toplananlar 374 ile 2 ve 851 ile 9, sonuç 122 ile 61 diye ayrılıyor; onlar basamağı ilk parçadan ikinci parçaya kayıyor. Sağdan üçer kesimde toplananlar 3 ile 742 ve 8 ile 519, sonuç 12 ile 261 diye ayrılıyor; onlar basamağı hep ikinci parçada kalıyor. İlk parçalar mavi, ikinci parçalar gri, onlar basamağı çerçeveli.](assets/sayilarin-bolunmesi.svg "Şekil 2 — Sonuç uzayınca soldan kesim kayar, sağdan kesim yerinde kalır")

Tokenizer'ı değiştirmeden sağdan kesim elde etmenin bir yolu var: sayıyı binlik ayracıyla yazmak. İngilizcede bu ayraç virgüldür ve `3,742` dizisi `3`, `,`, `742` diye bölünür. Türkçedeki `3.742` de aynı yerden bölünür.

Singh ile Strouse bunun ne kadar fark ettiğini 2024'te, aynı tokenizer'ı kullanan iki modelde ölçtü. 7–9 basamaklı sayılarla kurulmuş aynı 90 toplamayı bir düz, bir virgüllü yazımla sordular. İstemdeki sekiz çözülmüş örnekte sorular da cevaplar da aynı yazımdaydı; sıcaklık sıfırdı.

| Model (Mart 2023) | Düz yazım, soldan kesim | Virgüllü yazım, sağdan kesim |
|---|---|---|
| GPT-3.5 | %75,6 | %97,8 |
| GPT-4 | %84,4 | %98,9 |

Modelin ağırlıkları değişmedi, sorunun matematiği değişmedi. Kazanç virgülün tanıdık gelmesinden ya da girdinin uzamasından da doğabilirdi; yazarlar ikisini de GPT-3.5'le sınadı. Ayraç olarak virgül yerine boşluk, nokta, $ ya da # konunca kazanç sürdü. Aynı ayraçlar soldan sayılarak, `374,2` gibi konunca girdi aynı ölçüde uzadı, kesim ise düz yazımdaki yerinde kaldı ve kazanç gelmedi. Doğruluk düz yazımın da altına, %30 dolayına indi. Yazarlar bunu yazımın alışılmadık olmasına bağlıyor: model bazen eksik gördüğü son grubu sıfırla tamamlıyor, `374,2`'yi `374,200` gibi okuyor. Kazancı açıklamak için geriye kesimin yeri kalıyor.

Yanlışların yeri de bunu gösteriyor. 1.300 toplamalık daha geniş bir denemede, sonuç toplananlardan en az biriyle aynı uzunluktaysa GPT-3.5 soldan kesimle yaklaşık %94 doğru yaptı. Bu soruların üçte ikisinde toplananların uzunluğu farklıydı, yani birinin kesimi öbürüne uymuyordu; ama sonuç uzun olanla aynı yerden kesiliyordu ve model onların da çoğunu doğru yaptı. Sonuç ikisinden de uzunsa, yani hizasızlık varsa, doğruluk %8'e indi. Bu yanlışların neredeyse hepsinde ilk üç basamak doğru, dördüncü basamak hatalıydı. Bizim örneğimizde dördüncü basamak, ikinci parçaya kayan 6. Elde sayısının ise belirgin bir etkisi görülmedi. Modelin hesabı içeride nasıl yürüttüğü bilinmiyor; yazarlar nedeni, toplananlarla sonucun parçaları arasındaki bu hizasızlıkta arıyor.

GPT-3.5'e soruyu önce virgüllü biçimde tekrar ettirip cevabı da virgüllü yazdırmak, kaybın neredeyse tamamını geri getiriyor. Bu, 32\. makalenin konusu olan ara adım fikrinin küçük bir hâli. Yazımı tek uçta değiştirmek ise zarar veriyor. Yine sekiz örnekle, düz soruya virgüllü cevap istenince doğruluk %59, virgüllü soruya düz cevap istenince %58 oldu (çalışmanın yayımladığı ham veriden). İkisi de baştan sona düz yazımın altında. Hizasızlık açıklamasından beklenen de bu, çünkü toplananlarla sonuç artık daha sık farklı yerlerden kesiliyor. Aynı 90 soruyu saydığımızda düz yazımda 21'i, tek uçlu yazımların ikisinde de 40'ı hizasız kalıyor; tek uçlu iki yazımdaki toplam 75 yanlışın 69'u da bu hizasız sorularda.

Çalışma hakemden geçmemiş bir ön çalışma ve tablonun her hücresinde yalnız 90 soru var. Yine de fark şansa yorulacak kadar küçük değil. Kendi hesabımıza göre bu fark, 90 soruluk iki ölçüm arasında rastlantıyla beklenen oynamanın GPT-3.5'te dört, GPT-4'te üç katını aşıyor.

Etki modelden modele değişiyor. Çalışmanın ham verisini saydığımızda ayraç, aynı 90 soruda GPT-4'ün mart sürümüne 13 doğru daha kazandırıyor (76'dan 89'a), Haziran 2023 sürümüne ise ancak 1 (89'dan 90'a). GPT-4 Turbo'da kazanç 5 (83'ten 88'e). Yazarlar, daha büyük ölçekte eğitilen modelin kesimin etkisini bastırabildiğini düşünüyor; GPT-4 Turbo'nun GPT-4'ten küçük olduğunu varsayıyorlar. Mart ile haziran arasında neyin değiştiğini ise onlar da bilmiyor. Haziran sürümünde de ayraç boşa gitmiyor: 1.300 toplamalık denemede düz yazımdaki 63 yanlışı 2'ye indirdi. Soruyu modele virgüllü tekrar ettirmek ise haziran sürümünde de Turbo'da da kazandırmadı; ayracı soruya kendin koymak daha sağlam.

GPT-4'te kazancın nedeni bu kadar açık değil. Mart sürümü, hizasız 21 sorunun hepsini düz yazımda da doğru yaptı; 14 yanlışının tümü, uzunlukları farklı iki sayının toplandığı öbür sorulardaydı. Artı ve eşittir işaretlerinin iki yanına birer boşluk koymak, basamakların kesimine dokunmadığı hâlde yanlışları 4'e indirdi; GPT-3.5'te aynı boşluklar bir şey değiştirmemişti. Yazarlar ise 1.300 toplamalık denemeye bakıp GPT-4'ün sonraki sürümlerindeki kaybı da en çok hizasızlığa bağlıyor.

Tokenizer kuranlar da tek bir kuralda birleşmiş değil. Yayımlanmış tokenizer dosyalarına 23 Aralık 2026'da baktığımızda üç kuralı yan yana bulduk:

| Kural | Kullanan | `3742` | `12261` |
|---|---|---|---|
| Soldan üçerli | GPT-4, GPT-4o, GPT-5 | `374` `2` | `122` `61` |
| Rakam rakam | Qwen3.8 | `3` `7` `4` `2` | `1` `2` `2` `6` `1` |
| Sağdan üçerli | Mistral Large 4 | `3` `742` | `12` `261` |

Kullandığın modelin tokenizer'ı yayımlanmışsa bu iki sayıyı ona böldürüp hangi kuralı izlediğini görebilirsin. Son iki kuralda hizasızlık oluşmuyor: birinde her rakam ayrı parça, öbüründe kesim birler basamağından sayılıyor. Sonuç uzasa da eski kesim yerleri olduğu gibi kalıyor. Böyle bir model toplamada yanılıyorsa neden hizasızlık değildir. Sağdan üçerli kesimde tokenizer'ın başka bir payı kalıyor, çünkü model on rakam yerine binden çok parçanın nasıl toplandığını öğrenmek zorunda. Haotong Yang ve arkadaşları, sıfırdan eğittikleri küçük modellerde üç basamaklı kesimin parçalar hizalıyken bile tek rakamlının gerisinde kaldığını gördü; yazarlara göre daha çok sayı parçası daha büyük bir model istiyor. Rakam rakam kesimin bedeli ise uzunluk: dokuz basamaklı bir sayı üç yerine dokuz token tutuyor.

## Sözlük boyu: gizli bir tahsis kararı

Sözlüğün metni nereden kestiği kadar kaç satır tuttuğu da bir karar ve bu karar bir bütçe paylaşımı. Sözlük büyüdükçe daha uzun parçalar da kendi satırını alıyor. Aynı metin daha az token tutuyor, dizi kısalıyor, modelin bir seferde görebildiği metin artıyor. Karşılığında embedding tablosu büyüyor. 4\. makaledeki hesap GPT-2'nin küçük sürümü içindi: 50.257 satır × 768 sayı ≈ 38,6 milyon parametre, 124 milyonluk modelin yaklaşık üçte biri. Vektör boyunu aynı tutup sözlüğü 200 bin satıra çıkarırsan yalnız tablo 153,6 milyon eder ve modelin tamamını geçer.

Bedel yalnız yer değil. 7\. makalede gördüğün gibi model her adımda sözlükteki her satır için bir skor hesaplıyor. Girdide tablodan tek satır okumak neredeyse bedava; iş bu skorlarda harcanıyor ve satırlar ikiye katlanınca o da ikiye katlanıyor. Kazanç aynı hızla artmıyor. Sözlük en sık parçalardan başlayarak dolduğu için yeni satırlar gittikçe daha seyrek parçalara düşüyor. Chaofan Tao ve arkadaşlarının NeurIPS 2024'te yayımladığı eğriye göre sözlüğü 50 binden 100 bine çıkarmak, İngilizce metnin token sayısını ancak %4,3 azaltıyor.

İki etkiyi çarpınca sonucun modele göre değiştiği görülüyor. Hesap kaba ve bizim: bir metni okumanın işini, token sayısı ile parametre sayısının çarpımı sayıyoruz. Küçük GPT-2'de tablo modelin %31'i. Sözlük ikiye katlanınca token başına iş 1,31 katına çıkıyor, token sayısı 0,957 katına iniyor; 1,31 × 0,957 ≈ 1,25. Eski iş 100 ise yenisi 125. GPT-3'te vektör boyu 12.288 olduğu için aynı 50.257 satır 617,6 milyon parametre tutuyor, ama model 175 milyar: tablonun payı %0,35. Token başına iş neredeyse aynı kalıyor, token sayısı azaldığı için toplam 100'den 96'ya iniyor.

Payın büyük modelde küçülmesinin nedeni büyüme hızları. Vektör boyu ikiye katlanınca tablo da ikiye katlanır. Katmanlardaki matrisler ise vektör boyunun karesiyle büyür, yani dört katına çıkar. Şekil 3 iki modelin hesabını aynı ölçekte gösteriyor; GPT-3'ün tablosu ancak bir çizgi kadar yer kaplıyor.

![Aynı metni okumanın işi, 50 bin satırlık sözlükle 100 sayılarak iki model için çizilmiş. GPT-2'nin küçük sürümünde 100 bin satıra çıkınca çubuk 125'e uzuyor; embedding tablosunun parçası neredeyse iki katına çıkıyor, katmanların parçası biraz kısalıyor. GPT-3'te embedding tablosu iki çubukta da ince bir çizgi; 100 bin satırla çubuk 96'ya kısalıyor.](assets/sozluk-boyu-tahsisi.svg "Şekil 3 — Aynı büyütme küçük modelin işini artırır, büyük modelinkini azaltır")

Bu hesap yalnız okuma işini sayıyor; hangi sözlükle daha iyi öğrenildiğini söylemiyor. Tao ve arkadaşları bunu 33 milyondan 3 milyar parametreye kadar modelleri İngilizce veriyle eğiterek ölçtü. Sınadıkları boylarda, hesap bütçesi büyüdükçe en iyi sözlük de büyüdü. Yaklaşık 3 milyar parametreli modeli 2,3×10²¹ FLOP'luk bütçeyle eğittiklerinde 43 binlik sözlük 32 binliği geçti; yedi sınamanın ortalaması 50,3 yerine 51,6 çıktı. Bütçe sekizde birine inince sıralama tersine döndü; 24 binlik sözlük 32 binlikten iyi sonuç verdi. Bütçe ile en iyi sözlük arasındaki bu ilişkiyi daha büyük modellere uzatarak Llama 2'nin 70 milyar parametreli sürümü için en az 216 bin satır önerdiler (kullanılan 32 bindi), ama o boyda bir deneme yapılmadı.

2026'da Tomasz Limisiewicz ve arkadaşları 1.308 model eğitip farklı bir sonuca vardı: bütçe büyüdükçe en iyi parça uzunluğu artmadı, yavaşça kısaldı. Ayrılığın başlıca nedenini yukarıdaki hesapta görüyorlar. Tao'nun deneylerinde küçük sözlük aynı zamanda ucuz tablo demekti, bu da düşük bütçede küçük sözlüğü kayırıyordu. Kendi deneylerinde ise parça ne kadar uzun olursa olsun tablonun bedeli neredeyse aynıydı. Hangi parça uzunluğunun büyük modele daha iyi geldiği Aralık 2026 itibarıyla tartışmalı. Küçük modelde büyük tablonun pahalı olduğunda ise iki çalışma birleşiyor.

## Türkçenin faturası

1\. maddenin Türkçesi, GPT-4'ün tokenizer'ında İngilizcesinin 1,8 katı, GPT-4o'nunkinde 1,4 katı token tutuyordu. Tek madde küçük bir örnek; bildirgenin bütününü böldüğümüzde oranlar 2,0 ve 1,5 çıktı. Türkçe metin daha uzun değil: İngilizcesi 10.637, Türkçesi 10.278 karakter. Fark parçaların boyunda. Bir token İngilizcede ortalama 5,3 karakter taşıyor, Türkçede GPT-4'te 2,6, GPT-4o'da 3,4.

Parçaların ne kadar kısa kaldığı, sözlüğün boyuna ve hangi metinden kurulduğuna bağlı. GPT-3'ün 50 binlik sözlüğünden GPT-4o'nun 200 binlik sözlüğüne geçince bildirgenin İngilizcesi neredeyse aynı kalıyor (2.035'ten 2.017'ye), Türkçesi 5.033'ten 2.990'a iniyor. İngilizcenin sık parçaları küçük sözlükte zaten vardı; eklenen satırlardan öbür diller yararlandı. Arada sözlüğün kurulduğu metin de büyük olasılıkla değişti. Metnin payını Aleksandar Petrov ve arkadaşlarının ölçümü daha açık gösteriyor. Aynı 2.000 cümlenin Türkçesi, GPT-4'ün 100 bin satırlık sözlüğünde İngilizcesinin 1,91 katı token tutuyor. Az geçen dillere bilerek daha çok yer açılmış XLM-R sözlüğünde oran 1,04'e iniyor, ama o sözlük daha büyük, 250 bin satır. Boyun tek başına yetmediğini aynı ölçümdeki BLOOM gösteriyor: onun sözlüğü de 250 bin satır, eğitildiği diller arasında ise Türkçe yok ve oran 1,96. GPT-4'teki en uç örnek, 15 katla Myanmar'da konuşulan Şan dili.

Fazla token üç faturaya dönüşüyor. Token başına ücretlendirilen bir hizmette aynı metin için daha çok ödüyorsun. 10\. makaledeki üretim döngüsü token token ilerlediği için cevap daha geç bitiyor. Modelin bir seferde görebildiği metin token'la sınırlı olduğu için aynı sınıra Türkçe metnin daha azı sığıyor.

Eğitimin de bir faturası var. Mehdi Ali ve arkadaşları 2,6 milyar parametreli 24 modeli farklı tokenizer'larla eğitti. İngilizce için kurulmuş bir tokenizer'la Almanca belge işlemek, en kötü eşleşmede eğitim hesabını %68 artırdı. İngilizce, Almanca, Fransızca, İtalyanca ve İspanyolcayı birlikte taşımak için üç kata kadar büyük sözlük gerekti; Türkçe bu çalışmada yoktu. Dile uymayan bir tokenizer başarıyı da düşürebiliyor. Beş dilin ortalamasında en düşük puanı, GPT-2'nin İngilizce ağırlıklı tokenizer'ıyla eğitilen model aldı (%39,4; en iyisi %41,4). Yazarlara göre metni az token'a bölmek başarı için gerekli olabilir ama yetmiyor; daha az token'a bölen tokenizer her zaman daha başarılı model vermedi.

Çok token çok çekiliş demek; 10\. makaledeki döngü her token için yeniden seçim yapıyor. Buradan, çok parçaya bölünen kelimelerin daha kolay bozulduğu sonucu çıkmaz. Bir kelimenin olasılığı, parçalarının sırayla aldığı olasılıkların çarpımıdır ve ilk parça seçilince gerisi çoğu kez neredeyse kesinleşir. Temsilî sayılarla 0,62 × 0,98 × 0,987 ≈ 0,60: üç çekiliş var, belirsizliğin hemen hepsi ilkinde. Asıl fark, yalnız en olası adayları tutan kuralda çıkıyor. Kural kelimeye değil parçaya uygulandığı için ilk parça elenirse onunla başlayan bütün kelimeler birlikte eleniyor.

Token sayısı bir maliyet ölçüsüdür, bir yetenek ölçüsü değil. İkisini birbirinden ayıran bir deney var. Catherine Arnett ile Benjamin Bergen, her dil için ayrı eğitilmiş küçük modelleri perplexity ile karşılaştırdı; her modelin sözlüğü de kendi dilinden kurulmuştu. Her dile aynı sayıda token verildiğinde Türkçe gibi eklemeli diller, İngilizce gibi dillerin gerisinde kalıyordu. Ne var ki aynı token sayısı her dilde aynı içerik demek değil. Aynı metnin o dilde bilgisayarda ne kadar yer tuttuğu hesaba katılıp veri buna göre ölçeklendiğinde fark küçüldü ve kalanı rastlantıdan ayırt edilemedi. Cümlelerin kaç token'a bölündüğü ile modelin başarısı arasında da ilişki bulunmadı; metnin sözlükteki token'lara ne kadar dengeli dağıldığı ise farkın ancak küçük bir bölümünü açıklayabiliyordu. Bu deneye göre açığın büyük bölümü, modelin o dilde ne kadar içerik gördüğünden geliyor; metnin niteliği ölçülmedi.

Deneyin iki sınırı var ve ikisi de her dilin ayrı sözlük kullanmasından geliyor. Tokenizer'lar farklıyken perplexity ancak kaba bir karşılaştırma veriyor. Eklemeli diller de kendi sözlükleriyle aynı içeriği öbürlerinden yalnız %3,5 fazla token'a bölüyordu. Türkçenin iki kat token tuttuğu, GPT-4'ünki gibi ortak bir sözlükte kötü kesimin başarıya ne yaptığını bu deney göstermiyor; yukarıda gördüğün gibi orada dile uymayan tokenizer başarıyı da düşürebiliyor. Öyle bir modelin Türkçesini token sayısından okuyamazsın, Türkçe işlerde sınaman gerekir.

Kesimi Türkçenin eklerine uydurmak da kendiliğinden kazandırmıyor. Arnett ile Bergen 22 dile baktı ve eklere uyan kesimin diller arasındaki başarı farkında payı olduğuna dair kanıt bulamadı. Çağrı Toraman ve arkadaşları yaklaşık 43 milyon parametreli Türkçe modelleri beş ayrı bölme yöntemiyle eğitti. Her görevde en iyi sonucu sıklığa dayanan yöntemlerden biri verdi. Kelimeyi eklerine göre bölen yöntem ona yaklaştı ama geçemedi, harf harf bölen çoğu görevde sonuncu oldu.

## Tokenizer'ı atabilir miyiz?

Sorunların bir bölümü sabit sözlükten geliyorsa, sözlüğü kaldırıp modele yazının en küçük birimlerini vermek akla yatkın. Bilgisayar yazıyı bayt (byte) denen, 256 değer alabilen birimlerle saklar; `a` bir bayt, `ş` iki bayt tutar. Bedel dizinin boyunda çıkıyor. Bildirgenin GPT-4o'da 2.990 token tutan Türkçesi 11.100 bayt. Modelin bütün katmanları dizinin her elemanı için çalıştığından aynı metin 3,7 kat iş demek; 7\. makaledeki karesel dikkat maliyeti de buna ekleniyor.

Artidoro Pagnoni ve arkadaşlarının ACL 2025'te sunduğu Byte Latent Transformer (BLT) bu bedeli, ağır katmanları her baytta çalıştırmayarak düşürüyor. Model art arda gelen baytları okurken yama (patch) denen öbeklere topluyor. Baytları hafif bir bölüm okuyup yazıyor, ağır katmanlar yama başına bir kez çalışıyor. Yama bir sözlükten seçilmiyor, o anda kuruluyor: sıradaki baytın kolay tahmin edildiği yerde uzuyor, zorlaştığı yerde kısalıyor. İçindeki baytlar da gözden kaybolmuyor, hafif bölüm onları tek tek görüyor. 8 milyar parametreye ve 4 trilyon eğitim baytına kadar, eşit hesapla eğitildiğinde tokenizer'lı modellerin başarısını yakaladı.

Sözlük kalkınca harf işleri düzeliyor mu? Aynı çalışma, aynı veriyle eğitilmiş 8 milyar parametreli iki modeli CUTE ile karşılaştırdı:

| CUTE görevi | Tokenizer'lı model | BLT |
|---|---|---|
| Kelimeyi harf harf yazma | %1,1 | %99,9 |
| Harf değiştirme | %0,4 | %48,7 |
| Harf silme | %34,6 | %35,9 |
| Harf ekleme | %7,5 | %7,6 |

Harfleri doğrudan gören model yazmada ve değiştirmede çok öne geçti. Bu farkın hepsini sözlüğe yazmak yanlış olur: CUTE'taki on üç model talimatla eğitilmişti ve İngilizce kelimeleri yazmada %82'nin altına inmemişti, buradaki iki model yalnız ön eğitimden geçti. Yazarlar da tokenizer'lı modelin daha iyi bir istemle toparlanabileceğini not düşüyor. Silmede ve eklemede ise iki model neredeyse aynı yerde; değiştirmenin neden ayrıldığını çalışma açıklamıyor. Harfi görmek yetmiyor; harfle o işlemi yapmayı da öğrenmiş olmak gerekiyor.

14\. makale, harf sayamamanın, toplamada tökezlemenin ve bir dilde daha pahalı çalışmanın ne kadarının tokenizer'ın işi olduğunu sormuştu. Cevap üçünde farklı. Bir dilin fazladan token tutması neredeyse bütünüyle sözlükten geliyor. O dildeki başarı farkında, her dilin kendi sözlüğüyle eğitilen küçük modellerde en büyük pay verinin miktarına düştü; birçok dilin tek sözlüğü paylaştığı büyük modeller için o deney bir şey söylemiyor. Toplamada GPT-3.5'in yanlışlarının çoğu kesimdendi ve ayraç koymak onları giderdi; GPT-4'te ayraç yine işe yaradı, ama kesimin payı o kadar açık değil. Harflerde pay işe göre değişiyor. Harfleri doğrudan gören model değiştirmede çok öne geçti, silmede ve eklemede neredeyse hiç; yer bulmak parça uzadıkça zorlaşıyor, saymada ise token sayısının etkisi görülmüyor.

Buradan "tokenizer bitti" sonucu çıkmıyor. 2026'da yayımlanan Qwen3.8 ve Mistral Large 4 de sabit bir sözlük kullanıyor. Yine de bu bir zorunluluk değil, bedeli ölçülebilen bir tercih. Sabit sözlüğü atan mimarilerin nasıl kurulduğunu ve dikkatin karesel maliyetine getirilen öbür alternatifleri 86\. makalede ele alacağız.

### Sırada ne var

Aynı GPT-3.5, aynı doksan toplama: sayılar düz yazılınca %75,6, virgüllü yazılınca %97,8. Modelin toplama becerisi bu iki sayıdan hangisi? 5\. makalede iki modelin perplexity'sinin ancak aynı tokenizer'la hesaplanırsa karşılaştırılabileceğini görmüş, ölçmenin öbür tuzaklarını 16\. makaleye bırakmıştık. Sıra onda: bir modele "iyi" dediğimizde neyi ölçmüş oluyoruz?

## Kaynakça

- *Universal Declaration of Human Rights*, İngilizce ve Türkçe düz metin (ölçülen metinler; "UDHR in XML" projesi). [İngilizcesi](https://efele.net/udhr/d/udhr_eng.txt) · [Türkçesi](https://efele.net/udhr/d/udhr_tur.txt)
- OpenAI. *tiktoken: BPE tokenizer kütüphanesi* (bu makaledeki bölme ve sayım ölçümlerinde sözlükleri kullanıldı; hangi modelin hangi sözlüğü kullandığı da burada). GitHub. [Bağlantı](https://github.com/openai/tiktoken)
- Kaushal, A. & Mahowald, K. (2022). *What do tokens know about their characters and how do they know it?*. NAACL 2022, s. 2487–2507. [Bağlantı](https://aclanthology.org/2022.naacl-main.179/)
- Edman, L., Schmid, H. & Fraser, A. (2024). *CUTE: Measuring LLMs' Understanding of Their Tokens*. EMNLP 2024, s. 3017–3026. [Bağlantı](https://aclanthology.org/2024.emnlp-main.177/) · Model başına puanlar: [depo](https://github.com/Leukas/CUTE)
- Hou, S., Hu, Y. & Zhang, M. (2026). *SubTokenTest: A Practical Benchmark for Real-World Sub-token Understanding*. ACL 2026, s. 19957–19999. [Bağlantı](https://aclanthology.org/2026.acl-long.915/)
- Uzan, O. & Pinter, Y. (2026). *CharBench: Evaluating the Role of Tokenization in Character-Level Tasks*. AAAI-26. [Bağlantı](https://arxiv.org/abs/2508.02591)
- Xu, N. & Ma, X. (2025). *LLM The Genius Paradox: A Linguistic and Math Expert's Struggle with Simple Word-based Counting Problems*. NAACL 2025, s. 3344–3370. [Bağlantı](https://aclanthology.org/2025.naacl-long.172/)
- Cosma, A., Ruseti, S., Radoi, E. & Dascalu, M. (2025). *The Strawberry Problem: Emergence of Character-level Understanding in Tokenized Language Models*. EMNLP 2025, s. 28252–28263. [Bağlantı](https://aclanthology.org/2025.emnlp-main.1434/)
- Singh, A. K. & Strouse, D. (2024). *Tokenization counts: the impact of tokenization on arithmetic in frontier LLMs*. arXiv ön çalışması (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2402.14903) · Ham sonuçlar: [depo](https://github.com/aadityasingh/TokenizationCounts)
- Yayımlanmış tokenizer dosyaları (23 Aralık 2026'da bakıldı): [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) · [Mistral Large 4](https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B)
- Yang, H., Hu, Y., Kang, S., Lin, Z. & Zhang, M. (2025). *Number Cookbook: Number Understanding of Language Models and How to Improve It*. ICLR 2025. [Bağlantı](https://arxiv.org/abs/2411.03766)
- Tao, C., Liu, Q., Dou, L., Muennighoff, N., Wan, Z., Luo, P., Lin, M. & Wong, N. (2024). *Scaling Laws with Vocabulary: Larger Models Deserve Larger Vocabularies*. NeurIPS 2024. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2024/file/cf5a019ae9c11b4be88213ce3f85d85c-Paper-Conference.pdf)
- Brown, T. ve ark. (2020). *Language Models are Few-Shot Learners* (GPT-3'ün vektör boyu ve parametre sayısı: Tablo 2.1). NeurIPS 2020. [Bağlantı](https://arxiv.org/abs/2005.14165)
- Limisiewicz, T., Pagnoni, A., Iyer, S., Lewis, M., Mehta, S., Liu, A., Li, M., Ghosh, G. & Zettlemoyer, L. (2026). *Compute Optimal Tokenization*. Transactions on Machine Learning Research. [Bağlantı](https://arxiv.org/abs/2605.01188)
- Petrov, A., La Malfa, E., Torr, P. & Bibi, A. (2023). *Language Model Tokenizers Introduce Unfairness Between Languages*. NeurIPS 2023. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2023/hash/74bb24dca8334adce292883b4b651eda-Abstract-Conference.html)
- Model kartları (sözlük boyu ve dil listesi): [XLM-R](https://huggingface.co/FacebookAI/xlm-roberta-base) · [BLOOM](https://huggingface.co/bigscience/bloom)
- Ali, M., Fromm, M., Thellmann, K. ve ark. (2024). *Tokenizer Choice For LLM Training: Negligible or Crucial?*. Findings of NAACL 2024, s. 3907–3924. [Bağlantı](https://aclanthology.org/2024.findings-naacl.247/)
- Arnett, C. & Bergen, B. K. (2025). *Why do language models perform worse for morphologically complex languages?*. COLING 2025, s. 6607–6623. [Bağlantı](https://aclanthology.org/2025.coling-main.441/)
- Toraman, C., Yilmaz, E. H., Şahinuç, F. & Ozcelik, O. (2023). *Impact of Tokenization on Language Models: An Analysis for Turkish*. ACM Transactions on Asian and Low-Resource Language Information Processing 22(4). [Bağlantı](https://arxiv.org/abs/2204.08832)
- Pagnoni, A., Pasunuru, R., Rodriguez, P. ve ark. (2025). *Byte Latent Transformer: Patches Scale Better Than Tokens*. ACL 2025, s. 9238–9258. [Bağlantı](https://aclanthology.org/2025.acl-long.453/)
