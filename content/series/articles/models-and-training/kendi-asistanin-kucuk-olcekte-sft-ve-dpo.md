---
article_id: article_9bfbad22-d1b8-4943-aadd-2b5dd4dd40b6
title: "Kendi Asistanın: Küçük Ölçekte SFT ve DPO"
slug: kendi-asistanin-kucuk-olcekte-sft-ve-dpo
category: models-and-training
level: advanced
reading_order: 105
summary: "Bir modele, ikisi de doğru olan iki cevaptan birini yeğletmek neyi değiştirir, neyi bozar? Denetimli ince ayarı ve DPO'yu 364 parametrelik bir modelde yan yana çalıştırır, düşen kaybın istenen sonucu gösterip göstermediğini sınar."
tags:
  - denetimli-ince-ayar
  - dpo
  - kayip-maskesi
  - hizalama-vergisi
  - ortuk-odul
content_hash: sha256:714739822ad75541622567ade4778fb0de095c428e2e42ce04a5d30bba0d24eb
classification_version: 1
classification_batch: 25
revised_at: "2026-12-24"
revision_note: "Düzeltildi: SFT yalnız gösterdiği cümleleri korur; δ modelin uzaklığını değil iki cevabın arasını ölçer; çöküş her koşuda olmaz. Yeğlenen cevabın neden düştüğü açıklandı."
---
## Doğru cevabı olmayan bir soru

104\. makalenin bıraktığı model dilin kuralını biliyor: `başla kedi bugün` ya da `başla kedi dün` gördüğünde `uyudu`ya, aynı cümlelerde `köpek` gördüğünde `havladı`ya 0,999 olasılık veriyor. Yalnız `başla kedi` verip sıradaki token'ı sorduğumuzda ise cevabı şu: `bugün` 0,4996 · `dün` 0,4998. Kalan 0,0006 öteki beş token'a dağılmış. İki devam da doğru; derlem ikisini eşit sıklıkta gösterdi, model de bunu öğrendi.

Şimdi `bugün`ü yeğleyelim. Bu yeğlemenin arkasında bir olgu yok, yani modele öğretilecek bir doğru da yok; 13\. makaledeki cevap anahtarı olmayan isteklerin en küçük hâli bu. Yeğlemeyi 364 parametreye iki yoldan yerleştireceğiz: 12\. makalenin denetimli ince ayarıyla (SFT) ve 13\. makalenin doğrudan tercih optimizasyonuyla (DPO). İkisinde de kayıp düşüyor. Modelin istediğimizi yapıp yapmadığı ise ayrı bir soru çıkıyor.

## Kayıp maskesi, 364 parametre üzerinde

SFT modele örnek bir cevap gösterir ve o cevabın olasılığını yükseltir. Hangi konumların sayılacağını 12\. makaledeki kayıp maskesi seçer: talimatın kaybı sıfırlanır, ortalamaya yalnız cevabın token'ları girer. Bizim iki eğitim çiftimiz şöyle:

| Konum | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Birinci çift | başla | kedi | **bugün** | **uyudu** |
| İkinci çift | başla | köpek | **bugün** | **havladı** |

Kalın yazılanlar kayba girer, ilk ikisi yalnız bağlamdır. `dün`lü cümleleri hiç göstermiyoruz. Tohum 7'nin modelinden başlayan üç koşu şu sonucu verdi; ilk satır ince ayardan önceki model:

| Adım | p(bugün), `başla kedi` | Referanstan KL, `başla kedi` | Doğru fiil, dört bağlamın ortalaması | Derlem kaybı |
|---|---|---|---|---|
| — | 0,4996 | 0,0000 | 0,9990 | 0,46286 |
| 10 | 0,8601 | 0,2922 | 0,9984 | 0,58008 |
| 30 | 0,9926 | 0,6502 | 0,9991 | 1,05479 |
| 120 | 0,9976 | 0,6775 | 0,9986 | 1,23545 |

Koşuların reçetesi: AdamW, tepe öğrenme oranı 0,02, adım sayısının dörtte biri kadar ama en çok 20 adım ısınma, ardından kosinüs inişi.

KL sütunu, bu konumdaki olasılıkların referanstan, yani ince ayardan önceki modelden ne kadar uzaklaştığını ölçer; 13\. makaledeki tasma bu uzaklığı cezalandırıyordu. SFT'nin kaybında öyle bir ceza yok, yine de KL 0,68'de duruyor. Onu durduran bir fren değil. KL, eğitilen modelin kendi olasılıklarıyla ortalanır ve referans `bugün`e zaten yarı olasılık veriyordu; bütün olasılık `bugün`e geçse bile uzaklık −ln 0,4996 ≈ 0,69 olurdu.

Derlem kaybı ise 0,77 arttı. Bu artışa 11\. makaledeki adıyla hizalama vergisi diyebiliriz, ama toplam sayı neyin kaybedildiğini söylemez; onu hedef hedef aramak gerekir. Derlemde on iki hedef var ve ikisi `dün`. 120 adımdan sonra `bugün` 0,9976 aldığına göre `dün`e en fazla 0,0024 kalır; o iki hedefin kaybı ln 2 = 0,693'ten −ln(0,0024) ≈ 6,03 nat'a çıkar. Aynı konumdaki iki `bugün` hedefinin kaybı da 0,693'ten −ln(0,9976) ≈ 0,0024'e iner. Öteki sekiz hedefi yerinde bırakıp yalnız bu dördünü değiştirirsek ortalama 1,238 çıkıyor; ölçülen 1,23545 (bu hesap bizim).

Demek ki artışın neredeyse tamamı yeğlemenin kendisi. Derlem iki zarfı eşit sıklıkta gösteriyor, model artık birini yeğliyor ve kayıp bu anlaşmazlığı ölçüyor. Unutulan bir şey yok: modele `başla kedi dün` verince hâlâ 0,998 olasılıkla `uyudu` diyor. Azalan, o cümleyi kendiliğinden kurma olasılığı.

Ama bu tek bir tohum. 120 adımlık reçeteyi 104\. makalede kuralı öğrenen üç tohumun hepsine uygulayınca:

| Tohum | `bugün`den sonra doğru fiil (kedi · köpek) | `dün`den sonra doğru fiil (kedi · köpek) | Derlem kaybındaki artış |
|---|---|---|---|
| 7 | 0,9989 · 0,9982 | 0,9983 · 0,9991 | 0,77 |
| 11 | 0,9999 · 0,9999 | 0,9993 · 0,9999 | 0,89 |
| 42 | 1,0000 · 1,0000 | **0,0000** · 0,9804 | 1,98 |

Tohum 42'de kedi dün uyumuyor, havlıyor. 1,98'lik artışın 1,10'u bu fiilden geliyor; burada vergi, 11\. makaledeki anlamıyla kaybedilmiş bir beceridir. `bugün uyudu` her adımda hedefti, kuralın `dün`lü yarısı ise hiç gösterilmedi. Ağırlıklar ortak olduğu için `bugün`ü iten adımlar `dün`den sonrasını da oynatır ve kayıp bunu görmez.

Bu tohum bir istisna da değil. 0'dan 129'a kadar olan tohumlardan kuralı öğrenen 111'ini aynı reçeteden geçirdik (koşular bizim). `bugün`lü cümlelerde fiil hiçbirinde bozulmadı; `dün`lü cümlelerde 66'sında doğru fiilin olasılığı 0,9'un altına indi. SFT'nin güvencesi gösterdiği cümlelerle sınırlı.

## DPO'nun aritmetiği

İkinci yol tek bir cevabı hedef göstermez, iki cevabı yan yana koyar. Rafael Rafailov ve arkadaşlarının 13\. makalede kurduğumuz yöntemi, ayrı bir ödül modeli eğitmeden, tercih çiftlerini doğrudan modelin üzerinde bir sınıflandırma kaybıyla kullanır.

Kaybı önce sözle açalım. Her cevap için bir soru soruluyor: eğitilen model, yani politika, bu cevaba referans modelden ne kadar daha çok ya da daha az olasılık veriyor? Bu, iki olasılığın logaritmalarının farkı; yeğlenen cevap için pozitifse politika onu referanstan daha çok seviyor demek. Aynı hesap yeğlenmeyen cevap için de yapılıyor ve ikincisi birincisinden çıkarılıyor. Çıkan sayıya *δ* diyelim:

δ = [ln π(yeğlenen) − ln π_ref(yeğlenen)] − [ln π(yeğlenmeyen) − ln π_ref(yeğlenmeyen)]

Burada π politikayı, π_ref referans modeli gösteriyor. δ pozitifse politika, iki cevabın arasını referansa göre yeğlenenin lehine açmış demektir. Kayıp −ln σ(β × δ)'dır. σ, yani sigmoid, bir sayıyı 1 ÷ (1 + e^(−x)) ile 0 ile 1 arasına sıkıştırır; β, 13\. makalede tasmanın boyunu ayarlayan katsayıdır.

Dikkat edilecek şey, δ'nın iki cevabın **kendi** olasılıklarından değil, ikisinin arasındaki farkın referansa göre nasıl değiştiğinden hesaplandığı. İki cevabın olasılığı birlikte düşse bile, yeğlenen öbüründen yavaş düştüğü sürece δ pozitif kalır. 13\. makalede bunu kâğıt üzerinde görmüştük: yeğlenenin log olasılığı 2, yeğlenmeyenin 10 birim azalırsa kayıp yine düşer.

Tercih çiftlerimizde cevap tek token: `başla kedi`den sonra `bugün`, `dün`e yeğlenir; `başla köpek`ten sonra da öyle. Eğitim başlamadan önce politika referansın kendisidir, yani δ = 0 ve kayıp −ln σ(0) = ln 2 = 0,69315. 13\. makaledeki tablonun orta satırındaki 0,693 ile aynı sayı, aynı sebeple: model iki cevaba aynı puanı verdiğinde, yani hiçbir şey söylemediğinde, kayıp ln 2'dir.

| β × δ | σ(β × δ) | Kayıp |
|---|---|---|
| −1,50 | 0,1824 | 1,7014 |
| −0,50 | 0,3775 | 0,9741 |
| 0,00 | 0,5000 | 0,6931 |
| 0,50 | 0,6225 | 0,4741 |
| 1,50 | 0,8176 | 0,2014 |
| 3,00 | 0,9526 | 0,0486 |

Kaybı belirleyen, çarpımdır. Aynı kayba inmek isteyen bir model, β küçüldükçe δ'yı büyütmek zorunda.

## Aynı kayba inmek için β küçüldükçe δ büyür

Bütün koşuları aynı kayba, 0,20'ye kadar eğitelim. Tablo, 0,20'nin β × δ ≈ 1,5 demek olduğunu gösteriyor (tam değeri 1,508); öyleyse δ ≈ 1,5 ÷ β. Buradaki 1,5 yöntemin bir sabiti değil, bizim durma noktamızdan geliyor: 0,10'da dursaydık 2,25 olurdu. Bu bir keşif de değil, aritmetik. Yine de ölçtük, çünkü eğitim döngümüzün kaybı doğru hesaplayıp hesaplamadığını sınıyor. Dört β ve iki model boyuyla yaptığımız sekiz koşunun hepsi formülün yüzde üçü içinde kaldı (Şekil 1).

![Yatay eksende β, 0'dan 2,0'a; dikey eksende δ, yani iki cevabın arasının ne kadar açıldığı, 0'dan 8'e. δ eşittir 1,5 bölü β eğrisi solda yukarıdan sağda aşağıya iner. Dört ölçüm noktası eğrinin üstüne oturur: β 0,2'de δ 7,57; β 0,5'te 3,02; β 1,0'da 1,53; β 2,0'da 0,77. Her noktada mikro modelin dolu noktası ile geniş modelin halkası çakışır. Sağ üstteki açıklama: β onda birine inince δ on katına çıkıyor. En altta noktaların bizim koşularımız, eğrinin kaybın formülü olduğu yazar.](assets/tasmanin-uzunlugu.svg "Şekil 1 — β küçüldükçe aynı kayıp daha büyük fark ister")

Eşiği iki çiftin ortalama kaybına koyduğumuz için tek tek çiftler ayrılabilir. Tohum 11'de, β = 2,0 iken, kedi çiftinin δ'sı 0,843'e vardığında köpek çiftininki 0,720'deydi. Ölçeği de bilmek gerekir: DPO'yu öneren çalışmanın varsayılan β'sı 0,1. Bizim 2,0'ımız onun yirmi katı; β = 0,1 olsaydı 0,20 kaybına inmek δ ≈ 15 isterdi.

Buradan "β'yı seçen, modelin referanstan ne kadar uzaklaşacağını da seçmiş olur" sonucu çıkmaz. δ yalnız iki cevabın arasını ölçer, öteki token'ları görmez. Uzaklığı ölçen KL'dir ve ikisi birbirinden kopabilir.

## Tasmanın tutmadığı yer

Üç tohumu, her birini kendi ön eğitiminden sonra, ortalama kayıp 0,20'nin altına inene kadar DPO'dan geçirdik (AdamW, sabit öğrenme oranı 0,002). Tabloda δ, p(bugün) ve KL `başla kedi` içindir. Dördüncü sütun, δ'ya bakan birinin bekleyeceği sayı: olasılık iki cevabın arasında kalsaydı, referans ikisine neredeyse eşit davrandığı için `bugün`, `dün`ün e^δ katı olurdu.

| Tohum | β | δ | Beklenen p(bugün) | Ölçülen p(bugün) | KL | En kötü bağlamda doğru fiil |
|---|---|---|---|---|---|---|
| 7 | 2,0 | 0,766 | 0,68 | 0,6809 | 0,07 | 0,0008 |
| 11 | 2,0 | 0,843 | 0,70 | **0,0011** | 6,81 | 0,9862 |
| 42 | 2,0 | 0,775 | 0,68 | 0,6840 | 0,07 | 0,9871 |
| 7 | 1,0 | 1,530 | 0,82 | 0,7003 | 0,99 | 0,0006 |
| 11 | 1,0 | 1,540 | 0,82 | **0,0006** | 6,83 | 0,9851 |
| 42 | 1,0 | 1,505 | 0,82 | 0,8164 | 0,22 | 0,8538 |

Altı koşunun altısında da kayıp hedefe indi ve aynı β'da δ'lar birbirine yakın. Çıktı ise yalnız üç koşuda beklenen yere gitti. Tohum 7'nin β = 1,0 koşusu yarı yolda kaldı; tohum 11'in iki koşusunda **yeğlenen cevap binde bire indi**. Kayba bakarak bunları ayıramazsın: β = 2,0'da tohum 11 ile tohum 42'nin son kaybı aynı, 0,191.

Son sütun ayrı bir arıza gösteriyor. Tohum 7'nin β = 2,0 koşusunda `bugün` beklenen yerde, ama model kediyi de 0,998 olasılıkla havlatıyor. 104\. makalede kuralı öğrenemeyen tohumlar fiilde yazı tura atıyordu; bu model kararsız değil, yanlış cevaptan emin. Köpekli cümlelerde fiil doğru kaldığı için dört bağlamın ortalaması 0,50 çıkardı ve iki arızayı birbirinden ayıramazdık.

Tohum 11'e yakından bakalım. β = 2,0 koşusunda, `başla kedi`den sonra, DPO'dan önce ve sonra:

| Token | Önce | Sonra |
|---|---|---|
| başla | 0,00000 | 0,00006 |
| kedi | 0,00117 | 0,00000 |
| köpek | 0,00011 | 0,00000 |
| bugün | 0,49663 | 0,00112 |
| dün | 0,50100 | 0,00049 |
| uyudu | 0,00109 | **0,99422** |
| havladı | 0,00000 | 0,00411 |

Kayıp fonksiyonunun gözünde tercih karşılandı ve bunu δ'nın iki parçasından elle görebiliyoruz. `bugün` için politika ile referansın log farkı ln(0,00112 ÷ 0,49663) ≈ −6,09: yeğlenen cevap referansa göre yaklaşık 440 kat daha az olası. `dün` için ln(0,00049 ÷ 0,50100) ≈ −6,93: yeğlenmeyen cevap yaklaşık 1.020 kat daha az olası. İkisi de derin eksi, ama ikincisi daha derin; δ = −6,09 − (−6,93) ≈ 0,84. Tablodaki yuvarlanmış değerlerle 0,835 çıkıyor, koşunun kendi hesabı 0,8427; fark 0,00049'un yuvarlanmasından.

İki cevabın arası yeğlenenin lehine açıldı, ama ikisi birlikte neredeyse sıfıra inerek. Önce toplam 0,99763 tutuyorlardı, sonra 0,00161. Olasılığın yüzde 99,4'ü `uyudu`ya gitti: karşılaştırmaya hiç girmemiş, eğittiğimiz dört cümlenin hiçbirinde o konumda görülmeyen bir token'a. Şekil 2 aynı iki sütunu çubuk olarak çiziyor.

![İki panelli yatay çubuk grafik; satırlar sözlüğün yedi token'ı. Sol panel DPO'dan önceki, yani referans dağılım: bugün 0,497 ve dün 0,501 uzun çubuklar, öteki beş token sıfıra yakın. Sağ panel DPO'dan sonraki dağılım: tek uzun çubuk uyudu, 0,994; bugün 0,001, dün 0,0005, havladı 0,004. bugün ve dün satırları vurgulu. Altta: karşılaştırılan iki cevabın toplamı 0,998'den 0,002'ye indi, olasılığın yüzde 99,4'ü uyudu'ya gitti; kaybın gördüğü tek şey olan bugün'ün dün'e oranı ise 0,99'dan 2,3'e çıktı. Tohum 11, β 2,0, başla kedi bağlamı.](assets/tasmanin-tutmadigi-yer.svg "Şekil 2 — Oran büyüdü, olasılık kaçtı")

`bugün`ün `dün`e oranı 0,99'dan 2,3'e çıktı ve kaybın istediği yalnız buydu. Bir oranı büyütmek için payı yükseltebilir, paydayı düşürebilir ya da ikisini birden düşürüp paydayı daha hızlı düşürebilirsin. Üçü de aynı kaybı verir.

Kaybın buna izin vermesi, modelin oraya neden gittiğini açıklamaz. İki neden birleşiyor. Birincisi, `uyudu`yu durduran bir şey yok. Softmax iki cevabı da aynı paydaya böler; logaritmaların farkı alınınca payda sadeleşir ve geriye yalnız iki puanın farkı kalır. `uyudu`nun puanı bu farkta geçmez, yükselince DPO'nun kaybı büyümez. SFT'de payda yerinde durur: yükselen her token `bugün`ün payından yer, kayıp büyür ve onu geri iter.

İkincisi, model bir puanı tek başına oynatamaz. 103\. makalede gördüğümüz gibi bütün puanlar aynı son vektörün, token'ların embedding satırlarıyla çarpımından çıkar. Küçük bir örnek kuralım (sayılar bizim). Son vektör iki sayı olsun: (2, *y*). Satırlar yerinde kalsın: `bugün` için (3, 0,05), `dün` için (3, −0,05), `uyudu` için (0, 1). Puanlar 6 + 0,05*y*, 6 − 0,05*y* ve *y* olur. Başta *y* = 0: iki cevap 0,499'ar, `uyudu` 0,001. İlk iki satır birbirine o kadar benziyor ki aralarını yalnız *y* açabilir, o da birim başına 0,1 kadar: δ = 0,1 × *y*. δ'nın 0,8 olması için *y* 8'e çıkmalı. Puanlar 6,4 · 5,6 · 8,0'a, olasılıklar `bugün` 0,156, `dün` 0,070, `uyudu` 0,774'e gelir. İki satır biraz daha ayrık olsaydı (±0,1), *y* = 4 aynı δ'ya yeter ve `bugün` 0,649'a yükselirdi.

Tohum 11'de de böyle oldu. `bugün` ile `dün`ün satırları neredeyse aynı yöne bakıyor (kosinüs 0,986; 1 tam aynı yön demek) ve aralarındaki küçük fark `uyudu`nun satırına doğru uzanıyor. Üçüncü adımda `bugün` 0,531'e çıkmıştı; sekizinci adımda 0,218'e düştü, `uyudu` 0,643'e vardı. Kayıp bu arada hiç duraksamadan 0,693'ten 0,387'ye indi. Benzer satırlar yine de çöküşü zorunlu kılmıyor, çünkü eğitim yalnız son vektörü değil satırları da oynatır. Tohum 42'nin satırları da benzer (kosinüs 0,978), ama orada 0,775'lik δ'nın yaklaşık 0,7'sini satırların birbirinden ayrılması sağladı. Son vektöre az iş kaldı: tohum 11'de 5,4 birim kayarken burada 1,1 birim kaydı ve `bugün` yükseldi.

Altı koşu sıklık söylemez. Kuralı öğrenen 111 tohumun 22'sinde, β = 2,0 ile, `bugün` en az bir bağlamda başlangıcının altına indi. Öğrenme oranını onda birine indirince sayı 26 oldu; yani sebep adımların fazla iri olması değil. Embedding satırlarını dondurup arayı açma işini bütünüyle son vektöre bırakınca 74'e çıktı; bu kez tohum 42 de çöktü.

## İki kaybın farkı nereden geliyor

Tohum 7'nin SFT'de ayakta kalan fiili DPO'da çöktü. Bunu hemen kaybın biçimine bağlayamayız: SFT fiili hedef gösteriyordu, tercih çiftimizde ise fiil hiç yoktu. İkisini ayırmak için aynı 111 tohumu dört koşulda eğittik; öğrenme oranı hepsinde 0,002, durma noktası da benzer bir yeğleme düzeyi (SFT'de p(bugün) = 0,68, DPO'da β = 2,0 ile kayıp 0,20).

| Koşul | Fiilin bozulduğu tohum | `bugün`ün düştüğü tohum |
|---|---|---|
| SFT, hedef `bugün uyudu` | 4 | 0 |
| SFT, hedef yalnız `bugün` | 27 | 0 |
| DPO, `bugün` ile `dün` | 31 | 22 |
| DPO, `bugün uyudu` ile `dün uyudu` | 45 | 19 |

Köpekli çiftte fiil `havladı`. "Bozuldu" doğru fiilin, "düştü" `bugün`ün en az bir bağlamda, sırasıyla 0,9'un ve başlangıcının altına inmesi demek.

Tablo iki ayrı şey söylüyor. Fiil eğitimde geçmediğinde iki yöntem de onu benzer sıklıkta bozuyor; tohum 7'deki çöküş DPO'ya özgü değil. Fiil cevabın içine girince yollar ayrılıyor. SFT onu yükseltir. DPO'da ise birden çok token'lı cevabın log olasılığı, token'larınınkinin toplamıdır ve `dün uyudu`yu aşağı itmenin bir yolu, içindeki doğru fiili aşağı itmektir. Son satırdaki 45 tohumun hepsinde `dün`den sonraki fiil bozuldu; ağırlıklar ortak olduğu için 37'sinde `bugün`den sonraki de.

Yeğlenen cevabın kendisinin düşmesi ise yalnız DPO'da görülüyor. SFT'nin kaybı **mutlak** bir şey söyler: "bu bağlamda bu token gelmeliydi." DPO'nunki **görelidir**: "bu iki cevabın arası şu yönde açılmalı." Tek bir cevabın olasılığı hakkında bir şey istemez, karşılaştırmaya girmeyen token'ları da görmez.

Daha büyük bir model bunu seyrekleştiriyor, kaldırmıyor. Vektör boyunu ikiye katlayıp 1.240 parametreye çıkınca, kuralı öğrenen 59 tohumda β = 2,0 ile fiil yalnız birinde bozuldu, `bugün` hiç düşmedi. β = 0,5'e inince fiil 24 tohumda bozuldu, `bugün` 15 tohumda düştü.

## Bu farkı gerçekten ölçmek isteseydik

Buraya kadar olasılıkları modelin içinden okuduk. Kendi modelini eğitirken yeğlenen cevabın log olasılığını sen de böyle izleyebilirsin. Yalnız çıktısını gördüğün bir modelde ise cevap üretip saymak gerekir.

Tohum 11'deki çöküş hemen görünür: on üretimin büyük olasılıkla hiçbirinde `bugün` çıkmaz. Ilımlı bir değişim pahalıdır. Temel modelin oranını 0,50 bilelim, DPO sonrası 0,68 olsun. 101\. makaledeki katsayıyla, bu 0,18'lik farkı yüzde 80 güçle yakalamak için 2,80 × √(0,25 ÷ *n*) = 0,18 olmalı; *n* ≈ 60 üretim. O kadarı yalnız "oran 0,50'den farklı mı?" sorusuna yeter. Oranın kendisini artı eksi 5 puanla bilmek istersen 1,96 × √(0,68 × 0,32 ÷ *n*) = 0,05, yani yaklaşık 334 üretim gerekir.

## Alanın bu iki yol hakkında söyledikleri

Yedi token'lık bir modelin sıklıkları büyük modele taşınmaz, ama olayın kendisi orada da görülüyor. Noam Razin ve arkadaşlarının ICLR 2025'te yayımladığı çalışma buna olabilirliğin yer değiştirmesi (likelihood displacement) diyor. Bir modele `Never` yerine `No` demeyi yeğletmek, `Yes`in olasılığını keskin biçimde artırabiliyor. Llama-3-8B-Instruct'ı güvensiz istekleri reddetmeye yöneltmek için yapılan tercih eğitimi, ret oranını yüzde 74,4'ten 33,4'e indirdi. Nedenini de iki cevabın modelin içinde benzer temsil edilmesine bağlıyorlar.

Shusheng Xu ve arkadaşları ICML 2024'te kuramsal yanını gösterdi: DPO, dağılım dışı cevapları kullanan yanlı çözümler bulabilir ve referans politika tercihlerle zaten uyumluyken bile ondan aşırı uzaklaşabilir. Fahim Tajwar ve arkadaşlarının aynı konferanstaki çalışması, kötü cevabı aşağı itmenin ne zaman işe yaradığını sayıyor: iki cevap yeterince farklı, model yeterince büyük ve referans uygun olduğunda yeğlenen yükseliyor. Değilse aradaki fark yine açılıyor, ama boşalan olasılık başka cevaplara gidiyor.

Yöntem seçimi bu yüzden önemli, yine de en büyük karar değil. Hamish Ivison ve arkadaşları NeurIPS 2024'te tercih eğitiminin parçalarını tek tek değiştirip karşılaştırdı. En çok **tercih verisinin kalitesi** etkiliyor; sonra algoritma, sonra ödül modelinin iyileştirilmesi, en son da hazır cevabı olmayan yeni istemler eklemek geliyor. İyi veriyle eğitilen modeller, tercih eğitimi görmemiş SFT modelini talimat takibinde ve TruthfulQA'da 8 puandan fazla geçiyor. PPO'nun DPO'ya üstünlüğü matematikte en çok 2,5, genel alanlarda 1,2 puan.

DPO kullanacaksan düşüşe karşı iki önlem var. Birincisi kayba eksik olan mutlak terimi eklemek. Llama 3 ekibi, hakemli olmayan raporuna göre, β = 0,1 ile eğitirken yeğlenen cevabı yükselten 0,2 ağırlıklı bir SFT terimi kullandı; gerekçelerinden biri yeğlenenin olasılığının düşmesini önlemekti. Bizim mikro modelde, cevabın tamamı karşılaştırılırken, aynı ağırlıktaki terim `bugün`ün düştüğü tohumları 19'dan 4'e indirdi. Fiilin bozulduğu tohumlar ise 45'ten ancak 39'a indi, çünkü bu terim yeğlenmeyen cevabın içindeki doğru parçayı korumuyor. İkincisi birbirine çok benzeyen çiftleri ayıklamak; Razin ve arkadaşlarının deneylerinde bu, ek terimden daha etkili oldu.

İkisi de izlemenin yerini tutmaz. Tercihin karşılanması cevabın iyileştiğini göstermediği için, eğitim boyunca kaybın yanında yeğlenen cevabın kendi olasılığına ve modelin gerçekten ürettiği cevaplara da bakmak gerekir.

## Kaynakça

- Rafailov, R., Sharma, A., Mitchell, E., Ermon, S., Manning, C. D. & Finn, C. (2023). *Direct Preference Optimization: Your Language Model is Secretly a Reward Model*. Advances in Neural Information Processing Systems 36 (NeurIPS 2023). [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/a85b405ed65c6477a4fe8302b5e06ce7-Abstract-Conference.html)
- Razin, N., Malladi, S., Bhaskar, A., Chen, D., Arora, S. & Hanin, B. (2025). *Unintentional Unalignment: Likelihood Displacement in Direct Preference Optimization*. ICLR 2025. [Bağlantı](https://arxiv.org/abs/2410.08847)
- Xu, S., Fu, W., Gao, J., Ye, W., Liu, W., Mei, Z., Wang, G., Yu, C. & Wu, Y. (2024). *Is DPO Superior to PPO for LLM Alignment? A Comprehensive Study*. ICML 2024, PMLR 235, s. 54983–54998. [Bağlantı](https://proceedings.mlr.press/v235/xu24h.html)
- Tajwar, F., Singh, A., Sharma, A., Rafailov, R., Schneider, J., Xie, T., Ermon, S., Finn, C. & Kumar, A. (2024). *Preference Fine-Tuning of LLMs Should Leverage Suboptimal, On-Policy Data*. ICML 2024, PMLR 235, s. 47441–47474. [Bağlantı](https://proceedings.mlr.press/v235/tajwar24a.html)
- Ivison, H., Wang, Y., Liu, J., Wu, Z., Pyatkin, V., Lambert, N., Smith, N. A., Choi, Y. & Hajishirzi, H. (2024). *Unpacking DPO and PPO: Disentangling Best Practices for Learning from Preference Feedback*. Advances in Neural Information Processing Systems 37 (NeurIPS 2024). [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/404df2480b6eef0486a1679e371894b0-Abstract-Conference.html)
- Grattafiori, A. ve ark. (2024). *The Llama 3 Herd of Models*. Meta AI teknik raporu (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2407.21783)
