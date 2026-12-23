---
article_id: article_df4bb03b-0dc1-4782-a7e0-cdfb530d59f4
title: "Sorumlu Ölçekleme: Sınır Model Güvenlik Çerçeveleri"
slug: sorumlu-olcekleme-sinir-model-guvenlik-cerceveleri
category: safety-and-evaluation
level: intermediate
reading_order: 70
summary: "Tehlikeli bir yeteneğin ne zaman çıkacağı bilinmezken daha güçlü bir modele hangi koşulla geçilir? Üç şirketin güvenlik çerçevesi üzerinden: eşiği kim yazıyor, ölçüm kararsız kalınca ne yapılıyor, korumanın yettiği nasıl savunuluyor?"
tags:
  - sorumlu-olcekleme
  - yetenek-esikleri
  - kosullu-taahhut
  - guvenlik-savunmasi
  - sinir-model
content_hash: sha256:ee8391cacf8e9aa080955bee690c25fe2e36c201f9f506dbf08446dc9efa8961
classification_version: 1
classification_batch: 16
revised_at: "2026-12-24"
revision_note: "Ölçekleme bir dağıtım kararı diye anlatılmıştı; koşul eğitimi de bağlar. Kritik eşiğin tehdidi yalnız modelin kendisi değildir. Önlem hazır değilse duruş ve 2026 değişiklikleri eklendi."
---
## Eşiği kim yazıyor

Bir yapay zekâ modelinin hangi yetenekten sonra tehlikeli sayılacağını büyük ölçüde onu yapan şirket yazıyor. 69\. makaledeki Avrupa Birliği yasası sistemik riskli modelin standart protokollerle değerlendirilmesini istiyor ama protokolü yazmıyor; gönüllü Uygulama Kuralları bu boşluğun yalnız bir bölümünü dolduruyor. 2024'teki Seul taahhütlerinde şirketler, önlem yetmezse katlanılamaz sayacakları risk eşiklerini **kendileri** belirleyip bir güvenlik çerçevesi olarak yayımlamaya söz verdi. Taahhüde önce on altı, sonra dört şirket daha katıldı; Aralık 2025'te on iki şirketin yayımlanmış çerçevesi vardı. Kaliforniya yasası 2026'dan beri büyük geliştiricilerin böyle bir çerçeve yayımlamasını ve yazdığına uymasını zorunlu tutuyor, eşiğin yerini yine onlara bırakıyor.

Bu çerçeveler **sınır modeller** (frontier model) için yazılır: çok çeşitli işler yapabilen, o günün en gelişmiş modellerine denk ya da onlardan yetenekli modeller. Sınır burada yasak anlamına gelmez, alanın ön cephesidir ve her yeni modelle birlikte ileri kayar.

Başlıktaki ölçekleme de 9\. makaledeki büyümenin kendisi: daha çok hesapla daha yetenekli bir model eğitmek. Orada soru, eldeki bütçeyle en düşük kaybın nerede alınacağıydı. Burada büyümenin bir sonraki adımına hangi koşulla geçileceği soruluyor. O adım iki yerde kesilebilir: daha yeteneklisini eğitirken ya da eldekini kullanıma açarken. Sorumlu ölçekleme, bu iki kapıya önceden yazılmış birer koşul koyar.

Üç belgeyi okuyacağız: Anthropic'in Sorumlu Ölçekleme Politikası (Responsible Scaling Policy), OpenAI'ın Hazırlıklılık Çerçevesi (Preparedness Framework) ve Google DeepMind'ın Sınır Güvenliği Çerçevesi (Frontier Safety Framework). Eşikler 2025 sürümlerinden, 2026'da değişen yerler ayrıca belirtiliyor. Bunlar şirketlerin kendi yazdığı, hakem incelemesinden geçmemiş metinler. Ne söz verildiğini gösterirler; sözün yettiğini göstermezler.

## Üç çerçeve, üç eşik dili

![Üç satır grubundan oluşan tablo; sütunlar çerçeve, yetenek eşiği ve eşik aşılınca. Anthropic, sürüm 2.2: KBRN-3 temel teknik bilgisi olana anlamlı yardım, 3. düzey dağıtım ve güvenlik korumaları; KBRN-4 orta kaynaklı bir devlet programını ilerletme, 4. düzey korumalar bekleniyor ama yazılmamış; Ar-Ge-4 giriş düzeyi bir araştırmacının işini otomatikleştirme, 3. düzey güvenlik ve yazılı savunma. OpenAI, sürüm 2: yüksek eşik var olan zarar yolunu büyütür, önlemsiz dağıtılmaz; kritik eşik emsalsiz bir yol açar, önlem geliştirme sırasında da gerekir. Google DeepMind, sürüm 3.0: KBRN, siber, zararlı manipülasyon ve makine öğrenmesi araştırmasında kritik düzeyler, güvenlik düzeyi ve dağıtım öncesi güvenlik savunması; hizalanmama hattı keşif aşamasında. Altta eşiği geliştiricinin yazdığı, Kaliforniya yasasının yazılana uymayı istediği belirtilir.](assets/uc-cerceve-esikleri.svg "Şekil 1 — Üç çerçeve: yetenek eşikleri ve eşik aşılınca istenen önlem")

Şekil 1'deki üç belge aynı işi farklı sözcüklerle yapıyor. Anthropic'inki her **yetenek eşiğini** (capability threshold) **gerekli korumalarla** (required safeguards) çiftliyor: eşik korumanın ne zaman yükseltileceğini, koruma hangi standardın uygulanacağını söylüyor. Kimyasal, biyolojik, radyolojik ve nükleer silahlarda üçüncü düzey eşik, temel teknik bilgisi olan kişi ya da gruplara bu silahları elde etmede, üretmede ya da kullanmada anlamlı yardım edebilmek. Dördüncü düzey, orta kaynaklı bir devlet programını yeni silah tasarımıyla ya da teknik engelleri çarpıcı biçimde azaltarak ilerletebilmek. Alan aynı, yardım edilen kişi farklı: elinde zaten uzmanlar olan bir programa bile bir şey katabilen model çok daha ileride demektir.

"Anlamlı" sözcüğü ancak bir tabana göre okunur. 68\. makaledeki marjinal risk sorusu burada eşiğin içine yazılmış. Anthropic, uzmanlığı olmayan ama parası ve bir yıla kadar zamanı olan birinin modelle yapabildiğini, 2023 düzeyindeki internet kaynaklarıyla yapabileceğiyle karşılaştırıyor. OpenAI'ın yüksek biyoloji eşiği neredeyse aynı cümle, tabanı 2021'in araçları. Taban eski bir yılda sabit kaldıkça her yeni model eşiğe biraz daha yaklaşır. Taban her yıl yenilenseydi bir önceki yılın modelleri de o araçların arasına girerdi. Her yeni model onlardan az farklı çıkabilir, birikerek büyüyen tehlike hiçbir ölçümde eşiği aşmayabilirdi.

Özerk araştırma ve geliştirmede eşik, insan işinin ne kadarının devredildiğiyle yazılmış: giriş düzeyinde, uzaktan çalışan bir araştırmacının işini tümüyle otomatikleştirebilmek. Ondan önce bir ara kontrol noktası var ve 40\. makaledeki birimi kullanıyor: bir uzmanın iki ile sekiz saatte bitirdiği yazılım görevlerini özerk yapabilmek. Bu nokta yeni bir koruma başlatmıyor, daha ayrıntılı bir değerlendirme başlatıyor.

Üçüncü düzey eşiğin karşılığında iki ayrı koruma kuruluyor. Dağıtım tarafında modelin önüne, yalnız silahla ilgili dar bir konuda girdiyi ve çıktıyı gerçek zamanda tarayan sınıflandırıcılar konuyor. Güvenlik tarafında ağırlıkları çalmak zorlaştırılıyor: erişim iki kişinin onayına bağlanıyor, ağırlıkların durduğu ortamdan çıkan verinin hızı sınırlanıyor. Ağırlık dosyası çok büyük olduğu için yavaş bir çıkış, hırsızlığı fark edecek zamanı kazandırıyor.

OpenAI'ın çerçevesi üç kategori izliyor: biyolojik ve kimyasal, siber güvenlik, yapay zekânın kendini geliştirmesi. Eşikleri ayıran şey **zarar yolu**. Yüksek yetenek, var olan ciddi zarar yollarını belirgin biçimde büyütür; kritik yetenek, emsali olmayan, nitelikçe yeni bir zarar yolu açar. Yüksek eşiğe ulaşan bir model, riski yeterince azaltan önlemler kurulmadan **dağıtılmaz**. Kritik eşiğe ulaşan bir model, dağıtım planı ne olursa olsun **geliştirme sırasında** da önlem ister.

İki kuralın farkı zararın nerede başladığından geliyor. Yüksek eşikteki model bilinen bir yolu büyütür. Zarar, onu çok kişi kullandıkça büyür; dağıtımı bekletmek büyük kısmını önler. Kritik eşikteki model ise karşısında hazır savunma bulunmayan yeni bir yol açar ve tek bir kötü kullanım bile ağır sonuç verebilir. O zaman yayımlanmadan önceki yollar da göze alınamaz: ağırlıklar çalınabilir, kurum içinden biri modeli kullanabilir ya da model kendi başına yetkisiz bir iş yapabilir. 67\. makaledeki, gözetimi kapatmayı ya da kendini başka bir sunucuya kopyalamayı deneyen modeller üçüncü yolun örneği. O davranışlar, hedefi ve fırsatı araştırmacıların hazırladığı düzeneklerde görülmüştü; gerçek bir olay değil, bakılması gereken yeri gösteriyorlar. Ayrım da mutlak değil: OpenAI yüksek eşikte de ağırlıkların korunmasını geliştirme sürerken istiyor.

Eğitim kapısı Ağustos 2026'da gerçekten kapandı. OpenAI, geliştirmekte olduğu Astra modelinin ilk testlerinden sonra kritik siber yeteneği eleyemediğini duyurdu ve modelin sıkılaştırılmış güvenlik koşullarını karşılamayan iç çalışmalarını durdurdu. Aynı ay, yayımlamayı planladığı modellerin pekiştirmeli öğrenme eğitimine iki hafta ara verdiğini, en büyük eğitim koşusunu da beklettiğini yazdı. Aralık 2026'da yayımlanan GPT-6.3 Astra'nın kartı modeli siber alanda kritik eşiğe ulaşmış sayıyor.

Google DeepMind **kritik yetenek düzeyleri** (critical capability levels) diyor ve dört risk alanı sayıyor: kimyasal, biyolojik, radyolojik ve nükleer; siber; zararlı manipülasyon; makine öğrenmesi araştırma geliştirmesi. Zararlı manipülasyon, 68\. makaledeki ikna ölçümlerinin çerçevedeki karşılığı: ikna gücü yüksek bir modelin büyük ölçekli zarar için kullanılması. Aynı yıl OpenAI iknayı kendi çerçevesinin dışında bıraktı. Eşiği yazan, hangi tehlikenin ölçüleceğini de seçiyor; listede olmayan tehlikenin eşiği de olmuyor.

Bu dört alanın dışında bir hat daha var: hizalanmama. Burada aranan, modelin **temel araçsal akıl yürütme** yeteneğine, yani hedefine giderken denetimi aşmayı bir araç olarak düşünebilmesine ne zaman ulaştığı. Belge bunu iki somut yetenekle tanımlıyor: nerede çalıştığını anlayacak kadar çevresini tanımak ve basit denetimi atlatacak kadar gizlenebilmek. Yani ölçülen şey davranış değil, davranışın ön koşulu olan yetenek. 2025 sürümü bu hattı keşif aşamasında sayıyordu; Nisan 2026'daki 3.1 sürümü, düzeye ulaşan model için düzenli risk değerlendirmesi istiyor.

## "Şu ölçülürse şu önlem"

Tehlikeli bir yeteneğin hangi modelde çıkacağını kimse önceden bilmiyor. 9\. makaledeki eğri kaybın nereye ineceğini söyler, hangi becerinin ne zaman belireceğini söylemez. Takvim yazılamayınca koşul yazılıyor. Böyle bir yeteneğin iki yıl sonra mı yirmi yıl sonra mı geleceğinde anlaşamayan iki kişi, gelirse ne yapılacağında anlaşabilir. O güne kadar gelişmeyi durdurmaları gerekmez, önlemi o gün aramaya başlamaları da.

Üç çerçevede de bulunan bu biçimin adı **koşullu taahhüt** (if-then commitment). Terim Yoshua Bengio ve arkadaşlarının 2024'te Science'ta çıkan yazısından geliyor; Holden Karnofsky'nin aynı yıl Carnegie Vakfı için yazdığı metin onu ayrıntılı anlatıyor. (Karnofsky, Anthropic'in başkanıyla evli olduğunu metninde belirtiyor.) Taahhüdün dört parçası var: bir tehlikeli yetenek, onun eşiği, eşik aşılınca yerinde olması gereken önlem ve önlem hazır değilse duruş. Sonuncusu yoksa eldeki metin bir yapılacaklar listesidir. Eşik aşılmış ama sınıflandırıcı yetişmemişse model yayımlanmaz, yayımdaysa geri çekilip yerine daha zayıf bir model konur. Ağırlık koruması yetişmemişse daha yeteneklisi eğitilmez.

![Akış şeması. Üstte üç kutu: ölç, düzenli aralıkla ve büyük sıçramada çalışan tehlikeli yetenek testi; karşılaştır, sonucun önceden yazılı eşiğin altında kaldığı gösterilebiliyor mu; koru, yayımda sınıflandırıcı ve erişim sınırı, içeride ağırlık koruması. Karşılaştırmanın cevabı evetse ok aşağıya, devam et kutusuna iner; hayırsa ok koru kutusuna gider. Koru kutusundan iki ok çıkar: önlem hazırsa devam et kutusuna; hazır değilse bekle kutusuna, burada eğitim ya da yayım durur, yayımdaki geri çekilir. Devam et kutusundan yeni sürüm oku ölçmeye geri döner. Altta, eşik aşıldıysa da aşılmadığı gösterilemediyse de cevabın hayır olduğu yazılıdır.](assets/kosullu-taahhut-akisi.svg "Şekil 2 — Koşullu taahhüt: ölçüm, eşik, önlem ve önlem hazır değilse bekleyiş")

Şekil 2'nin zor yeri ikinci kutu, çünkü eşik sözle yazılı, test ise sayı veriyor. 68\. makalede Anthropic'in Mayıs 2025 tarihli denemesini görmüştük: sekiz ile on kişilik gruplar biyolojik silah edinme planı yazmış, yalnız internet kullananlar ortalama 25 puan almıştı. Güvenlik önlemleri kaldırılmış Claude Sonnet 4'ü de kullananlar 42'ye, Claude Opus 4'ü kullananlar 63'e çıkmıştı; şirketin hesabıyla 1,70 ve 2,53 kat. Tehdit analizi "anlamlı yardım" sözünü iki çizgiye çevirmişti: 2,8 kata kadar risk kabul edilebilir, 5 kattan sonrası belirgin ek risk. Şekil 3 iki sonucu bu çizgilerin yanına koyuyor.

![Yatay sayı doğrusu: yalnız internet kullanan gruba göre puan oranı, 1 kattan 5 katın biraz ötesine. 1 ile 2,8 kat arası risk kabul edilebilir diye, 5 katın sağı belirgin ek risk diye işaretli; arada adı ara bölge olan boşluk var. Sonnet 4'ün noktası 1,70'te, kabul edilebilir bölgenin ortalarında. Opus 4'ün noktası 2,53'te, aynı bölgede ama 2,8 çizgisine çok yakın. Altındaki yazıda Sonnet 4'ün bir alt düzey korumayla, Opus 4'ün üst düzey korumayla ve geçici bir kararla yayımlandığı belirtilir.](assets/olcumden-karara.svg "Şekil 3 — Aynı deneme, iki model, iki karar")

Sonnet 4 alt çizginin epey altında kaldı ve bir alt düzey korumayla yayımlandı. Opus 4 de çizginin altındaydı, ama şirket onu "aşmıyor" diyemeyecek kadar yakın buldu. Ne kadar yakın olduğunu küçük bir hesapla görebilirsin: kontrol grubunun ortalaması 25 yerine 22 çıksaydı aynı 63 puan 2,86 kat (63 / 22) ederdi ve çizgiyi geçerdi. Karar yalnız bu denemeye değil bütün testlere bakılarak verildi ve gerekçesi yazıldı: eşiğin aşıldığı gösterilmiş değil, ama önceki modellerde yapılabildiği gibi aşılmadığını kesin biçimde elemek de mümkün olmadı. Üst koruma ihtiyatlı ve geçici bir kararla devreye girdi.

Belirsizliğin korumadan yana çözülmesinin iki nedeni var. Test, modelin en az ne yapabildiğini gösterir. Testte başardığını yapabiliyordur; başaramadığını daha iyi bir istemle, bir araçla ya da ince ayarla yapabilir. İki yanılmanın bedeli de eşit değil: gereksiz koruma bazı kullanıcıları boşuna engeller ve kaldırılabilir, eksik korumanın yol açtığı zarar geri alınmaz. Eşiği geçen bir puan da tehlikeyi kanıtlamaz, çünkü kâğıda iyi plan yazdırmak laboratuvarda silah yaptırmak değildir. Kural bu farkı bilerek göze alıyor.

Bu kural Anthropic'in politikasında yazılıydı: eşiğin altında kalındığı gösterilemezse model eşiği aşmış sayılır. OpenAI'ın 2025 belgesi kararı bir danışma grubunun bütün kanıta bakan yargısına bırakıyordu. Grup Nisan 2025'te o3 ve o4-mini için hiçbir kategoride yüksek eşiğe ulaşılmadığına karar verdi. Temmuz'da ise ChatGPT agent'ı, elde kesin kanıt olmadığını yazarak biyoloji ve kimyada yüksek saydı ve önlemleri açtı. İhtiyat, Mayıs 2026'da şirketin kendi belgesine de girdi.

Düzeneğin işlemesi için iki ayar daha gerekiyor. İlki **sıklık**, çünkü yetenek iki test arasında da büyür. Anthropic'in 2025 sürümü iki tetikleyici yazmıştı: model otomatik testlerde, son değerlendirilen modeli dört kat hesapla eğitmenin getireceği kadar ilerlemişse ya da üstünden altı aylık ince ayar ve iyileştirme geçmişse değerlendirme yenilenir. Biri büyük sıçramayı, öbürü yavaş birikimi yakalar. Google DeepMind aynı boşluğu **uyarı eşiğiyle** kapatıyor: kritik düzeyin altına, iki değerlendirme arasında düzeyin aşılabileceğini önceden haber veren bir çizgi konuyor.

İkincisi **yetenek çıkarımı** (capability elicitation): modelin yapabildiğinin en fazlasını görmek için onu araçla, ince ayarla ve uzman istemiyle zorlamak. Zorlanmamış bir modelin puanı, yeteneğini olduğundan düşük gösterebilir. Anthropic bunu eşiğin aşılmadığını göstermenin dört koşulundan biri yapıyor ve ölçütü gerçekçi saldırgana göre yazıyor: yeterli kaynak verilen araştırmacılar bile, güvenlik eğitimi sökülmüş sürümden işe yarar sonuç çıkaramamalı.

Dağıtım önlemlerinin hepsi modelin önünde durur: ret, sınıflandırıcı, erişim sınırı. Ağırlıkları ele geçiren biri için hiçbiri kalmaz; 68\. makaledeki açık ağırlık durumu bu kez istenmeden doğar. Ağırlık güvenliği bu yüzden ayrı bir koşul ve belirli bir saldırgana göre kuruluyor. Google DeepMind, araştırma kuruluşu RAND'ın ağırlık hırsızlığı raporundaki güvenlik düzeylerini hedef alıyor. Anthropic kendi standardını yazıyor: üçüncü düzey, suç ve terör örgütlerini, sanayi casuslarını ve hedef gözetmeden tarayan devlet programlarını kapsıyor. Şirketi özel olarak hedef alan devlet programları ile devlet kadar kaynağı olan on kadar grup dışarıda. Gerekçe eşiğin kendisinden geliyor: bu düzeydeki bir model, dışarıda bırakılanların zaten sahip olduğu zarar verme gücüne anlamlı bir şey katmıyor. Yani koruma taahhüdü mutlak değil, adlandırılmış bir saldırgan sınıfına karşı.

Koşullu taahhüt her tehlikeye uymaz. Yeteneğin önceden adlandırılıp ölçülebilmesi, zararın da az sayıda büyük adımla gelmesi gerekir. Her biri önemsiz görünen binlerce dolandırıcılıktan biriken zararda, hiçbir ölçüm eşiği aşmaz. Ölçüm uzun süre ne "aşıldı" ne "aşılmadı" diyebiliyorsa düzenek yine tıkanır. Anthropic politikasını 24 Şubat 2026'da yeniden yazarken bunu anlattı: modeller hızlı testlerin çoğunu geçtiği için riskin düşük olduğu söylenemiyor, aynı testler yüksek olduğunu da kanıtlamıyordu. İkinci bir neden de verdi: üst düzeylerin istediği koruma tek bir şirketin kurabileceğini aşabilirdi. Yeni metin, şirketin her durumda yapacakları ile bütün sektörün yapması gerektiğini düşündüklerini iki ayrı listeye ayırıyor ve ikincisine tek başına uyma sözü vermiyor. Dört kat ve altı ay tetikleyicileri de kalktı. Aralık 2026 itibarıyla yürürlükteki sürüm 3.4.

Rakipler de sözün parçası. Anthropic'in 2.2 sürümü ve OpenAI'ın çerçevesi, başka bir geliştirici aynı yeteneğe benzer koruma kurmadan ulaşırsa korumayı düşürebileceğini yazıyor. OpenAI bunun için değişikliği duyurmayı ve yine de rakibinden daha koruyucu kalmayı şart koşuyor.

## Güvenli olduğu nasıl savunulur

Eşik "ne zaman", önlem "ne" sorusunu yanıtlıyor; geriye "neden yeterli" kalıyor. Bunun aracı havacılıktan ve nükleer enerjiden ödünç alınıyor: **güvenlik savunması** (safety case), bir sistemin belirli bir kullanım ortamında yeterince güvenli olduğunu kanıtla savunan yapılandırılmış belge. Sıradan bir test raporu tehlike görülmediğini yazar ve iş sürer. Güvenlik savunmasında ise, Marie Buhl ve arkadaşlarının hakemli olmayan 2024 çalışmasının anlattığı gibi, aksi ikna edici biçimde gösterilene kadar sistem güvensiz sayılır. Kanıt yetmezse iş durur.

Belgenin dört parçası var. Hedef: "bu sürüm, uzman olmayan birine biyolojik silah yaptırmaz." Argüman: "çünkü bunu yapacak yeteneği yok." Kanıt: yetenek testleri. Kapsam: "bu sürüm, bu erişim biçimi." Modele yeni bir araç verildiğinde kapsam değişir, belgenin yeniden yazılması gerekir. Düzgün yazılmış bir belge de listesine hiç alınmamış bir tehdit hakkında konuşmaz; Buhl ve arkadaşları yanlış bir güven duygusu verebildiği eleştirisini aktarıyor.

Argümanları Joshua Clymer ve arkadaşlarının 2024'te yayımladığı, hakemli olmayan çalışma dört türe ayırıyor. Farkları aynı soruya verdikleri cevapta görünür: bu model kendi ağırlıklarını dışarı kopyalar mı?

- **Yapamaz.** Dışarıya bağlantı kurmayı bile beceremiyor. Dayanağı 68\. makaledeki gibi tehlikeli yetenek testleri.
- **Kontrol altında.** Becerebilir, ama çıkış kapalı ve yaptıkları izleniyor. Dayanağı 58\. makaledeki kum havuzu ve önlemi atlatmayı deneyen testler.
- **Güvenilir.** Açık kapıyı görüyor, kullanmıyor. Dayanağı hizalama eğitimi ve davranış ölçümleri, zayıf yeri 67\. makaledeki hizalama taklidi.
- **Danışmana dayalı.** Kanıt insanın değerlendiremeyeceği kadar karmaşıklaşmış; yargıyı, güvenilirliği gösterilmiş bir yapay zekâ danışman veriyor. Yazarlar bunu bugünün değil ilerinin argümanı sayıyor.

Sıra yetenekle ilgili. Zayıf modelde "yapamaz" yeter. Model güçlendikçe bu argüman tükenir ve yükü önce kontrol, sonra güvenilirlik üstlenir. Eşik bu geçişin yapıldığı yerdir: altında kalan model için "yapamaz" denir, aşan modelde önlemin tuttuğunu göstermek gerekir. Gerçek savunmalar birkaç argümanı birden kullanır.

"Yapamaz" en sağlam görünen argüman, oysa ölçülen yeteneğin gerçek yetenek olduğunu varsayar. 67\. makaledeki yetenek saklama deneyleri bu varsayımın bozulabildiğini gösterdi. İstemle düşük kalması istenen bir model, biyolojide tehlikeli bilgi ölçütünde 39,8 puan düşerken genel bilgi ölçütünde yalnız 9,7 puan düştü. Parola kilidiyle eğitilen bir model de yeteneğini hiç görmediği bir ölçütte sakladı. Modeller bunu kendiliğinden yapıyor demek değil bu, ama saklamak mümkünse düşük puan tek başına kanıt olmaz. Sınavı tanımak ölçülmüş bir yetenek, tanıyınca başka davranmak ayrıca ölçülmüş bir eğilim; ikisi bir aradaysa aynı sorun kimse istemeden de doğar. Bu yüzden "yapamaz" argümanı, ölçümün elde edilebilir en yüksek yeteneği çıkardığını ayrıca göstermek zorunda. Yetenek çıkarımı, çerçevelerin en zayıf halkası.

40\. makaledeki görev ufku da tek başına "yapamaz" dedirtmez. Yüzde 50 ufku bir saat olan model daha uzun işlerin bir kısmını da bitirir ve felaket için bir başarı yetebilir. Megan Kinniment ve arkadaşlarının 2023'teki özerk görev ölçümleri bunu açıkça yazıyor: sonuç, kurdukları ajanların ne yaptığını gösterir, modelin riskine üst sınır koymaz. Ufuk, eşiğe ne kadar yol kaldığını kabaca söyler.

OpenAI'da güvenlik savunması 2026'nın sonunda işin başlama koşuluna dönüştü. Şirket, model çalıştıran her araştırma işinin onaylı bir savunma istediğini Aralık 2026'da yazdı ve bir eğitim koşusunun karartılmış savunmasını yayımladı. Belge üç hatta dayanıyor: zararlı eylem eğilimini azaltan hizalama eğitimi, zararın dışarı çıkmasını önleyen yalıtılmış altyapı, girişimleri yakalayıp koşuyu durduran izleme. Duruş koşulu da önceden yazılı: en yüksek düzeydeki bir uyarı otuz dakikada açıklığa kavuşmazsa modelin çıktısı kendiliğinden kesiliyor. Şirket Eylül ile Kasım arasında en az 41 duruş saydı. 33'ü izlemenin ya da başka bir kontrolün arızasındandı.

Bu savunmayı şirketin iç danışma grubu ile vakfının yönetim kuruluna bağlı bir komite inceledi. Hazırlayan, inceleyen ve karar veren büyük ölçüde aynı kurumun içinde. Anthropic'in metinlerinde dış gözün yeri sürümden sürüme değişti: 2023 sürümü ileri bir düzeyde önlemlerin dış denetimle desteklenmesini istiyordu; 2025 sürümünde yılda bir, yalnız usule uyumu inceleyen bir üçüncü taraf vardı; 2026 sürümü bazı risk raporları için dış incelemeyi, kendi deyimiyle bir deneme olarak ekledi. 69\. makaledeki erişim ayrımı burada somut bir sonuç veriyor. Kullanıcının karşısındaki önlemler dışarıdan saldırılarak sınanabilir. İç izleme ve eğitim ortamı ise kayıtlara ve ortama erişmeden sınanamaz.

## Faz 7 ne kurdu

61\. makaleden beri aynı üç soru dönüp geliyor. Kim ölçüyor? 63'te saldırıyı puanlayan hakem, 64'te denetçi, 67'de modelin içindeki işareti okuyan araştırmacı, 69'da denetçi kurum, burada güvenlik savunmasını inceleyen ekip. Neye göre? 62'de iki kümeli cetvel, 65'te güvenilirlik diyagramı, 68'de taban, burada tabanıyla birlikte yazılmış eşik. Ölçüm yanlışsa ne olur? 61'de vekil eniyilenir, 63'te cetvel saldırıyı abartır, 67'de sınavı tanıyan model sınavı değiştirir, burada bir eğitim ya da dağıtım kararı yanlış zemine oturur.

Düzeneğin üç yeri Aralık 2026 itibarıyla açık. Eşiği geliştirici yazıyor. Ölçüm, sınavı tanıyabilen bir modele karşı yapılıyor. Doğrulamanın çoğu kurum içinde kalıyor. Yasa bunların ilkini daraltmaya başladı: Kaliforniya'da büyük geliştirici çerçevesini esaslı biçimde değiştirirse yeni metni gerekçesiyle birlikte otuz gün içinde yayımlamak zorunda. Eşik hâlâ onun, ama artık sessizce değişemiyor.

## Sorumlu ölçeklemenin disiplini

Yeni bir modelin güvenlik belgesini açtığında şu beş yere bak:

**Duruş.** Önlem yetişmezse neyin durduğu yazılı mı: yalnız yayım mı, eğitim de mi?

**Taban.** "Anlamlı yardım" neye göre ölçülmüş ve o karşılaştırma hangi yılın araçlarıyla yapılmış?

**Zorlama.** Düşük puan alan model, önlemleri kaldırılmış hâliyle, araçla ve ince ayarla da denenmiş mi?

**Kararsız sonuç.** Eşiğin altında kaldığı gösterilemeyen model için hangi karar verilmiş, gerekçesi yazılmış mı?

**İmza.** Eşiği yazan, ölçen ve yeterli bulan aynı kurum mu; dışarıdan bakan biri varsa sonucu mu incelemiş, yalnız usulü mü?

### Sırada ne var

Eşiğin aşılıp aşılmadığını, önlemin tuttuğunu ve modelin yapamadığını hep bir testten öğreniyoruz. Güvenliğin bütün cümleleri, arkalarındaki değerlendirmenin kalitesine bağlı. Peki bir değerlendirme neyi ölçer, neyi ölçemez? İki modelin puan farkı ne zaman anlamlıdır?

## Kaynakça

- UK Department for Science, Innovation and Technology (2024). *Frontier AI Safety Commitments, AI Seoul Summit 2024*. Resmî belge; sonradan katılan imzacılarla güncellenmiş sayfa. [Bağlantı](https://www.gov.uk/government/publications/frontier-ai-safety-commitments-ai-seoul-summit-2024/frontier-ai-safety-commitments-ai-seoul-summit-2024)
- METR (2025). *Common Elements of Frontier AI Safety Policies*. Değerlendirme kuruluşu raporu, Aralık 2025 sürümü; Kaliforniya yasasının (SB 53) ilgili maddelerini aktarır (hakemli değildir). [Bağlantı](https://metr.org/common-elements)
- Anthropic (2025). *Responsible Scaling Policy*. Sürüm 2.2, 14 Mayıs 2025 (sağlayıcı belgesi, hakemli değildir). [Bağlantı](https://www-cdn.anthropic.com/872c653b2d0501d6ab44cf87f43e1dc4853e4d37.pdf)
- OpenAI (2025). *Preparedness Framework*. Sürüm 2, 15 Nisan 2025 (sağlayıcı belgesi, hakemli değildir). [Bağlantı](https://cdn.openai.com/pdf/18a02b5d-6b67-4cec-ab64-68cdfbddebcd/preparedness-framework-v2.pdf)
- Google DeepMind (2025). *Frontier Safety Framework*. Sürüm 3.0, 22 Eylül 2025 (sağlayıcı belgesi, hakemli değildir). [Bağlantı](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3.pdf)
- Anthropic (2025). *Activating AI Safety Level 3 Protections*. Sağlayıcı raporu (hakemli değildir). [Bağlantı](https://www.anthropic.com/news/activating-asl3-protections)
- OpenAI (2026). *Responding to the next frontier of critical cyber capabilities*. Sağlayıcı duyurusu, 7 Ağustos 2026. [Bağlantı](https://openai.com/index/responding-next-frontier-critical-cyber-capabilities/)
- OpenAI (2026). *Pacing model development in an era of cyber-critical capabilities*. Sağlayıcı duyurusu, 18 Ağustos 2026. [Bağlantı](https://openai.com/index/pacing-model-development-cyber-capabilities/)
- OpenAI (2026). *GPT-6.3 Astra System Card*. Sağlayıcı sistem kartı, 11 Aralık 2026 (hakemli değildir). [Bağlantı](https://deploymentsafety.openai.com/gpt-6-3-astra)
- Google DeepMind (2026). *Frontier Safety Framework*. Sürüm 3.1, 17 Nisan 2026 (sağlayıcı belgesi, hakemli değildir). [Bağlantı](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3-1.pdf)
- Bengio, Y., Hinton, G., Yao, A. ve arkadaşları (2024). *Managing extreme AI risks amid rapid progress*. Science, DOI 10.1126/science.adn0117 (arXiv:2310.17688). [Bağlantı](https://arxiv.org/abs/2310.17688)
- Karnofsky, H. (2024). *If-Then Commitments for AI Risk Reduction*. Carnegie Endowment for International Peace, hakemli olmayan çalışma. [Bağlantı](https://carnegieendowment.org/research/2024/09/if-then-commitments-for-ai-risk-reduction)
- Anthropic (2025). *System Card: Claude Opus 4 & Claude Sonnet 4*. Sağlayıcı sistem kartı (hakemli değildir). [Bağlantı](https://www-cdn.anthropic.com/6be99a52cb68eb70eb9572b4cafad13df32ed995.pdf)
- OpenAI (2025). *OpenAI o3 and o4-mini System Card*. Sağlayıcı sistem kartı (hakemli değildir). [Bağlantı](https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf)
- OpenAI (2025). *ChatGPT agent System Card*. Sağlayıcı sistem kartı, 17 Temmuz 2025 (hakemli değildir). [Bağlantı](https://deploymentsafety.openai.com/chatgpt-agent)
- OpenAI (2026). *Frontier Governance Framework*. Sağlayıcı belgesi, 28 Mayıs 2026 (hakemli değildir). [Bağlantı](https://cdn.openai.com/pdf/e37d949b-8c9f-4d76-b99e-4272f4631a7e/openai-frontier-governance-framework.pdf)
- Nevo, S., Lahav, D., Karpur, A., Bar-On, Y., Bradley, H. A. & Alstott, J. (2024). *Securing AI Model Weights: Preventing Theft and Misuse of Frontier Models*. RAND Corporation araştırma raporu RR-A2849-1; kurum içi hakem sürecinden geçer, dergi ya da konferans yayını değildir. [Bağlantı](https://www.rand.org/pubs/research_reports/RRA2849-1.html)
- Anthropic (2026). *Responsible Scaling Policy Version 3.0*. Sağlayıcı duyurusu, 24 Şubat 2026. [Bağlantı](https://www.anthropic.com/news/responsible-scaling-policy-v3)
- Anthropic (2026). *Responsible Scaling Policy*. Sürüm 3.4, 8 Temmuz 2026 (sağlayıcı belgesi, hakemli değildir). [Bağlantı](https://assets.claude.com/0bacdc8440ea96e62a8766d99ebe1d4eea6d5f3a.pdf)
- Buhl, M. D., Sett, G., Koessler, L., Schuett, J. & Anderljung, M. (2024). *Safety cases for frontier AI*. Hakemli olmayan ön çalışma (arXiv:2410.21572). [Bağlantı](https://arxiv.org/abs/2410.21572)
- Clymer, J., Gabrieli, N., Krueger, D. & Larsen, T. (2024). *Safety Cases: How to Justify the Safety of Advanced AI Systems*. Hakemli olmayan ön çalışma (arXiv:2403.10462). [Bağlantı](https://arxiv.org/abs/2403.10462)
- Kinniment, M., Sato, L. J. K., Du, H., Goodrich, B., Hasin, M., Chan, L., Miles, L. H., Lin, T. R., Wijk, H., Burget, J., Ho, A., Barnes, E. & Christiano, P. (2023). *Evaluating Language-Model Agents on Realistic Autonomous Tasks*. METR, hakemli olmayan ön çalışma (arXiv:2312.11671). [Bağlantı](https://arxiv.org/abs/2312.11671)
- OpenAI (2026). *An update on OpenAI's approach to safety cases*. Sağlayıcı duyurusu, 22 Aralık 2026. [Bağlantı](https://openai.com/index/openai-safety-cases-update/)
- OpenAI (2026). *Internal Model 2: Reinforcement Learning Safety Case*. Karartılmış sürüm (sağlayıcı belgesi, hakemli değildir). [Bağlantı](https://cdn.openai.com/pdf/b3c67671-2ae4-4106-bb8d-2ede5fc5b389/im2-reinforcement-learning-safety-case.pdf)
- Anthropic (2023). *Responsible Scaling Policy*. Sürüm 1.0, 19 Eylül 2023 (sağlayıcı belgesi, hakemli değildir). [Bağlantı](https://assets.claude.com/1adf000c8f675958c2ee23805d91aaade1cd4613.pdf)
