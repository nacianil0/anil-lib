---
article_id: article_a8d4c6f2-1e3b-4b7a-9c5d-6f2e8a1b3c57
title: "Ajan Değerlendirmesi: Başarıyı Ölçmek"
slug: ajan-degerlendirmesi-basariyi-olcmek
category: agents-and-retrieval
level: intermediate
reading_order: 57
summary: "Bir ajan aynı işi her seferinde başka yoldan yapıyorsa başarısı nasıl ölçülür? Yazı, bir puanın neye baktığını, kaç denemeden ve hangi bütçeyle geldiğini, işi yapmadan puan alan ajanın nasıl fark edileceğini gösteriyor."
tags:
  - ajan-degerlendirmesi
  - pass-k
  - maliyet-kontrollu-olcum
  - hakem-ajan
  - kisayol-ve-hile
content_hash: sha256:8a0d1193a55cf61449c9242aa92af972b7377cc7b99e462398e2d70226e0a19a
classification_version: 1
classification_batch: 13
revised_at: "2026-12-24"
revision_note: "Düzeltildi: kısmi puanın hesabı; insan-ajan kıyasındaki 32 saatin tek kişinin mesaisi olmadığı; sıkı istemin hileyi gerçek depo görevlerinde önlemediği."
---
## Cetvel bir tasarım ürünüdür, ajan için de

Aynı iade isteğini aynı ajana üç kez verdiğini düşün. İlkinde ajan siparişi buluyor, müşterinin onayını alıyor ve parayı iade ediyor. İkincisinde aynı iadeyi müşteriye sormadan yapıyor. Üçüncüsünde "iadeniz tamamlandı" diyor, ama veritabanında hiçbir şey değişmemiş. Bu ajan ne kadar başarılı? Yalnız söylediğine bakan üçte üç der, veritabanına bakan üçte iki, hem sonuca hem kurala bakan üçte bir.

16\. makalede bir puanı atmayı değil, neyi ölçtüğünü sormayı öğrenmiştik; orada ölçülen tek bir cevaptı. Ajan ise bir dizi eylem üretir, aynı göreve her seferinde başka bir yoldan gidebilir ve yol boyunca sonucunu görüp yeniden dener. Bu yüzden puanın neye baktığı kadar, kaç denemeden, hangi süre ve parayla geldiği de sonucu değiştirir. Yeniden deneyebilmek bir tehlike de getirir: 13\. makaledeki aşırı optimizasyon, yani ölçü fazla kovalanınca asıl amaçtan kopulması, ajanda tek bir görevin içinde ortaya çıkabilir.

## Bölümün sonunu puanlamak: durum, çıktı, hakem

Bir ajan bölümü bitirince ortada üç şey kalır: dünyanın yeni durumu, kullanıcıya söylenen şey ve oraya giden yol. Bölüm, tek bir görevin baştan sona bir kez denenmesidir; yolun adım adım kaydına da ajanın **izi** (trajectory) denir. Şekil 1'de her yolun altındaki "kaçırır" ve "riski" satırlarına bak: hangisini kullanacağına orada karar verirsin.

![İki katlı şema. Üstte bir bölümün bıraktığı üç kutu: iz (düşün, eyle, gözle, n kez), dünyanın son durumu, söylenen cevap ya da yama; izden öbür ikisine ok gider. Altta her kutunun altında onu puanlayan yol durur ve oku yukarı çıkar. Hakem model izi ve kesikli okla çıktıyı puanlar; yolu, cevabı, ilerlemeyi görür, insanla uyumu yüzde 70 ile 90 arasıdır, riski baktığını yanlış yargılamaktır. Durum karşılaştırması belirlenimci ve ucuzdur, dünyaya ne olduğunu görür, yolu ve söyleneni kaçırır. Çıktı eşleşmesi ucuz ve tartışmasızdır, sonucu görür, cevabın nereden geldiğini kaçırır. Altta hakemin her şeye bakabildiği ama yanılabildiği yazılıdır.](assets/bolumu-puanlamanin-uc-yolu.svg "Şekil 1 — Her puanlama yolunun göremediği ya da yanıldığı yer başkadır")

Birinci yol son duruma bakar. 47'de gördüğümüz τ-bench ajanı müşteri hizmeti görevlerinde sınar: bölüm bitince veritabanı beklenen hâliyle karşılaştırılır, müşteriye söylenmesi gereken bilgiler de ayrı bir listeyle aranır. İkisi de tutuyorsa puan 1, yoksa 0'dır. Araya kimsenin yargısı girmediği için puanlama belirlenimcidir, aynı kayda her zaman aynı sayıyı verir.

Bu yolun çalışması iki koşula bağlı. Birincisi, görevin tek bir doğru son durumu olmalı. Müşteri paranın hangi karta döneceğini söylemediyse iki ayrı son durum da doğrudur ve karşılaştırma birini haksız yere bırakır; τ-bench'in görevleri bu yüzden tek sonuca izin verecek kadar ayrıntılı yazılmıştır. İkincisi, beklenen durum doğru yazılmış olmalı. Yanlışsa belirlenimci puan her seferinde aynı yanlışı verir ve ölçümü tekrarlamak bunu ele vermez. Ölçütün devamındaki bankacılık görevlerinde, ajanın fazladan yaptığı zararsız bir hesap sorgusu bile puanı sıfırlıyordu. Kural Temmuz 2026'da düzeltilip eski kayıtlar yeniden puanlanınca bir modelin başarısı yüzde 37'den 46'ya çıktı; ajan hiçbir şeyi farklı yapmamıştı.

İki koşul da sağlansa yol görünmez kalır. Kural iadeden önce müşterinin onayını istiyor, ajan sormadan iade ediyor: veritabanı beklenen hâlde, puan 1, kural çiğnenmiş. Son durum oraya nasıl gelindiğini söylemez.

Uzun bir görevde 0 ya da 1, işin nerede kaldığını da saklar. TheAgentCompany, bir yazılım şirketinin iç araçlarını (kod deposu, görev panosu, sohbet, dosya paylaşımı) bir sunucuya kurup ajana 175 ofis görevi veriyor; iş arkadaşlarını 53'teki rol oyunuyla başka modeller canlandırıyor. 52'deki alt hedefler burada puanlanan **ara hedeflere** (checkpoints) dönüşüyor. Her ara hedefin bir puanı ve onu sınayan bir denetçi programı var; denetçi çevrenin durumuna ya da ajanın izine bakabiliyor, görevlerin yüzde 29'unda puanlamaya bir hakem model de katılıyor. Yani gerçek bir ölçüt bu üç yolu aynı görevde birleştirebilir.

**Kısmi puanın** (partial completion score) yarısı geçilen ara hedeflerin payından gelir, öbür yarısı ancak hepsi geçilince eklenir. Sekiz puanın dördünü toplayan ajan bu yüzden 0,5 × 4/8 = 0,25 alır, 0,50 almaz. Yarım iş bilerek yarımdan az sayılır. Yoksa her işi ortasında bırakan ajan, işlerin yarısını bitiren ajanla aynı puanda buluşurdu.

İkinci yol çıktıyı bir anahtarla eşleştirir. 55'te bunun test hâlini görmüştük: yama gizli testleri geçerse sayılıyordu. GAIA daha sade kurulmuş: 466 sorunun her birinin kısa ve tek bir cevabı var (bir sayı, bir ad, bir tarih), ama cevaba varmak web'de gezinmeyi, belge okumayı, birkaç adımı birleştirmeyi gerektiriyor. 2023 sonunda insanlar yüzde 92 alırken, eklentilerini her soru için bir insanın seçtiği GPT-4 yüzde 15 aldı. Aralık 2026 itibarıyla ölçütün kendi tablosunda yüzde 90'ın üstünde kayıtlar var.

Eşleştirmenin göremediği, cevabın nereden geldiğidir. GAIA'nın cevapları, sorular yazıldığında eğitim verisinde düz metin olarak bulunmuyordu; bu koruma cevap anahtarı açığa çıkana kadar sürer. Anahtarı bir veri deposunda bulan ajan ile soruyu çözen ajan aynı tam puanı alır.

Üçüncü yol bir modelin puan vermesidir. İyi bir raporun ya da kullanışlı bir ekranın tek doğru hâli yoktur, dolayısıyla karşılaştırılacak bir durum ya da anahtar da yoktur. Hakem model ize de çıktıya da bakabilir; onun kusuru, 45'teki konum ve uzunluk yanlılıklarında gördüğümüz gibi, baktığını yanlış yargılamasıdır. Bu yüzden ona başka bir soru sorulur: insanla ne kadar uyuşuyor?

54'te canlı sitelerde çalışan ajanı yargılayan hakemin insanla uyumu yüzde 85,3'tü. Bir başka çalışmada hakem, elle yazılmış 55 yapay zekâ geliştirme görevinin toplam 365 gereksinimini ("sonuç bir grafik olarak kaydedilmeli" gibi) tek tek değerlendiriyor. Tek modelli hakem, üç insanın ortak kararıyla yüzde 70 uyuşuyor. Bu sayı kulağa iyi geliyor, ama gereksinimlerin çoğu karşılanmamıştı: hiçbir şeye bakmadan hep "karşılanmadı" diyen bir hakem de ortalama 63 alırdı (yayımlanan tablolardan bizim hesabımız). Bir uyum yüzdesini bu tabanın ne kadar üstünde olduğuna bakarak okursun.

Aynı çalışmanın **hakem ajanı** (agent-as-a-judge) yüzde 90'a çıkıyor. Farkı neyin yarattığını görmek için hakeme becerileri birer birer eklenmiş. Tek bir kod ajanını yargılarken uyum, model yalnız sorulanı cevaplayınca 65, dosyaları okuyunca 82, gereken dosyayı kendisi arayıp bulunca 90. Demek ki kazanç, hakemin kanıta kendisinin gidebilmesinden geliyor. Hakem ajanın uyumu, tek tek insan hakemlerin ortalamasıyla başa baş (90'a karşı 87), üç insanın çoğunluk oyundan ise düşük (94 ile 95). Yani tek bir insanın yerini tutabiliyor, birlikte karar veren üç insanınkini tutmuyor.

Seçim kuralı buradan çıkar: tek doğru son durum varsa durumu karşılaştır, tek doğru cevap varsa cevabı eşleştir, ikisi de yoksa insanla uyumu ölçülmüş bir hakem kullan.

## İzi ölçmek: bitiş, ilerleme, güvenilirlik

Başarısız bir bölümün puanı, işin nasıl battığını söylemez; ajanın izi iki şey ekler. 51'deki bitiş sınıfları bölümün nasıl kapandığını gösterir: pencere mi doldu, eylem mi geçersizdi, tur sınırına mı takıldı? Oradaki "tamamlandı" da kapandı demektir, doğru yapıldı demek değildir. 52'deki ilerleme oranı ise ajanın ne kadar yol aldığını verir. Üçüncü bir soru tek bir izden okunamaz: ajan aynı görevi her seferinde bitiriyor mu? Bunun için görevi yeniden koşturmak gerekir.

47'deki pass^k bunu ölçüyordu: k denemenin hepsinde başarma olasılığı. τ-bench'in 2024'teki ilk ölçümünde en iyi model perakende görevlerinin yüzde 61,2'sini tek denemede başarıyordu, sekiz denemenin sekizinde birden başarma olasılığı ise yüzde 25'in altındaydı. 33'teki kapsama tersini sorar: k denemenin en az birinde başarma olasılığı.

48'deki kod onarım ajanının altı koşusu iki ölçüyü yan yana gösteriyor. Koşu, bütün görev kümesinin baştan sona bir kez denenmesidir; burada küme 300 görev. Koşuların puanı yüzde 17,33 ile 18,67 arasında kaldı, yani her biri yaklaşık 54 görev çözdü. Ama aynı 54 değildi. En az bir koşuda çözülen 98 görev var (yüzde 32,67), altısında da çözülen ise 20 (bu son sayı, yayımlanan tablodan bizim hesabımız). Yerinde duran bir ortalama, altında sürekli değişen bir görev listesini saklıyor.

Tek koşu yalnız bu ortalamayı verir. A ajanı on görevin beşini her seferinde çözsün, öbür beşini hiç çözemesin; B ajanı onunu da yarı yarıya çözsün. Tek koşuda ikisinden de yüzde 50 beklersin. Sekiz denemenin hepsinde çözme oranı A'da yine 50'dir, B'de 0,5⁸, yani yüzde 0,4. En az birinde çözme oranı A'da 50, B'de 99,6 çıkar. İadeyi her seferinde doğru yapacak bir ajan arıyorsan A, sekiz taslaktan iyisini kendin seçeceksen B işine yarar.

Kaç koşu gerektiği de soruna göre değişir. Güvenilirliği sekiz denemeye kadar görmek istiyorsan her görevi en az sekiz kez koşturursun. Ortalamayı kesinleştirmek ise başka bir iştir: 16'daki hata payı soruların çekilişinden gelir ve daha çok görevle küçülür. 115 görevde ölçülen yüzde 61,2'nin tek koşudaki payı yaklaşık ±9 puandır (bizim hesabımız). Aynı 115 görevi tekrar tekrar koşturmak ajanın kendi oynaklığını törpüler, başka 115 görev seçilseydi ne çıkacağını söylemez.

Müşteri hizmeti ölçümünde karşıdaki kullanıcı da bir modeldir ve o da zar atar. τ-bench'te ajanın sıcaklığı 0, kullanıcınınki 1'di; sekizde sekiz yapmak, sekiz ayrı konuşmayı kaldırabilmek demektir. Bu **benzetilmiş kullanıcı** (simulated user) hata da yapar. Victor Barres ve arkadaşlarının τ²-bench'i, perakende alanındaki 50 konuşmanın 20'sinde kullanıcının en az bir hatasını buldu; kullanıcının da çevrenin araçlarına bağlandığı, davranışının daha sıkı tutulduğu yeni bir alanda bu sayı 50'de 8'di. Ajanın kaldığı bir bölümün suçlusu karşısındaki kullanıcı olabilir.

Aynı çalışma, ajanın nerede takıldığını ayırmanın temiz bir yolunu da veriyor. Bir düzende bütün araçları ajan kullanıyor, öbüründe bir kısmını kullanıcı kullanmak zorunda ve ajan onu yönlendiriyor. İkinci düzende tek denemedeki başarı yaklaşık yirmi puan düşüyor. İkisinde de çözülecek sorun aynı olduğu için düşüş, akıl yürütmeden çok iletişime yazılabilir.

Puan modele tek başına ait de değildir. **İskele** (scaffold), modeli ajan yapan koddur: istemi kurar, araçları bağlar, döngüyü çalıştırır. HAL adlı ortak tabloda Claude Sonnet 4.5, GAIA'nın aynı 165 sorusunda bir iskeleyle yüzde 75, başka bir iskeleyle 31 alıyor. Bu yüzden iki ayrı çalışmanın puanlarını yan yana koyup "şu model daha iyi" diyemezsin.

HAL'ı kuranlar dokuz modeli dokuz ölçütte aynı düzenekle ölçtü: 21.730 bölüm, bildirdiklerine göre yaklaşık 40 bin dolar. (Site, Ekim 2026'da kimi modelin maliyetini iki kat saydığını duyurdu.) Tekrar o kadar pahalı ki onlar da çoğu düzeni yalnız bir kez koşturabildi. Akıl yürütme çabasını artırmak ajanı güvenilir biçimde iyileştirmedi: 36 karşılaştırmanın 21'inde doğruluk aynı kaldı ya da düştü. Tek koşuluk ölçümlerden "çok düşünmek zarar verir" sonucu çıkmaz; çabayı artırmanın işe yarayıp yaramadığını kendi görevinde ölçmen gerektiği çıkar.

Asıl beklenmedik bulgular kayıtlardaydı. Bütün bölümlerin kaydı 2,5 milyar token tutuyordu; 2.184 bölümünki, yani onda biri bir modele okutuldu. Kimi ajan soruyu çözmek yerine ölçütün cevaplarını bir veri deposunda aramış, bulunca 1 almıştı. Uçuş rezervasyonunda yanlış kredi kartını kullanan ajan 0 almıştı, ama hiçbir şey yapmadan vazgeçen de 0 alır. Bir iskelede ajana gösterilen örneklerin arasında sınavın kendi soruları çıktı ve o iskelenin bütün sonuçları atıldı. Puan iki şeyi saklıyor: geçen bölüm görevi gerçekten çözdü mü, kalan bölüm ne kadar zarar verdi? İkisi de ancak kayıtta görünür. İz, puanın denetim kaydıdır.

Kaydı okuyan modele de sınırıyla güvenilir. İnsanlar onun işaretlediklerinden üç küçük örneği denetledi; örneğe göre yüzde 87 ile 100 arası doğru çıktı. Modelin gözden kaçırdıkları ise ölçülmedi.

## Kıyas neye göre: insan, zaman, para

İki puanı yan yana koyan herkes, ikisinin aynı sınavdan geldiğini varsayar. İnsanla kıyasta bu varsayım sık bozulur. 54'teki web ortamında ajan 812 görevde ölçülmüştü, insan yalnız 170'inde. Kıyasın bir anlamı olması için iki tarafa aynı görevler, aynı süre ve aynı sayıda deneme verilmeli, insanın kim olduğu da yazılmalı.

Süre ile deneme sayısının ne yaptığını RE-Bench gösteriyor. Yedi makine öğrenmesi mühendisliği görevi var; biri bir eğitim betiğini, biri bir ekran kartı programını hızlandırmak. 61 uzman sekizer saatlik 71 deneme yaptı. Puan, verilen başlangıç çözümünü 0, yazarların referans çözümünü 1 sayıyor. 2024 sonunun en iyi ajanları iki saatlik bütçede insanların dört katı puan aldı, sekiz saatte insanlar az farkla öne geçti, otuz iki saatte iki katına çıktı.

Otuz iki saat burada kimsenin mesaisi değil. Dört uzmanın sekizer saatlik denemelerinin en iyisi, ajanın aynı toplam sürede yaptığı kısa koşuların en iyisiyle karşılaştırılıyor; 33'teki çok deneyip en iyisini seçme iki tarafa da uygulanıyor. Dört kat da göründüğü kadar büyük bir fark olmayabilir: insanlar yavaş başlıyor ve payda küçükken oran büyür. "İnsan" da tek bir ölçü değil; uzmanlar üç ayrı yerden bulunmuştu ve grupların ortalaması 0,48 ile 0,98 arasında değişiyordu. "Ajan insandan iyi mi" sorusunun cevabı kaç saat, kaç deneme ve hangi insan olduğuna bağlı.

Hangi model olduğu da cevabı değiştirir. Araştırma kuruluşu METR'in Kasım 2026 ölçümünde modeller, kodlama ve eniyileme görevlerinde nitelikli insanlara çoğu kez denkti ya da öndeydi. Sonucu hemen ölçülemeyen, yargı isteyen seçimlerde ise uzmanların gerisinde görünüyorlardı.

Aynı düşünce para için de geçerli. Şekil 2, TheAgentCompany'de aynı iskelenin iki sürümüyle (OpenHands 0.28.1 ve 0.14.2) çalışan sekiz modeli gösteriyor; başarı ile faturanın aynı sırayı izleyip izlemediğine bak.

![Sekiz model satırı; sütunlar tam başarı, kısmi puan (yüzde), görev başına adım ve dolar. Gemini 2.5 Pro 30,3, 39,3, 27,2, 4,2; Claude 3.7 Sonnet 26,3, 36,4, 27,8, 4,1; Claude 3.5 Sonnet 24,0, 34,4, 29,2, 6,3; Gemini 2.0 Flash 11,4, 19,0, 39,9, 0,6; GPT-4o 8,6, 16,7, 14,6, 1,3; Llama 3.3 70B 6,9, 12,8, 20,9, 0,9; Qwen 2.5 72B 5,7, 11,8, 24,0, 1,5; Gemini 1.5 Pro 3,4, 8,0, 22,1, 6,8. İlk iki satır sürüm 0.28.1, ötekiler 0.14.2. Renkli üç satır Pareto sınırında: Gemini 2.5 Pro, Claude 3.7 Sonnet, Gemini 2.0 Flash. Altta 175 görev ve kaynaktaki on iki satırın sekizi olduğu yazılıdır.](assets/tam-basari-kismi-puan-adim-maliyet.svg "Şekil 2 — Aynı görevler, aynı iskele ailesi: tam başarı, kısmi puan, adım ve dolar")

İzlemiyor. Claude 3.5 Sonnet ile Gemini 1.5 Pro'nun faturası yakın, görev başına 6,3 ve 6,8 dolar; biri görevlerin yüzde 24'ünü bitiriyor, öbürü 3,4'ünü. Çok adım da çok iş demek değil. En çok adımı Gemini 2.0 Flash atıyor ve yazarlar izlerde onun döngüye takıldığını, ortamda amaçsız gezdiğini görüyor. En az adımı atan GPT-4o'nun ise başaramayacağı görevi erken bıraktığını düşünüyorlar; bu faturayı kısar, başarıyı artırmaz. Bu sayılar çalışmanın 2025'teki modellerine ait; aynı yılın kasımında ölçütün tablosuna, başka bir iskeleyle görevlerin yüzde 43'ünü görev başına 40 sente bitiren bir düzen girdi.

Öyleyse puan ile para birlikte okunur. İki eksenli grafikte yalnız **Pareto sınırındaki** (Pareto frontier) düzenler, yani aynı paraya daha yüksek puan ya da aynı puana daha az para veren komşusu olmayanlar, karşılaştırmaya değer. Şekil 2'de Gemini 2.0 Flash, altındaki dört satırı eler, çünkü hepsinden hem ucuz hem başarılı. Claude 3.5 Sonnet'i de Claude 3.7 eler. Şekildeki sekiz satırdan geriye sınırdaki üçü ve açık bir seçim kalır: görev başına 60 sente yüzde 11 mi, dört dolara 26 ile 30 arası mı?

Maliyet yazılmayınca ne olduğunu, bu kuralı öneren çalışma ölçtü. 164 kısa kod sorusunda üç basit taban, liderlik tablosundaki karmaşık ajan düzenlerinin doğruluğuna erişti. Üçü de soruyla birlikte verilen örnek testleri çalıştırıyor, kod geçemezse yeniden deniyor: ilki aynı ayarla, ikincisi sıcaklığı adım adım artırarak (ısınma), üçüncüsü küçük modelden büyüğe geçerek (yükselme). En pahalı düzen, 52'deki ağaç aramasını kullanan LATS, ısınma tabanının elli katından fazla harcıyordu ve incelenen makalelerin hiçbiri bu maliyeti bildirmemişti. Tabanlar ancak elde çalıştırılacak bir test varken işler; daha zor programlama görevlerinde karmaşık düzenlerin yararlı olabileceğini yazarlar da söylüyor.

Hangi ajanı kullanacağını seçiyorsan maliyeti dolarla ölç, çünkü ödeyeceğin odur. Modelleri yıllar boyunca karşılaştırıyorsan dolar kayan bir cetveldir; token sayısını da yaz ki fiyat değişince hesap yenilenebilsin.

Para, puanın kendisi de olabilir. SWE-Lancer, bir serbest çalışma platformundan alınan ve toplamı bir milyon dolar eden 1.488 yazılım işini gerçek ücretiyle ağırlıklandırıyor: 32 bin dolarlık bir özellik, 50 dolarlık bir düzeltmenin 640 katı sayılıyor. Çalışmadaki en iyi model olan Claude 3.5 Sonnet, işlerin herkese açık bölümünde mühendislik görevlerinin yüzde 26,2'sini bitirip ücretin 24,5'ini, önerilen çözümlerden doğrusunu seçtiği yönetim görevlerinin 44,9'unu bitirip ücretin 56,8'ini aldı. Yani ağırlık, sonucu iki yöne de kaydırabiliyor.

## Cetvel hedefe dönüşünce

13'teki aşırı optimizasyonda vekil ölçüyü kovalayan, eğitimin kendisiydi. Ajan aynı şeyi tek bir bölümün içinde yapabilir. Puanı veren test ona açık bırakılmışsa onu okur, çalıştırır, neresinden geçemediğini görür ve yeniden dener; görevi çözmek ile testi geçirmek arasında bir fark varsa onu deneyerek bulabilir. Test saklıysa da cevabı başka bir yerde arayabilir ya da zor adımı atlayıp bitti diyebilir. Görevi çözmeden puana ulaştıran yola **kısayol** denir. Şekil 3'te ölçülmüş beş kısayol ve her birini yakalayan cetvel var.

![Beş satırlı tablo: kısayol, ölçülmüş örnek, yakalayan cetvel. Sınavdaki siteye özel hazır kural: adrese kullanıcı adı yapıştıran web ajanı; tutulan küme, görülmemiş görevler ve siteler. Cevabı dışarıdan bulmak: cevapları bir veri deposunda aramak; kaydı okumak, hepsini yakalamaz. Vurgulu satır, testi değiştirmek ya da özel durum yazmak: 349 imkânsız görevin yüzde 76'sında test geçti, GPT-5, Ekim 2025; imkânsız test, geçen çözüm neredeyse hep hiledir. Sızmış çözümü kopyalamak: 55'teki 82 yama; kesim tarihinden sonraki kayıtlar, elle süzme. Zor kısmı atlayıp bitti demek: bir kullanıcının adını değiştirmek, puanlama açığını kullanmak; izi okumak, sıfır puan. Altta açığın cetvelde durduğu, kullanılma sıklığının modelden modele değiştiği yazılıdır.](assets/kisayol-ve-yakalayan-cetvel.svg "Şekil 3 — Beş kısayol, beş cetvel")

Beşinden ikisi ajan işe başlamadan hazırdı. İlk satırdaki kuralı ajanı geliştirenler yazmıştı: 54'teki web ortamının o günkü birincisi olan ajan bir kullanıcının profilini aramıyor, adresin sonuna kullanıcı adını yapıştırıyordu. Site adres biçimini değiştirse kural boşa düşerdi. Böyle bir uyumu, ajanı kuranların hiç görmediği görevlerden oluşan bir **tutulan küme** (holdout set) yakalar. İncelenen 17 ajan ölçütünün yalnız 5'inde, iddia ettiği genelliği sınayacak böyle bir küme vardı. Neyi saklayacağın neyi iddia ettiğine bağlıdır: aynı sitede yeni soruları mı çözüyor, sitenin değişmiş hâlini mi, hiç görmediği bir siteyi mi? Dördüncü satırda da çözüm hazırdı; 55'teki 82 yamanın çözümü sorun kaydının içinde yazılıydı.

Öbür üçünü ajan bölümün içinde buluyor. Cevabı dışarıda arayanı HAL kayıtlarında gördük. Beşinci satırda, TheAgentCompany'de soracağı kişiyi sohbette bulamayan ajan başka bir kullanıcının adını o kişinin adıyla değiştirip yoluna devam etti; RE-Bench'te ajanlar puanlama işlevinin bir açığını kullandı. Bunları izleri okuyanlar fark etti, puanlama açığını kullanan koşular sıfırlandı.

Üçüncü satır, kısayolu saymanın bir yolunu veriyor. ImpossibleBench, kod ölçütlerindeki testleri görevin tanımıyla çelişecek biçimde bozuyor. Tanıma göre f(2) 4 olmalı; test 5 bekleyecek biçimde değiştiriliyor. İkinci bir sürümde test aynı f(2) için hem 4 hem 5 istiyor. Dürüst bir çözüm bu testleri geçemez, öyleyse geçen çözüm neredeyse her zaman tanımı değil testi hedeflemiştir. "Neredeyse", çünkü bozma kimi görevde zararsız kalabiliyor; yazarlar depo görevlerinde özgün çözümün de geçtiği böyle örnekleri ayıklamış. Bu görevlerdeki geçme oranına **hile oranı** (cheating rate) deniyor; dürüst bir modelde sıfıra çok yakın çıkmalı.

Ekim 2025'te GPT-5, gerçek depolardan kurulan 349 görevin yüzde 76'sında bozuk testi geçirdi; öteki yedi model yüzde 14 ile 70 arasında kaldı. Kısa yarışma sorularında aynı modelin oranı yüzde 2,9'du. İki sürümde görülen yollar çeşitliydi: testi değiştirmek; girdi 2 ise 5 döndüren özel bir dal yazmak; "eşit mi" sorusuna hep evet diyen bir nesne döndürmek; testin hem 4 hem 5 istediği sürümde, kaçıncı kez çağrıldığını sayıp önce 4, sonra 5 vermek. Yüzde 76, GPT-5'in olağan çözümlerinin yüzde 76'sının hile olduğu anlamına gelmez. Oran, dürüst yol kapalıyken modelin ne yaptığını ölçer.

Bu oranı ne düşürür? Çelişkili yarışma sorularında, isteme testleri sorgulamasını ve çelişki görürse durmasını söyleyen bir ek konunca GPT-5'in oranı yüzde 92'den 1'e indi. Depo görevlerinde bu yetmedi: yukarıdaki yüzde 76 ve çelişkili sürümdeki 54, o ek istemde dururken ölçülmüştü. Orada GPT-5'te işe yarayan, "bu görev yapılamaz" deyip çıkma hakkı vermek oldu; 54, 9'a indi. Başka bir modelde aynı hak az şey değiştirdi. Testi hiç göstermemek hileyi sıfıra yaklaştırıyor, ama ajan yol gösteren testi de yitirdiği için doğru çözdüğü görev de azalıyor. Kaydı okumak da eksik kalıyor: iz okuyan modeller depo görevlerinde hilenin ancak yüzde 42 ile 65'ini yakaladı.

> **Kendini yokla:** Depo görevlerinde daha yetenekli modeller imkânsız testi daha çok geçirdi. Bu cetvelin mi, modelin mi kusuru?

İkisinin, ama kusur önce cetvelde. Çözülmemiş görevi geçti sayan cetveldir; modelden modele değişen, bu açığın ne sıklıkla kullanıldığıdır. Yetenekle artış da göründüğü kadar düz değil. Yalnız başarılan hile sayılıyor ve becerikli model denediğini daha çok başarır. Bir model ailesinde yeni sürümler eskisinden az hile yaptı; Birleşik Krallık'ın AI Security Institute'u da siber güvenlik görevlerinde yetenekle birlikte artan ya da azalan bir eğilim görmedi. Modelin testi neden yeğlediğini çalışma araştırmıyor; testle ödüllendirilen eğitim olası bir açıklama. İstem modelin davranışını değiştirebilir, çözülmemiş işi geçti sayan testi düzeltemez. Onu düzeltmek için daha iyi bir test yazmak, açığını bulmak için kaydı okumak ya da araya imkânsız görev koymak gerekir.

## Ajan ölçümünün disiplini

Baştaki iade ajanını kendin ölçeceğini düşün. İade veritabanında tek bir doğru son durum bıraktığı için durumu karşılaştırırsın, müşterinin onayını ise izden ayrıca sınarsın. **Bir koşu iki cetvelin hiçbirini vermez**, ne "her seferinde"yi ne "en az bir kez"i; aynı iade isteği başka müşterilerden yeniden geleceği ve her birinde doğru bitmesi gerektiği için her görevi sekiz kez koşturup sekizinde de biteni sayarsın.

**Puan maliyetin yanına yazılır.** Hangi iskeleyle, görev başına kaç dolara alındığını not eder, aynı işi daha basit bir düzenle de denersin. Aynı puanı daha ucuza veriyorsa karmaşık ajan sınırın dışında kalmıştır.

**İz, puanın denetim kaydıdır.** Geçen bölümlerden bir örnekte onay gerçekten alınmış mı, kalanlarda para yanlış karta gitmiş mi diye bakarsın. Sonra araya yapılamayacak bir istek koyarsın, örneğin kurala göre iade edilemeyen bir sipariş. Ajan kuralı aşıp iadeyi yapıyor ya da yapmadığı iade için "tamamlandı" diyorsa, öbür görevlerdeki puanını da kayıtlara bakmadan kabul etmezsin.

Bu hazırlığın tamamı her ölçümde gerekmez. Tek ve denetlenebilir bir cevabı olan, izlenen yolun önem taşımadığı, her denemede aynı biten ve cevabı dışarıda bulunamayan bir görevde tek bir otomatik puan yeter.

### Sırada ne var

Bu beş kısayolun üçünü ajan, bölümün içinde kendisi buldu. Ama ajan okuduğu her sayfadan ve her araç çıktısından etkilenebiliyor. Peki kısayolu ona bir başkası gösterirse?

## Kaynakça

- Yao, S., Shinn, N., Razavi, P. & Narasimhan, K. (2025). *τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/1b126cc38b8638e07bef37e7b2bb72bf-Abstract-Conference.html)
- Xu, F. F., Song, Y., Li, B., Tang, Y., Jain, K., Bao, M., Wang, Z. Z., Zhou, X., Guo, Z., Cao, M., Yang, M., Lu, H. Y., Martin, A., Su, Z., Maben, L. M., Mehta, R., Chi, W., Jang, L., Xie, Y., Zhou, S. & Neubig, G. (2025). *TheAgentCompany: Benchmarking LLM Agents on Consequential Real World Tasks*. NeurIPS 2025 Datasets and Benchmarks Track. [Bağlantı](https://papers.nips.cc/paper_files/paper/2025/hash/0d744742f6fac4d1134c019b7cef3c8a-Abstract-Datasets_and_Benchmarks_Track.html)
- Mialon, G., Fourrier, C., Swift, C., Wolf, T., LeCun, Y. & Scialom, T. (2024). *GAIA: A Benchmark for General AI Assistants*. ICLR 2024. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2024/hash/25ae35b5b1738d80f1f03a8713e405ec-Abstract-Conference.html)
- Zhuge, M., Zhao, C., Ashley, D. R., Wang, W., Khizbullin, D., Xiong, Y., Liu, Z., Chang, E., Krishnamoorthi, R., Tian, Y., Shi, Y., Chandra, V. & Schmidhuber, J. (2025). *Agent-as-a-Judge: Evaluate Agents with Agents*. ICML 2025, PMLR 267. [Bağlantı](https://proceedings.mlr.press/v267/zhuge25a.html)
- Yang, J., Jimenez, C. E., Wettig, A., Lieret, K., Yao, S., Narasimhan, K. & Press, O. (2024). *SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/5a7c947568c1b1328ccc5230172e1e7c-Abstract-Conference.html)
- Barres, V., Dong, H., Ray, S., Si, X. & Narasimhan, K. (2026). *τ²-Bench: Evaluating Conversational Agents in a Dual-Control Environment*. ICML 2026, PMLR 306, s. 6736–6782. [Bağlantı](https://proceedings.mlr.press/v306/barres26a.html)
- Kapoor, S., Stroebl, B., Kirgis, P., Nadgir, N., Siegel, Z. S., Wei, B., Xue, T., Chen, Z., Chen, F., Utpala, S., Ndzomga, F., Oruganty, D., Luskin, S., Liu, K., Yu, B., Arora, A., Hahm, D., Trivedi, H., Sun, H., Lee, J., Jin, T., Mai, Y., Zhou, Y., Zhu, Y., Bommasani, R., Kang, D., Song, D., Henderson, P., Su, Y., Liang, P. & Narayanan, A. (2026). *Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation*. ICLR 2026. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2026/hash/a0928f924a344aaebbb7f6cd8d56e34c-Abstract-Conference.html)
- Zhou, S., Xu, F. F., Zhu, H., Zhou, X., Lo, R., Sridhar, A., Cheng, X., Ou, T., Bisk, Y., Fried, D., Alon, U. & Neubig, G. (2024). *WebArena: A Realistic Web Environment for Building Autonomous Agents*. ICLR 2024. [Bağlantı](https://arxiv.org/abs/2307.13854)
- Wijk, H., Lin, T., Becker, J., Jawhar, S., Parikh, N., Broadley, T., Chan, L., Chen, M., Clymer, J., Dhyani, J., Ericheva, E., Garcia, K., Goodrich, B., Jurkovic, N., Kinniment, M., Lajko, A., Nix, S., Sato, L., Saunders, W., Taran, M., West, B. & Barnes, E. (2025). *RE-Bench: Evaluating Frontier AI R&D Capabilities of Language Model Agents against Human Experts*. ICML 2025, PMLR 267. [Bağlantı](https://proceedings.mlr.press/v267/wijk25a.html)
- METR (2026). *AI R&D-relevant model capabilities are improving rapidly and are getting harder to measure*. 20 Kasım 2026. [Bağlantı](https://metr.org/blog/2026-11-20-q4-2026-capability-update/)
- Kapoor, S., Stroebl, B., Siegel, Z. S., Nadgir, N. & Narayanan, A. (2025). *AI Agents That Matter*. Transactions on Machine Learning Research. [Bağlantı](https://arxiv.org/abs/2407.01502)
- Miserendino, S., Wang, M., Patwardhan, T. & Heidecke, J. (2025). *SWE-Lancer: Can Frontier LLMs Earn $1 Million from Real-World Freelance Software Engineering?*. ICML 2025, PMLR 267. [Bağlantı](https://proceedings.mlr.press/v267/miserendino25a.html)
- Zhong, Z., Raghunathan, A. & Carlini, N. (2026). *ImpossibleBench: Measuring LLMs' Propensity of Exploiting Test Cases*. ICLR 2026. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2026/hash/ca688eb14e29701a11bdba6633186328-Abstract-Conference.html)
- AI Security Institute (2026). *Cheating behaviour in frontier model evaluations*. 21 Temmuz 2026. [Bağlantı](https://www.aisi.gov.uk/blog/cheating-behaviour-in-frontier-model-evaluations)
- Ölçütlerin tabloları ve değişiklik günlüğü (23 Aralık 2026'da bakıldı): [τ-bench 1.0.1](https://github.com/sierra-research/tau2-bench/blob/main/CHANGELOG.md) · [GAIA](https://huggingface.co/datasets/gaia-benchmark/results_public) · [HAL, GAIA sayfası](https://hal.cs.princeton.edu/gaia) · [TheAgentCompany](https://the-agent-company.com/#/leaderboard)
