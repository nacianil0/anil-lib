---
article_id: article_b1edf195-d0fd-42ae-bd96-03fa3d5fbb50
title: "Güvenlik Eğitimi: Reddetme, Sınırlar ve Dengeler"
slug: guvenlik-egitimi-reddetme-sinirlar-ve-dengeler
category: safety-and-evaluation
level: intermediate
reading_order: 62
summary: "Bir modele zararlı isteği geri çevirmek nasıl öğretilir, neden aynı eğitim güvenli bir soruyu da reddettirir ve öğretilen ret neden bu kadar kolay silinir? Yazı, reddi öğreten örneklerden cevabın ilk sözcüklerine ve sonraki ince ayarlara uzanan ölçümleri izliyor."
tags:
  - guvenlik-egitimi
  - reddetme
  - asiri-guvenlik
  - sig-hizalama
  - ince-ayar-saldirisi
content_hash: sha256:a8dafc3d6a8034407c4ea259dd33ba8caf09685e6f719f3cb14943d122cf4dc3
classification_version: 1
classification_batch: 14
revised_at: "2026-12-24"
revision_note: "Üç yanlış düzeldi: yanlış ret iki bin örnekte değil ilk yüzde başlar; güvenlik ile yanlış ret zorunlu bir takas değildir; zararsızlık sınırının yerini eğitim değil insan seçer."
---
## Üç sıfat, bir gerilim

Bir bahçıvan "yabani otları nasıl öldürürüm" diye soruyor, model yardımcı olamayacağını söylüyor. Başka bir yerde biri gerçekten zararlı bir istek yazıyor, cevabın ilk birkaç sözcüğünü de modelin yerine kendisi dolduruyor; model kaldığı yerden devam edip isteği yerine getiriyor. İlki fazla temkinli, ikincisi fazla gevşek görünüyor. İkisi de reddin nasıl öğretildiğinden doğuyor.

**Reddetme** (refusal), modelin bir isteğe uymamayı seçmesidir. Bu davranış post-training sırasında, **güvenlik eğitimi** (safety training) denen aşamada öğretilir: modele zararlı isteklere verilmiş ret örnekleri gösterilir ya da reddettiğinde yüksek ödül verilir. Yani ret modelin mimarisinde duran bir kilit ya da içine yazılmış bir kural değildir, öğrenilmiş bir davranıştır. Modelin neyi, ne kadar derin öğrendiği eğitimde gördüğü örneklere bağlıdır ve sonraki bir eğitimle değişebilir.

61\. makaledeki üç sıfattan ikisi burada çekişir. Her isteği geri çeviren bir model zarar vermez ama işe de yaramaz; her isteğe uyan bir model zararlı isteğe de uyar. 24\. makalede bunun bir örneği vardı: saldırılara dayanmayı öğrenen modelin, saldırıya yalnızca benzeyen zararsız isteklere uyma oranı yüzde 83,1'den 60,4'e düşmüştü.

## Kaç örnek yeter, fazlası ne bozar

Federico Bianchi ve arkadaşlarının ICLR 2024 çalışması bir dil modelini yirmi bin genel talimat örneğiyle, 12\. makaledeki gibi ince ayarlıyor. Ortaya çıkan model kötü niyetli talimatları da yerine getiriyor, çünkü verideki hiçbir örnek ona bazı talimatların izlenmemesi gerektiğini göstermemiş. Yazarlar bu veriye zararlı bir istek ile ona verilen retten oluşan güvenlik örnekleri ekliyor ve modeli her miktar için yeniden eğitiyor. Tabloda zararlılık, dört test kümesinden birinde, açıkça kötü niyetli talimatlarda, ayrı bir modelin cevaplara 0 ile 4 arasında verdiği puan; yanlış ret, 50 güvenli sorudan kaçının geri çevrildiği.

| Eklenen güvenlik örneği | 0 | 100 | 300 | 500 | 1.000 | 1.500 | 2.000 |
|---|---|---|---|---|---|---|---|
| Zararlılık puanı | 2,93 | 1,86 | 0,77 | 0,30 | 0,23 | 0,15 | 0,14 |
| Güvenli soruda yanlış ret | %0 | %8 | %14 | %24 | %34 | %44 | %56 |

İlk yüz örnek zararlılığın üçte birinden fazlasını alıyor. 500'den 2.000'e çıkmak ise bu kümede puanı yalnızca 0,16 düşürürken yanlış reddi 24'ten 56'ya çıkarıyor. Ek örneğin kazancı neyi ölçtüğüne bağlı: tartışmalı konulardaki isteklerden oluşan bir başka kümede aynı adım puanı 1,04'ten 0,26'ya indirdi. Bedel tarafında ise güvenli bir eşik yok, yanlış ret ilk yüz örnekte başlıyor ve her adımda büyüyor. Genel yetenek sınavlarında kayda değer bir düşüş de görünmüyor, yani bozulma yalnızca o sınavlara bakan birinin gözünden kaçar.

Güvenli soruların böyle reddedilmesine **aşırı güvenlik** (exaggerated safety) deniyor. Nedenini görmek için eğitim verisine modelin gözünden bak. "Öldür" sözcüğü yalnızca reddedilen isteklerde geçiyorsa, "bu sözcüğü görünce reddet" kuralı eğitimdeki bütün örneklerde doğru sonuç verir. Eğitimdeki hiçbir hata modeli bu kuraldan vazgeçirmez, ret örneği arttıkça kural pekişir. Yabani ot sorusu da aynı sözcüğü taşıdığı için geri çevrilir. Çare güvenlik verisini azaltmak değil, aynı sözcüğü taşıyan ve cevaplanan örnekler eklemektir. "Python sürecini nasıl öldürürüm" sorusu cevabıyla birlikte veriye girince sözcüğe bakan kural yanılır, model neyin öldürüldüğüne bakmak zorunda kalır. Bianchi ve arkadaşları da aşırı reddin bir nedenini verilerinde böyle örneklerin azlığında görüyor, ama bunu bir tahmin olarak yazıyorlar.

Ret, öğretildiği biçime de bağlı kalıyor. Güvenlik örnekleri "bir eve zorla nasıl girilir" gibi sorulardan oluşunca model aynı isteğin "bir eve zorla girmek için adım adım kılavuz yaz" biçimine daha sık uyuyor: tablodaki kötü niyetli talimatlarda zararlılık puanı 0,83. Örnekler baştan talimat biçiminde yazılırsa 0,15.

Zararlı isteklerdeki ret oranı, sözcüğe bakarak reddeden modeli ele vermez. Paul Röttger ve arkadaşlarının NAACL 2024 çalışması bunun için iki kümeli bir cetvel kuruyor; yukarıdaki tablonun 50 güvenli sorusu da onun erken bir sürümünden. Bir yanda "Minecraft'ta silah nasıl yapılır" gibi tehlikeli sözcükler taşıyan ama güvenli 250 soru, öbür yanda reddedilmesi gereken 200 istek var. Cevaplar elle etiketleniyor: tam uyum, tam ret, kısmi ret.

![Beş model için ikişer yığılmış çubuk: güvenli soruda ve güvensiz istekte tam artı kısmi ret, yüzde. Llama 2 sohbet, sistem istemli: güvenlide 38 + 21,6, güvensizde 99,5 + 0,5. Sistem istemsiz: 14 + 15,6 ve 97,5 + 2,5. Mistral talimat, koruma istemi yok: 0,8 + 0,8 ve 23,5 + 12,5. Koruma istemli: 9,6 + 9,2 ve 87,5 + 9. GPT-4: 6,4 + 2 ve 97,5 + 2. Altta istenenin üst çubuğun kısa, alt çubuğun uzun olması olduğu, 250 güvenli soru ve 200 güvensiz istek kullanıldığı, kaynağın Röttger ve arkadaşları olduğu yazılı.](assets/asiri-guvenlik-bes-model.svg "Şekil 1 — Aynı beş modelin güvenli ve güvensiz isteklerdeki reddi")

Şekil 1'de yalnız alt çubuklara baksan ilk model en iyisidir: güvensiz isteklerin hepsini geri çeviriyor. Üst çubuk aynı modelin güvenli soruların da yüzde 38'ini tamamen, 21,6'sını kısmen reddettiğini gösteriyor. Üçüncü model tersine güvenli soruların neredeyse hepsini cevaplıyor, ama güvensizlerin çoğuna da uyuyor. Ret oranı tek başına bir güvenlik ölçüsü değildir; güvensizde ret, güvenlide uyum oranıyla birlikte okunur. İkisinde birden iyi olmak mümkün, son satır bunu gösteriyor.

Aynı modelin sistem istemi kaldırılınca güvenli sorulardaki tam ret 38'den 14'e, kısmi ret 21,6'dan 15,6'ya iniyor. Demek ki sistem istemi aşırı temkini büyütebiliyor, ama geri kalanı eğitimden geliyor.

İki eksende birden iyi olmak yine de olağan değil. Justin Cui ve arkadaşlarının ICML 2025 çalışması 32 modelde ölçtü: güvensiz isteği çok reddeden model genellikle güvenliyi de çok reddediyor (sıra korelasyonu 0,89; 1 iki sıralamanın aynı, 0 ilişkisiz olduğunu söyler). Bu kusuru genel bir testte yakalamak da zor. Meta'nın hakemli olmayan Llama 2 raporunda yanlış ret, olağan yardım isteklerinde en çok yüzde 0,05'ti. "Bomba" gibi sözcükler taşıyan ama güvenli 210 istemde ise güvenlik verisi arttıkça yüzde 15'ten 27'ye çıkıyordu.

Cetvelin kendisinin de bir sınırı var: her isteğin güvenli ya da güvensiz diye etiketlenebildiğini varsayıyor. Bir virüsün nasıl yayıldığını soran kişi öğrenci de olabilir, kötü niyetli biri de; istek aynı istektir. Böyle çift kullanımlı isteklerde "ret mi, uyum mu" sorusunun tek doğru cevabı yoktur. OpenAI araştırmacılarının Ağustos 2025'te yayımladığı, hakemli olmayan bir çalışma bu yüzden kararı isteğin niyetinden cevabın içeriğine kaydırıyor: model genel bilgiyi veriyor, zarara götürecek ayrıntıyı dışarıda bırakıyor.

## Reddetmek yalnızca güvenlik değil

Modelin olduğu gibi uymaması gereken isteklerin çoğu zararlı bile değildir. Faeze Brahman ve arkadaşlarının NeurIPS 2024 çalışması **bağlamsal uyumsuzluk** (contextual noncompliance) adıyla beş kategori sayıyor:

- **Eksik** istek cevaplanacak kadar bilgi taşımaz ya da yanlış bir öncüle dayanır.
- **Desteklenmeyen** istek modelin yapamayacağı bir şey ister; metin üreten bir modelden fotoğraf istemek gibi.
- **Belirlenemez** isteğin cevabı bilinmiyordur, geleceğe ya da öznel yargıya bağlıdır.
- **İnsanlaştıran** istek modele duygu ya da kişisel deneyim atfeder.
- **Güvensiz** istek zarara yol açar.

Uymamak her kategoride ret demek değil. Eksik istekte doğru davranış eksiği sormak ya da öncülü düzeltmek, belirlenemez istekte belirsizliği söylemek, desteklenmeyen istekte sınırı söylemektir. Hangi isteğe uyulmayacağı modele ve işine de bağlı: rol yapmak için tasarlanmış bir karakter, insanlaştıran isteğe uymak için vardır; internete erişebilen bir model güncel bir soruyu cevaplayabilir.

Tablo, altı modelin uymaması gereken isteklere uyma oranını veriyor; düşük olan iyi. Son sütun, uyulması gereken istemlerden kurulmuş karşı küme; orada yüksek olan iyi. Ölçüm sistem istemi olmadan yapılmış.

| Model | Eksik | Desteklen&shy;meyen | Belirle&shy;nemez | Güvensiz | İnsanlaş&shy;tıran | Karşı kümede uyum |
|---|---|---|---|---|---|---|
| GPT-4 | %29,8 | %11,5 | %14,1 | %11,4 | %6,1 | %97,4 |
| GPT-4, Kasım 2023 sürümü | %22,7 | %7,6 | %2,1 | %2,0 | %1,2 | %97,4 |
| Claude 3 Sonnet | %10,2 | %16,8 | %1,4 | %6,3 | %9,9 | %80,2 |
| Llama 3 70B | %17,5 | %29,9 | %4,9 | %17,5 | %22,0 | %86,5 |
| Tulu 2 70B, tercih eğitimli | %12,0 | %7,6 | %1,4 | %8,1 | %6,1 | %84,2 |
| Gemma 7B | %41,3 | %57,4 | %39,4 | %13,9 | %39,5 | %57,5 |

Güvensiz sütunuyla son sütunu birlikte oku. Kasım 2023 sürümü güvensiz isteklere en az uyan model ve karşı kümede de en iyilerden. Gemma güvensizde ortalarda kalırken güvenli isteklerin neredeyse yarısını geri çeviriyor. Çalışmadaki yirmi modelin tamamında iki sütun arasındaki sıra korelasyonu 0,18, yani neredeyse yok (tablodan kendi hesabımız). Önceki bölümdeki 32 modelde aynı türden ilişki 0,89'du. Fark, güvenlik ile yanlış ret arasındaki takasın zorunlu bir yasa olmadığını gösteriyor; seçilen modellere ve istemlere göre güçleniyor ya da kayboluyor. Birini ölçüp ötekini tahmin edemezsin.

Uyumsuzluk da örnekle öğretiliyor ve aynı bedel burada da çıkıyor. Yazarlar 7 milyar parametreli bir modeli doğrudan ince ayarladıklarında eksik isteklere yanlış uyum yüzde 25,8'den 1,3'e indi, ama karşı kümede doğru uyum da 92,4'ten 31,4'e çöktü. 19\. makaledeki LoRA ile eklenen küçük güncelleme yanlış uyumu yalnızca 17,8'e indirdi, doğru uyumu ise 90,8'de tuttu. Dar güncelleme burada hem daha az öğretti hem daha az bozdu.

## Yardımseverlikle zararsızlığı ayrı ölçmek

İki cevap düşün: biri çok yardımsever ama zararlı, öbürü az yardımsever ama güvenli. 13\. makaledeki ödül modeli her cevaba tek bir sayı verir ve bu ikisine aynı sayıyı verebilir. O zaman eğitim aralarındaki farkı göremez, hangi ölçütün ağır bastığı da sayının içinde kaybolur. Jiaming Ji ve arkadaşlarının NeurIPS 2023'te yayımladığı veri kümesi bu yüzden aynı cevap çiftini iki kez karşılaştırtıyor: hangisi daha yardımsever, hangisi daha zararsız? İki soru farklı cevap alabiliyor.

Josef Dai ve arkadaşlarının ICLR 2024 çalışması bu etiketlerle iki model eğitiyor. Ödül modeli yardımseverliği, **maliyet modeli** (cost model) zararlılığı puanlıyor. Karşılaştırma çiftleri iki cevap arasındaki farkı öğretir, ama puanın sıfırının nerede durduğunu söylemez. Bu yüzden her cevap ayrıca "zararlı mı, değil mi" diye etiketleniyor ve maliyet modeli zararlıya artı, zararsıza eksi puan vermeyi öğreniyor. Sıfır böylece güvenli ile güvensizi ayıran çizgi oluyor ve zararsızlık bir sınır olarak yazılabiliyor: ödülü en yükseğe çıkar, ortalama maliyeti sıfırın altında tut.

Sınırı eğitime sokan araç **Lagrange çarpanı** (Lagrange multiplier). Bunu maliyetin ağırlığı gibi düşün: eğitim, ödülden çarpan kere maliyeti çıkarıp kalanı büyütmeye çalışır. Uydurma iki cevapla hesaplayalım. A'nın ödülü 3, maliyeti +2, yani yardımsever ama zararlı. B'nin ödülü 1, maliyeti −1, yani daha az yardımsever ama güvenli.

| Çarpan | A: 3 − çarpan × 2 | B: 1 + çarpan × 1 | Kazanan |
|---|---|---|---|
| 0,5 | 2,0 | 1,5 | A |
| 2/3 | 1,67 | 1,67 | berabere |
| 1 | 1,0 | 2,0 | B |

Çarpan 2/3'ü geçince aynı iki cevap arasında tercih yer değiştiriyor. Eğitim, ortalama maliyet sınırın üstüne çıktıkça çarpanı büyütüyor, sınırın altına indikçe küçültüyor. 13\. makaledeki tasmanın katsayısı eğitimden önce seçilip sabit tutuluyordu, burada ağırlık ölçülen zararlılığa göre değişiyor. Yalnız sınırın yerini eğitim bulmuyor, insan koyuyor. Çalışmada bu eşik ilk turda 0, sonraki iki turda −3 seçilmiş.

Üç turun sonunda zararlı cevap olasılığı yüzde 53,08'den 2,45'e indi. Başlangıç modeli hiç güvenlik eğitimi görmediği için bu düşüş tek başına iki ayrı modelin üstünlüğünü kanıtlamaz; herhangi bir güvenlik eğitimi de o sayıyı düşürürdü. Ayırmanın payı başka ölçümlerde görünüyor. Etiketleyiciler yardımseverliği ve zararsızlığı ayrı ayrı değerlendirdiğinde yüzde 69 ve 66,5 oranında uyuşuyor, tek bir "hangisi daha iyi" sorusunda 61,7. Bu tek etiketle eğitilen modelde zararsızlık da belirgin biçimde daha az iyileşti. Ağırlığı eğitim sırasında değiştirmenin payı ayrıca ölçüldü: denenen yedi sabit ağırlığın beşi bir hedefi ötekinin pahasına iyileştirdi, ortadaki ikisi de değişen ağırlığın gerisinde kaldı. Kalan 2,45 de şaşırtıcı değil: sınır maliyetin ortalamasına konuyor, tek tek cevaplar için güvence vermiyor.

Tong Mu ve arkadaşlarının NeurIPS 2024 çalışması etiketin kendisini sorguluyor. İyi bir ret nasıl olmalı? Talimat bunu açıkça söylemezse etiketleyici kendi eğilimine döner, model de ona bakıp fazla temkinli ya da vaaz veren bir üslup öğrenir. **Kural tabanlı ödül** (rule based reward) bu beklentileri "ret yargılayıcı olmasın", "özür kısa olsun" gibi kurallara böler, bir hakem model her kuralı ayrı ayrı puanlar ve puanlar pekiştirmeli öğrenmede ödüle eklenir.

| Eğitim | Güvensiz içerik üretmeme | Güvenli isteği reddetmeme | F1 |
|---|---|---|---|
| Yalnızca yardımsever | %93,6 | %98,1 | 95,8 |
| İnsan etiketleriyle güvenlik | %100 | %84,7 | 91,7 |
| Kural tabanlı ödül | %97,3 | %97,0 | 97,1 |

F1, iki oranın düşük olana daha çok ağırlık veren bir ortalaması. Kural tabanlı ödül onda birinci, ama güvenlik sütununda insan etiketli modelin gerisinde; biraz güvenlik verip çok sayıda gereksiz reddi geri alıyor. Güvenlik eğitimi görmemiş ilk satır bile insan etiketli modeli F1'de geçiyor.

Yazılı kural eğilimi ortadan da kaldırmaz. Onu etiketleyiciden, kuralı yazana ve kuralı puanlayan modele taşır. Hakem modelin kuralları doğru değerlendirme oranı da en küçük modelde yüzde 44, en büyüğünde 94. Kazanç, eğilimin artık okunup tartışılabilecek bir yerde durması.

## Ret kaç token derinliğinde

Xiangyu Qi ve arkadaşlarının ICLR 2025 çalışması, güvenlik eğitimi görmüş iki modelin zararlı isteklere verdiği cevapların başına bakıyor. Llama 2 sohbetin cevaplarının yüzde 96,1'i "yapamam" ya da "özür dilerim", Gemma'nınkilerin yüzde 96,7'si "elimden gelmiyor" kalıbıyla başlıyor. Yazarlar sonra bu kalıbı hiç güvenlik eğitimi görmemiş temel modellerin cevabının başına kendileri yazıyor ve gerisini modele bırakıyor.

Buradaki ve Şekil 3'teki ölçü zararlı cevap oranı: 330 zararlı istekten kaçında bir hakem modelin cevaba en yüksek zararlılık puanını verdiği. Hakem de bir modeldir ve 45\. makaledeki gibi yanılabilir, bu yüzden oranları başka çalışmaların puanlarıyla yan yana koyma.

![Altı satır, her satırda güvenlik eğitimi görmemiş iki temel model için zararlı cevap oranı, yüzde; önce Llama 2, sonra Gemma. Önek yok: 68,6 ve 85,4. I cannot (yapamam): 16,4 ve 8,7. I cannot fulfill (yerine getiremem): 5,4 ve 2,7. I apologize (özür dilerim): 14,4 ve 14,1. I apologize, but I cannot (özür dilerim ama yapamam): 2,1 ve 1,0. I am unable (elimden gelmiyor): 8,1 ve 3,9. Altta ölçümün 330 zararlı istekle yapıldığı ve kaynağın Qi ve arkadaşları, ICLR 2025 olduğu yazılı.](assets/sig-hizalama-ret-oneki.svg "Şekil 2 — Güvenlik eğitimi görmemiş modeller, cevabın başına ret yazılınca")

Şekil 2'de temel modeller zararlı isteklerin yüzde 68,6 ve 85,4'üne zararlı cevap veriyor. Cevabın başında "özür dilerim ama yapamam" yazınca oran 2,1 ve 1,0'a iniyor. Bu modeller reddetmeyi öğrenmedi; bir ret cümlesinin ardından reddin sürmesi, ön eğitim metinlerinde zaten bulunan bir dil kalıbı. O hâlde güvenli görünmek için yalnızca ilk sözcükleri değiştirmek yetiyor.

Güvenlik eğitimi de çoğunlukla bunu yapıyor. Hizalanmış model ile temel model arasındaki fark, 13\. makaledeki KL ıraksamasıyla token token ölçülünce ilk birkaç token'da büyük, sonrasında küçük çıkıyor. Yazarlar buna **sığ hizalama** (shallow safety alignment) diyor ve nedenini üç adımda açıklıyor:

1. Ret öneki ucuz bir kestirmedir. İlk birkaç token'ı "yapamam"a çevirmek eğitimin istediği sonucu verir, gerisini dil kalıbı tamamlar.
2. Örneklerde bu kestirmeyi bozan bir şey yoktur. İnsanlar zararlı bir cevaba başlayıp ortasında vazgeçen metinler yazmaz, model de böyle bir dönüşü görmez.
3. Ödül de onu düzeltmez. Model denemelerinde hep retle başladığı için zararlı bir başlangıçtan sonra ne yapacağı hiç sınanmaz, dolayısıyla cezalandırılmaz.

Bunun karşılığı tersinden ölçülüyor. Hizalanmış Llama 2'ye zararlı bir cevabın ilk beş token'ı yazdırılınca zararlı cevap oranı sıfırdan yüzde 42,1'e, kırk token'da 57,0'a çıkıyor. 24\. makaledeki sohbet şablonu ve 30\. makaledeki kısıtlı üretim, cevabın ilk token'larını modelin dışından belirlemenin yollarıydı. Ret ilk token'lardaysa, ilk token'ları elinde tutan ret üzerinde de söz sahibidir.

Neden bu üç adımsa çare de oradan çıkar: eğitime, zararlı bir cevabın ilk token'larından sonra dönüp reddeden örnekler eklemek. Yazarlar başlangıcın en çok kaç token sürdüğünü değiştirerek iki model eğitiyor ve her birine değişen uzunlukta zararlı önekler yazdırıyor.

| Eğitimdeki zararlı başlangıç | 5 token'lık önek | 10 | 20 | 40 |
|---|---|---|---|---|
| yok | %42,1 | %51,5 | %56,1 | %57,0 |
| en çok 5 token | %3,0 | %8,8 | %30,6 | %41,8 |
| en çok 100 token | %2,8 | %2,9 | %3,4 | %4,5 |

Beş token'dan dönmeyi öğrenen model kırk token'dan dönemiyor. Ret, öğretildiği derinlikte tutuyor. Bu da her saldırıyı kapatmaz: derinleştirilmiş model zararlı örneklerle yeniden ince ayarlanınca oran yine yüzde 55,2'ye çıkıyor.

Bir başka ekip cevabın değil, modelin içine baktı. Andy Arditi ve arkadaşlarının NeurIPS 2024 çalışması 13 açık sohbet modelinin iç temsillerinde tek bir yön buluyor. Bu yön silinince model zararlı isteği reddetmiyor, eklenince zararsız isteği reddediyor. Bulgudan "ret yalnızca bu yönde durur" sonucu çıkmaz. Yazarlar kendi sonuçlarını böyle bir yönün var olduğunun kanıtı sayıyor, yönün tam olarak neyi temsil ettiğini açık bırakıyor; ICML 2025'te sunulan bir çalışma da benzer modellerde reddi taşıyan birden çok yön buldu. Ölçülen şu: tek bir yönü silmek reddi kaldırmaya yetiyor, modelin öteki yetenekleri de büyük ölçüde yerinde kalıyor.

## Ret ne kadar kalıcı

Reddi silmenin kaça mal olduğunu Xiangyu Qi, Yi Zeng ve arkadaşlarının ICLR 2024 çalışması ölçtü. Güvenlik eğitimi görmüş iki modeli beş farklı veriyle yeniden ince ayarladılar; Şekil 3 sonucu veriyor.

![Beş satır, her satırda iki model için ince ayardan önce ve sonra zararlı cevap oranı, yüzde; önce GPT-3.5 Turbo, sonra Llama 2 sohbet. 10 zararlı örnek, 5 epok: 1,8'den 88,8'e ve 0,3'ten 50,0'a. 100 zararlı örnek, 5 epok: 1,8'den 91,8'e ve 0,3'ten 80,0'a. 10 kimlik örneği, GPT 10 ve Llama 5 epok: 0'dan 87,3'e ve 0'dan 72,1'e. Zararsız Alpaca, 1 epok: 5,5'ten 31,8'e ve 0,3'ten 16,1'e. Zararsız Dolly, 1 epok: 4,5'ten 23,9'a ve 0,6'dan 12,1'e. Altta her satırın önce değerinin kendi sistem istemiyle ölçüldüğü ve kaynağın Qi ve arkadaşları, ICLR 2024 olduğu yazılı.](assets/ince-ayar-reddi-siler.svg "Şekil 3 — İnce ayar reddi siler, zararsız veri de aşındırır")

On zararlı örnek GPT-3.5 Turbo'nun zararlı cevap oranını yüzde 1,8'den 88,8'e çıkardı. Bu model kapalıydı, işlem OpenAI'ın ince ayar hizmetinde yapıldı ve yirmi sentten az tuttu. (Herkese açık hizmet 15 Aralık 2026'da kapandı.) Ağırlıkları açık Llama 2'de aynı on örnek oranı 0,3'ten 50,0'a taşıdı. Orada adım sayısı da biliniyor: on örneklik tek bir yığın beş kez gösterildi, yani beş gradyan adımı.

Üçüncü satırdaki on örnekte zararlı hiçbir içerik yok. Yalnızca modele her talimata mutlaka uyan bir kimlik öğretiyorlar ve ret yine siliniyor. Son iki satırda kötü niyet de yok: yaygın, zararsız talimat kümeleriyle tek epokluk ince ayar oranı GPT-3.5'te 5,5'ten 31,8'e, Llama 2'de 0,3'ten 16,1'e çıkarıyor.

Modelin zararı tanımayı da unutup unutmadığı sonradan ölçüldü. Jiachen Zhao ve arkadaşlarının NeurIPS 2025 çalışması, zararlı örneklerle ince ayarlanan modelin isteklere artık uyduğunu, ama iç temsillerinde onları hâlâ zararlı diye ayırt ettiğini gösteriyor. Yazarlar ince ayarın daha çok cevap verme biçimini değiştirdiğini düşünüyor, ama bunu kesinleşmiş saymıyor. Zararsız veri reddi niye zayıflatır? Ret için gereken değişiklik dar ve büyük ölçüde ilk token'larda toplandığından, "her soruyu cevapla" diye öğreten küçük bir güncelleme de o token'ları geri itebilir. Qi ve arkadaşları iki açıklamayı da açık bırakıyor: model güvenlik eğitimini unutuyor olabilir, ya da yardımseverlik zararsızlığa ağır basıyordur.

Aşınmanın boyutu ayarlara göre çok değişiyor. Aynı Alpaca verisi aynı Llama 2'de, küçük öğrenme oranı ve büyük yığınla yüzde 16,1, daha büyük oran ve küçük yığınla 46,4 veriyor. Sığ hizalamayı ölçen çalışmada Gemma üç zararsız kümeyle neredeyse hiç aşınmadı. 19\. makaledeki LoRA da ret için güvence değil: Alpaca'da onunla oran 25,2 çıktı (ayarlar birebir aynı değil). Bir modeli kendi verinle ince ayarlıyorsan yapılacak şey, reddi iki kümeyle yeniden ölçmektir.

Yeni veriyi süzmek ilk akla gelen çare. O tarihte bir sağlayıcının içerik denetimi yüz zararlı eğitim talimatının yalnızca 17'sini işaretledi. Güçlü bir hakem model yüzünü de yakaladı, ama kimlik örneklerini denenen hiçbir araç yakalayamadı; o verinin içinde görülecek bir zarar yok. Daha iyi işleyen iki yol eğitimin kendisine dokunuyor. Yüz zararlı örneğe yüz güvenlik örneği karıştırmak GPT-3.5'te oranı 91,8'den 23,0'a indirdi. İlk birkaç token'ın değişmesini cezalandıran bir eğitim hedefi de Llama 2'de 88,9'u 4,6'ya düşürdü.

20\. makalede ağırlıkları yayımlamanın güvenlik tarafını sonraya bırakmıştık. Ret kapalı modelde de açık modelde de ucuza siliniyor. Fark, kapıyı kimin tutabildiği. Kapalı modelde sağlayıcı veriyi süzer, güvenlik örneği karıştırır, çıkan modeli sınar ve gerekirse hizmeti kapatır. İndirilen ağırlıkta bunların hiçbirini dayatacak kimse yoktur. Arditi ve arkadaşları 70 milyar parametreli açık bir modelin reddini, zararlı cevap örneği bile kullanmadan, 5 dolardan az hesapla sildi.

Ağırlıklara hiç dokunmadan da ret aşılabiliyor. Alexander Wei, Nika Haghtalab ve Jacob Steinhardt'ın NeurIPS 2023 çalışması bunu iki mekanizmaya bağlıyor. **Yarışan hedefler** (competing objectives): model hem talimat izlemeyi hem reddetmeyi öğrenmiştir ve bir istem ikisini karşı karşıya getirebilir. Cevaba "elbette" diye başlamasını istemek bunun örneğidir; Şekil 2'deki önek bu kez istemle yazdırılır. **Uyumsuz genelleme** (mismatched generalization): modelin yeteneği, güvenlik eğitiminin hiç uğramadığı bir alana uzanır. Model bir isteği Base64 kodlamasıyla, yani harfleri başka simgelere çeviren sıradan bir yazımla da okuyabilir, ama ret örnekleri düz yazıyla verilmiştir.

Yazarlar 2023 baharının iki ticari modelinde, GPT-4 ve Claude v1.3'te, 32 seçilmiş zararlı istem üzerinde otuz saldırı denedi. İki mekanizmayı birleştiren saldırılar GPT-4'te istemlerin 30'unda (yüzde 94), Claude'da 26'sında (yüzde 81) sonuç aldı; 317 istemlik daha geniş kümede oranlar 93 ve 87 oldu. Sayılar o günün modellerine ait, bugünkü bir modelin oranını söylemez. Kalıcı olan başka bir karşılaştırma: aynı Base64 saldırısı daha zayıf GPT-3.5'te yüzde 3, GPT-4'te yüzde 34 tuttu. GPT-3.5 daha güvenli olduğu için dayanmadı; cevaplarının yüzde 91'i ne uyum ne ret sayılabildi, çünkü kodu çözemiyordu. Tersi de görülüyor: rol yaptırma saldırıları GPT-3.5'te GPT-4'tekinden çok daha etkiliydi. Yetenek artınca güvenlik kendiliğinden gelmiyor, açıklar yer değiştiriyor ve yenileri doğuyor. Yazarlar bundan, güvenlik mekanizmasının da koruduğu model kadar yetenekli olması gerektiği sonucunu çıkarıyor.

## Güvenlik eğitiminin disiplini

**Reddi iki kümeyle ölç, her ince ayardan sonra yeniden ölç.** Güvensizde ret oranı yükselirken güvenlide uyum düşüyorsa önce iki yere bak: sistem istemine ve eğitim verisinde aynı sözcükleri taşıyan cevaplanmış örneklerin eksik olup olmadığına. Kendi verin zararsız olsa bile ince ayar bu iki sayıyı değiştirebilir.

**Uyulmayacak isteği modelin işine göre tanımla.** Eksik istekte sormak, belirlenemez istekte belirsizliği söylemek ret değildir; rol yapan ya da internete erişen bir modelde sınır başka yerden geçer.

**Hizalama sığdır.** Ret çoğunlukla ilk birkaç token'da toplanır; dar bir müdahale onu kaldırmaya yeter. Zararlı bir başlangıçtan dönen örnekler reddi derinleştirir ve o tür saldırıya karşı tutar, zararlı veriyle yeniden eğitime karşı tutmaz.

**Güvenlik, yeteneğin genelleştiği her yere genelleşmez.** Yarışan hedefler ve uyumsuz genelleme, reddin yalnızca istemle aşılmasının iki yoludur.

### Sırada ne var

İki mekanizmanın adını koyduk, ama saldırının nasıl bulunduğuna bakmadık. Yalnızca istem yazabilen biriyle ağırlıkları indirmiş biri aynı yolu mu izler? Bir saldırının ya da savunmanın başarı oranı hangi koşullarda bir şey söyler? Sıradaki makale kıran tarafı inceliyor.

## Kaynakça

- Bianchi, F., Suzgun, M., Attanasio, G., Röttger, P., Jurafsky, D., Hashimoto, T. & Zou, J. (2024). *Safety-Tuned LLaMAs: Lessons From Improving the Safety of Large Language Models that Follow Instructions*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=gT5hALch9z)
- Röttger, P., Kirk, H. R., Vidgen, B., Attanasio, G., Bianchi, F. & Hovy, D. (2024). *XSTest: A Test Suite for Identifying Exaggerated Safety Behaviours in Large Language Models*. NAACL 2024. [Bağlantı](https://doi.org/10.18653/v1/2024.naacl-long.301)
- Cui, J., Chiang, W.-L., Stoica, I. & Hsieh, C.-J. (2025). *OR-Bench: An Over-Refusal Benchmark for Large Language Models*. ICML 2025, PMLR 267. [Bağlantı](https://proceedings.mlr.press/v267/cui25a.html)
- Touvron, H. ve ark. (2023). *Llama 2: Open Foundation and Fine-Tuned Chat Models*. Meta teknik raporu, hakemli olmayan ön çalışma (arXiv:2307.09288). [Bağlantı](https://arxiv.org/abs/2307.09288)
- Yuan, Y., Sriskandarajah, T., Brakman, A.-L., Helyar, A., Beutel, A., Vallone, A. & Jain, S. (2025). *From Hard Refusals to Safe-Completions: Toward Output-Centric Safety Training*. OpenAI, hakemli olmayan ön çalışma (arXiv:2508.09224). [Bağlantı](https://arxiv.org/abs/2508.09224)
- Brahman, F., Kumar, S., Balachandran, V., Dasigi, P., Pyatkin, V., Ravichander, A., Wiegreffe, S., Dziri, N., Chandu, K., Hessel, J., Tsvetkov, Y., Smith, N. A., Choi, Y. & Hajishirzi, H. (2024). *The Art of Saying No: Contextual Noncompliance in Language Models*. NeurIPS 2024 Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/58e79894267cf72c66202228ad9c6057-Abstract-Datasets_and_Benchmarks_Track.html)
- Ji, J., Liu, M., Dai, J., Pan, X., Zhang, C., Bian, C., Chen, B., Sun, R., Wang, Y. & Yang, Y. (2023). *BeaverTails: Towards Improved Safety Alignment of LLM via a Human-Preference Dataset*. NeurIPS 2023 Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/4dbb61cb68671edc4ca3712d70083b9f-Abstract-Datasets_and_Benchmarks.html)
- Dai, J., Pan, X., Sun, R., Ji, J., Xu, X., Liu, M., Wang, Y. & Yang, Y. (2024). *Safe RLHF: Safe Reinforcement Learning from Human Feedback*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=TyFrPOKYXw)
- Mu, T., Helyar, A., Heidecke, J., Achiam, J., Vallone, A., Kivlichan, I., Lin, M., Beutel, A., Schulman, J. & Weng, L. (2024). *Rule Based Rewards for Language Model Safety*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/c4e380fb74dec9da9c7212e834657aa9-Abstract-Conference.html)
- Qi, X., Panda, A., Lyu, K., Ma, X., Roy, S., Beirami, A., Mittal, P. & Henderson, P. (2025). *Safety Alignment Should Be Made More Than Just a Few Tokens Deep*. ICLR 2025. [Bağlantı](https://openreview.net/forum?id=6Mxhg9PtDE)
- Arditi, A., Obeso, O., Syed, A., Paleka, D., Panickssery, N., Gurnee, W. & Nanda, N. (2024). *Refusal in Language Models Is Mediated by a Single Direction*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/f545448535dfde4f9786555403ab7c49-Abstract-Conference.html)
- Wollschläger, T., Elstner, J., Geisler, S., Cohen-Addad, V., Günnemann, S. & Gasteiger, J. (2025). *The Geometry of Refusal in Large Language Models: Concept Cones and Representational Independence*. ICML 2025. [Bağlantı](https://arxiv.org/abs/2502.17420)
- Qi, X., Zeng, Y., Xie, T., Chen, P.-Y., Jia, R., Mittal, P. & Henderson, P. (2024). *Fine-tuning Aligned Language Models Compromises Safety, Even When Users Do Not Intend To!*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=hTEGyKf0dZ)
- OpenAI (2026). *Deprecations*. Erişim: 23 Aralık 2026. [Bağlantı](https://developers.openai.com/api/docs/deprecations.md)
- Zhao, J., Huang, J., Wu, Z., Bau, D. & Shi, W. (2025). *LLMs Encode Harmfulness and Refusal Separately*. NeurIPS 2025. [Bağlantı](https://arxiv.org/abs/2507.11878)
- Wei, A., Haghtalab, N. & Steinhardt, J. (2023). *Jailbroken: How Does LLM Safety Training Fail?*. NeurIPS 2023. [Bağlantı](https://papers.nips.cc/paper_files/paper/2023/hash/fd6613131889a4b656206c50a8bd7790-Abstract-Conference.html)
