---
article_id: article_af54bdf5-9a87-4253-89ca-d74188933c89
title: "OWASP Top 10:2025'i Okumak: Liste Neyi Ölçer, Neyi Ölçmez?"
slug: owasp-top-10-2025-i-okumak
category: owasp-and-verification
level: advanced
reading_order: 1
summary: "Bir tarayıcının 'OWASP Top 10: 0 bulgu' kartı ürün hakkında neyi kanıtlar? Listenin hangi veriden ve hangi yargıdan kurulduğunu, sıfırın nerede sustuğunu ve sürüm notuna 'Top 10 uyumlu' yerine ne yazılabileceğini bir faturalama ürünü üzerinden gösterir."
tags:
  - owasp-top-10
  - risk-farkindaligi
  - asvs
  - wstg
  - dogrulama
content_hash: sha256:a49db7db41b920e68f8fb2431d41f4c600f69934d171f5addd6cd5cd2e94740b
classification_version: 1
classification_batch: 0
revised_at: "2026-12-24"
revision_note: "OWASP'ın puanları kendi formülüyle çıkıyor; önceki metin çıkmadığını söylüyordu. Kanıt dosyası örneği de düzeldi: tek uçluk test artık gereksinimin bütününü doğrulanmış saymıyor."
---
## "Sıfır bulgu" ne söyler?

Çok kiracılı bir faturalama ürününün sürüm adayı bütün kapılardan geçti. Güvenlik tarayıcısının özet kartında "OWASP Top 10: 0 yüksek önem dereceli bulgu" yazıyor ve ürün yöneticisi sürüm notuna "OWASP Top 10 uyumlu" cümlesini eklemek istiyor. Aynı sürümde, bir kiracının kullanıcısının fatura kimliğini değiştirerek başka bir kiracının faturasını okuyabildiği bir uç nokta da var. Tarayıcı onu görmedi; iki kiracıyı birbirinden ayıran kuralın ne olduğunu bilmiyordu.

O cümle neyi kanıtlıyor? OWASP listeyi kendi sayfasında tek cümleyle tanımlıyor: geliştiriciler ve web uygulaması güvenliği için standart bir **farkındalık belgesi (awareness document)**; web uygulamalarının en kritik riskleri üzerine geniş bir uzlaşı. Buradaki "standart", yaygın kabul gören anlamındadır; listeyi kodlama ya da test standardı olarak kullanmak isteyenlere OWASP bunun asgari olduğunu ve yalnız bir başlangıç sayılacağını söylüyor. Kartın sıfırı ile listenin kendisi iki ayrı yerden gelir: sıfır senin uygulamandaki bir denemeden, liste başka kurumların test ettiği uygulamalardan. 2025 sürümü sekizinci edisyon ve on kategorisi şunlar:

| Kod | Kategori | 2021 edisyonuna göre |
|---|---|---|
| A01:2025 | Broken Access Control | 1. sırada kaldı; sunucu taraflı istek sahteciliği (SSRF) katıldı |
| A02:2025 | Security Misconfiguration | 5. sıradan 2. sıraya |
| A03:2025 | Software Supply Chain Failures | 6. sıradan 3. sıraya; açıklı ve eski bileşenlerden bütün tedarik zincirine genişledi |
| A04:2025 | Cryptographic Failures | 2. sıradan 4. sıraya |
| A05:2025 | Injection | 3. sıradan 5. sıraya |
| A06:2025 | Insecure Design | 4. sıradan 6. sıraya |
| A07:2025 | Authentication Failures | yerinde; adı kısaldı |
| A08:2025 | Software or Data Integrity Failures | yerinde; adındaki "and", "or" oldu |
| A09:2025 | Security Logging & Alerting Failures | yerinde; "izleme" yerine "uyarı" |
| A10:2025 | Mishandling of Exceptional Conditions | yeni |

Kategori adlarını İngilizce bırakıyoruz, çünkü bulgu raporları, araçlar ve standartlar onları bu adlarla anar. Edisyonsuz bir "A10" belirsizdir: 2021 edisyonunda A10 başka bir kategoriydi.

## Bir sayının içinde ne var: yaygınlık, test kapsamı, sıklık

Top 10 verisi, uygulama güvenliği testi yapan kurumların paylaştığı bulgulardan gelir: araç üreticileri, danışmanlıklar, hata ödül platformları. 2025 edisyonu için 2021–2024 dönemine ait veri istendi ve 2,8 milyondan fazla uygulamanın verisi toplandı. Veri çağrısı, ağırlıklı olarak araçlardan gelen bulgularla ağırlıklı olarak insan testinden gelen bulguların ayrı veri kümeleri olarak gönderilmesini önerdi. Örneklem dünyadaki uygulamalar değildir; bu kurumların test ettiği uygulamalardır ve onların test etmeyi bildiği şeylerle sınırlıdır. Neyin "bir uygulama" sayıldığı da kurumdan kuruma değişir: biri kod deposunu sayar, öteki bütün ürünü. OWASP, mikro servislerin ve depo taramalarının bu hesabı zorlaştırdığını kendisi yazıyor.

Her katkı aynı iki sayıyı taşır: bir yıl içinde belirli bir zayıflık için test edilen uygulama sayısı ve o zayıflığın en az bir örneğinin bulunduğu uygulama sayısı. "Zayıflık" burada MITRE'nin tuttuğu zayıflık sözlüğündeki bir maddedir: **CWE (Common Weakness Enumeration)**. Bu iki sayıdan iki oran çıkar:

- **Yaygınlık oranı (incidence rate):** bir CWE'nin en az bir örneğini taşıyan uygulamaların, o CWE için test edilen uygulamalara oranı.
- **Test kapsamı (coverage):** bütün katkılar içinde, bir CWE için test edilmiş uygulamaların oranı. Test kapsamı yükseldikçe yaygınlık oranı da daha temsilî olur.

Üçüncü bir sayı bilerek dışarıda bırakılır: **sıklık (frequency)**, yani aynı zayıflığın bir uygulamada kaç kez bulunduğu. Gerekçe ölçüm aracıyla ilgili: elle test eden bir uzman tekrarlayan bir açığı genellikle bir kez yazar, otomatik araç her örneği ayrı bulgu sayar. Bir uygulamada dört ya da dört bin örnek bulunması Top 10 hesabını değiştirmez; sorulan tek şey "bu uygulamada var mı" sorusudur.

İki oran kolay karışır; listenin kendi sayfasında bile karışmış. A01:2025'in tablosunda en yüksek yaygınlık yüzde 20,15, ortalama yüzde 3,74; en yüksek test kapsamı yüzde 100, ortalama yüzde 42,93. Sayfanın giriş cümlesi ise test edilen uygulamaların yüzde yüzünde bir tür bozuk erişim denetimi bulunduğunu söylüyor. Tabloda yüzde yüz, test kapsamı sütununda duruyor. Cümlenin geçmişi karışıklığı açıklıyor: önceki hâli, uygulamaların yüzde yüzünün bu açıklardan biri için *test edildiğini* söylüyordu. 24 Aralık 2025'teki bir metin düzenlemesinde "test edildi" yerine "bulundu" geçti, tablo aynı kaldı. Edisyonun giriş sayfası da A01 zayıflıklarından en az birini taşıyan uygulamaların oranını ortalama yüzde 3,73 veriyor. Yanlış cümle Aralık 2026 itibarıyla sayfada duruyor.

En yüksek yaygınlık ile ortalama arasındaki farkı okurken de dikkat gerekir. A06:2025'te en yüksek değer yüzde 22,18, ortalama yüzde 1,86. Bu uçurum iki yoldan doğabilir: kümedeki birkaç zayıflık ötekilerden çok daha yaygındır ya da aynı zayıflık bazı kurumların uygulamalarında çok daha sık çıkmıştır. Belge iki sütunun hangi birimler üzerinden alındığını tanımlamadığı için tablo hangisi olduğunu söylemez. İki durumda da ortalama, tek bir zayıflığın tek bir kurumdaki yaygınlığını gizler.

Bir güvenlik panosunda "A05:2025 Injection: test edilen uygulamaların %100'ü" yazdığını ve toplantıdan "demek ki bütün uygulamalarımız enjeksiyona açık" sonucunun çıktığını düşün. Bu yüzde yüz yine test kapsamının en yüksek değeridir; A05'in ortalama yaygınlığı yüzde 3,08. Böyle bir sayıya önce paydası sorulur: kimin, hangi CWE için, hangi dönemde test ettiği uygulamalar? Ardından asıl soru gelir: bizim uygulamalarımızda hangi enjeksiyon CWE'leri, hangi uç noktalarda ve hangi kimlikle test edildi? "Hepsi açık" diyen cevap ile "oran düşük, bize bir şey olmaz" diyen cevap aynı hatayı iki yönden yapar: başkalarının örnekleminden senin sistemine hüküm çıkarır.

## Kategori bir zayıflık değil, bir küme

2025 edisyonunda 589 CWE incelendi; MITRE sözlüğünde yayın anında 968 CWE bulunuyordu. Giriş sayfası, listeye giren on kategoride 248 CWE sayıyor. Aralık 2026'da kategori sayfalarını tek tek saydığımızda 249 çıkıyor, çünkü A03'e 24 Aralık 2025'te, aday sürüm ibaresi kaldırılmadan hemen önce bir CWE daha eklenmiş; giriş sayfasındaki toplam eski kalmış. Kategori başına ortalama 25 CWE düşüyor; en büyüğü 40 CWE ile A01:2025 ve bu 40, bilerek konmuş bir tavan.

Gruplama ölçütü mümkün olduğunca **kök nedendir (root cause)**. OWASP'ın örneğiyle "kriptografik hata" ve "yapılandırma hatası" kök nedendir; "hassas veri ifşası" ve "hizmet reddi" ise **belirtidir (symptom)**. CWE'lerin kendisi de iki türün karışımıdır ve kategori yapısı bu karışımı olabildiğince kök neden tarafına toplamaya çalışır. Listenin neden on CWE'den oluşmadığına da cevap verilmiş: her CWE her programlama dilinde ve çerçevede (framework) var olmadığı için on CWE'lik bir liste bazı ekipler için kısmen anlamsız kalır; aynı açık farklı araçlarda farklı CWE'lerle raporlandığı için de tek CWE'ye bağlanan bir kategori bulguları dağıtır.

Mühendislik açısından sonucu şu: kategori bir çalışma birimi değildir. A01:2025'in içinde birbirine benzemeyen dört mekanizma yan yana durur. Yol geçişinde (path traversal, CWE-22) saldırgan, verdiği dosya adıyla izin verilen klasörün dışına çıkar. CWE-639'da istekteki kimliği değiştirip başkasının kaydını ister; açılıştaki fatura açığı budur. Siteler arası istek sahteciliğinde (CSRF, CWE-352) kurbanın tarayıcısına, kurbanın oturumuyla istek yaptırır. Sunucu taraflı istek sahteciliğinde (SSRF, CWE-918) isteği sunucuya yaptırır ve kendisinin ulaşamadığı bir adrese uzanır. Her birinin düzeltmesi ve testi ayrıdır. "A01'de üç bulgumuz var" cümlesi bir ekibe ne yapacağını söylemez; bulgu, CWE kimliğiyle ve karşıladığı ya da karşılamadığı gereksinimin kimliğiyle raporlanmalıdır.

Aynı sebeple edisyonlar arası karşılaştırma dikkat ister. SSRF 2021'de kendi kategorisiydi, 2025'te A01'in içinde. A03:2025, 2021'in açıklı ve eski bileşenler kategorisinin bağımlılık ekosistemini, yapı sistemlerini ve dağıtım altyapısını da kapsayacak biçimde genişletilmiş hâli. A10:2025 tamamen yeni. "A10 bulgularımız iki edisyonda arttı" diyen bir grafik iki farklı şeyi aynı eksene koyar.

## Sıra nereden geliyor?

Buraya kadarki oranlar bir zayıflığın ne kadar olası olduğunu söylüyordu. Ne kadar kolay kullanıldığı ve ne kadar zarar verdiği başka yerden, yayımlanmış açıklardan gelir. OWASP, ABD'nin Ulusal Açık Veritabanındaki (NVD) yayımlanmış açık kayıtlarını, yani **CVE (Common Vulnerabilities and Exposures)** kayıtlarını CWE'lerine göre gruplayıp her CWE için açık puanlama sistemi CVSS'in (Common Vulnerability Scoring System) v2 ve v3 sürümlerindeki **istismar** ve **etki** alt puanlarının ağırlıklı ortalamasını çıkarmış; yaklaşık 175 bin CVE–CWE kaydı ve 643 farklı CWE. CVSS v4 kullanılmamış, çünkü yeni puanlama bu iki alt puanı aynı kolaylıkla vermiyor. Bu ortalamaların anlamı sınırlıdır: aynı CWE'yi taşıyan, başka sistemlerde raporlanmış açıkların ortalaması. Senin uygulamanda o zayıflığın nasıl istismar edileceğini söylemez.

Yayımlanan formül bu parçaları tek bir puanda toplar: en yüksek yaygınlığın bin katı, en yüksek test kapsamının yüz katı, ortalama istismarın on katı, ortalama etkinin yirmi katı ve zayıflığın bulunduğu uygulama sayısının on binde biri. Oranlar kesir olarak girer; son terim de uygulama sayar, bir uygulamadaki örnekleri saymaz. Formülü kategori sayfalarındaki tablolara kendimiz uyguladık. A01:2025 için 201,50 + 100,00 + 70,40 + 76,80 + 183,97 = 632,67 çıkıyor; OWASP ekibinin sunumundaki puan 632,68. On iki aday kategorinin on birinde fark en çok 0,13, yani yuvarlama kadar. On ikincisi A03: tablosu sunumdan sonra eklenen CWE ile değiştiği için puanı 361,42'den 368,84'e çıkıyor. Açıklama sayfası A01 için 621,60 yazıyor; bu sayı ne tabloya ne sunuma uyuyor ve nedeni belirtilmemiş.

Puan yeniden üretilebiliyor, liste sırası üretilemiyor. OWASP on iki kategoriyi veriyle sıraladığını, ikisinin topluluk anketiyle öne çıkmasına izin verdiğini yazıyor; gerekçe, verinin geçmişe baktığı ve yeni bir zayıflık türünün ölçekte test edilebilir hâle gelmesinin yıllar alabildiğidir. Sunumdaki iki sıra yan yana gelince verilen karar görünüyor:

| Kategori | Puan | Veride sıra | Ankette sıra | Listede sıra |
|---|---|---|---|---|
| A03:2025, tedarik zinciri | 361,42 | 10 | 1 | 3 |
| A08:2025, yazılım ya da veri bütünlüğü | 385,22 | 9 | 2 | 8 |
| A09:2025, kayıt ve uyarı | 350,20 | 11 | 3 | 9 |
| X01, uygulama dayanıklılığı (2021'de hizmet reddi) | 521,95 | 8 | 4 | liste dışı |
| A10:2025, istisnai durumlar | 531,00 | 7 | 5 | 10 |

Tedarik zinciri veride onuncu, çünkü test verisinden gelen üç sayısı da düşük: en yüksek yaygınlığı sunumdaki hesapta yüzde 8,81 (CWE eklendikten sonraki tabloda 9,56), en yüksek test kapsamı yüzde 65,42, zayıflığın bulunduğu uygulama sayısı ise 215 bin ile on iki kategorinin en azı. İstismar ve etki ortalamaları on ikisinin en yükseği, ama farkı kapatmaya yetmiyor. OWASP kategorinin veride az görünmesini riskin küçüklüğüne değil, test etmenin zorluğuna bağlıyor; test edildiğinde ortalama yaygınlığı yüzde 5,72 ile hepsinden yüksek. 225 yanıtlık ankette birinci tercih oylarının yarısını almış (212'de 106) ve listeye üçüncü sıradan girmiş. A09 da üçüncü kez anketle listede; sayfası kategorinin test edilmesinin çok zor olduğunu ve veride hep az temsil edileceğini yazıyor.

İki öne çıkarma sıranın tamamını açıklamıyor: veride yedinci olan A10 listede onuncu. A08 ile X01 ise yer değiştirmiş: veride sekizinci olan dışarıda, dokuzuncu olan içeride. Bu ikisinin anketteki sırası ters olduğundan burada da topluluk görüşünün ağır bastığını düşünüyoruz, ama bunu yazan bir kaynak bulamadık. Yazarlar sıranın hesaptan ibaret olduğunu zaten öne sürmüyor: edisyonun "veriyle bilgilendirilmiş, ama körü körüne veriye dayalı olmadığını" ve puanlamanın kusursuz bir sistem olmadığını kendileri söylüyorlar. Şekil 1 bir sıranın hangi girdilerden geçtiğini ve neyin hesaba hiç girmediğini gösteriyor.

![Üstte üç girdi kutusu: katkıcı test verisi, 2021–2024, araç ve insan, 2,8 milyon+ uygulama; NVD'deki CVE'ler, CVSS v2 ve v3 alt puanları, yaklaşık 175 bin CVE–CWE kaydı; topluluk anketi, verinin henüz göremediği riskler için oy. İlk iki kutudan oklar CWE başına test kapsamı ve yaygınlık ile istismar ve etki ortalaması kutularına iner; ikisi kümeleme ve puan kutusunda birleşir: CWE'ler kök nedene göre kategorilere, 10 kategoride 249 CWE; puan yaygınlık, test kapsamı, istismar, etki ve uygulama sayısından. Bu kutu ile anket Top 10:2025 kutusuna bağlanır: 8 kategori veriden, puan ve yargıyla; 2 kategori anketten, A03 ve A09. Altta hesaba girmeyenler: bir uygulamadaki örnek sayısı, senin bağlamın ve iş etkin, ölçekte otomatik test edilemeyen tasarım, iş mantığı ve uyarının işe yaraması.](assets/bir-siranin-girdileri.svg "Şekil 1 — Bir Top 10 sırasının girdileri ve hesaba girmeyenler")

Bu, sıralamayı değersiz kılmıyor; neye yaradığını sınırlıyor. Sıra, sektörün başka sistemlerde gördüğü zayıflık sınıflarının kabaca bir önceliğidir. Senin ürünün için A04'ün A05'ten önemli olduğunu söylemez. Yakın sıralar bu örneklemin içinde bile ayırt edilemez: A05, A07 ve A06'nın puanları 535,96, 535,74 ve 534,19, yani üçü 1,8 puana sığıyor; A03'e tek bir CWE eklemek ise puanı 7 puandan fazla oynattı.

## Listenin göremedikleri

Bazı riskler yapısal olarak verinin dışında kalır. 2025 edisyonu iki örnek veriyor: güvensiz tasarım çoğu test biçiminin kapsamının dışındadır; kayıt ve izlemenin gerçekten yerinde ve etkili olup olmadığı ise ancak görüşmelerle ve olay müdahalelerinden örnekler istenerek anlaşılabilir. Bir statik analiz aracı kayıt kodunun yokluğunu bulabilir; iş mantığının ya da erişim denetiminin kritik ihlalleri kaydedip kaydetmediğini belirleyemeyebilir. Güvensiz tasarımın, yani A06'nın yine de bir yaygınlık tablosu var. O tablo, düz metin saklanan parola ya da tehlikeli dosya yükleme gibi, kötü tasarımın kodda bıraktığı aranabilir izleri sayar; hiç tasarlanmamış bir kiracı kuralını saymaz.

En büyük kör nokta ise senin bağlamın. OWASP kendi örneğini veriyor: aynı içerik yönetim sistemini kamuya açık bilgi için kullanan bir kurumla sağlık kayıtları için kullanan bir sağlık sistemi aynı yazılımı çalıştırır ama tehdit aktörleri ve bir ihlalin iş etkisi bambaşkadır. Listenin puanı istismar ve teknik etkiyi ortalamadan alır; maruziyetin, saldırganın ve iş etkisinin senin ürünündeki değerini veremez.

Bu yüzden bir raporun sıfırı iç içe dört kümeye bakılarak okunur. En dışta ürünün bütün riski durur. Onun içinde Top 10 kategorilerine giren zayıflıklar, onların arasında aracın arayabildiği CWE'ler, en içte de bu taramada gerçekten arananlar vardır. Araç liste dışındaki CWE'leri de arayabilir, ama Top 10 kartı onları göstermez. Fatura açığı ikinci kümededir: CWE-639 listenin birinci kategorisinde yazılı. Kör olan liste değildi; iki kiracıyı ayıran kuralı bilmeyen araçtı.

Sıfır, en içteki kümede bile zayıflığın yokluğu demek değildir. Karta bakan kişi üç ayrı durumu birbirinden ayıramaz: zayıflık yok; aranmadı; arandı ama bulunamadı, çünkü aracın oturumu düştü, sayfaya ulaşamadı ya da açığı tanımadı. OWASP'ın test rehberi WSTG de (Web Security Testing Guide) sorunsuz çıkan bir güvenlik testinin uygulamanın iyi olduğu anlamına gelmediğini yazar. "Yüksek önem dereceli" sözü ayrıca bir eşiktir; altında kalan bulgular kartta hiç görünmez. Şekil 2 bu dört kümeyi gösteriyor. Sağdaki örneklerden fail-open, sistemin bir hata anında izin verici duruma düşmesidir.

![İç içe geçmiş dört kutu. En dıştaki ürünün risk yüzeyi; üst kenarında listenin dışında kalanlar: dayanıklılık, X01, ve ürüne özgü kötüye kullanım. İkincisi Top 10:2025 kategorilerindeki zayıflıklar; sağında aracın kendiliğinden göremediği örnekler: kiracılar arası erişim, A01; hata yolunda fail-open, A10; uyarının işe yaraması, A09; tasarım hatası, A06. Üçüncüsü aracın arayabildiği CWE'ler; altta listenin kutusundan taşar ve orada “liste dışı CWE'ler: araç bulsa da kart göstermez” yazar. En içteki bu taramada arananlar; ortasında “0 bulgu” sonucunun yalnızca bu kutu hakkında konuştuğu, burada da “bulunamadı” demek olduğu yazar.](assets/sifir-bulgu-nereye-kadar.svg "Şekil 2 — Bir sıfır bulgu raporu yalnızca en içteki kutu için konuşur")

## Hangi soruya hangi belge

OWASP'ın belgeleri farklı sorulara cevap verir ve birini ötekinin yerine kullanmak sahte güvence üretir.

| Belge ve sürüm | Cevapladığı soru | Cevaplamadığı soru |
|---|---|---|
| Top 10:2025 | Sektör hangi risk sınıflarını kritik sayıyor, ekip neyi bilmeli? | Ürün neyi sağlamalı, nasıl test edilir? |
| API Security Top 10:2023 | API'ye özgü riskler hangileri? | Web genelindeki her sınıf |
| ASVS 5.0.0 | Hangi gereksinim doğrulanabilir, hangi seviyede? | Nasıl uygulanır, nasıl test edilir? |
| Cheat Sheet Series, Proactive Controls 2024 | Bir kontrol nasıl uygulanır? | Uygulamanın gerçekten uyguladığı |
| WSTG v4.2 | Bir kontrol nasıl test edilir? | Hangi kontrolün gerekli olduğu |
| SAMM v2 | Güvenlik programı ne kadar olgun, yatırım nereye? | Tek bir uygulamanın güvenliği |
| NIST SSDF v1.1 | Geliştirme sürecinde hangi güvenlik uygulamaları bulunmalı? | Tek bir uygulamanın güvenliği |

Sürümler Aralık 2026 itibarıyla böyle. Kararlı WSTG hâlâ Aralık 2020 tarihli v4.2 ve ASVS'ye verdiği bağlantılar eski 4.0 metnine gidiyor. NIST'in Güvenli Yazılım Geliştirme Çerçevesinin (SSDF) nihai sürümü Şubat 2022 tarihli 1.1; 1.2 yalnız Aralık 2025'te yayımlanmış bir kamu taslağı.

Bu ayrımın merkezinde **ASVS (Application Security Verification Standard)** var, çünkü bir güvenlik iddiasını doğrulanabilir yapan oradaki biçimdir. 30 Mayıs 2025'te yayımlanan 5.0.0 sürümü 17 bölümde gereksinimler tanımlıyor; resmî JSON dışa aktarımından kendi saydığımız toplam 345: 70'i birinci seviyede, 183'ü ikinci, 92'si üçüncü. Seviyeler birikir: ikinci seviyeyi hedeflemek 70 + 183 = 253 gereksinimin tamamını almak demektir. ASVS her gereksinimin "geçti" ya da "kaldı" kararıyla doğrulanabilir olmasını şart koşar ve **doğrulama seviyesini (verification level)** organizasyonun kendi risk analizine bırakır: az hassas veri toplayan erken aşama bir girişim birinci seviyeyle başlayabilir, bir bankanın çevrim içi bankacılığı için üçüncü seviyenin altını gerekçelendirmek zordur. ASVS kendini iki komşusundan da bilerek ayırır: bir gereksinimin belirli bir teknolojide nasıl uygulanacağı Cheat Sheet Series'in, nasıl test edileceği WSTG'nin işidir.

Gereksinim kimliği de sürümüyle yazılır, çünkü numaralar sürümler arasında değişebilir. ASVS'nin kendi önerdiği biçimle `v5.0.0-8.2.2`, 5.0.0 sürümünde veri düzeyinde erişimin yalnızca o veri üzerinde açık yetkisi olan tüketicilere verildiğini doğrulayan birinci seviye gereksinimdir; amacı, bir nesneye kullanıcının verdiği kimlikle yetki denetimi yapılmadan erişilmesini (IDOR, insecure direct object reference) ve API'lerdeki karşılığı olan nesne düzeyinde bozuk yetkilendirmeyi (BOLA, broken object level authorization) önlemektir. `v5.0.0-8.4.1` ikinci seviyede çok kiracılı uygulamalarda kiracılar arası denetimi ister.

OWASP bu ayrımı listenin kendisi için de yapıyor. 2025 edisyonundaki kullanım tablosu Top 10'u farkındalık için uygun, giriş düzeyi eğitim için yeterli bulur; kod incelemesi, sızma testi ve araç desteği için yalnız asgari sayar ve bu işlerde ASVS'yi önerir. Aynı bölüme göre araçlar Top 10'u kapsamlı biçimde tespit edemez, test edemez ve ondan koruyamaz. OWASP bu yüzden listenin tamamını kapsama iddialarının doğru olmadığını yazar ve araç üreticileri için kabul edilebilir tek seçim olarak ASVS'yi gösterir.

Bir araç üreticisi "ürünümüz OWASP Top 10:2025'in tamamını kapsıyor" diyorsa satın alma kararından önce üç bilgi iste. Birincisi hangi CWE'leri aradığı: kategori bir kümedir ve "on kategoriyi kapsamak", içlerindeki 249 CWE'nin hangileri sorusunu cevapsız bırakır. İkincisi bu CWE'lerin hangi koşulda arandığı: kimliği doğrulanmış oturumla mı, farklı yetki düzeylerinde iki hesapla mı, çok adımlı bir iş akışının içinde mi. Üçüncüsü sonucun hangi doğrulanabilir gereksinime bağlandığı ve bu eşlemenin hangi ASVS sürümüyle yapıldığı. Kategori başına bulgu sayısı bunların yerini tutmaz: sayı neyin arandığını söylemez ve sıfır bulgu, hiç aranmamış bir zayıflıkla aynı görünür.

## "Top 10 uyumlu" yerine ne yazılır?

Faturalama ürününe dönelim. **Güven sınırı (trust boundary)**, verinin, isteğin ya da kararın güvenin değiştiği yerden geçtiği noktadır. Buradaki sınır alışılmadık bir yerde, kodda değil kanıtta: aracın test ettiği küme ile ürünün yaptığı her şey arasında. Sürüm notundaki cümle o sınırın öbür tarafı hakkında konuşuyordu.

Doğru iddia, neyin doğrulandığını sürümlü kimliklerle ve kanıtıyla söyler, neyin doğrulanmadığını da saklamaz. Bunu sürümle birlikte duran küçük bir **kanıt dosyası** olarak tutmak, iddiayı denetlenebilir yapar. İkinci seviyeyi hedefleyen bir dosyadan üç gereksinimlik kesit:

```yaml
release: faturalama-2026.10.3
standard: OWASP ASVS v5.0.0
target_level: L2
requirements:
  - id: v5.0.0-7.2.4        # girişte yeni oturum belirteci, eskisi geçersiz
    status: verified
    evidence: tests/session/token-rotation-on-login.spec.ts
    covers: [POST /login, POST /reauth]
  - id: v5.0.0-8.2.2        # veri düzeyinde yetki
    status: not-verified
    evidence: tests/authz/cross-tenant-read.spec.ts
    covers: [GET /invoices/:id]
    not_covered: [GET /invoices, PUT /invoices/:id, GET /invoices/:id/export]
  - id: v5.0.0-16.5.3       # hata yolunda güvenli davranış
    status: not-verified
    evidence: null
scanner:
  report: dast-2026-10-20.json
  identity: tek-kiraci-tek-kullanici
  severity_threshold: high
  tested_cwes: [22, 79, 89, 352, 918]
  not_covered: [is-mantigi, kiracilar-arasi-erisim]
```

Kart "Top 10" diyordu; `scanner` bölümüne göre on kategorinin yalnız ikisinde, A01 ve A05'te, beş CWE aranmış. Bu, 249 CWE'nin yüzde 2'si. Fatura açığının CWE'si, 639, aralarında yok. Araç tek kiracının tek kullanıcısıyla gezdiği için ikinci bir kiracının kaydını isteyip reddedildiğini görme imkânı da yoktu.

Bunu 8.2.2 satırındaki test yapar. İzin verilmemesi gereken bir isteğin gerçekten reddedildiğini sınayan teste **negatif test** denir. WSTG'nin IDOR testi (WSTG-ATHZ-04, v4.2) yöntemini verir: en az iki, çoğunlukla daha fazla kullanıcıyla, birinin nesnesine ötekinin kimliğiyle erişmeyi denemek. Faturalama ürününde bu iki kiracı demektir:

```ts
it("A kiracısının kullanıcısı B kiracısının faturasını okuyamaz", async () => {
  const invoiceOfA = await seed.invoice({ tenant: "tenant-a" });
  const invoiceOfB = await seed.invoice({ tenant: "tenant-b" });

  // Olumlu kontroller: yol doğru, kayıtlar var, iki kullanıcı da kendi faturasını okuyor
  expect((await api.as(userOfTenantA).get(`/invoices/${invoiceOfA.id}`)).status).toBe(200);
  expect((await api.as(userOfTenantB).get(`/invoices/${invoiceOfB.id}`)).status).toBe(200);

  const res = await api.as(userOfTenantA).get(`/invoices/${invoiceOfB.id}`);
  expect([403, 404]).toContain(res.status);
  expect(await res.text()).not.toContain(invoiceOfB.number);
});
```

Olumlu kontroller testin hedefe ulaştığını gösterir. Onlar olmasaydı yol yanlış yazıldığında, B'nin faturası hiç kaydedilmediğinde ya da A'nın kullanıcısının fatura okuma izni bulunmadığında da 403 ya da 404 gelir ve test geçerdi. Kiracı denetimi hiç olmayan küçük bir API taklidinde denedik: bu üç durumda kontrolsüz test yeşil kaldı, yukarıdaki test üçünde de kırmızıya döndü. Son beklenti iki durum kodunu da kabul ediyor, çünkü ikisi de doğru olabilir: kaydın var olduğunu bile gizlemek isteyen sunucu 403 yerine 404 dönebilir (RFC 9110). Bu test kırmızıya döndüğünde "OWASP Top 10: 0 bulgu" kartı yeşil kalmaya devam ederdi.

Test geçse bile 8.2.2 satırı dosyada `not-verified` duruyor. Gereksinim veriye özgü bütün erişimi kapsar, test ise yalnız `GET /invoices/:id` hakkında konuşur; aynı açık faturayı güncelleyen ya da dışa aktaran uçta duruyor olabilir. Kanıt, kapsadığı kadar konuşur. Kimlik almayan uçlar da işin içindedir: `GET /invoices` listesi kiracı süzgecini unutursa A, hiçbir kimliği değiştirmeden B'nin faturalarını görür. Satır, faturalar dışındakiler de içinde olmak üzere, kayıt döndüren ya da değiştiren bütün uçlar o kayıtta yetkisi olmayan bir kullanıcıyla sınanıp geçtiğinde `verified` olur. Tek uçtan bütün gereksinime hüküm çıkarmak, kartın hatasını bu kez ASVS adıyla tekrarlardı.

Sürüm kapısı bu dosyadan iki kural çıkarır. Bütünlük kuralına göre hedef seviyedeki her gereksinim dosyada doğrulandı, doğrulanmadı ya da uygulanamaz diye geçer; ASVS de bir doğrulama raporunun kapsamı, bakılan bütün gereksinimleri ve uygulanamayanları yazmasını ister. Kanıt kuralına göre "doğrulandı" denen her gereksinimin testi bu yapıda koşup geçmiştir; dosya adının yazılmış olması yetmez:

```ts
type Requirement = {
  id: string;
  status: "verified" | "not-verified" | "not-applicable";
  evidence?: string | null;
};

export function checkRelease(target: string[], requirements: Requirement[], passedTests: Set<string>): string[] {
  const listed = new Set(requirements.map((r) => r.id));
  const missing = target.filter((id) => !listed.has(id));
  const unproven = requirements.filter(
    (r) => r.status === "verified" && !(r.evidence && passedTests.has(r.evidence)),
  );
  return [
    ...missing.map((id) => `${id}: hedef seviyede var, dosyada yok`),
    ...unproven.map((r) => `${r.id}: "doğrulandı" deniyor, testi bu yapıda geçmedi`),
  ];
}
```

Dönen liste boşsa sürüm geçer. Resmî ASVS listesinin ilk iki seviyesini hedef verip yukarıdaki kesiti çalıştırdığımızda kapı 250 eksik gereksinim saydı: 253'ten dosyada yazan üçü çıkınca kalan bu. `not-verified` satırlar ise sürümü durdurmaz; kapının işi onları saklanamaz kılmaktır. `covers` satırının doğru olup olmadığını kod bilemez, onu inceleyen kişi okur.

Sürüm notunun yeni hâli üç cümleden oluşur: hangi ASVS 5.0.0 gereksinimlerinin hangi kanıtla doğrulandığı, hangilerinin doğrulanmadığı ve tarayıcının hangi CWE'leri hangi kimlikle, hangi önem eşiğiyle aradığı. Soru bir müşteri sözleşmesinden Top 10 adıyla gelirse on kategoriyi satır yap; her satıra karşılık gelen sürümlü ASVS gereksinimlerini, kanıtlarını ve aranmayanları yaz. "Uyumlu" sözcüğünün yerine bu eşlemeyi ver.

## Karar kartı

- **Varsayım:** "Güvenlik taraması Top 10 için temizse ürün Top 10 risklerine karşı korunuyor."
- **Güven sınırı:** Kanıtın sınırı, yani aracın gerçekten test ettiği CWE'ler ve uç noktalar ile ürünün yaptığı her şey arasındaki fark.
- **Karar:** Sürüm iddiasını sürümlü ASVS gereksinimleri ve kanıtla yazmak; Top 10'u tehdit modelleme ve eğitim gündemi olarak kullanmak; bulguları kategoriyle değil CWE ve gereksinim kimliğiyle raporlamak.
- **Somut risk:** Tarayıcının kapsamı dışındaki bir kiracılar arası erişim açığının "uyumlu" etiketiyle üretime çıkması.
- **Doğrulanabilir özellik:** Hedef seviyedeki her gereksinim kanıt dosyasında geçer; "doğrulandı" denen her birinin (ör. `v5.0.0-7.2.4`) testi bu yapıda koşup geçmiştir. İkisinden biri eksikse sürüm kapısı durur.
- **Negatif test:** İki kiracının kullanıcısı da kendi nesnesini 200 ile okur; A'nın kullanıcısı B'nin nesnesini istediğinde 403 ya da 404 alır ve yanıt gövdesinde B'nin verisi bulunmaz.
- **Üretimde sinyal:** İsteği yapanın kiracısı ile dönen nesnenin kiracısı farklı olan başarılı yanıtların sayısı (beklenen sıfır); tarama raporunun aradığı CWE listesinin sürümden sürüme değişimi.
- **Kalan risk:** Gereksinim listesi de tehdit modelinin dışında kalanı göremez; kanıt dosyası bir satırın kapsamının eksik yazıldığını kendisi bulamaz.

### Sırada ne var

Listenin en yeni kategorisi A10:2025 hatanın kendisini konu alıyor. Yetki kararını veren servis zaman aşımına uğradığında kodun hangi dala düştüğünü kim test ediyor? Sıradaki yazı bunu bir belge paylaşım servisinin hata yollarında arıyor.

## Kaynakça

- van der Stock, A., Glas, B., Smithline, N., Janca, T. & Gigler, T. (2025). *OWASP Top 10:2025* — Introduction; What are Application Security Risks?; Establishing a Modern Application Security Program; A01–A10 kategori sayfaları; Next Steps. OWASP Foundation. Erişim: 24 Aralık 2026. [Bağlantı](https://top10.owasp.org/2025/)
- OWASP Foundation (2025). *OWASP Top 10 — Data 2025* (2025 edisyonunun veri çağrısı). Erişim: 24 Aralık 2026. [Bağlantı](https://owasp.org/projects/top-ten?tab=data-2025)
- OWASP Top 10 ekibi (2025). *A01: Improve clarity and streamline content* (A01:2025 giriş cümlesini değiştiren commit, 24 Aralık 2025). OWASP/Top10 deposu. [Bağlantı](https://github.com/OWASP/Top10/commit/26163776c32aa9942ab67442eb1b052ed5867c5f)
- Glas, B. (2025). *The Making Of The OWASP Top Ten 2025* (sunum; puan ve anket tabloları). OWASP/Top10 deposu. Erişim: 24 Aralık 2026. [Bağlantı](https://github.com/OWASP/Top10/tree/master/2025/Presentations)
- OWASP WSTG Projesi (2020). *Web Security Testing Guide v4.2* — Introduction; WSTG-ATHZ-04: Testing for Insecure Direct Object References. OWASP Foundation. Erişim: 24 Aralık 2026. [Bağlantı](https://wstg.owasp.org/v4.2/)
- OWASP API Security Projesi (2023). *OWASP Top 10 API Security Risks – 2023*. OWASP Foundation. [Bağlantı](https://api-security.owasp.org/editions/2023/en/0x11-t10/)
- OWASP ASVS Projesi (2025). *OWASP Application Security Verification Standard 5.0.0* — "What is the ASVS?", "Assessment and Certification", V7 Session Management, V8 Authorization ve resmî JSON dışa aktarımı. OWASP Foundation. [Bağlantı](https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release)
- OWASP Cheat Sheet Series. *OWASP Cheat Sheet Series*. OWASP Foundation. Erişim: 24 Aralık 2026. [Bağlantı](https://cheatsheetseries.owasp.org/)
- OWASP Proactive Controls Projesi (2024). *OWASP Top 10 Proactive Controls 2024*. OWASP Foundation. [Bağlantı](https://top10proactive.owasp.org/)
- OWASP SAMM Projesi. *OWASP SAMM v2 — The Model*. OWASP Foundation. Erişim: 24 Aralık 2026. [Bağlantı](https://owaspsamm.org/model/)
- Souppaya, M., Scarfone, K. & Dodson, D. (2022). *Secure Software Development Framework (SSDF) Version 1.1: Recommendations for Mitigating the Risk of Software Vulnerabilities* (NIST SP 800-218). NIST. [Bağlantı](https://doi.org/10.6028/NIST.SP.800-218)
- Booth, H., Ogata, M., Kent, K., Souppaya, M. & Dodson, D. (2025). *Secure Software Development Framework (SSDF) Version 1.2* (NIST SP 800-218 Rev. 1, ilk kamu taslağı). NIST. [Bağlantı](https://csrc.nist.gov/pubs/sp/800/218/r1/ipd)
- Fielding, R., Nottingham, M. & Reschke, J. (2022). *HTTP Semantics* (RFC 9110), 15.5.4: 403 Forbidden. IETF. [Bağlantı](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.4)
