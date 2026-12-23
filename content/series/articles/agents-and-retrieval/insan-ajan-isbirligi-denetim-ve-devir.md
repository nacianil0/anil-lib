---
article_id: article_12656b45-1598-4fba-a45c-46e7acb5ac99
title: "İnsan-Ajan İşbirliği: Denetim ve Devir"
slug: insan-ajan-isbirligi-denetim-ve-devir
category: agents-and-retrieval
level: intermediate
reading_order: 59
summary: "Ajan bir işi ne zaman kendi yapmalı, ne zaman insana sormalı? Yüz görevlik küçük bir hesapla devrin neyi kazandırıp neyi harcadığını kurar, insanla yapay zekânın birlikte çalıştığı deneylerle sınar."
tags:
  - insan-ajan-isbirligi
  - devir-karari
  - ozerklik-duzeyi
  - denetim
  - tamamlayicilik
content_hash: sha256:56554928a9bf6a58c9ccffb88a844532b6ca35bd7c15e4aa48a3ba85fbf06714
classification_version: 1
classification_batch: 14
revised_at: "2026-12-24"
revision_note: "Devrin hesabına yanlışın ve sormanın bedeli girdi. Güven puanının sıralaması ile kalibrasyonu ayrıldı. Açıklamanın ve işi kullanıcıya yaptırmanın etkisi düzeltildi."
---
## Onay ne zaman istenmeli

Bir kod ajanına iş verdin. Dosya değiştirmeden önce soruyor, onaylıyorsun. Test çalıştırmadan önce soruyor, onaylıyorsun. Yirminci soruda artık metni okumuyorsun ve o soru bir klasörü silmekle ilgili. Öbür uçta hiç sormayan bir ajan var; o da klasörü kimseye haber vermeden siliyor. İki ucun da bedeli var.

"Bu ajan ne kadar yetenekli?" sorusu arada bir yer seçmeye yetmez, çünkü çok yetenekli bir ajan da yanılır ve bazı yanlışlar geri alınmaz. Her adımda sorulacak soru daha dar: bu işi kime bırakmak daha az zarar verir?

## Özerklik bir tasarım kararıdır

Ölçütlerde yüksek puan alan bir ajan, her eylemden önce sormak zorundaysa düşük özerkliklidir. Yetenek ajanın ne kadarını yapabildiğini, özerklik ne kadarına izin verildiğini anlatır; ikincisini düzeni kuran kişi seçer. Bir çalışma bu seçimi, insana kalan role bakarak beş düzeye ayırıyor (Feng, McDonald ve Zhang, 2025; dergi makalesi değil, bir enstitünün deneme dizisi). **Operatör** her adımı kendisi seçer, ajan uygular. **İşbirlikçi** planı ve işi ajanla paylaşır. **Danışman**, işi yürüten ajana tercihini ya da uzmanlığını söyler. **Onaylayıcıya** ancak riskli ya da önceden belirlenmiş eylemlerde sorulur. **Gözlemci** izler, ajan tam özerktir.

![Beş satırlı tablo; yukarıdan aşağıya ajanın özerkliği artar. Sütunlar: insanın rolü, işi kim yürütür, ajan ne zaman sorar. Operatör: insan her adımı seçer, ajan uygular; her adımda sorar. İşbirlikçi: plan ve iş paylaşılır; plan ve iş boyunca sorar. Danışman: ajan yürütür, insan yol gösterir; tercih ya da uzmanlık gerekince sorar. Vurgulu onaylayıcı satırı: ajan yürütür, riskli eylemde durur; riskli ya da önceden belirlenmiş eylemde sorar. Gözlemci: ajan tam özerk, insan izler; hiç sormaz. Sağda çift başlı ok: yukarı doğru insanın yükü, aşağı doğru saldırı yüzeyi büyür.](assets/ozerklik-ekseni-bes-rol.svg "Şekil 1 — Özerklik ekseni: aşağı inildikçe saldırı yüzeyi, yukarı çıkıldıkça insan yükü büyür")

Şekil 1'de aşağı indikçe insanın işi azalır, ama 58\. makaledeki saldırı yüzeyi büyür: kimsenin bakmadığı her eylem, bir web sayfasına gizlenmiş talimatın gerçekleşebileceği bir yerdir.

Bütün işe tek bir rol vermen gerekmez. Bir iş dört aşamaya ayrılabilir: bilgiyi toplamak, çözümlemek, karar vermek, uygulamak. Hava trafik kontrolünü örnek alan klasik bir çalışma, karar ve uygulamada yüksek otomasyonu yalnız riski düşük durumlar için öneriyor; bilgi toplama ve çözümlemede ise sistem çok güvenilirse yüksek otomasyonu uygun buluyor (Parasuraman, Sheridan ve Wickens, 2000). Ajan yüz dosyayı sormadan okuyup özetleyebilir. Hangisinin silineceğini seçmek ve silmek ayrı aşamalardır; onay oraya konur.

Ürünlerde bu seçim bir ayardır. Bir sağlayıcının kod ajanını, Aralık 2026'daki belgesinden okuyalım. Elle onay kipi çoğu düzenleme, komut ve ağ erişiminden önce sorar. Oto kipte insanın yerine bir sınıflandırıcı bakar; terminalde yerleşik başlangıç ayarı artık budur. Plan kipinde model dosyaları okur, komut çalıştırıp araştırır ve düzenlemeye plan onaylanınca başlar. Bu kip bir kilit değildir: araştırırken çalışan bir komut dosya değiştirebilir. Kesin sınırı 58\. makaledeki yalıtım koyar.

Şirket başlangıç ayarını elle onaydan oto kipe 2026 yazında çevirmeye başladı ve gerekçesi baştaki sahneye benziyor. Kullanıcılar izin isteklerinin yüzde 97'sini onaylıyordu. Bir deneyde 1.053 ücretli katılımcının oturumundaki sorulardan biri açıkça tehlikeli bir komutla değiştirildi; yüzde 14'ü durdurdu. Bu pay oturumun başlarında yüzde 17 dolayındaydı, elli ve daha çok istekten sonra yüzde 5'e indi. Sınıflandırıcı aynı komutların yüzde 89'unu durdurdu. Ölçümü sağlayıcının kendisi yaptırdı, hakemden geçmedi ve katılımcılar kendi projelerinde çalışmıyordu; kendi dosyasını koruyan biri daha dikkatli olabilir. Yine de sayılar yaygın bir sezgiyi zayıflatıyor. Çok soru sormak yavaş ama güvenli görünür; oysa her onay biraz dikkat harcar ve okunmadan verilen onay kimseyi korumaz. Az ve yerinde sormak gerekir. Neresi yerindedir, onu bir hesap söyler.

## Devir: kim tahmin etmeli

Bir modelin emin olmadığında "geçiyorum" diyebilmesi eski bir fikirdir; adı **reddederek öğrenme** (rejection learning). Böyle bir model kendi güvenine bakar, işin kime kalacağını bilmez. **Devretmek** (defer) ise işi belli birine bırakmaktır ve ancak o kişi bu işte daha iyiyse kazandırır. İnsanın zayıf ya da yanlı olduğu bir alt kümede, model emin olmasa bile kendisi tahmin etmelidir (Madras, Pitassi ve Zemel, 2018).

Farkı küçük, uydurma sayılarla görelim. Yüz görev var. Model yetmişinde emin ve orada yüzde 95 doğru: 3,5 hata. Otuzunda emin değil ve orada yazı tura atıyor: 15 hata. İnsan yüz görevin ortalamasında yüzde 85 doğru. Her görevi model yaparsa 18,5, her görevi insan yaparsa 15 hata çıkar.

Kural "emin değilsen devret" olsun. İnsan o otuz görevde modelin bilmediği şeyleri biliyor ve yüzde 80 doğruysa toplam 3,5 + 30 × 0,20 = 9,5 hata kalır. Hata neredeyse yarıya iner ve insan yalnız otuz göreve bakar.

Şimdi insanın ortalaması yine yüzde 85 kalsın, yalnız hataları yer değiştirsin: modelin zorlandığı otuz görevde o da zorlansın ve yüzde 55 doğru olsun, öbür yetmişinde o ölçüde daha az yanılsın. Kural aynı, devredilen görev sayısı aynı. Hata kaça iner? 3,5 + 30 × 0,45 = 17. Çünkü devrin kazancı, devredilen görevlerde insanın modelden ne kadar iyi olduğudur. İlk durumda fark otuz puan, kazanç 9 hata; ikincide fark beş puan, kazanç 1,5 hata.

![Üstte 100 görevlik uydurma örnek. Model emin olduğu 70 görevde yüzde 95, emin olmadığı 30 görevde yüzde 50 doğru; insan ortalamada yüzde 85, o 30 görevde ya yüzde 80 ya yüzde 55 doğru. Altta dört politika için hata, devir sayısı ve hata artı sormanın bedeli; yirmi devir bir hata sayılıyor. Yalnız model: 18,5 hata, 0 devir, toplam 18,5. Yalnız insan: 15 hata, 100 devir, toplam 20. Emin değilse devret, insan orada yüzde 80 doğru: 9,5 hata, 30 devir, toplam 11. Emin değilse devret, insan orada yüzde 55 doğru: 17 hata, 30 devir, toplam 18,5.](assets/devir-karari-dort-politika.svg "Şekil 2 — Devir kararı bir kayıp hesabıdır ve kazanç insanın nerede yanıldığına bağlıdır")

Şekil 2'nin son sütunu sormanın bedelini de sayıyor. Yirmi soru bir hataya mal oluyor diyelim. Her işi insana vermek 15 + 5 = 20 eder; hatası az olsa da en pahalı yol budur. İlk devir 9,5 + 1,5 = 11, ikincisi 17 + 1,5 = 18,5 eder: hiç sormayan modelle başa baş.

Demek ki hesabın iki doğruluğa ihtiyacı var, modelinkine ve insanınkine. Modelin güveni olsa olsa birincisini söyler. İnsan her görevde aynı derecede iyiyse ikincisi tek bir sayıdır: genel doğruluğunu bilir, modelin bunun altında kaldığı görevleri ona bırakırsın. İnsan da bazı görevlerde zayıfsa ortalaması yetmez, devredilen görevlerdeki doğruluğu gerekir.

Buraya kadar her yanlışı bir saydık. Oysa yanlış bir taslak düzeltilir, silinen dosya geri gelmeyebilir. Modelin bir eylemde yüzde 5, insanın yüzde 2 yanıldığını düşün; bir soru 1 birime mal olsun.

- Yanlışın bedeli 10 birimse yapmak ortalama 0,5 birim, sormak 1 + 0,2 = 1,2 birim kaybettirir. Ajan yapmalı.
- Yanlışın bedeli 100 birimse yapmak 5 birim, sormak 1 + 2 = 3 birim kaybettirir. Ajan sormalı.

Kural buradan çıkıyor: iki yanılma payının farkı, yanlışın bedeliyle çarpılınca bir sorunun bedelini geçiyorsa sor. Bu örnekte sınır 1 / 0,03, yani 33 birim dolayında. Geri alınamaz bir eylemde bu yüzden model yüzde 95 emin olsa da sorulur. Tersi de geçerli: model yazı tura atarken insan yüzde 80 doğru olsa bile, yanlış tek tuşla geri alınıyor ve 1 birime mal oluyorsa denemek 0,5, sormak 1,2 birimdir.

Açık kaynaklı bir web ajanı bu hesabın kaba bir hâlini eylemlerin üstüne yazıyor; adı **eylem koruması** (action guard). Sayfa kaydırmak geri alınabilir diye işaretli, sorulmadan yapılır. Dosya yüklemek geri alınamaz, hep insana sorulur. Düğmeye basmak ikisinden biri olabilir; ona önce bir model bakar, gerekirse insana sorar (Magentic-UI: Mozannar ve arkadaşları, 2025; hakemli değil). Para göndermek ya da başkasının adına yazmak gibi yetki işlerinde ise bu hesap yapılmaz: model daha az yanılsa bile kararın sahibine sorulur.

51\. makaledeki örnek de böylece üçüncü bir seçenek kazanıyor. Orada işin gerçekten bitmiş olma olasılığı 0,70'ti; durmanın değeri 0,70, bir tur daha çalışmanınki 0,80 çıkıyordu. İnsan işi yüzde 90 doğru bitiriyor ve dikkati 0,15'e mal oluyorsa devretmenin değeri 0,75'tir. Ajanın kendi hatasını düzeltme şansı yarı yarıyayken devam etmek daha iyi. O şans onda bire inerse devam etmenin değeri 0,68'e düşer ve en iyi eylem devretmek olur. Ajanın içinde bu sayıları hesaplayan bir parça yok, o yalnız önündeki metne bakıp sonraki metni yazıyor. Sormanın sınırını bu yüzden kural olarak dışarıdan koymak gerekir.

## Bütün, parçalarını geçiyor mu

İnsan ile yapay zekâ birlikte çalışınca ikisinin iyisinden de iyi bir sonuç bekleriz. Bunun adı **tamamlayıcılık** (complementary performance) ve nadir görülüyor. Aldatıcı yorumları ayıklama işinde insan yüzde 51, model 87, ikisi birlikte 75 doğruydu (Bansal ve arkadaşlarının 2021'deki tablosundan). Takım insanı geçti, modelin gerisinde kaldı.

Bir meta-analiz, yani ayrı ayrı yapılmış deneyleri tek ölçekte toplayan bir çalışma, 106 deneye bakıyor (Vaccaro, Almaatouq ve Malone, 2024). Deneyler başka başka şeyler ölçtüğü için her farkı kendi verisinin yayılımına bölüyor; çıkan sayının adı **etki büyüklüğü** (effect size). Sıfır, fark yok demek; 0,2 küçük, 0,5 orta, 0,8 büyük sayılır. Bir deneyde birkaç koşul olabildiği için 106 deneyden 370 karşılaştırma çıkıyor.

![Yedi satırlı nokta ve yüzde 95 güven aralığı şeması; ortadaki çizgi sıfır, sağı insan ile yapay zekânın birlikte çalışmasının lehine. İlk grup takımı ikisinin iyisiyle karşılaştırır: bütün deneyler eksi 0,23; karar görevleri eksi 0,27; üretim görevleri artı 0,19 ve aralığı sıfırı içerir; insan daha iyiyken artı 0,46; yapay zekâ daha iyiyken eksi 0,54. İkinci grup takımı taraflardan biriyle karşılaştırır: yalnız insana göre artı 0,64; yalnız yapay zekâya göre artı 0,30 ve aralığı sıfırı içerir.](assets/butun-parcalarini-gecmiyor.svg "Şekil 3 — Bütün, parçalarını ortalamada geçmiyor; nerede geçtiği ölçülmüş")

Şekil 3'te üç soru var ve cevapları ayrı. Yapay zekâ insana yardım ediyor: takımın yalnız insana göre etkisi artı 0,64. İnsanın yapay zekâya bir şey katıp katmadığı belli değil: yalnız yapay zekâya göre etki artı 0,30, ama güven aralığı sıfırı da içeriyor. İkisini birleştirmek ise ortalamada, daha iyi olanı tek başına çalıştırmaktan daha kötü: eksi 0,23.

Ortalamanın yönünü çoğunlukla kimin daha iyi olduğu belirliyor. İnsan tek başına daha iyiyken birleşim kazandırıyor, yapay zekâ daha iyiyken kaybettiriyor. Birkaç seçenekten birinin seçildiği karar görevlerinde kayıp var; açık uçlu üretimde işaret artı, kanıt zayıf. Deneyler 2020 ile 2023 ortası arasından, yani çok adımlı ajanlar yaygınlaşmadan önce, ve sonuçları birbirinden çok farklı. Bu ortalama kendi işinde ne olacağını söylemez.

Bir de düzen farkı var. Bu deneylerin yüzde 95'inden çoğunda insan modelin önerisini görüyor, sonra son kararı kendisi veriyor. Şekil 2'de ise her görevi tek bir taraf yapıyor. İki düzen başka yerden kaybeder: birinde insan yanlış öneriye uyar, öbüründe insana kötü olduğu iş düşer. Meta-analizde işi baştan bölen yalnız üç deney vardı ve bunlar bir sonuca varmaya yetmiyor. Devrin işe yaradığı bir ölçüm ise var: model, insanın daha iyi tanıyacağını kestirdiği görüntüleri ona bıraktı. Bırakılan görüntülerde insan yüzde 85, model 60 doğruydu. Ekip toplamda yüzde 80'e çıktı; model tek başına 76, insan 67'deydi (Hemmer ve arkadaşları, 2023).

Öneri düzeninde takım neden modeli geçemiyor? İlk neden, insanın da aynı yerde zorlanması. Bir gelir tahmini deneyinde insanlar yüzde 65, model 75 doğruydu. Modelin güven puanı gösterilince insanlar düşük puanlı tahminlere daha az uydu, yani puanı doğru okudular. Takım yine de modeli geçemedi, çünkü modelin en az emin olduğu örneklerde bile insanlar ondan iyi değildi. Yazarlara göre kazanç, insanın modelin hatalarını kapatacak kendine özgü bir bilgi getirmesine bağlı olabilir (Zhang, Liao ve Bellamy, 2020).

İkinci neden uymak. Model yanlışken önerisini kabul etmeye **aşırı güvenme** (overreliance) denir. Bir deneyde katılımcılar yemek fotoğrafındaki karbonhidrat kaynağını arıyordu. Öneriyi açıklamasıyla birlikte görenler, modelin yanıldığı durumların yüzde 64'ünde ona uydu. Öneriyi görmek için beklemeye, onu ayrıca istemeye ya da önce kendi cevabını yazmaya zorlananlarda bu pay yüzde 48'e indi. Bu **bilişsel zorlama** (cognitive forcing) işin öbür yarısında, kaynağın yerine ne konacağını seçerken anlamlı bir fark yaratmadı. Modelin yanıldığı durumlarda en iyi sonucu, onu hiç görmeyenler aldı (Buçinca, Malaya ve Gajos, 2021).

Modelden bir de gerekçe istemek çözüm gibi görünür. Bansal ve arkadaşlarının bira yorumu deneyinde insan yüzde 82, model 84 doğruydu; öneri ile güven puanı takımı 89'a çıkardı, yani burada tamamlayıcılık vardı. Açıklama eklemek bunun üstüne bir şey koymadı. Kazanç, insanın model yanlışken karşı çıkıp kendi cevabını korumasından gelir; açıklama ise model haklıyken de haksızken de insanı öneriye yaklaştırdı. İkna etti, ayırt etmeyi öğretmedi.

Bunun zararı büyük olasılıkla insanın modele baştan ne kadar uyduğuna bağlı. Zaten uyan insan, model yanlışken de uyar. Öneriyi çoğu kez geri çeviren insanda ise aynı yaklaşma işe yarayabilir. İki yüz kişilik bir deneyde açıklama, modelin haklı olduğu anlaşmazlıklarda onun cevabına geçmeyi yüzde 30'dan 39'a çıkardı. Açıklama görenler kendi ilk cevaplarına göre 2,45 puan kazandı, görmeyenler 1,56 puan kaybetti; son cevapların doğruluğu ise iki grup arasında anlamlı biçimde ayrışmadı (Schemmer ve arkadaşları, 2023).

## Ajan sorar, ajan durur

Şimdiye kadar çoğunlukla model öneriyor, insan karar veriyordu. Ajanda iş ters yöne akar: ajan yürütür, gerektiğinde insana döner. Bilgi eksikse sorar, işi yapamıyorsa bırakır, işlem kullanıcının elindeyse ona yaptırır. Bunlar ayrı becerilerdir ve ayrı ölçülmüştür.

Sormakla başlayalım. Talimat eksikse yapılacak şey bir **netleştirme sorusu** (clarifying question) sormaktır. Bir çalışma 55\. makaledeki sorun kayıtlarından bilgi çıkararak **eksik belirtimli** (underspecified) kayıtlar üretti: elde kalan, bir uzmanın bile çözmesine yetmiyordu. En iyi model, yalın istemle, eksik kayıtların yüzde 44'ünü fark etmedi; soru sorması güçlü biçimde söylenince bu pay yüzde 18'e indi. Sormak işe yarıyor, ama her şeyi geri getirmiyor. Kaydın tamamını gören en iyi model sorunların yüzde 68'ini çözüyordu. Bilgi çıkarılınca bu 40'a düştü, sorabilince 61'e çıktı: kaybedilen 28 puanın 21'i geri geldi. Denenen altı modelin üçünde geri gelen pay yarının altında kaldı. Soruları da her şeyi bilen, bir modelin canlandırdığı kullanıcı cevaplıyordu; gerçek bir kullanıcı bu kadar iyi cevap vermeyebilir (Vijayvargiya ve arkadaşları, 2026).

Araç çağrılarında da benzer bir şey görülüyor. On kişinin yüz arayüz için yazdığı bin talepte, sorunlu olanların yüzde 56'sında gereken bilgi eksikti ve modeller sormak yerine onu uydurmaya eğilimliydi. Engelle karşılaşınca sormasını söyleyen kısa bir yönerge, bilgi eksik olduğunda bir modelin doğru son cevap oranını 0,18'den 0,46'ya çıkardı (Wang ve arkadaşları, 2025). Eksiklik her zaman kullanıcının cümlesinde de durmaz. Seyahat planlayan bir ajan o gün uçuş olmadığını ancak arayınca öğrenir ve soru o anda doğar: varış yerini değiştirelim mi (Zhang ve arkadaşları, 2024)?

Bırakmak daha zor bir denge. 54\. makalede, isteme "yapılamazsa dur" yazılınca model yapılabilir görevlerin yüzde 54,9'unu yapılamaz ilan ediyordu; yazılmayınca yapılamaz görevlerin yarısından çoğunu fark etmiyordu. Karşıda yardım edecek biri varsa durmak kazanca dönebilir. Eylem korumalı web ajanı 162 genel asistan görevinin yüzde 30'unu kendi başına bitirdi, elinde ek bilgi olan bir kullanıcıya danışabilince yüzde 52'sini. Görevlerin yüzde 10'unda yardım istedi, yüzde 18'inde son cevabı kullanıcıdan aldı. Bu kullanıcıyı da bir model canlandırıyordu.

Yaptırmanın da kendi bedeli var. Bir telefon destek ölçütünde aynı sorunlar iki türlü denendi. Bütün araçlar ajandayken işlerin yüzde 52'si çözüldü; ajan aynı işlemleri kullanıcıya tarif edip yaptırınca yüzde 34'ü. Aradaki 18 puan, işi başkasına anlatarak yürütmenin bedeli (Barres ve arkadaşları, 2026). Güvenilirlik de telefonda daha hızlı eriyor. 47\. makaledeki pass^k ölçüsüyle, yani aynı işi k kez deneyip hepsinde başarma payıyla, tek denemeden dört denemeye geçince perakendede başarı 0,74'ten 0,53'e, havayolunda 0,56'dan 0,40'a, telefonda 0,34'ten 0,19'a iniyor. Üç alanda da kullanıcıyı bir model canlandırıyor ve telefonda bu kullanıcı en az hatayı yapıyor; düşüş onun yanlışlarından çok, tarif edip yaptırmanın zorluğunu gösteriyor.

## Denetim: izi kim okur

Hangi rolü seçersen seç insana bir iş kalıyor: ajanın adım adım kaydını, yani izini okumak. 57\. makalede cevabı dışarıdan bulan bir koşu ancak bu kayıtta görünüyordu. Peki insan izi okuyunca yanlışı buluyor mu?

Kısmen. On iki kişilik bir çalışmada katılımcılar bir web ajanına üç görev yaptırıp sonucu onayladı. Küçük ama sonucu değiştiren yanlışlar gözden kaçtı; bir görevde tamamlanan on iki denemenin onu yanlış bitti. Yanlış cevabı doğru sananlar çoğu kez ajanın izlediği yolun makul olduğunu söylüyordu. Oysa her adımın makul görünmesi, sepete doğru ürünün girdiğini göstermez; sonucu istenen şeyle ayrıca karşılaştırmak gerekir. Daha iyi bir ekran yanlışı daha çabuk buldurdu, ama kararları belirgin biçimde daha doğru yapmadı; insanların eminliğini ise artırdı (Grunde-McLaughlin ve arkadaşları, 2026; hakemli olmayan ön baskı).

Tek soruluk cevaplarda da insan, modelin nerede yanıldığını modelin kendisinden kötü seziyor. Bunu görmek için güven puanına iki ayrı soru sormak gerekir. "Yüzde 80 eminim" denen cevapların gerçekten yüzde 80'i doğru mu? Buna **kalibrasyon** denir. Doğru cevaplar yanlışlardan daha yüksek puan alıyor mu? Bu da **ayırt etme**dir ve ölçüsü **eğri altı alan**dır (AUC): biri doğru biri yanlış iki cevap al, doğru olanın daha yüksek puan almış olma olasılığına bak. 0,5 yazı turadır, 1 kusursuzdur.

Bir deneyde modellerin eğri altı alanı 0,75 ile 0,78 arasındaydı. Modelin açıklamasını okuyup cevabın doğruluğuna puan veren insanlar 0,59 ile 0,60 arasında kaldı (Steyvers ve arkadaşları, 2025). Yazarlar iki açık adlandırıyor. **Kalibrasyon açığı** (calibration gap), insanların modele biçtiği güvenle modelin kendi güveni arasındaki farktır; insanlar modelin doğruluğunu abartıyordu. **Ayırt etme açığı** (discrimination gap), doğruyu yanlıştan ayırmadaki farktır. Açıklamayı uzatmak insanın inancını artırdı, ayırt etmesini artırmadı. Toplanan cevaplardan, dili modelin güvenine uyanlar seçilince ("emin değilim", "kısmen eminim") iki açık da daraldı.

Son sorun ölçek. Bir insan bir izi okuyabilir, binlerce ajanın izini okuyamaz. Önce kayıt gerekir. Bir çalışma bunun üç aracını sayıyor: çıktının hangi ajandan ve kimin adına geldiğini gösteren **ajan kimliği**, gerçek zamanlı izleme ve etkinlik kaydı. Üçünün de mahremiyet bedeli var ve kaydı tutana güç veriyor (Chan ve arkadaşları, 2024). Sonra seçmek gerekir: 57\. makaledeki kayıt 2,5 milyar token tutuyordu; bölümlerin onda birini bir model okudu, insanlar da onun işaretlediklerinden küçük örnekleri denetledi.

## Kalibrasyon devir ölçüsü olabilir mi

Kısmen. Modelin güven puanı hangi görevin şüpheli olduğunu söyleyebilir; o görevi kimin daha iyi yapacağını söylemez.

İlk yarısı bile iki ayrı özellik ister. Hangi görevlerin devredileceğini ayırt etme belirler: model, yanılacağı göreve daha düşük puan veriyor mu? Devrin hangi puanda başlayacağını kalibrasyon belirler: 0,60 puan alan görevlerin gerçekten yüzde 60'ı doğruysa, bu sayıyı insanın yüzde 80'iyle karşılaştırabilirsin.

Şekil 2'nin yüz göreviyle iki model düşün. İkisi de aynı cevapları veriyor, puanları farklı. Birincisi her göreve 0,815 yazıyor. Ortalama doğruluğu da tam bu olduğu için kalibrasyonu kusursuz; ama puanlar görevleri ayırmadığından otuz görevi rastgele devreder ve 70 × 0,185 + 30 × 0,15 = 17,45 hata kalır. İkincisi yetmiş kolay göreve 0,99, otuz zor göreve 0,80 yazıyor. Zorlarda gerçekte yüzde 50 doğru, yani kendini fazlasıyla abartıyor. Yine de en düşük puanlı otuz görev tam doğru otuzdur ve insan orada yüzde 80 doğruysa hata 9,5'e iner. Bu modelin kusuru eşikte çıkar: "0,70'in altını devret" dersen hiçbir görevi devretmez.

Böyle bir puanı elde etmek de kolay değil. 13\. makaledeki tercih eğitimi modelin olasılıklarını çarpıtabiliyor. Modele yüzde kaç emin olduğunu sormak üç bilgi kümesinde işe yaradı: söylediği yüzde, aynı soruyu on kez sorup en sık çıkan cevabın payına bakmaktan daha iyi tuttu ve kalibrasyon hatası çoğu durumda yarıya indi. Açık bir modelde kazanç daha dağınıktı (Tian ve arkadaşları, 2023). Başka bir çalışmada ise söylenen yüzdeler 80 ile 100 arasına, beşin katlarına yığılıyordu ve doğruyu yanlıştan neredeyse hiç ayırmıyordu: eğri altı alan 0,52. Modelin iç olasılıklarına bakmak bunu ancak 0,61'e çıkardı (Xiong ve arkadaşları, 2024).

Puan kusursuz olsa da ikinci yarı eksik kalır. Model bir göreve 0,50 yazdığında insanın orada yüzde 55 mi, yüzde 80 mi doğru olduğunu bilemezsin; birinde kazanç beş puan, öbüründe otuz puandır. Göğüs röntgenlerinde beş bulgu için bu denendi. Beşinde de yalnız modelin güvenine bakan devir kuralı, insanın nerede iyi olduğunu da öğrenen kuralın gerisinde kaldı; kalp büyümesinde eğri altı alan 0,87'ye karşı 0,93'tü. Uzman burada bilgisayarda benzetilmişti (Mozannar ve Sontag, 2020).

Şüpheyi görmek doğruyu bulmaya da yetmiyor. Steyvers ve arkadaşlarının deneyinde açıklamanın dili modelin güvenine uyunca insanların eğri altı alanı 0,59–0,60'tan 0,65–0,69'a çıktı, ama çoktan seçmeli sorularda kararları daha doğru olmadı. Bu tür deneylerin toplamında cevapların yüzde 82'si modelinkiyle aynıydı. İnsanlar cevabı değiştirdiklerinde yüzde 33 tutturdular; model aynı sorularda yüzde 39'daydı. Devrettiğin insan önce modelin açıklamasını okuyup ona uyuyorsa, karar dolambaçlı yoldan yine modele kalmış olur.

Bu yüzden insanı ayrıca ölçmek gerekir. Modelin emin olmadığı görevlerden kırk kadarını al, insana modelin cevabını göstermeden çözdür, ikisini de doğru cevaba göre puanla. Bizim hesabımızla kırk görev, yüzde 80 ile yüzde 50'yi ayırmaya yeter. Yüzde 55 ile yüzde 50'yi ayırmak için bin beş yüzden çok görev gerekir; ama o kadar küçük bir fark, yanlış çok pahalı değilse sormanın bedelini zaten karşılamaz.

Sonucu izlenimle değil iki eksenle oku: görev başarısı ve insanın yükü, yani devir sayısı, onay sayısı, gözden geçirme süresi. Yalnız hataya bakarsan Şekil 2'de her işi insana vermek (15) dördüncü politikadan (17) iyi görünür; sormanın bedeli de sayılınca sıra tersine döner. İzlenim de yanıltır: 2025 başındaki araçlarla çalışan deneyimli geliştiriciler yüzde 19 yavaşladı, iş bittiğinde yüzde 20 hızlandıklarını sanıyordu (Becker ve arkadaşları, 2025; hakemli değil).

## İnsan–ajan işbirliğinin disiplini

Bir ajana iş bırakırken kararlar şu sırayla verilir:

1. **Yanlış geri alınabiliyor mu?** Alınabiliyor ve ucuzsa ajan denesin. Geri alınamıyorsa sorsun. İş bir yetki işiyse hesap yapma, sahibine sor.
2. **İnsan bu görevlerde gerçekten daha mı iyi?** Modelin emin olmadığı görevlerden bir örneği insana, modelin cevabını göstermeden çözdür. İnsan daha iyi değilse devretmek hatayı azaltmaz, yalnız sahibini değiştirir.
3. **Soru seyrek mi?** Çoğu onaylanıp geçilen ve yanlışı ucuza geri alınan bir soru türü varsa onu kuraldan çıkar; kalan sorular okunabilsin.
4. **İnsan önerinin etkisinde mi karar veriyor?** Açıklama uyumu artırır; işe yarayıp yaramadığı, insanın modele baştan ne kadar uyduğuna bağlı olabilir. Bağımsız bir karar gerekiyorsa önce insanın cevabını al.
5. **Ajan sormayı biliyor mu?** Bilgi eksikse sormasını açıkça söyle ve eksik talimatla dene.

### Sırada ne var

Bu yazıda her devrin bir bedeli vardı: onay insanın zamanını ve dikkatini, gözden geçirme dakikaları, netleştirme sorusu bir turu, yeniden deneme bir çağrıyı harcadı. Hiçbirini toplamadık. Bir ajan görevinin bütün faturası kaç eder, süresi nereye gider?

## Kaynakça

- Feng, K. J. K., McDonald, D. W. & Zhang, A. X. (2025). *Levels of Autonomy for AI Agents*. Knight First Amendment Institute, "Artificial Intelligence and Democratic Freedoms" deneme dizisi; dergi ya da konferans yayını değildir, okunan sürüm arXiv:2506.12469. [Bağlantı](https://arxiv.org/abs/2506.12469)
- Parasuraman, R., Sheridan, T. B. & Wickens, C. D. (2000). *A Model for Types and Levels of Human Interaction with Automation*. IEEE Transactions on Systems, Man, and Cybernetics — Part A: Systems and Humans 30(3), s. 286–297. [Bağlantı](https://doi.org/10.1109/3468.844354)
- Anthropic (2026). *Choose a permission mode*. Claude Code resmî belgelendirmesi, 23 Aralık 2026'da okundu. [Bağlantı](https://code.claude.com/docs/en/permission-modes)
- Anthropic (2026). *Auto mode is now the default in Claude Code for Pro, Max, Ultra, and Team plans*. Sağlayıcının kendi ölçümü, hakemli değil; 7 Ağustos 2026. [Bağlantı](https://claude.com/resources/articles/auto-mode-default-in-claude-code)
- Madras, D., Pitassi, T. & Zemel, R. (2018). *Predict Responsibly: Improving Fairness and Accuracy by Learning to Defer*. NeurIPS 2018. [Bağlantı](https://proceedings.neurips.cc/paper/2018/hash/09d37c08f7b129e96277388757530c72-Abstract.html)
- Mozannar, H., Bansal, G., Tan, C., Fourney, A., Dibia, V., Chen, J., Gerrits, J., Payne, T., Kunzler Maldaner, M., Grunde-McLaughlin, M., Zhu, E., Bassman, G., Alber, J., Chang, P., Loynd, R., Niedtner, F., Kamar, E., Murad, M., Hosn, R. & Amershi, S. (2025). *Magentic-UI: Towards Human-in-the-loop Agentic Systems*. Hakemli olmayan ön çalışma (arXiv:2507.22358). [Bağlantı](https://arxiv.org/abs/2507.22358)
- Bansal, G., Wu, T., Zhou, J., Fok, R., Nushi, B., Kamar, E., Ribeiro, M. T. & Weld, D. S. (2021). *Does the Whole Exceed its Parts? The Effect of AI Explanations on Complementary Team Performance*. CHI 2021. [Bağlantı](https://doi.org/10.1145/3411764.3445717)
- Vaccaro, M., Almaatouq, A. & Malone, T. (2024). *When combinations of humans and AI are useful: A systematic review and meta-analysis*. Nature Human Behaviour 8(12), s. 2293–2303. [Bağlantı](https://doi.org/10.1038/s41562-024-02024-1)
- Hemmer, P., Westphal, M., Schemmer, M., Vetter, S., Vössing, M. & Satzger, G. (2023). *Human-AI Collaboration: The Effect of AI Delegation on Human Task Performance and Task Satisfaction*. IUI 2023. [Bağlantı](https://doi.org/10.1145/3581641.3584052)
- Zhang, Y., Liao, Q. V. & Bellamy, R. K. E. (2020). *Effect of Confidence and Explanation on Accuracy and Trust Calibration in AI-Assisted Decision Making*. FAT* 2020. [Bağlantı](https://doi.org/10.1145/3351095.3372852)
- Buçinca, Z., Malaya, M. B. & Gajos, K. Z. (2021). *To Trust or to Think: Cognitive Forcing Functions Can Reduce Overreliance on AI in AI-assisted Decision-making*. Proceedings of the ACM on Human-Computer Interaction 5(CSCW1), makale 188. [Bağlantı](https://doi.org/10.1145/3449287)
- Schemmer, M., Kühl, N., Benz, C., Bartos, A. & Satzger, G. (2023). *Appropriate Reliance on AI Advice: Conceptualization and the Effect of Explanations*. IUI 2023. [Bağlantı](https://doi.org/10.1145/3581641.3584066)
- Vijayvargiya, S., Zhou, X., Yerukola, A., Sap, M. & Neubig, G. (2026). *Ambig-SWE: Interactive Agents to Overcome Underspecificity in Software Engineering*. ICLR 2026. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2026/hash/ed4deb2ba9d4640fb6a000c688c2972e-Abstract-Conference.html)
- Wang, W., Shi, J., Ling, Z., Chan, Y.-K., Wang, C., Lee, C., Yuan, Y., Huang, J.-t., Jiao, W. & Lyu, M. R. (2025). *Learning to Ask: When LLM Agents Meet Unclear Instruction*. EMNLP 2025. [Bağlantı](https://doi.org/10.18653/v1/2025.emnlp-main.1104)
- Zhang, X., Deng, Y., Ren, Z., Ng, S.-K. & Chua, T.-S. (2024). *Ask-before-Plan: Proactive Language Agents for Real-World Planning*. Findings of EMNLP 2024. [Bağlantı](https://doi.org/10.18653/v1/2024.findings-emnlp.636)
- Barres, V., Dong, H., Ray, S., Si, X. & Narasimhan, K. (2026). *τ²-Bench: Evaluating Conversational Agents in a Dual-Control Environment*. ICML 2026, PMLR 306, s. 6736–6782. [Bağlantı](https://proceedings.mlr.press/v306/barres26a.html)
- Grunde-McLaughlin, M., Mozannar, H., Murad, M., Chen, J., Amershi, S. & Fourney, A. (2026). *Overseeing Agents Without Constant Oversight: Challenges and Opportunities*. Hakemli olmayan ön baskı (arXiv:2602.16844). [Bağlantı](https://arxiv.org/abs/2602.16844)
- Steyvers, M., Tejeda, H., Kumar, A., Belem, C., Karny, S., Hu, X., Mayer, L. & Smyth, P. (2025). *What large language models know and what people think they know*. Nature Machine Intelligence 7(2), s. 221–231. [Bağlantı](https://doi.org/10.1038/s42256-024-00976-7)
- Chan, A., Ezell, C., Kaufmann, M., Wei, K., Hammond, L., Bradley, H., Bluemke, E., Rajkumar, N., Krueger, D., Kolt, N., Heim, L. & Anderljung, M. (2024). *Visibility into AI Agents*. FAccT 2024. [Bağlantı](https://doi.org/10.1145/3630106.3658948)
- Tian, K., Mitchell, E., Zhou, A., Sharma, A., Rafailov, R., Yao, H., Finn, C. & Manning, C. D. (2023). *Just Ask for Calibration: Strategies for Eliciting Calibrated Confidence Scores from Language Models Fine-Tuned with Human Feedback*. EMNLP 2023. [Bağlantı](https://doi.org/10.18653/v1/2023.emnlp-main.330)
- Xiong, M., Hu, Z., Lu, X., Li, Y., Fu, J., He, J. & Hooi, B. (2024). *Can LLMs Express Their Uncertainty? An Empirical Evaluation of Confidence Elicitation in LLMs*. ICLR 2024. [Bağlantı](https://openreview.net/forum?id=gjeQKFxFpZ)
- Mozannar, H. & Sontag, D. (2020). *Consistent Estimators for Learning to Defer to an Expert*. ICML 2020, PMLR 119. [Bağlantı](https://proceedings.mlr.press/v119/mozannar20b.html)
- Becker, J., Rush, N., Barnes, E. & Rein, D. (2025). *Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity*. METR, hakemli olmayan ön çalışma (arXiv:2507.09089). [Bağlantı](https://arxiv.org/abs/2507.09089)
