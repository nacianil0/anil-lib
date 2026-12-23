---
article_id: article_e6f42bd9-3589-452b-bf23-1344d9c9500e
title: "GPU Zihinsel Modeli: Hesap, Bellek, Bant Genişliği"
slug: gpu-zihinsel-modeli-hesap-bellek-bant-genisligi
category: models-and-training
level: advanced
reading_order: 106
summary: "Ağırlıkları karta rahatça sığan bir model aynı kartta neden eğitilemez? Bu yazı bir eğitim adımında kartın yerini ve zamanını neyin tuttuğunu hesaplayarak gösterir; aynı çipin cevap üretirken neden başka davrandığını da açıklar."
tags:
  - egitim-sistemleri
  - bellek-hiyerarsisi
  - aktivasyon-bellegi
  - yeniden-hesaplama
  - kullanim-orani
content_hash: sha256:3b0f8ccf98d830e51e478d9545da930c6b0f36f0ddf4f0ad09460d0d1922f1ee
classification_version: 1
classification_batch: 25
revised_at: "2026-12-24"
revision_note: "Dört yargı düzeldi: kartın içinde bellek de zaman kaybettirir; yüzde 46 kullanım oranının tavanı değil; seçici yeniden hesaplama ucuza üretileni atar; eğitimde yoğunluk sınırsız artmaz."
---
## Dizüstü bilgisayardan veri merkezine

Elinde 80 GB bellekli bir kart ve 8 milyar parametreli bir model olsun. Ağırlıklar 16 bitlik, yani 2 baytlık sayılarla 8 × 2 = 16 GB tutar; kartın beşte biri. Modeli çalıştırırsın, sorun çıkmaz. Aynı modeli aynı kartta eğitmeye kalktığında ise bellek daha ilk örnek işlenmeden yetmez.

105\. makaledeki 364 parametreli model dizüstü bilgisayarda bu duvarı hiç göstermemişti. Duvarın iki yüzü var, çünkü bir kartın iki sınırı var: yer ve zaman. Yeri iki kalem doldurur: modelin eğitim durumu ve geri geçiş için saklanan ara değerler. Zaman da iki işe gider: sayıları bellekten taşımaya ve onları çarpmaya. Bir koşu karta sığmadığında ya da beklediğinden yavaş gittiğinde, bu dördünden hangisinin sorumlu olduğunu nereden anlarsın?

## Bellek merdiveni

Bir hızlandırıcıda tek bir bellek yok; boyu ve hızı ters yönde değişen bir merdiven var. Tri Dao ve arkadaşlarının 25\. makalede gördüğümüz FlashAttention çalışması, A100 kartı ve onu taşıyan makine için şu sayıları veriyor:

| Katman | Bant genişliği | Kapasite | Ne durur |
|---|---|---|---|
| Çip içi SRAM | ~19 TB/s | 20 MB | o anda hesaplanan küçük parça |
| Kart belleği (HBM) | ~1,5 TB/s | 40 GB | modelin kendisi |
| Ana bellek (DRAM) | ~12,8 GB/s | 1 TB'dan fazla | karta sığmayanlar |

En üst basamak tek parça bile değil: A100 kartında 108 hesap biriminin her birinde 192 KB'lık bir çip içi bellek var ve toplamı 20 MB ediyor. Basamaklar arasındaki oranları biz çıkaralım: SRAM, HBM'den yaklaşık 12,7 kat hızlı ama 2.000 kat küçük; HBM de kaynağın örneğindeki ana bellekten 117 kat hızlı. Hem en hızlı hem en geniş bir basamak yok. Bu yüzden 16 GB'lık ağırlıklar kart belleğinde durur ve her kullanımda çipin içine parça parça taşınır.

Verinin hangi basamaktan geldiği, süreyi taşımanın belirlediği işlerde önemlidir. İki uç düşün. Bir toplama, okuduğu her sayıyla tek bir işlem yapıp geçer; zamanı veri beklemekle geçtiği için verisi SRAM'den gelse on iki kat hızlanır. Okuduğu her sayıyı binlerce kez kullanan bir çarpım ise SRAM'den de okusa aynı sürede biter, çünkü onun süresini çarpma birimleri belirler. Bir işin hangi uca yakın olduğunu taşınan bayt başına yaptığı işlem gösterir; bu orana 89\. makalede işlem yoğunluğu demiştik.

## Bir eğitim adımının bellek defteri

Baştaki 16 GB yalnız ağırlıklardı. Samyam Rajbhandari ve arkadaşlarının ZeRO çalışması, eğitim sürerken her parametre için kartta durması gerekenleri sayıyor:

- 16 bitlik ağırlık: 2 bayt
- 16 bitlik gradyan: 2 bayt
- 32 bitlik ağırlık kopyası: 4 bayt
- gradyanın ortalaması (momentum): 4 bayt
- gradyan karesinin ortalaması: 4 bayt

Toplam **parametre başına 16 bayt**. Son iki kalem 95\. makaledeki AdamW'den gelir: her ağırlığa kendi adımını verebilmek için her ağırlığın geçmişini ayrı ayrı tutar.

32 bitlik kopya ise 16 bitte hesap yapmanın bedeli. Yaygın 16 bitlik biçimde 1,0'dan sonra gelen ilk sayı yaklaşık 1,001'dir. 1,0 olan bir ağırlığa 0,0001 eklersen sonuç yine 1,0'a yuvarlanır; bin güncelleme sonra ağırlık hâlâ yerindedir. 32 bitte aynı bin güncelleme onu 1,1'e taşır. Bu yüzden çarpımlar 16 bitlik sayılarla yapılır, küçük güncellemeler 32 bitlik kopyada birikir. 89\. makalede Paulius Micikevicius ve arkadaşlarından aktardığımız karma hassasiyetli eğitim budur.

Oranları biz çıkaralım. 8 milyar parametre 128 GB eder ve 80 GB'lık tek bir karta **sığmaz**. 70 milyar 1.120 GB, 405 milyar 6.480 GB eder; sonuncusu, yalnızca durumu tutmak için en az 81 kart demek. Ters yönden okuyalım: 80 GB'lık bir kartın alabileceği en büyük model 80 ÷ 16 = 5 milyar parametredir, ve bu sayı henüz tek bir ara değer saklanmadan önceki sınırdır.

Modeli yalnız çalıştırırken gradyan da güncelleme de yoktur; parametre başına 2 bayt, yani 128 GB'ın sekizde biri yeter. Üstüne 26\. makaledeki anahtar-değer önbelleği gelir. Uzun konuşmada bu da küçümsenmez: Llama 3'ün 8 milyarlık modelinin ölçüleriyle 128.000 token'lık tek bir konuşmanın önbelleği yaklaşık 17 GB, ağırlıklar kadardır (hesap bizim).

16 bayt belli bir düzenin sayısıdır: bütün ağırlıklar eğitiliyor, eniyileyici AdamW, çarpımlar 16 bitte, güncellemeler 32 bitte. Başka bir eniyileyicide ilk üç kalem, yani 2 + 2 + 4 bayt, yerinde kalır; AdamW'nin 8 baytlık geçmişinin yerine onunki gelir. Ağırlıkları dondurup yanlarına küçük matrisler eklersen, 19\. makaledeki LoRA gibi, donmuş ağırlık 2 baytta kalır; 16 baytın tamamını yalnız o küçük matrisler için ödersin.

## Aktivasyonlar: defterin görünmeyen yarısı

128 GB'ın içinde henüz tek bir örnek yok. Örnekler gelince ikinci kalem açılır: ileri geçişte üretilip geri geçişe kadar bekletilen ara değerler. Tuttukları yere aktivasyon belleği (activation memory) deniyor.

Neden bekletildiklerini tek bir çarpım gösterir. Çıktı w·x olsun. Geri geçiş bu çıktının gradyanını getirir; w'nin gradyanı, gelen sayı çarpı x'tir. Gelen sayı 0,5 ve x 3 ise w'nin payı 1,5 olur; x'i sildiysen w'yi ne kadar düzelteceğini bulamazsın. Toplamada durum başka: a + b'nin türevi 1'dir, gelen sayı iki yana olduğu gibi geçer ve a ile b'nin kaç olduğu gerekmez. Yani çarpımlar girdilerini saklatır, toplamalar hiçbir şey saklatmaz.

Bir katmandan geçen ara değerlerin boyu, dizi uzunluğu *s*, vektör boyu *h* ve kartta aynı anda işlenen dizi sayısı *b* olmak üzere `s·b·h` sayıdır ve 16 bitte `2·s·b·h` bayt tutar. Buradaki *b* bütün yığın değil. 8\. makaledeki 16 milyon token'lık yığın gibi büyük yığınlar **mikro yığınlara** (micro-batch) bölünür; her birinin gradyanı bir öncekilere eklenir, ağırlıklar yığının sonunda bir kez güncellenir. Kartta aynı anda yalnız bir mikro yığının ara değerleri durur. En küçüğü tek dizidir: *b* = 1.

Vijay Korthikanti ve arkadaşları saklananları kalem kalem sayıp tek bir formülde topluyor: *a* baş sayısı olmak üzere bir Transformer katmanının aktivasyonları `s·b·h·(34 + 5as/h)` bayt tutar. 34, `s·b·h` boyundaki sıradan kopyaların toplamı. Dikkat bloğu 11 getiriyor: sorgu, anahtar ve değer çarpımlarının ortak girdisi 2, sorgu ile anahtarın kendileri 4, değerler 2, çıkış izdüşümünün girdisi 2, seyreltme maskesi 1. Seyreltme (dropout), eğitimde ara değerlerin rastgele bir kısmını sıfırlar; maske hangilerinin sıfırlandığını tutar. İleri beslemeli blok 19 getiriyor: ilk çarpımın girdisi 2, dört kat genişleyen ara katmanda etkinleştirmenin (3\. makaledeki aktivasyon fonksiyonu) girdisi ile ikinci çarpımın girdisi 8'er, seyreltme maskesi 1. İki katman normalleştirmesinin girdileri de 4. Maskeler eleman başına bir bayt tuttuğu için 1'le, öbürleri 16 bit oldukları için 2'yle sayılıyor.

`5as/h` dikkat skorlarının payı. Her baş, `s × s` boyundaki tabloyu üç kez saklatır: softmax'tan çıkan skorlar 2 bayt, seyreltme maskesi 1, seyreltilmiş skorlar 2. Dizi iki katına çıkınca bu tablo dört katına çıkar, öteki kalemler iki katına.

GPT-3'ün ölçülerini koyalım: *a* = 96, *s* = 2.048, *h* = 12.288 ve `5as/h` = 80. Katsayı 114 olur ve yüzde 70'i skorlardan gelir. Kalanını biz hesaplayalım: tek dizilik mikro yığında katman başına 2.048 × 1 × 12.288 × 114 = 2,87 GB, doksan altı katman için **275 GB**. Bu, skor tablosunu kart belleğine yazan dikkatin sayısı. FlashAttention o tabloyu hiç yazmaz, geri geçişte gereken parçaları çip içinde yeniden hesaplar. Böylece 80'lik terim silinir, 34 kalır: 82 GB.

Baştaki örneğe dönelim. Modele Llama 3'ün 8 milyarlık sürümünün ölçülerini verelim: vektör boyu 4.096, 32 katman. Dizi 8.192 token, mikro yığın tek dizi, skorlar saklanmıyor: 8.192 × 4.096 × 34 × 32 = 36,5 GB. (Bu modelin ara katmanı dört kattan biraz az genişlediği için sayı yaklaşıktır.) Eğitim durumuyla birlikte 128 + 36,5 = **164,5 GB**, yani 80 GB'lık kartın iki katı. Şekil 1'de kart, ara değerlere sıra gelmeden, dördüncü kalemin ortasında doluyor.

![Aynı ölçekte iki yatay çubuk ve 80 GB'ı gösteren dikey kesikli çizgi; üstünde "kart burada dolar" yazıyor. Çalıştırmak çubuğu 16 GB'lık ağırlık parçası, yanında "ve önbellek" yazılı; çizginin çok solunda bitiyor. Eğitmek çubuğu 164,5 GB ve çizginin iki katına uzanıyor. Altı parçası sırayla: 16 bitlik ağırlık 16 GB, 16 bitlik gradyan 16 GB, 32 bitlik ağırlık kopyası 32 GB, gradyan ortalaması 32 GB, gradyan karesinin ortalaması 32 GB, ara değerler 36,5 GB. Alttaki liste ilk beşinin parametre başına 2, 2, 4, 4 ve 4 bayt, toplam 16 bayt ve 128 GB ettiğini, ara değerlerin 8.192 token'lık tek diziye ait olduğunu yazıyor.](assets/egitim-bellek-defteri.svg "Şekil 1 — 16 GB'lık model eğitilirken 164,5 GB ister")

İki kalem farklı büyür. Ağırlık sayısı vektör boyunun karesiyle, ara değerler kendisiyle orantılıdır: GPT-2'den GPT-3'e geçerken parametre 117 kat, token başına saklanan ara değer 15 kat artar (hesap bizim). Buna karşılık ara değerler mikro yığın ve diziyle de büyür, eğitim durumu ise kaç token işlediğine bakmaz. Model büyüdükçe asıl sorun bu yüzden eğitim durumu olur; mikro yığını küçültmek onu bir bayt bile azaltmaz.

## Belleği zamanla satın almak

Mikro yığını tek diziye indirdin ve ara değerler yine fazla geldi. Geriye bir takas kalıyor: onları saklamak yerine geri geçişte **yeniden hesaplamak**. Her katmanın yalnız girdisi saklanır, içindeki ara değerler atılır. Geri geçiş o katmana gelince katman bir kez daha ileri koşturulur, ara değerler yeniden üretilir, kullanılır ve yine atılır. GPT-3'ün ölçüleriyle katsayı 114'ten 2'ye iner: 275 GB yerine 4,8 GB, bir de o anda açık olan tek katmanın 2,9 GB'ı.

Adlandırmada bir tuzak var: alan yazını buna çoğu zaman "activation checkpointing" diyor, ama bu 8\. makaledeki kontrol noktasıyla aynı şey değildir. Orada koşuyu kaldığı yerden sürdürmek için diske yazılan bir kopya vardı; burada bellekte tutulmayıp yeniden üretilen ara değerler var. Biz ikincisine **aktivasyonları yeniden hesaplama** diyoruz.

Bedeli, adıma eklenen bir ileri geçiştir. Geri geçiş ileri geçişin iki katı sürseydi adım 1 + 2 = 3 birim olur, eklenen bir birim yüzde 33 ederdi. Korthikanti ve arkadaşları 22 milyar parametreli bir modelin tek katmanında ölçmüş: taban durumda ileri geçiş 7,7 ms, geri geçiş 11,9 ms, toplam 19,6 ms. Her şey yeniden hesaplandığında geri geçiş 19,5 ms'ye, toplam 27,2 ms'ye çıkıyor. Eklenen 7,6 ms, neredeyse tam bir ileri geçiş. Yine de kaynağın verdiği oran yüzde 39, çünkü bu düzenekte geri geçiş iki değil 1,55 kat sürüyor ve aynı ek iş daha kısa bir adıma bölünüyor. 8\. makaledeki "iki katı" kuralı işlem sayar; süre düzenekten düzeneğe oynar.

Her şeyi atmak gerekmez. Bir ara değerin iki ayrı bedeli var: bellekte tuttuğu yer ve onu yeniden üretmenin işi. **Seçici yeniden hesaplama**, çok yer tutup ucuza üretilenleri atar, gerisini saklar. GPT-3'te dikkat skorları bu tarife uyuyor: belleğin yüzde 70'ini tutuyorlar, yeniden üretilmeleri ise ileri geçişin işleminin yüzde 2,7'si. Yalnız onlar atıldığında 275 GB 82'ye iner. Aynı 22 milyarlık katmanda toplam süre de 20,9 ms'de, yani yüzde 7 fazlada kalır. FlashAttention'ın skorları saklamaması da bu fikrin bir örneği. Hangi ara değerin atılacağını yazarlar elle arayarak bulmuş; mimari değişince seçim de değişebilir.

Bu takas yalnız ara değerlere işler. 8 milyarlık modelimizde her katman yeniden hesaplansa 36,5 GB yaklaşık 3 GB'a iner, eğitim durumunun 128 GB'ı olduğu gibi durur.

## Aynı çip, sırt noktasının iki yanı

Şimdi zamana geçelim. Samuel Williams ve arkadaşlarının 89\. makalede kurduğumuz çatı çizgisi, bir işin neyi beklediğini iki sayıyı karşılaştırarak söylüyordu. İşlem yoğunluğu, taşınan bayt başına yapılan işlem; sırt noktası ise çipin aynı sürede yapabildiği işlemin taşıyabildiği bayta oranı. Yoğunluk sırt noktasının altındaysa çip veri bekler, üstündeyse hesap yapar.

Üreticinin veri sayfasına göre A100'ün 16 bitlik tepe hızı saniyede 312 trilyon işlem. Merdivendeki 1,5 TB/s ile sırt noktası 312 ÷ 1,5 = 208 işlem/bayt çıkar. Bu, 40 GB'lık kartın sayısı. Sırt noktası çipten çipe değişir: aynı kartın 80 GB'lık sürümünde bant 2 TB/s'yi geçtiği için 153'e iner.

Önce yalnız ağırlıkları sayalım. 26\. makaledeki adım adım üretimde ağırlıklar bir kez okunur ve yığındaki her istek için birer token üretilir. 2 baytlık bir ağırlık her token için bir çarpma ve bir toplama görür, dolayısıyla bayt başına işlem yığın büyüklüğüne eşittir. Eğitimde de ağırlıklar bir kez okunur, ama o okumayla mikro yığındaki **bütün** token'lar işlenir. 2.048 token'lık tek bir dizi bile aynı okumaya 2.048 token'lık iş yükler.

Yoğunluk yine de token sayısıyla sınırsız artmaz, çünkü token'ların kendisi de taşınır: her çarpımın girdisi kart belleğinden okunur, çıktısı oraya yazılır. *h* × *h* boyunda bir ağırlık matrisiyle *N* token'ı çarpmak `2N·h²` işlemdir. Taşınan bayt ağırlık için `2h²`, girdi için `2N·h`, çıktı için `2N·h` olur. Bölünce `N·h ÷ (h + 2N)` kalır. *N* küçükken ağırlık baskındır ve yoğunluk *N* kadardır; *N* büyüdükçe token'ların kendi trafiği baskın gelir ve yoğunluk `h ÷ 2` dolayında durur. *h* = 4.096 için, her baytın bir kez taşındığını varsayan kendi hesabımız:

| Rejim | Ağırlık bir kez okununca işlenen token | İşlem yoğunluğu | Sırt noktasına göre |
|---|---|---|---|
| Adım adım üretim, yığın 1 | 1 | 1 | 208 kat solunda |
| Adım adım üretim, yığın 32 | 32 | 31,5 | 6,6 kat solunda |
| Adım adım üretim, yığın 256 | 256 | 228 | 1,1 kat sağında |
| Eğitim adımı, mikro yığın 1 × dizi 2.048 | 2.048 | 1.024 | 4,9 kat sağında |
| Eğitim adımı, mikro yığın 4 × dizi 8.192 | 32.768 | 1.928 | 9,3 kat sağında |

![İki ekseni logaritmik bir çatı çizgisi grafiği. Yatay eksen işlem yoğunluğu, işlem/bayt; dikey eksen çıkılabilecek en yüksek hız, saniyede trilyon işlem. Çizgi solda eğik yükseliyor, 208'deki sırt noktasında düz tavana dönüyor. Eğik kolun yanında "çip veri bekler", tavanın altında "çip hesap yapar, en çok 312" yazıyor. Noktaların yanındaki sayı, ağırlık bir kez okununca işlenen token'ı veriyor. Üretim 1 ve üretim 32 eğik kolda; üretim 256 sırtın hemen sağında, tavanda. Eğitim 2.048 ve eğitim 32.768 tavanda, daha sağda ve birbirine yakın. Altta hesabın yalnız ağırlıkla yapılan çarpımlar için ve 4.096'lık vektör boyuyla yapıldığı yazılı.](assets/sirt-noktasinin-iki-yani.svg "Şekil 2 — Aynı çip, iki rejim: eğik kolda bant, düz tavanda hesap")

Şekil 2'de soldaki eğik kolda bir noktanın hızını bant genişliği belirler: yoğunluk iki katına çıkarsa hız da iki katına çıkar. Sırt noktasından sonra tavan düzdür; yoğunluğu artırmak artık hız kazandırmaz. Üretim noktaları eğik kolda ya da sırtın hemen yanında, eğitim noktaları tavanda duruyor: **aynı çip, aynı ağırlıklar, iki ayrı rejim.** 28\. makaledeki yığınlama, üretimi sağa itmek için aynı okumaya daha çok istek yüklüyordu. Eğitimde bunu dizi uzunluğu kendiliğinden yapar. Geri geçişte de aynı türden çarpımlar vardır; işlem ile bayt birlikte arttığı için oran aynı mertebede kalır.

Tablonun üretim satırları konuşmaların önbelleğini saymıyor. Konuşma başına 1.000 token birikmişse 256 istek her adımda 34 GB önbellek okutur, ağırlıkların iki katı. Yoğunluk 228'den 80 dolayına iner. Bu yük ancak 80 GB'lık karta sığar ve nokta onun 153'lük sırtının da solunda kalır.

Eğitim tarafında da sonuç yalnız ağırlıkla yapılan çarpımlar içindir. Dikkat skorları, sorgularla anahtarların çarpımıdır; ortada binlerce token'ın paylaştığı bir ağırlık yoktur. Skor tablosu kart belleğine yazılıyorsa işlem de yazılan bayt da dizi uzunluğunun karesiyle büyür, dizi uzadıkça oran düzelmez. GPT-3'ün 128'lik baş boyunda yoğunluk 2.048 token'da 114'tür ve 128'i hiç geçemez: sırtın solu. Tablo hiç yazılmazsa aynı çarpım 1.024'e çıkar ve sağa geçer. FlashAttention, 89\. makaledeki ölçümde işlemi yüzde 13 artırdığı hâlde süreyi bu yolla 5,7 kat kısaltıyordu.

## Tepe hız bir sayı, ulaşılan hız başka

Sırt noktasının sağında olmak, belleğin tepe hıza engel olmadığını söyler; çipin o hıza çıktığını söylemez. Aakanksha Chowdhery ve arkadaşlarının PaLM çalışması farkı tek sayıyla ölçüyor: **model FLOP kullanım oranı** (model FLOPs utilization, MFU), gözlenen iş hacminin sistemin teorik tepe hızındaki iş hacmine oranı. Tanımın inceliği şu: pay, modelin gerçekten ihtiyaç duyduğu işlemleri sayar; yeniden hesaplamanın getirdiği fazladan işlemleri saymaz. Aynı çalışma 2022'de dönemin büyük koşularını yan yana koymuştu:

| Model | Donanım | Kullanım oranı |
|---|---|---|
| GPT-3 175B | V100 | %21,3 |
| Gopher 280B | 4.096 TPU v3 | %32,5 |
| Megatron-Turing NLG 530B | 2.240 A100 | %30,2 |
| PaLM 540B | 6.144 TPU v4 | %46,2 |

Dört koşu da tepe hızın yarısının altında. Sonraki çalışmalar daha geniş bir aralık bildirdi. Korthikanti ve arkadaşları 2.240 A100'de yüzde 54,2'ye, FlashAttention-2 çalışması en çok 2,7 milyar parametreli küçük modellerde yüzde 72'ye çıktı; Llama 3'ün 405 milyarlık modeli 8 bin ile 16 bin kart arasında yüzde 38 ile 43'te kaldı.

İki oranı karşılaştırmadan önce neyin sayıldığına bakmak gerekir. PaLM'da yeniden hesaplanan işlemler de sayılırsa oran yüzde 46,2'den 57,8'e çıkar. 89\. makalede andığımız 3.072 kartlık Megatron-LM koşusunun yüzde 52'si de böyle bir sayıdır: Deepak Narayanan ve arkadaşları kart başına saniyede 163 trilyon işlem ölçerken yeniden hesaplananı da katmıştı. Yeniden hesaplamalı bir adım dört birim iş yapar: ileri geçiş bir, geri geçiş iki, yeniden hesaplama bir. Modelin istediği bunların üçüdür. Yalnız onlar sayılırsa oran yüzde 39'a iner (hesap bizim), PaLM'ın 46,2'siyle karşılaştırılacak sayı da odur.

Kaybın nereden geldiğini 8 milyarlık modelde arayalım; bunun için karta sığdığını varsayıp yalnız süreye bakalım. Mikro yığın 4 ve dizi 8.192 ile bir adım 32.768 token işler; 8\. makalenin kaba kuralıyla 6 × 8×10⁹ × 32.768 = 1,57×10¹⁵ işlem eder. A100'ün tepe hızında bu 5,04 saniye sürerdi; yüzde 40 kullanım oranında 12,6 saniye. Aradaki 7,6 saniyenin sorumlusu ağırlıkları okumak değil: 16 GB kart belleğinden 10,7 milisaniyede gelir, onunla yapılan tek bir ileri geçiş ise tepe hızda bile 1,68 saniye tutar.

Kayıp iki başka yerden gelir. İş birden çok karta bölündüğünde kartlar birbirinin sonucunu bekler. Kartın içinde de büyük çarpımların arasında normalleştirme, toplama, seyreltme gibi küçük işlemler vardır. Bunlar taşıdıkları her bayta en çok bir iki işlem düşürür, yani çatı çizgisinin en solundadırlar ve sürelerini bellek belirler. Andrei Ivanov ve arkadaşlarının BERT eğitiminde yaptığı ölçümde toplam işlemin yalnızca yüzde 0,2'siydiler, ama sürenin yüzde 39'unu alıyorlardı. Büyük çarpımları sırt noktasının sağında olan bir adım bu yüzden bant genişliğine de zaman kaybeder.

> **Kendini yokla:** Aynı modeli, aynı sayıda token'la, aynı kartlarda eğitiyorsun. Kullanım oranını yüzde 20'den 40'a çıkardın. Koşu yarı sürede mi biter?

Evet. Pay yalnız modelin istediği işlemi sayar; o iş aynı kaldığı ve saniyede iki katı yapıldığı için süre yarıya iner. Yeniden hesaplamayı azaltmak da oranı böyle yükseltir. Modeli değiştirirsen bağ kopar: aynı kaliteyi daha az işlemle veren bir mimarinin oranı düşebilir ve koşu yine de kısalabilir. Oran, kartların ne kadar iyi kullanıldığını ölçer; yaptıkları işin gerekli olup olmadığını ölçmez.

## Bir eğitim adımını okumanın disiplini

Baştaki soruyu iki deneme cevaplar.

**Kart belleği yetmiyorsa** mikro yığını yarıya indir. Sığarsa yeri dolduran ara değerlerdi ve yeniden hesaplama da işe yarar. Tek diziye indiğin ve ara değerleri attığın hâlde sığmıyorsa sorumlu eğitim durumudur; bunu denemeden de görebilirsin, parametre sayısını 16 baytla çarpıp kartın belleğiyle karşılaştırmak yeter. 8 milyarlık modelimiz bu durumda: 128'e karşı 80.

**Sığıyor ama yavaşsa** adımdaki token'ı yarıya indir ve süreye bak. Süre pek değişmiyorsa çip, token sayısına bağlı olmayan bir şeyi bekliyordu: ağırlıkların okunmasını ya da öteki kartlardan gelecek gradyanları. Süre de yarıya iniyorsa zaman token'larla birlikte büyüyen işlere gidiyordur ve onları kullanım oranı ayırır. Oran yüksekse çip gerçekten modelin çarpımlarını yapıyordur; hızlanmak için daha az işlem ya da daha çok kart gerekir. Düşükse araya belleği bekleyen küçük işlemler, yeniden hesaplama ya da kartlar arasında taşınan ara değerler girmiştir.

### Sırada ne var

Örnek modelimizin bir adımı 164,5 GB istiyor, kart 80 GB. Bütün ağırlıkları bu düzende eğiteceksen işi birden çok karta bölmen gerekir ve bölünebilecek birkaç şey var: örnekler, ağırlık matrisleri, katmanlar, dizinin kendisi. Bir sonraki makalenin sorusu, her birinin neyi küçülttüğü ve karşılığında kartları ne kadar konuşturduğu.

## Kaynakça

- Dao, T., Fu, D. Y., Ermon, S., Rudra, A. & Ré, C. (2022). *FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness*. NeurIPS 2022. [Bağlantı](https://papers.nips.cc/paper_files/paper/2022/hash/67d57c32e20fd0a7a302cb81d36e40d5-Abstract-Conference.html)
- Rajbhandari, S., Rasley, J., Ruwase, O. & He, Y. (2020). *ZeRO: Memory Optimizations Toward Training Trillion Parameter Models*. SC 2020. [Bağlantı](https://doi.org/10.1109/SC41405.2020.00024)
- Micikevicius, P., Narang, S., Alben, J., Diamos, G., Elsen, E., Garcia, D., Ginsburg, B., Houston, M., Kuchaiev, O., Venkatesh, G. & Wu, H. (2018). *Mixed Precision Training*. ICLR 2018. [Bağlantı](https://arxiv.org/abs/1710.03740)
- Grattafiori, A. ve ark. (2024). *The Llama 3 Herd of Models*. Meta AI teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2407.21783)
- Korthikanti, V. A., Casper, J., Lym, S., McAfee, L., Andersch, M., Shoeybi, M. & Catanzaro, B. (2023). *Reducing Activation Recomputation in Large Transformer Models*. MLSys 2023. [Bağlantı](https://proceedings.mlsys.org/paper_files/paper/2023/hash/80083951326cf5b35e5100260d64ed81-Abstract-mlsys2023.html)
- Williams, S., Waterman, A. & Patterson, D. (2009). *Roofline: An Insightful Visual Performance Model for Multicore Architectures*. Communications of the ACM 52(4), s. 65–76. [Bağlantı](https://doi.org/10.1145/1498765.1498785)
- NVIDIA. *A100 Tensor Core GPU*. Veri sayfası, üreticinin kendi sayıları. Erişim: Aralık 2026. [Bağlantı](https://www.nvidia.com/content/dam/en-zz/Solutions/Data-Center/a100/pdf/nvidia-a100-datasheet-us-nvidia-1758950-r4-web.pdf)
- Chowdhery, A., Narang, S., Devlin, J. ve ark. (2023). *PaLM: Scaling Language Modeling with Pathways*. Journal of Machine Learning Research, 24(240), 1–113. [Bağlantı](https://www.jmlr.org/papers/v24/22-1144.html)
- Dao, T. (2024). *FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/98ed250b203d1ac6b24bbcf263e3d4a7-Abstract-Conference.html)
- Narayanan, D., Shoeybi, M., Casper, J., LeGresley, P., Patwary, M., Korthikanti, V., Vainbrand, D., Kashinkunti, P., Bernauer, J., Catanzaro, B., Phanishayee, A. & Zaharia, M. (2021). *Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM*. SC 2021. [Bağlantı](https://doi.org/10.1145/3458817.3476209)
- Ivanov, A., Dryden, N., Ben-Nun, T., Li, S. & Hoefler, T. (2021). *Data Movement Is All You Need: A Case Study on Optimizing Transformers*. MLSys 2021. [Bağlantı](https://arxiv.org/abs/2007.00072)
