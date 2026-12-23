# Öğretici özet ve tam metin: yazı bazında durum

Bağlam sıkışınca önce bu iki metni oku. İkincisi daha yenidir ve birincinin teslim ve bitiş
kısımlarının yerine geçer; ikisi de görev dosyasıyla çelişirse geçerli olan bunlardır.

<details open>
<summary>Hedef (kullanıcının metni, 2026-12-23)</summary>

/goal Bu hedef öncekinin yerine geçer ve onu genişletir: docs/anil-lib-ozet-okuma-ve-darbogaz-pilotu.md içindeki İş 1 ile İş 2'yi ve aşağıdaki arayüz işini bitir. Yapılanı koru, kaldığın yerden sürdür. Bu metni durum kaydının başına aynen yaz; bağlam sıkışınca önce onu oku. Dosyayla çelişirse bu metin geçerlidir.

Düzeltmeler: origin/main'e bugün Güven Sınırı 11 ve 12 eklendi (69833ee); toplam 171 yazı oldu. Bu commit'leri dalına al, ikisini de aynı standarttan geçir, docs/seri-guvenlik/ARASTIRMA.md §29'daki bakım borçlarını kapat. BOUN'da sözlü aşama yalnız yüksek lisansta kalktı; doktorada yazılıyı geçen sözlüye giriyor (cmpe.bogazici.edu.tr/graduate/phd-program).

Paralel çalışma: Dosyadaki üç seçenek de "evet"; ajan ve workflow sayısında sınır yok, yazımı da dağıtabilirsin. Hepsi Opus 5.6 olsun: modeli opus ver, her ajan çalıştığı modeli sonucuna yazsın, başka modelden geleni yeniden yaptır. Güvenlik filtresi yine düşürürse kaydet, filtreyi aşmaya çalışma. Kapı beklemeyen işleri hemen başlat: serilerin haritası (her yazının fikri, açtığı terimler, cevapladığı soru, ona gönderme yapanlar), yazı başına boşluk listesi (gerekçesiz adım, yanlış hesap, eskimiş iddia), arayüz denetimi, Darboğaz 1-5'in kaynakları ve deneyleri. Okuyucu, veri güvenliği ve örnek grup ölçütleri geçince üç serinin yazımını ve İş 2'yi yan yana yürüt. Her yazıyı tek ajan yazar ve kendi işini onaylamaz: tam metni görmemiş bir ajan B2'nin sorularını yalnız özetten cevaplar, bir başkası özeti tam metinle karşılaştırıp hesapları yeniden yapar. Terim zincirini, erken verilen cevabı ve kalıplaşmayı özetleri sırayla okuyarak sen denetle. Git, katalog, durum kaydı, .wolf, migration, build ve portlar yalnız sende. Worktree varsayılan olarak main'den açılır; ajanı kendi dalının son hâlinden başlat. Kaynağı araç özetinden değil ham metinden doğrula. İyi çalışan bölümü fark olsun diye değiştirme. Limitte düşen ajanın işini gerçek dosyayla uzlaştırıp yeniden başlat. Son yazı da ilki kadar özen görsün. Skill onay beklerse kararı dosyaya göre sen ver.

Arayüz: Arşiv dışındaki bütün ekranları Apple'ın güncel Human Interface Guidelines'ına göre uçtan uca düzelt ve sadeleştir (adresin sonuna .md eklenince düz metin açılır). Ölçütler:
U1. Arayüzü hiç görmemiş bir ajan yalnız ekrana bakarak seriye başlar, özetten tam metne geçip döner, kaldığı yerden sürdürür, vurgu yapıp sonra bulur, yazı boyutunu ve temayı değiştirir, hesap açar. Takıldığı yer kusurdur.
U2. Telefonda, metin içi bağlantılar dışında her dokunma hedefi en az 44×44 px. main'de okuyucu başlığındaki altı ikonun hiçbiri bu boyda değil, adları da görünmüyor. Başlıkta yalnız sürekli gereken kalır; özet geçişi yedinci ikon olmaz.
U3. Etkisiz ayar gösterilmez. main'de Okuma alanı ve Odak modu telefonda hiçbir şeyi değiştirmiyor.
U4. Boş panel ne yapılacağını söyler, her ekranda tek birincil eylem öne çıkar, aynı iş her yerde aynı görünür. Süs kalkar, bilgi kalır.
U5. Her akışın E2E testi, her ekranın önce ve sonra görüntüsü vardır; bu iş yazıların son görsel denetiminden önce biter.
.wolf/cerebrum.md'deki arayüz kararlarım durur; HIG ile çelişeni değiştirme, öner.

Teslim: Klasör main'de görünüyor; commit'ten önce ayrı dalda olduğunu doğrula. main'e push ve birleştirme bende; bu push'u Bypass modunda da işleyen bir engelle kapat. Kapılardan geçen her parçayı push'la, taslak PR'ı güncelle, kısa not yaz, beklemeden sürdür. Her push tek başına birleştirilebilir olsun ve migration uygulanmamış veritabanında da açılsın; önizleme canlı veritabanını paylaşıyor olabilir. docs'a elle koyduğum dosyaları commit'leme; Darboğaz'ın cevaplarını commit mesajına, PR'a ve sohbete yazma.

Bitiş: Son raporda üç seride kalan yazı 0, A1-F5 ve U1-U5'in her biri güncel kanıtıyla, yazı başına model, Darboğaz 1-5 ve PR bağlantısı görününce hedef tamamdır. Yalnız onayıma, erişemediğin ortama ya da güvenlik filtresine takılan madde, denediklerinle yazılırsa açık kalabilir.

</details>

<details open>
<summary>Teslim kuralı (kullanıcının metni, 2026-12-23, hedeften sonra)</summary>

Teslim kuralını değiştiriyorum, bunu durum kaydına da yaz: main'e birleştirme ve push artık sende, main engelini kaldır; kapılardan geçen her parçayı güncel origin/main'in üstüne alıp force kullanmadan main'e push'la, canlıya çıkışı ve ekleyici, geri alınabilir, yerelde denenmiş migration'ların canlı veritabanına uygulanmasını onaylıyorum, vurgu ve konum koruması düzenlenmiş metinlerden önce ya da onlarla birlikte çıksın, her push'tan sonra canlı siteyi kontrol et, bozulursa hemen geri al, onay ve PR bekleme; hedef, PR bağlantısı yerine bütün iş main'de ve canlıda doğrulanmış, git status da docs'a elle koyduğum dosyalar dışında temizken tamamdır.

</details>

## Nasıl sürdürülür

Bağlam sıkışınca ya da yeni bir oturum açılınca sıra şudur: `git status`, bu dosya,
`node tools/series/ozet-durum.cjs` (kaydı gerçek dosyalarla uzlaştırır), sıradaki yazı. Yarım kalan
yazı bitmiş sayılmaz. Kurallar: [STANDART.md](STANDART.md).

- **Başlangıç commit'i:** `3fdb1384cbc0f9f22c5bd9c39173b1b9c68314f9` (`main`, 2026-11-13). Okur
  verisinin yer denemesi (eski gövdeden üretilen konum ve vurgular) bu commit'e göre yapılır.
- **Dal ve teslim:** iş `feature/ozet-okuma` dalında, ayrı bir klonda yürür. Kapılardan geçen her parça
  güncel `origin/main`'in üstüne alınır, zorlamadan `main`'e gönderilir ve canlı sitede kontrol edilir;
  bozulursa hemen geri alınır.
- **Envanter (2026-12-23):** AI 118, BOUN 41, Güven Sınırı 12; toplam 171. Güven Sınırı 11 ve 12 aynı
  gün `main`'e girdi (`69833ee`).
- **Kapsam değişikliği (2026-12-23, akşam):** BOUN ve Güven Sınırı bekliyor; ikisinin kaldığı yer, verisi ve
  ilk adımı kendi kayıtlarında: [BOUN](../seri-boun/DEVAM.md), [Güven Sınırı](../seri-guvenlik/DEVAM.md).
  Bu turda AI serisinin 118 yazısı ile Darboğaz 1–5 bitirilir.
- **Akış:** yazım, sınama ve depoya alma [ozet-akisi](../../tools/series/ozet-akisi/README.md) klasöründeki
  betiklerle yürür. Gruplar okuma sırasıyla ilerler; örnek gruptaki özetler sıraları gelince yeniden okunur.

## Sayım

<!-- sayim -->
| Seri | Toplam | Okunan | Tam metni düzenlenen | Özeti doğrulanan | Biten | Kalan |
|---|---|---|---|---|---|---|
| AI | 118 | 15 | 15 | 15 | 15 | 103 |
| BOUN | 41 | 2 | 2 | 2 | 2 | 39 |
| GS | 12 | 2 | 2 | 2 | 2 | 10 |
| **Hepsi** | 171 | 19 | 19 | 19 | 19 | 152 |

Sıradaki yazı: AI: AI 15 · tokenizerin-gucu-ve-tuzagi · BOUN: BOUN 3 · ispat-teknikleri-dogrudan-celiskiyle-karsi-ornekle · GS: GS 1 · owasp-top-10-2025-i-okumak
<!-- /sayim -->

## Sıradaki somut adım

AI serisi okuma sırasıyla: grup yazılır, özetleri arka arkaya okunur, `kapi.sh` ile tarayıcı testlerinden
geçer, yayına alınır. Seri bitince özetler baştan sona bir kez daha okunur ve `"ai"`,
`src/lib/content/series-ozet.test.ts` içindeki `COMPLETE` listesine eklenir.

## Nasıl okunur

- **Fikir:** yazının savunduğu düşünce. **Geçersiz kılan:** onu geçersiz kılan koşul.
- **Durum** altı işi ayrı gösterir: okundu · tam metin düzenlendi (ya da "yerinde": okundu, değişiklik
  gerekmedi) · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok (ya da tarihi).
- **Yazan:** tam metnin bugünkü hâlini ve özeti yazan model.
- **Not:** düzeltilen olgu, açılan kaynak, yeniden yapılan hesap, düzeltilen gönderme.

## Yazılar

### AI 1 · tahmin-makinesi-yapay-zekaya-ilk-bakis

- Fikir: Kuralını yazamadığın bir işi, biçimini senin seçtiğin ve düğmeleri doğru cevabı bilinen örneklerle ayarlanan bir fonksiyona yaptırabilirsin; değeri görülmemiş ama örneklere benzeyen girdide belli olur.
- Geçersiz kılan: Yeni girdi örneklere benzemiyorsa ya da etiketler yanlışsa çıktı yine gelir ama ona güvenilmez; tarifi belli işte ise öğrenmeye gerek yoktur.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Tahminin tanımı, Wolpert'in koşulu, Samuel'in tarihi ve saat okuma sayısı düzeltildi; üç düğmeli spam kutusu Python'la yeniden hesaplandı. ECMWF, AI100, ClockBench, Samuel 1959 ve AI Index ham metinden okundu.

### AI 2 · veriden-ogrenmek-model-parametre-ve-kayip

- Fikir: Öğrenmek, modelin yanlışını tek bir sayıya indirip ayarlanabilir sayıları o sayının azaldığı yönde eğimle orantılı adımlarla oynatmaktır; başarı ise görülmemiş örneklerdeki hatayla ölçülür.
- Geçersiz kılan: Adım çanağın dikliğinin koyduğu tavanı (üç evde 3/14) aşarsa yöntem uzaklaştırır; yeni örnekler başka kaynaktan geliyorsa test notu da söz vermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: 0,119'un indirgenemez hata sayılması, rastgele örnekli iniş sayıları ve test tabanı düzeltildi. Polinom deneyi (Python random.Random(7), x = i/9, gürültü 0,25, test x = (i+0,5)/100) yeniden üretildi, 20.000 kez yinelendi (Random(11)). Kaynak bulguları paketten alındı, birincil kaynak yeniden açılmadı; yalnız yeni iki bağlantının açıldığı sınandı.

### AI 3 · sinir-aglari-katmanlarin-icinde-ne-oluyor

- Fikir: Tartılı toplamların arasına bükme koyunca her katman girdiyi sonraki katmanın işini kolaylaştıran sayılarla yeniden yazar; doğru cevabı görmeyen ara ağırlıklar da kaybın duyarlılığı sondan başa taşınarak eğitilir.
- Geçersiz kılan: Arada bükme yoksa derinlik tek doğruya iner, toplam bükmenin düz bölgesindeyse pay ulaşmaz; uygun ağırlıkların var olması eğitimin onları bulacağını göstermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Güncellemenin yönü, dallanan yollarda toplama ve XOR'un çözülemezlik gerekçesi düzeldi; üç ev, kenar nöronu, katlama ve XOR eğitim denemesi hesaplandı. Olazaran tezi, AlexNet, ILSVRC, Deep Learning, Urban ve Qwen3 ham metinden açıldı.

### AI 4 · dili-sayilara-cevirmek-token-ve-embedding

- Fikir: Metin ağa sık geçen parçalara bölünerek ve her parça kendi sayı listesini açarak girer; tahmin hatası, ardından aynı kelimeler gelen parçaların listelerini aynı yöne ittiği için bu listeler anlamla ilgili bir yakınlık kazanır.
- Geçersiz kılan: Parça eğitimde neredeyse hiç geçmediyse listesi işe yaramaz; benzer yerlerde geçen kelimeler karşıt anlamlı olabilir ve çok anlamlı kelimede tek liste yetmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Birleştirme örneği altı kelimeyle yeniden kuruldu ve betikle doğrulandı; Türkçenin pahalılığının nedeni düzeltildi. Petrov, Land–Bartolo, Linzen ve SLP3 2. bölüm ham metinden açıldı; token sayıları ile çay–kahve tablosu yeniden hesaplandı.

### AI 5 · sonraki-kelimeyi-tahmin-etmek-dil-modelinin-dogusu

- Fikir: Dili modellemek, metnin her yerinde sıradaki token'a olasılık vermektir; bunu dizileri sayarak yapmak geçmiş uzadıkça birebir eşleşme kalmadığı için tıkanır, tahminle birlikte öğrenilen vektörler ise bir diziden öğrenileni hiç görülmemiş benzerine taşıdığı için tıkanmaz.
- Geçersiz kılan: Kelimenin kendisi eğitimde geçmediyse ya da ağ derlemi ezberleyecek kadar uzun eğitildiyse taşıma çöker; düşük perplexity de ancak aynı, görülmemiş metinde ve aynı parçalamayla karşılaştırma sağlar, bir görevin yapılabildiğini göstermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: N-gram'ın neyi aradığı, sinir ağının neden genellediği, perplexity'nin neyi ölçtüğü ve GPT-3'ü bigram'dan neyin ayırdığı düzeltildi; Bengio'nun kazancı %24 yerine %19, Shannon'ın deneyi 129 harf yerine doğru deneyin 102 simgesi oldu. On bir kaynağın ham metni açıldı; iki sayılık vektörlü küçük bir ağ 30 başlangıçla eğitildi (yeni Şekil 4), seri içi dizi kapsaması ve bütün hesaplar yeniden yapıldı.

### AI 6 · dikkat-mekanizmasi-baglami-tartmayi-ogrenmek

- Fikir: Bir kelimenin vektörünü cümleye göre değiştirmek için her anlamı ayrı saklamak gerekmez; kelime, öğrenilmiş bir sorguyla token'ların anahtarlarını tartar ve yeni vektörünü değerlerin bu paylarla alınmış ortalaması olarak kurar.
- Geçersiz kılan: Anlamı ayıran komşu görülemiyorsa (maskeliyse ya da metinde yoksa), iki zıt ipucu aynı tartıya giriyorsa ya da ayrım yalnız kelime sırasındaysa tek dikkat işlemi anlamı ayıramaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Maskeli modelde "yüz"ün sonradan düzeltildiği, nokta çarpımın yalnız yön ölçtüğü ve üçlünün 2017'de adlandırıldığı yanlışları düzeldi; Miller 2016 künyesi açıldı. Düz ortalama, uzun cümle ve iki ipuçlu cümle hesapları yeniden yapıldı, üç şekil düzeltildi.

### AI 7 · transformer-modern-dil-modellerinin-mimarisi

- Fikir: Dikkat getirdiğini yalnız ortalar; onu her konumda ayrı işleyen bir katmanla eşleyip çıktıyı girdinin üstüne eklemek üst üste konabilen bir blok verir ve hiçbir konum aynı katmandaki öbürünü beklemediği için bilinen bir metnin bütün konumları tek geçişte işlenir.
- Geçersiz kılan: Model kendi metnini yazarken her adım bir önceki token'ı bekler; dizi çok uzadığında da karesel büyüyen skorlar hesabı ve belleği doldurur.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Öz-dikkat ile yinelemeli katmanın işi aynı ölçüyle yeniden hesaplandı, bloğun iki parçalı oluşunun nedeni ve çeviri kolunun farkı düzeltildi. Press, Haviv, Liu, Wang ve Llama 3 metinleri açıldı; kaynakçaya üç kaynak eklendi.

### AI 8 · on-egitim-internet-olceginde-sonraki-token

- Fikir: Metindeki her token kendinden öncekiler için hazır doğru cevap olduğundan ön eğitimde etiket maliyeti kalkar; sınır, işe yarar metne ve 6 × parametre × token kadar artan hesaba kayar.
- Geçersiz kılan: İstenen, doğru ya da güvenli davranışın sıradaki token'da yazılı olmadığı yerde bu hedef yetmez; onu öğretmek ayrı bir eğitim aşaması ister.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Güncelleme sayısı (yaklaşık 1,15 milyon), tekrarın öğrettiği ve web kesintisinin dil payı düzeltildi; hatalı OPT satırı çıktı. T5, Llama 3, GPT-3 ve FineWeb ham metni açıldı; okuma yılı 0,76 kelime/token ile yeniden hesaplandı. Şekil 2 ve 3 yenilendi. Yanlışlıkla salt okunur bir 'git diff --stat' çalıştırıldı, etkisi yok.

### AI 9 · olcek-yasalari-daha-buyuk-neden-daha-iyi

- Fikir: Eğitim hesabı sabitken modeli büyütmek veriyi azaltır; en düşük kayıp, küçük modelin ve az verinin cezaları dengelendiğinde gelir, bu yüzden büyüklük ancak bütçeyle birlikte arttığında kazandırır.
- Geçersiz kılan: Model eğitildikten sonra çok çalıştırılacaksa, taze veri yetmiyorsa ya da mimari, veri ve tarif eğrinin uydurulduğu kurulumdan ayrılıyorsa bu denge noktası cevap değildir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Kaplan ile Chinchilla farkının nedeni (Porian ve ark. 2024) ve Llama 3 405B örneği düzeltildi; en düşük kaybın neden arada durduğu yeniden uydurulan katsayılarla hesaplanan bir tabloyla kuruldu. Kaplan, Hoffmann, Porian, Besiroglu, GPT-4, Llama 3, Wei, Sardana ve Villalobos ham metinleri açıldı.

### AI 10 · metin-uretimi-ornekleme-sicaklik-ve-olasiliklar

- Fikir: Model her adımda yalnız bir dağılım verir; ondan token seçme kuralı metnin tekrara saplanmasını, çeşitlenmesini ya da raydan çıkmasını belirler, neyin doğru olduğunu belirlemez.
- Geçersiz kılan: Cevabı belirli kısa işlerde açgözlü seçim metni bozmaz, iyi çalışır; tekrar ölçümü GPT-2 Large'ın uzun ve açık uçlu metinlerinden geliyor.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Yüksek sıcaklığın metni neden bozduğu yeniden kuruldu (kuyruğun toplamı, elle hesap), açgözlü seçimin sınırı ve kesmenin gerekçesi düzeltildi. Holtzman, Shi, Li, Peeperkorn, Schaeffer, Thinking Machines, Anthropic ve Google belgeleri ham metinden açıldı; üç şekil düzeltildi. GPT-2 Large için bildiri 762 milyon, model kartı düzeltilmiş 774 milyon veriyor; ikincisi kullanıldı.

### AI 11 · ham-modelden-asistana-post-training-haritasi

- Fikir: Ham model bir soruyu cevapla da başka sorularla da sürdürebilir; post-training mimariye dokunmadan, insanın yazdığı ve sıraladığı cevaplarla cevabı modelin ilk seçeneği yapar.
- Geçersiz kılan: İstenen bilgi ön eğitim metninde hiç yoksa öne alınacak bir devam da yoktur; ince ayarla yazmak yavaştır ve uydurmayı artırır.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Ham modelin cevap veremeyeceği, eğitim hedefinin değişmediği ve verinin ucuz hesabı dengelediği iddiaları düzeldi. InstructGPT'nin arXiv sürümü (Tablo 14, §4.2, §5.1) ile yedi yeni kaynak açıldı, SFT kümesi token'a çevrildi, üç şekil yenilendi.

### AI 12 · talimatla-egitim-supervised-fine-tuning

- Fikir: Talimatla eğitim sonraki token tahminini yalnız cevabın token'larında puanlar; biçim her örnekte yinelendiği için az ve iyi örnek davranışı değiştirebilir, bilgi ise büyük ölçüde ön eğitimden gelir.
- Geçersiz kılan: İstenen şey örnekle büyüyen bir beceri ya da modelde olmayan bilgiyse az örnek yetmez; elde yalnız iki cevap arasında bir tercih varsa bu kayıp onun yarısını taşır.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Kayıp maskesinin hizalaması, maske ile sınır işareti ayrımı, FLAN'ın küçük model bulgusu ve az örneğin gerekçesi düzeldi. FLAN, LIMA, InstructGPT, Self-Instruct, Shi, Chung, Raghavendra ve Tulu 3 ham metinden açıldı; kayıp örnekleri yeniden hesaplandı.

### AI 13 · insan-tercihlerinden-ogrenmek-rlhf-ve-otesi

- Fikir: Doğru cevabı yazılamayan bir işte insanın iki cevap arasındaki seçimi, seçilme olasılığını puan farkına bağlayarak eğitim sinyaline çevrilir; ama bu puan yalnız karşılaştırma toplanan türden cevaplarda sınanmış bir vekildir.
- Geçersiz kılan: Model karşılaştırma toplanan türden cevapların dışına çıktığında ya da etiketleyicinin seçtiği cevap doğru olmadığında puan artışı iyileşmeyi göstermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Düşüşün nedeni, KL örneği, DPO'nun gerekçesi ve kaymanın sınırı düzeltildi. Stiennon Şekil 5'in kaynak görseli açılıp Şekil 3 yeniden çizildi; KL ortalaması ve DPO dengesi yeniden hesaplandı. Son kontrolde yasak olmasına karşın bir kez salt okunur "git status" çalıştırıldı; depoda bir şey değiştirmedi.

### AI 14 · egitim-verisi-toplama-temizlik-karisim-ve-tekrar

- Fikir: Filtre, tekilleştirme penceresi, karışım ağırlığı ve epok sayısı aynı kararın, hangi metnin kaç kez okunacağının dört biçimidir; doğruluğu kuralın makul görünmesinden değil, atılan metinden ve aynı bütçeyle eğitilen modellerden anlaşılır.
- Geçersiz kılan: Bir derlemde ölçülen kural başka derleme taşınınca geçmez (tekilleştirme OSCAR'da kazandırdı, C4'te kaybettirdi) ve dört epok sonucu küçük bir parçanın çok tekrarını kapsamaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: DoReMi'nin ölçüsü, tekilleştirmenin mekanizması, C4/OSCAR sonucu, aşırı tekrar ve robots.txt tanımı ham metinlerden düzeltildi; üstel formül, %0,11 payı ve çöküş benzetimi yeniden hesaplandı. Metin 2.249 kelimeden yaklaşık 2.740'a çıktı (+%22); ekler yanlış ya da eksik gerekçeleri kapatıyor.

### AI 94 · bilgi-kurami-entropi-capraz-entropi-ve-kl

- Fikir: Eğitim kaybı, metni modelin olasılıklarına göre kurulmuş bir kodla yazmanın token başına ortalama uzunluğudur; bir bölümü verinin kendi belirsizliği, kalanı modelin olasılığı yanlış paylaştırmasının bedeli olan KL'dir ve eğitim yalnız ikincisini azaltır.
- Geçersiz kılan: Model ölçüldüğü metni eğitimde gördüyse ya da karşılaştırılan sayılar farklı tokenizer, bağlam veya KL yönüyle ölçüldüyse kayıp bu iki parçanın toplamı olarak okunamaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: 1,69'un ölçülmüş taban olmadığı, üst sınırın yalnız görülmemiş metinde geçtiği, perplexity'nin kararsızlık ölçmediği ve DPO çözümünde referansın payı düzeltildi. On beş kaynak ham metninden okundu (Shannon 1948 ve 1951, Brown, Hoffmann, Besiroglu, Delétang, Huang, Beirami, Gao, Bai ve ötekiler); bütün örnekler betikle yeniden hesaplandı, Şekil 1 ve 2 yeniden çizildi.

### BOUN 1 · bilimsel-mulakat-ne-bekleniyor-bu-seri-nasil-calisiyor

- Fikir: Hazırlığın birimi okunmuş bir konu değil, metne bakmadan üretebildiğin ve koşuluyla gerekçelendirebildiğin bir cevaptır; bu cevabın boyunu ve konularını sınavın resmî biçimi belirler.
- Geçersiz kılan: Sınavın biçimi ya da konu listesi değişirse ondan türetilen cevap boyu ve kapsam da düşer; 15 Aralık 2026'da olan buydu.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Sözlü görüşmeyi bugünün kuralı sayan bütün yerler resmî sayfalara (program, başvuru, doktora, 15 Aralık 2026 değişikliği) göre yeniden yazıldı; süre hesabı üç saatlik yazılıya göre yapıldı (soru başına 25 dakika). Sekiz ders izlencesi seriyle karşılaştırıldı: seri çözülecek altı sorunun en çok üçüne hazırlıyor ve yazı bunu söylüyor. Faz D'nin Faz C'den bağımsız okunabildiği iddiası kalktı, iki şekil yenilendi.

### BOUN 2 · onermeler-ve-niceleyiciler-mantigin-dili

- Fikir: Bir iddiaya doğru ya da yanlış denebilmesi için koşulu, hangi nesnelerden söz ettiği ve “her” ile “en az bir”in sırası yazılmış olmalı; bunlar yazılınca onu neyin kuracağı ve neyin yıkacağı da belli olur.
- Geçersiz kılan: Öncüllerden biri yanlışsa ya da cümle “genelde” gibi bir oran söylüyorsa mantığın biçimi sonucu garanti etmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Koşullu tablosunun nedeni, ok ile niceleyici köprüsü ve iç içe değilleme eklendi; Türkçe kapsam iddiası, anne örneği ve “her ispat bir denklik” düzeldi. MCS, Baykuş özeti, Pagh–Rodler ve Python belgesi açıldı. Rosen kaynakçadan çıktı: metni açılamadı ve yazı ona dayanmıyor.

### GS 2 · hata-yolunda-guvenlik-a10-2025

- Fikir: Yetki kararı alınamadığında belgeyi koruyan, hatanın yakalanması değil, yalnızca geçerli biçimde gelmiş açık bir iznin paylaşımı ilerletebilmesidir; 'ret değilse geç' koşulu kesintiyi de adı değişmiş bir alanı da izne çevirir.
- Geçersiz kılan: Politika servisi yanlış 'evet' diyorsa ya da bir yol denetimi hiç çağırmıyorsa korumaz; durmanın zararı yetkisiz erişimin zararını aşıyorsa kapalı kalmak doğru varsayılan olmaktan çıkar.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Hata matrisi ağ sınırından yeniden kuruldu ve yazıdaki kodla çalıştırıldı (17/17; bozuk istemcilerde beklenen satırlar düştü). İlk koddaki ret koşulu, giden kutusu sözü ve CWE sınıflaması düzeltildi. ASVS, RFC 9110, NIST, Kubernetes, nginx, Envoy ham metinleri okundu.

### GS 5 · git-zihinsel-modeli-dal-bir-isaretcidir

- Fikir: Dal içerik taşımaz, her an başka bir commit'i gösterebilen bir addır; bu yüzden bir yamanın bir dalda ya da imajda olduğu adla değil, o dalın gösterdiği ya da imajın kaydettiği commit'ten ebeveyn bağlarıyla yama commit'ine varılabildiği gösterilerek kanıtlanır.
- Geçersiz kılan: Klondaki geçmiş eksikse, aynı düzeltme başka bir commit kimliğiyle geldiyse ya da etkisi sonradan geri alındıysa ata ilişkisi yamanın içerikte olup olmadığını söylemez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Sürüm kapısı dal adını geçiriyordu; tam commit kimliği denetimi eklendi, kapının "hayır"ının anlamı ve Şekil 2'nin git switch satırı deneyle düzeltildi. Bütün bloklar Git 2.55'te yeniden çalıştırıldı (11/11 aynı), GitHub'ın 3 Aralık 2026 SHA-256 duyurusu ve Git 2.98.0 belgeleri açıldı, §29'daki iki satır (40 karakter, kural göndermesi) kapandı.

## Hangi terim hangi özette açıklandı

Özet dosyalarındaki `explains` alanından üretilir; `check-series-ozet.cjs` açıklanmadan kullanılan bir
terimin daha önceki bir özette bulunduğunu denetler.

<!-- terimler -->
**AI**

- 1: model, eğitim, etiket, tahmin
- 2: parametre, kayıp, gradyan inişi, öğrenme oranı, genelleme, aşırı öğrenme, test kümesi
- 3: sinir ağı, nöron, ağırlık, sapma, aktivasyon, katman, temsil, geriye yayılım, relu
- 4: token, sözlük, vektör, embedding
- 5: dil modeli, bigram, perplexity
- 6: dikkat, sorgu, anahtar, değer, softmax
- 7: transformer, blok, ileri beslemeli katman, artık bağlantı, dikkat başı, pozisyon kodlaması, nedensel maske
- 8: ön eğitim, temel model, flop
- 9: ölçek yasası, hesap-optimal eğitim
- 10: örnekleme, sıcaklık, açgözlü seçim, top-k, top-p
- 11: post-training, ince ayar, hizalama, hizalama vergisi
- 12: denetimli ince ayar
- 13: ödül modeli, rlhf, vekil, dpo
- 14: tekilleştirme, model çöküşü
- 94: şaşkınlık, entropi, bit, nat, dağılım, çapraz entropi, kl ıraksaması, ampirik dağılım

**BOUN**

- 1: ikili arama, yazılı bilim sınavı
- 2: önerme, boş doğruluk, karşıt ters, karşı örnek, tanık

**GS**

- 2: karar alınamadı, fail-open, fail-closed, kısmi başarısızlık, giden kutusu, hata enjeksiyonu
- 5: commit, ebeveyn, commit kimliği, dal, ata, imaj, sığ klon
<!-- /terimler -->
