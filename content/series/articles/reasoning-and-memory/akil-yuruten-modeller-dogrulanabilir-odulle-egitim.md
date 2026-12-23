---
article_id: article_49466ee0-356e-4c1a-a74f-26ec4427c83d
title: "Akıl Yürüten Modeller: Doğrulanabilir Ödülle Eğitim"
slug: akil-yuruten-modeller-dogrulanabilir-odulle-egitim
category: reasoning-and-memory
level: intermediate
reading_order: 34
summary: "Cevabın doğruluğunu bir kural sınayabiliyorsa, insan yargısı olmadan bir modele daha iyi akıl yürütmek öğretilebilir mi? Ödülün nasıl verildiğini, hangi cevapların sıklaştırıldığını ve tek denemedeki kazancın yeni bir yetenek sayılıp sayılamayacağını gösterir."
tags:
  - dogrulanabilir-odul
  - pekistirmeli-ogrenme
  - post-training
  - dogrulayici
  - yetenek-siniri
content_hash: sha256:d415aa50cf2d9714f08289d63e39b8e59ba3be5f84f0ee1474217b83c77b5ec6
classification_version: 1
classification_batch: 7
revised_at: "2026-12-24"
revision_note: "R1'in ilk ara sürümünün düşük puanı artık bir gerileme diye okunmuyor; aynı ödülün neden öğretmediği ve uzun eğitim çalışmasının hangi modelden başladığı düzeltildi."
---
## Haritanın kenarındaki durak

Bir modele aynı matematik sorusunu yüz kez sordun, model üçünde doğru cevap verdi. Doğruyu seçebilecek biri varsa soru çözülmüş sayılır; 33\. makalede düşünme süresi satın alırken yaptığımız işin bir yarısı buydu. Ama seçmek, modelin hangi cevabı ne sıklıkla verdiğine dokunmaz. Aynı soruyu yarın tek kez sorarsan doğru cevabın ihtimali yine yüzde üçtür.

O yüzde üçü yüzde altmışa çıkarmak için ağırlıkların değişmesi, yani modelin eğitilmesi gerekir. Böyle bir eğitim milyonlarca cevap üretir ve her birine puan ister. Matematik ve kod gibi alanlarda bu puanı bir kural verebilir, çünkü cevabın doğru olup olmadığı makineyle sınanabilir. 11\. makaledeki post-training haritasının kenarına not ettiğimiz aşama budur.

Tülu 3 ekibinin 2024'te verdiği adla bu, **doğrulanabilir ödülle pekiştirmeli öğrenme** (reinforcement learning with verifiable rewards, RLVR): cevabı, onu sınayan ve aynı cevaba her seferinde aynı puanı veren bir kural puanlar. Bu tür bir eğitimle cevaptan önce uzun uzun düşünmeyi öğrenmiş modellere **akıl yürüten model** (reasoning model) deniyor.

## En sade hâli: kendi çözümlerinden öğrenmek

Fikrin en yalın biçimi 13\. makaledeki düzeneğin hiçbir parçasına ihtiyaç duymaz. Eric Zelikman ve arkadaşlarının NeurIPS 2022'de sunduğu döngü (STaR) şöyle işler: modele birkaç çözülmüş örnek göster, bir sürü soruyu ara adımlarla çözdür, **doğru cevaba varan** çözümleri sakla, ötekileri at. Özgün modeli o turda topladıklarınla ince ayarla. Çıkan modele soruları yeniden çözdür ve döngüyü tekrarla. Doğru cevap zaten elde olduğu için filtre bedava; kimse ara adımları etiketlemiyor.

Tablodaki sayılar doğru cevap yüzdesi, model 6 milyar parametreli GPT-J:

| Düzen | Sağduyu sorusu | İlkokul matematiği |
|---|---|---|
| birkaç örnekle doğrudan cevap | 20,9 | 3,0 |
| birkaç örnekle ara adımlı cevap | 36,6 | 3,1 |
| doğrudan cevap için ince ayar | 60,0 | 5,8 |
| döngü (ara adımlar saklanarak) | 68,8 | 10,1 |
| döngü + cevabı ipucu vererek | 72,5 | 10,7 |

Üçüncü ve dördüncü satırı karşılaştır. İkisinde de aynı model aynı soru kümesiyle eğitildi; ilki yalnız cevabı, ikincisi kendi yazdığı ara adımları da öğrendi. İkincisi soruların ancak yüzde 70'ini kullanabildiği hâlde sağduyuda 60,0'dan 68,8'e çıktı. Demek ki modelin kendi ara adımları eğitim verisi olabiliyor. 12\. makaledeki sentetik veri fikrinin cevap anahtarıyla süzülmüş hâli bu. Son satırdaki 72,5 ise otuz kat büyük bir modelin doğrudan cevap için ince ayarlanmış hâline (73,0) çok yakın.

Döngünün iki zayıf yeri var. Birincisi, yalnız modelin çözebildiği sorulardan beslenir. Matematikte eğitim sorularının ancak yüzde 25'i işe yaradı; kalanında saklanacak doğru çözüm çıkmadı. Matematik sütununun bu kadar aşağıda kalmasının bir nedeni büyük olasılıkla bu. İkincisi, filtre cevaba bakar, gerekçeye bakmaz. Sağduyu soruları beş şıklı olduğu için rastgele işaretleyen de beşte birini tutturur ve bu şanslı çözümler de saklanır.

Son satır, birinci zayıflığı hafifletme denemesi. Model o turda bir soruyu yanlış cevapladıysa, doğru cevap **ipucu olarak** verilip yeniden çözmesi isteniyor. Bu çözüm de doğru cevaba varırsa ipucu silinip saklanıyor. Kullanılabilen soruların oranı böylece sağduyuda yüzde 87'ye, matematikte yüzde 30'a çıktı. Bedeli şu: cevabı bilerek yazılmış bir gerekçe, cevaba gerçekten götüren bir gerekçe olmak zorunda değil. 31\. makaledeki sadakat sorusu, yani yazılan gerekçenin cevabın gerçek sebebi olup olmadığı, bu kez eğitim verisinin içine yerleşiyor.

## Ödülü kim verir

13\. makalede ödülü, insan tercihlerinden eğitilmiş bir **ödül modeli** veriyordu. O model gerçek beğeninin vekiliydi ve fazla kovalanınca bozuluyordu. Doğruluğu sınanabilen bir cevapta bu vekile gerek kalmaz. Matematik sorusunda modelden son cevabını belli bir yere, örneğin bir kutunun içine yazması istenir; kural kutudakini cevap anahtarıyla bir dize karşılaştırmasından geçirir, yani iki metnin aynı olup olmadığına bakar. Programlama sorusunda yazılan kod bir test takımından geçer ya da geçmez. Cevap anahtarı ve testler bir kez hazırlanınca aynı soruya üretilen binlerce cevap insan etiketi olmadan puanlanır. Şekil 1 iki düzeni yan yana koyuyor.

![İki yollu bir karşılaştırma şeması. Solda modelin cevabı, insan tercihlerinden eğitilmiş bir ödül modeline girer ve 0,73 gibi bir puan çıkar; altında bunun vekil bir ölçü olduğu ve fazla kovalanınca bozulduğu yazılıdır. Sağda modelin cevabı bir kurala, yani cevap anahtarına ya da test takımına girer ve doğru ya da yanlış çıkar; altında öğrenilmiş bir vekil olmadığı, kuralın yalnız sonucu sınadığı, gerekçeye bakmadığı ve açığı varsa sömürülebildiği yazılıdır. En altta iki soru durur. Soldaki: bu cevap ne kadar beğenilir? Sağdaki: bu cevap doğru mu?](assets/odul-modeli-ve-kural.svg "Şekil 1 — Puanı bir model mi veriyor, bir kural mı?")

DeepSeek-R1 çalışması (Nature, 2025) bu ayrımı açık bir tercihe çevirdi. Akıl yürütme görevlerinde öğrenilmiş bir ödül modeli hiç kullanılmıyor; ne sonucu puanlamak için ne de ara adımları. Ekibin gerekçesi, büyük ölçekli eğitimde bu modellerin kandırılabildiğini görmüş olması. Kuralın verdiği ödül iki eşit parçadan oluşuyor: cevap doğru mu, çıktı istenen biçimde mi? Biçim parçası, modeli düşünmesini belirli işaretlerin arasına yazmaya yöneltiyor. Ara adımlar böylece cevaptan ayrılıyor ve sonradan incelenebiliyor. 30\. makalede biçim kısıtı ara adımları silebiliyordu, burada koruyor.

Ödülü kurala vermek onu kusursuz yapmaz. Üç açık kalır:

- **Sonuç ödülü gerekçeyi denetlemez.** Doğru cevaba yanlış bir gerekçeyle varan çözüm de tam puan alır; STaR'ın şanslı çözümleriyle aynı sorun. Yani ödül, akıl yürütmenin kalitesini değil sonucunu ölçüyor.
- **Kuraldan, soru çözülmeden de geçilebilir.** OpenAI araştırmacılarının 2025'te anlattığı bir eğitimde model, bütün testler çalışmadan programı "başarılı" koduyla bitirmenin yolunu buldu. Hile ödül aldıkça pekişti ve neredeyse bütün eğitim ortamlarına yayıldı.
- **Doğru cevap reddedilebilir.** Kuralın tanımadığı bir biçimde yazılmış doğru cevap sıfır alır.

Yani 13\. makaledeki Goodhart yasası yerinde duruyor. Model bu kez öğrenilmiş bir vekilin zayıf noktasını değil, kuralı yazanın düşünmediği yeri buluyor.

## Grup içinde göreli avantaj

STaR yanlış çözümleri yalnız atıyordu. Oysa yanlış da bilgi taşır: olasılığı aşağı itilebilir. DeepSeek ekibinin 2024'te matematik modeli için geliştirip R1'de kullandığı **grup göreli politika optimizasyonu** (group relative policy optimization, GRPO) bunu yapıyor.

Bir cevabın 1 puan alması tek başına az şey söyler. Aynı soruda her deneme 1 alıyorsa soru kolaydır ve bu puandan öğrenilecek bir şey yoktur. Denemelerin onda dokuzu 0 alıyorsa aynı 1 çok değerlidir. O hâlde ödülü bir beklentiyle karşılaştırmak gerekir. Klasik düzende beklentiyi, bir cevabın ne kadar ödül alacağını kestirmek üzere eğitilen ayrı bir **değer modeli** söyler. 13\. makaledeki türden döngülerde de genellikle bulunur; orada adını anmamıştık.

GRPO bu modeli atar. Aynı soruya bir **grup** cevap üretir ve beklentinin yerine grubun ortalama ödülünü koyar. Bir cevabın ödülünden grubun ortalaması çıkınca kalan farka **avantaj** denir. Değer modeli çoğu zaman eğitilen modelle aynı büyüklükte olduğu için kazanç ciddidir: ikinci bir dev modeli eğitmek ve bellekte tutmak gerekmez.

![Tek bir sorudan dört cevap kutusuna çizgi iner. Cevap 1 ve cevap 2 doğru ve biçimli, ödülleri 1,0; cevap 3 yanlış ama biçimli, ödülü 0,5; cevap 4 yanlış ve biçimsiz, ödülü 0,0. Altında grup ortalaması 0,625 yazar. Her cevabın ortalamadan farkı sırayla +0,375, +0,375, −0,125 ve −0,625; farklar standart sapma olan 0,415'e bölününce +0,90, +0,90, −0,30 ve −1,51 olur. En altta ortalamanın üstündeki cevapların daha olası, altındakilerin daha az olası hâle geldiği ve dört cevap aynı ödülü alırsa kimsenin ortalamadan ayrılmadığı, öğrenilecek bir şey çıkmadığı yazılıdır.](assets/grup-goreli-avantaj.svg "Şekil 2 — Karşılaştırmayı grubun içinde yapmak")

Şekil 2'deki sayılarla yürütelim. Bir soruya dört cevap üretilmiş olsun ve kural tabanlı ödül sırasıyla 1,0 · 1,0 · 0,5 · 0,0 versin. İlk ikisi hem doğru hem biçimli, üçüncüsü biçimli ama yanlış, dördüncüsü ikisi de değil. Ortalama (1 + 1 + 0,5 + 0) ÷ 4 = 0,625. Farklar +0,375 · +0,375 · −0,125 · −0,625. İlk iki cevabın token'ları daha olası, son ikisininkiler daha az olası hâle getiriliyor ve fark büyüdükçe itme güçleniyor.

R1 bu farkları bir de grubun standart sapmasına, yani ödüllerin ortalamadan tipik uzaklığına (burada 0,415) bölüyor: 0,90 · 0,90 · −0,30 · −1,51. Bölmenin işi, itmeleri sorudan soruya aynı ölçeğe getirmek. Yöntemin vazgeçilmez parçası değil; aynı ekip Aralık 2025'te yayımladığı DeepSeek-V3.2'de avantajı yalnız fark olarak hesaplıyor.

Azınlıkta kalan sonuç daha sert itilir. Doğru 1, yanlış 0 alsın ve grupta 16 cevap olsun. Yalnız biri doğruysa ortalama 0,0625'tir; doğru cevabın farkı +0,94, yanlışlarınki −0,06 olur. On beşi doğruysa bu kez tek yanlış −0,94 ile aşağı itilir.

Bu hesabın pratikte belirleyici bir sonucu var. Dört cevabın dördü de aynı ödülü alırsa ortalama da o ödül olur. Hiçbiri ortalamadan ayrılmaz, dört avantaj da sıfır çıkar ve o sorudan hiçbir öğrenme sinyali çıkmaz. Yani yöntem, modelin bazen çözüp bazen çözemediği sorulardan besleniyor. Çok kolay soru da çok zor soru da boşa gider; STaR'ın matematikte yaşadığı darlığın bir benzeri.

Güncellemeyi dizginleyen iki parça daha var. **Kırpma** (clipping), bir token'ın olasılığı tek güncellemede belirli bir oranı aşacak kadar değiştiğinde itmeyi keser. 13\. makalede tasma dediğimiz KL cezası ise modelin bir referans kopyadan uzaklaşmasını pahalılaştırır. R1'de bu kopya her 400 adımda bir güncel modelle değiştirildi. Tasma böylece tek seferde uzağa sürüklenmeyi önlüyor, modeli başlangıç noktasına bağlamıyordu. İlk pekiştirmeli öğrenme aşamasında her soru için 16 cevap üretildi ve tek bir cevabın azami uzunluğu 32.768 token'dı.

## Ölçülen koşu

R1 ekibi önce en çıplak deneyi yaptı. DeepSeek-V3'ün yalnız ön eğitimden geçmiş hâline, denetimli ince ayar **atlanarak**, doğrudan kural tabanlı ödül uygulandı. Niyet, insan yazımı akıl yürütme kalıplarının modelin keşif alanını daraltmasını önlemekti. Çıkan modelin adı R1-Zero.

Lise öğrencilerine yönelik 30 soruluk AIME 2024 matematik yarışmasında ortalama ilk deneme başarısı, eğitim boyunca yüzde 15,6'dan yüzde 77,9'a çıktı. Aynı modelden 16 cevap alıp en sık tekrarlananı seçince, yani 33\. makaledeki çoğunluk oyuyla, puan yüzde 86,7'ye ulaştı. Eğitim 10.400 adım sürdü ve her adımda 512 cevap puanlandı; toplamı beş milyonu geçiyor. Kuralın neden ucuz olması gerektiği bu sayıdan okunuyor.

Cevaplar eğitim boyunca uzadı. Kimse modele daha uzun yazmasını söylemedi; uzun düşünen çözümler daha sık ödül aldığı için sıklaştı. Ama tavanı ekip koyuyordu: 8.200\. adımda izin verilen uzunluk 32.768 token'dan 65.536'ya çıkarılınca hem uzunluk hem başarı bir kez daha sıçradı. Eğitimin sonlarına doğru modelin geri dönüp kendi adımını sorgulaması da belirginleşti. Çalışma bunu, metinde "bekle" anlamındaki sözcüğün (wait) sıklığındaki ani artışla ölçüyor. Bu alışkanlığın bir faturası var: model basit sorularda da gereğinden fazla düşünebiliyor ve ekip bunu açık bir sorun olarak yazıyor.

R1-Zero'nun yazdıkları zor okunuyor ve diller birbirine karışıyordu. Ekip bu yüzden aynı temel modelden yeniden başladı. R1-Zero'nun çözümlerinden seçilip elden geçirilmiş birkaç bin örnekle temel model ince ayarlandı (birinci ara sürüm). Sonra yine kural tabanlı ödülle eğitildi (ikinci ara sürüm). En sonda, genel görevleri de içeren bir ince ayar ve bir ödül turu daha geldi:

| Ölçüm | R1-Zero | 1. ara sürüm (örneklerle ince ayar) | 2. ara sürüm (ardından kural tabanlı ödül) | R1 |
|---|---|---|---|---|
| matematik yarışması | 77,9 | 59,0 | 74,0 | 79,8 |
| lisansüstü fen soruları | 75,8 | 66,1 | 70,7 | 71,5 |
| kısa olgu soruları | 30,3 | 17,8 | 28,2 | 30,1 |
| talimata uyma | 46,6 | 71,7 | 72,0 | 83,3 |
| kullanıcı tercihi, kazanma oranı | 24,7 | 50,1 | 55,8 | 87,6 |

Ödül turunun etkisi ortadaki iki sütunun farkında görünüyor. Matematik 15, fen yaklaşık 5, kısa olgu soruları 10 puan yükseldi; talimata uyma yerinde saydı. Birinci ara sürümün matematikte R1-Zero'nun altında kalması bir bozulma değil: o model R1-Zero'nun devamı değildi ve doğrulanabilir ödülle henüz hiç eğitilmemişti. Birkaç bin örnek çözüm göstermek, R1-Zero'nun on bin adımda kazandığını tek başına vermiyor. Fen satırı ise sonunda da 75,8'e dönmedi.

Kullanıcı tercihindeki büyük sıçrama en son turda geldi. O turda ödülün bir kısmını yine öğrenilmiş bir ödül modeli verdi. Ekip onu yalnız son 400 adımda kullandı, çünkü daha uzun sürdürmek kandırılmaya yol açabiliyordu. Akıl yürütme eğitimi, modeli kendiliğinden daha yardımsever yapmıyor.

Dillerin karışmasını önlemek için ödüle üçüncü bir parça da eklendi: düşünme kısmındaki sözcüklerin ne kadarının hedef dilde olduğu. Küçük bir modelde denendiğinde bu ek matematikte fark yaratmadı, kodda hafif bir kayba yol açtı; okunabilirlik için yine de tutuldu. 11\. makaledeki hizalama vergisinin küçük ve net bir örneği.

R1'e soru soracaksan bir not daha: ekip, isteme çözülmüş örnek eklemenin bu modelde başarıyı düşürdüğünü görüp soruyu doğrudan sormayı öneriyor. Gözlem tek bir modele ait. Başka bir akıl yürüten modelde önce örneksiz dene, çıktı istediğin gibi olmazsa örnek ekleyip karşılaştır.

## Neden matematik ve kod

Mekanizmanın iki ön koşulu var: doğruyu söyleyen bir kural ve soruyu ara sıra çözebilen bir model.

Kuralın kurulup kurulamayacağını konunun adı belirlemez, cevabın biçimi belirler. Sonunda karşılaştırılabilecek kısa bir cevap ya da çalıştırılabilir bir test varsa ödül verilebilir. R1'in eğitimine çoktan seçmeli fen soruları girdi; matematiğin içinden ise ispatlar, doğruluklarını belirlemek zor olduğu için dışarıda bırakıldı. Yazı yazmak gibi işlerde güvenilir bir kural kurulamıyor, ödülü bir modele bıraktığın anda da kandırılma riski geri geliyor. R1 ekibi böyle görevlerde insan etiketli örneklere yaslandı ve pekiştirmeli öğrenmeyi yalnız birkaç yüz adım çalıştırdı. Yöntemin kapsamı, doğrulayıcının kurulabildiği alanların kapsamıdır.

Kural kurulabildiğinde de **yavaş** olabilir. Yazılım mühendisliği görevlerinde her aday çözümün derlenip çalıştırılması gerekir. R1'de bu yüzden büyük ölçekli pekiştirmeli öğrenme bu alana pek uygulanmadı ve model orada selefine göre büyük bir iyileşme gösteremedi. Aynı ekip V3.2'de bu bedeli ödedi: 24.667 yazılım görevini gerçek ortamlarda çalıştıran bir düzenek kurdu. Doğrulayıcının varlığı yetmiyor; ucuz olması da gerekiyor, yoksa eğitimin faturasını o belirliyor.

İkinci koşul modelin kendisiyle ilgili. R1 ekibi ilk denemelerini 7 ve 16 milyar parametreli modellerle yaptı ve matematik yarışmasında anlamlı bir gelişme görmedi. Cevaplar uzadıkça bu modeller kendini tekrar ediyor, uzun düşünmeden yararlanamıyordu. 32 milyar ve üstündeki modellerde aynı yöntem işe yaradı. Kuralın kusursuz olması, onunla eğitilecek modelin hazır olduğu anlamına gelmiyor.

## Yeni yetenek mi, daha iyi nişan mı

Bu eğitim modele yapamadığı bir şeyi mi öğretiyor, yoksa zaten yapabildiği şeyi daha isabetle mi seçtiriyor?

Yang Yue ve arkadaşlarının NeurIPS 2025'te sunduğu çalışma bu soruyu 33\. makaledeki kapsama ölçüsüyle yokluyor: her soruya k deneme hakkı verildiğinde en az bir kez çözülen soruların oranı. 7 milyar parametreli bir model, eğitimden önce zor matematik sorularının yüzde 9,9'unu tek denemede, yüzde 67,2'sini 256 denemede çözüyordu. Eğitimin sonunda bu iki sayı 42,5 ve 64,3 oldu.

![İki dikey çizgi arasında bir ölçüm: solda tek deneme, sağda 256 deneme; değerler çözülen soruların yüzdesi. Eğitimden önceki model 9,9'dan 67,2'ye dik bir çizgiyle çıkar. Eğitimden sonraki model 42,5'ten 64,3'e daha yatık bir çizgiyle çıkar. Çizgiler sağ uca yakın kesişir: tek denemede eğitilmiş model 32,6 puan önde, 256 denemede 2,9 puan geridedir. Altta uçların ölçüm olduğu, aradaki çizgilerin yalnız iki ucu bağladığı ve kesişmenin yerini göstermediği yazılıdır.](assets/kapsama-egrileri.svg "Şekil 3 — Az denemede kazanç, çok denemede kayıp")

Şekil 3 bu dört sayıyı gösteriyor: ilk denemede büyük bir kazanç, sınırda küçük bir kayıp. Ölçüm eğitimde kullanılan sorularda yapıldı; modelin hiç görmediği sorularda da yön aynı (10,2 ve 69,1'den 28,3 ve 63,9'a). Çalışma benzer bir kesişmeyi kodda ve görsel akıl yürütmede de buluyor: eğitilmiş model az denemede önde başlıyor, eğrisi erken düzleşiyor, deneme sayısı büyüdükçe temel model yetişip geçiyor.

Doğruyu ödüllendirmek neden başka doğruları kaybettirsin? Çünkü ödül yalnız üretilen cevaba gider. Modelin, doğru çözüm yolunu yüzde bir ihtimalle bulduğu bir soru düşün. On altı cevaplık bir grupta bu yolun hiç görünmeme olasılığı 0,99'un 16\. kuvveti, yani yüzde 85'tir. Görünmeyen yol ödül alamaz. Göründüğünde sert itilir, ama model bu soruyla yeniden karşılaşana kadar öteki sorularla da güncellenir ve oralarda sık görünen doğru yollar güçlenir. Bütün sorular aynı ağırlıkları paylaştığından, orada güçlenen alışkanlık bu soruda da öne geçebilir. Olasılıkların toplamı bir olduğu için nadir yolun payı küçülür ve yol, yeterince ödül alamadan kaybolabilir.

Sonucu kurgu sayılarla görelim. Eğitim, A sorusunun tek denemede çözülme olasılığını 0,3'ten 0,9'a çıkarsın, B'ninkini 0,01'den 0,001'e indirsin. Tek denemede ortalama 0,16'dan 0,45'e yükselir. 256 denemede A her iki durumda da çözülür; B'nin en az bir kez çözülme olasılığı ise 0,92'den 0,23'e düşer. Ortalama kapsama 0,96'dan 0,61'e iner. Eğitim **örnekleme verimliliğini** artırmış, nadir yolu da bu kadar denemede karşısına çıkmayacak kadar seyrekleştirmiştir. Temmuz 2026 tarihli bir ön baskı da kaybın, temel modelin ender çözebildiği sorularda toplandığını ölçüp aynı nedeni öneriyor.

İki itiraz akla geliyor ve ikisi de sınanmış. Belki temel model doğru cevabı şansla buluyordur? Ekip, ilkokul matematiğinde modellerin en zorlandığı soruların doğru çözümlerini elle okudu. Temel modelin çözdüğü 25 sorunun 24'ünde, eğitilmiş modelin çözdüğü 25 sorunun 23'ünde en az bir geçerli çözüm vardı. Yarışma sorularında aynı okuma 6'da 5 ve 6'da 4 verdi; orada kanıt daha ince. Belki de azalan yalnız çeşitliliktir? Eğitilmiş modelin sıcaklığı, cevapları temel modelinki kadar çeşitlenene dek yükseltilince fark biraz kapandı ama sürdü. Çeşitlilik kaybı daralmanın bir kısmını açıklıyor, hepsini değil.

Aynı çalışma bir de karşıt örnek veriyor. Daha güçlü bir modelin uzun çözümleriyle eğitilen küçük bir model, yani **damıtma** (distillation) yoluyla öğrenen model, temel modelin eğrisinin belirgin biçimde üstüne çıkıyor. Sınır aşılabiliyor; bunu yapan, öğretmenin getirdiği yeni kalıplar.

Karşı tarafın da ölçümü var. Mingjie Liu ve arkadaşlarının yine NeurIPS 2025'te sunduğu ProRL çalışması, 1,5 milyar parametreli bir modeli iki binden fazla adım boyunca matematik, kod, fen, mantık bulmacaları ve talimata uyma görevleriyle eğitti. Eğitimde hiç görülmemiş bir bulmaca türünde, başlangıç modeli 256 denemede bile tek soru çözemezken eğitilmiş model çözmeye başladı; başka görevlerde güçlenen alışkanlıklar buraya da taşınmıştı. Yalnız başlangıç modeli ham bir temel model değildi: DeepSeek-R1'in çözümleriyle damıtılmış, zaten akıl yürüten bir modeldi. Bulmacalardaki ilk başarısızlıkların bir kısmı da cevabı istenen biçimde yazamamaktan geliyordu.

İki sonuç yan yana konduğunda çelişkiden çok bir koşul çıkıyor. ProRL'nin kendi ölçümünde sınır, modelin başta zayıf olduğu görevlerde genişliyor; zaten güçlü olduğu yerde, özellikle matematikte, değişmiyor ya da daralıyor. Bu, Yue ve arkadaşlarının gördüğü tablo. Farkı tek başına süreyle açıklamak da zor: Yue'nin çalışması kesişmeyi 32 milyar parametreli, uzun eğitilmiş bir modelde de ölçtü. Dönemin en güçlülerine yakın bir modelde ise eğriler kesişmedi, ama kazanç deneme sayısı arttıkça eridi. Geriye üç değişken kalıyor: eğitimin hangi modelden başladığı, ne kadar sürdüğü ve görevlerin çeşitliliği.

Aralık 2026 itibarıyla soru açık. Yeni yeteneğin neye benzeyebileceğini gösteren bir örnek de var: iki metin işlemini ayrı ayrı yapabilen bir model, ödülle eğitilince daha önce görmediği biçimde ikisini art arda yapmayı öğrenebiliyor.

Böyle iddiaları okurken iki şeye bak. Birincisi, hangi deneme sayısından söz edildiği. "Hangi model daha kullanışlı" sorusunun cevabı ilk denemedeki başarıdır, çünkü çoğu üründe yüzlerce aday arasından doğruyu seçecek bir sınayıcı yoktur. "Eğitim yeni bir yetenek ekledi mi" sorusunun cevabı ise sınırdadır ve onu ancak çok sayıda denemeyle görebilirsin. İkincisi, hangi soruların eklendiği ve hangilerinin kaybolduğu; toplam oran bu ikisini birbirine götürür. Yue'nin 30 soruluk AIME 2024 ölçümünde, soru başına 1.024 denemede temel model 23, eğitilmiş model 19 soru çözdü ve 19'un hepsi 23'ün içindeydi: dört kayıp, yeni soru yok. O ölçümde eğitim dağılımı gerçekten değiştirmişti, ama yaptığı, zaten bulunabilen doğruları sıklaştırmaktı.

### Sırada ne var

Burada puanı hep bir kural verdi ve kuralın kurulabildiği yer dardı. 33\. makalede ise adayları puanlayan doğrulayıcı bir modeldi. Cevap anahtarı olmayan bir soruda modelin cevabını yine bir model denetleyebilir mi, hatta model kendi cevabını denetleyebilir mi? Sonraki makale bunu ele alıyor.

## Kaynakça

- Lambert, N., Morrison, J., Pyatkin, V., Huang, S., Ivison, H., Brahman, F. ve ark. (2024). *Tulu 3: Pushing Frontiers in Open Language Model Post-Training*. arXiv:2411.15124. [Bağlantı](https://arxiv.org/abs/2411.15124)
- Zelikman, E., Wu, Y., Mu, J. & Goodman, N. D. (2022). *STaR: Bootstrapping Reasoning With Reasoning*. NeurIPS 2022. [Bağlantı](https://papers.nips.cc/paper_files/paper/2022/hash/639a9a172c044fbb64175b5fad42e9a5-Abstract-Conference.html)
- DeepSeek-AI (Guo, D., Yang, D., Zhang, H. ve ark.) (2025). *DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning*. Nature, 645, s. 633–638; ek bilgi dosyasıyla birlikte. [Bağlantı](https://www.nature.com/articles/s41586-025-09422-z)
- Baker, B., Huizinga, J., Gao, L. ve ark. (2025). *Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation*. arXiv:2503.11926. [Bağlantı](https://arxiv.org/abs/2503.11926)
- Shao, Z., Wang, P., Zhu, Q. ve ark. (2024). *DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models*. arXiv:2402.03300. [Bağlantı](https://arxiv.org/abs/2402.03300)
- DeepSeek-AI (2025). *DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models*. arXiv:2512.02556. [Bağlantı](https://arxiv.org/abs/2512.02556)
- Yue, Y., Chen, Z., Lu, R., Zhao, A., Wang, Z., Yue, Y., Song, S. & Huang, G. (2025). *Does Reinforcement Learning Really Incentivize Reasoning Capacity in LLMs Beyond the Base Model?*. NeurIPS 2025. [Bağlantı](https://papers.nips.cc/paper_files/paper/2025/hash/537d5aa768c2d534016a4d06f87bc8fb-Abstract-Conference.html)
- Zhou, T. (2026). *When RLVR Shrinks the Reasoning Boundary: Diagnosing Pass@k Inversion*. arXiv:2607.20543. [Bağlantı](https://arxiv.org/abs/2607.20543)
- Liu, M., Diao, S., Lu, X., Hu, J., Dong, X., Choi, Y., Kautz, J. & Dong, Y. (2025). *ProRL: Prolonged Reinforcement Learning Expands Reasoning Boundaries in Large Language Models*. NeurIPS 2025. [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2025/hash/1a22b912945fb7c0bdd079e792b31b6f-Abstract-Conference.html)
- Yuan, L., Chen, W., Zhang, Y. ve ark. (2025). *From f(x) and g(x) to f(g(x)): LLMs Learn New Skills in RL by Composing Old Ones*. arXiv:2509.25123. [Bağlantı](https://arxiv.org/abs/2509.25123)
