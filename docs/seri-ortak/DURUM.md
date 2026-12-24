# Öğretici özet ve tam metin: yazı bazında durum

Aşağıdaki üç metin, site sahibinin 23 Aralık 2026'da başlayan oturuma verdiği hedef, izin ve çalışma kuralıdır. O
oturumda bağlam sıkışınca önce bunlar okunur: ikincisi birincinin teslim ve bitiş kısımlarının, üçüncüsü çalışma
düzeninin yerine geçer; görev dosyasıyla çelişirse geçerli olan bunlardır. **Yeni bir
oturuma yetki vermezler:** `main`'e gönderme, canlıya çıkış ve canlı veritabanı için yeni sohbet ilk
göndermeden önce bir kez sorar.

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

<details open>
<summary>Hızlandırma kuralı (kullanıcının metni, 2026-12-24)</summary>

Kalan işi kapsamı ve kalite ölçütlerini daraltmadan hızlandır, bunu durum kaydına da yaz: çalışan işleri kesme, bitmiş yazıları yeniden açma, Darboğaz 5-30'u gruplar hâlinde değil akan bir hat olarak yürüt; her yazı kaynak, ölçüm, yazım, bağımsız sınama ve yayın adımlarından kendi hızında geçsin, biri beklerken ötekiler ilerlesin. Yazımı dağıtmadan önce 6-29'un haritasını bir kez dondur (hangi terim nerede açılıyor, köprü soruları, hangi yazı hangisinin sonucuna dayanıyor); yalnız gerçekten önceki yazının sonucuna bağlı olan yazı beklesin, 30. yazı en son yazılsın. Süre ölçümlerini tek sıraya koy ve ölçüm sürerken bu bilgisayarda build, test ya da başka ölçüm çalıştırma, yoksa sayılar bozulur; kaynak okuma ve yazım bu sırada sürebilir. Git, katalog, durum kaydı ve yayın yalnız sende kalsın. Token'ı şöyle koru: ajanlara 130 KB'lık DURUM.md'yi ya da bütün devir dosyasını okutma, yalnız o yazının kaydını, standardı ve terim listesini ver; sayma, biçim, hash ve bağlantı denetimini ajana değil betiğe yaptır; kaynak notunu yazı başına bir kez çıkar, yazar da denetçi de onu kullansın, denetçi yalnız kritik iddia ve sayılar için ham kaynağı yeniden açsın; düzeltmeyi yazan ajan sürdürsün, sonraki turda yalnız değişen yer ve ona bağlı iddialar sınansın; iki turda kapanmayan bulguyu yeni ajan açmadan sen karara bağla. Aynı işi yapan ajanları aynı model, araç, efor ve çalışma klasörüyle aç ki önbelleği paylaşsınlar; hepsi Opus 5.6 kalsın. Tam build ve E2E'yi her yazıda değil, kod değişince ve birlikte yayımlanan yazılar için bir kez koş; her yazı kendi içerik, SVG, hash ve özet kapısından yine geçsin. Ajan sayısını boş duran bağımsız iş belirlesin, aynı işi iki ajana verme. Limitte duran workflow'u baştan başlatma, kayıtlı sonuçlarından sürdür. Her yayında kısa not yaz: biten ve kalan yazı, bekleyen iş ve nedeni; yanıtımı beklemeden bitene kadar devam et.

</details>

## Nasıl sürdürülür

Bağlam sıkışınca ya da yeni bir oturum açılınca sıra şudur: `git status`, bu dosya,
`node tools/series/ozet-durum.cjs` (kaydı gerçek dosyalarla uzlaştırır), sıradaki yazı. Yarım kalan
yazı bitmiş sayılmaz. Kurallar: [STANDART.md](STANDART.md).

- **Başlangıç commit'i:** `3fdb1384cbc0f9f22c5bd9c39173b1b9c68314f9` (`main`, 2026-11-13). Okur
  verisinin yer denemesi (eski gövdeden üretilen konum ve vurgular) bu commit'e göre yapılır.
- **Dal ve teslim:** iş `feature/ozet-okuma` dalında, ayrı bir klonda yürür. Kapılardan geçen her parça
  güncel `origin/main`'in üstüne alınır, zorlamadan `main`'e gönderilir ve canlı sitede kontrol edilir;
  bozulursa hemen geri alınır. Bu izin yukarıdaki oturuma aittir; yeni sohbet ilk göndermeden önce bir
  kez sorar.
- **Envanter (2026-12-23):** AI 118, BOUN 41, Güven Sınırı 12; toplam 171. Güven Sınırı 11 ve 12 aynı
  gün `main`'e girdi (`69833ee`).
- **Yeni seri (2026-12-24):** Darboğaz, ilk yazılarıyla. Yazılar yeni olduğu için "tam metin düzenlendi" burada
  yazıldı ve denetlendi demektir; sayıma her yayımlanan yazıyla girer.
- **Kapsam değişikliği (2026-12-23, akşam):** BOUN ve Güven Sınırı bir gün bekledi; verileri ve kararları kendi
  kayıtlarında: [BOUN](../seri-boun/DEVAM.md), [Güven Sınırı](../seri-guvenlik/DEVAM.md).
- **Kapsam değişikliği (2026-12-24):** Darboğaz 5. yazıda durmaz, 6. yazıdan yol haritasının sırasıyla sürer. BOUN ve
  Güven Sınırı'na ancak Darboğaz'ın 30 yazısı bitince dönülür. Aynı gün Darboğaz 30'a tamamlandı; ardından Güven
  Sınırı'nın kalan on, BOUN'un kalan otuz dokuz yazısı da bitti.
- **Akış:** yayındaki AI, BOUN ve Güven Sınırı yazılarının yazımı, sınaması ve depoya alınması
  [ozet-akisi](../../tools/series/ozet-akisi/README.md) klasöründeki betiklerle yürür. Darboğaz'ın yeni
  yazıları kendi [tetikleyicisiyle](../seri-darbogaz/TRIGGER.md) üretilir. Gruplar okuma sırasıyla ilerler; örnek gruptaki özetler sıraları gelince yeniden okunur.

## Sayım

<!-- sayim -->
| Seri | Toplam | Okunan | Tam metni düzenlenen | Özeti doğrulanan | Biten | Kalan |
|---|---|---|---|---|---|---|
| AI | 118 | 118 | 118 | 118 | 118 | 0 |
| BOUN | 41 | 41 | 41 | 41 | 41 | 0 |
| GS | 12 | 12 | 12 | 12 | 12 | 0 |
| DB | 30 | 30 | 30 | 30 | 30 | 0 |
| **Hepsi** | 201 | 201 | 201 | 201 | 201 | 0 |

Sıradaki yazı: AI: kalmadı · BOUN: kalmadı · GS: kalmadı · DB: kalmadı
<!-- /sayim -->

## Sıradaki somut adım

Yazı işi bitti: dört serinin 201 yazısının tam metni ve öğretici özeti tamam. Yeni bir istek gelmeden başlanacak iş yok.
Yeni yazı üretimi serilerin kendi tetikleyicileriyle yürür; bir yazının düzeltilmesi [BOUN devam
kaydındaki](../seri-boun/DEVAM.md) adımlarla yapılır, yol dört seri için aynıdır.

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

### AI 15 · tokenizerin-gucu-ve-tuzagi

- Fikir: Bir dil modeli metni harf ya da basamak olarak değil, eğitimden önce kurulmuş sözlüğün kestiği parçalar olarak alır; iş bu parçaların sınırına uymayınca zorlaşır ya da pahalılaşır, ama her harf hatası ve her dil farkı bu kesimden gelmez.
- Geçersiz kılan: Sonucun kesimi toplananlarınkiyle hep uyuşuyorsa (sayıyı rakam rakam ya da sağdan üçerli kesen model) hata hizasızlıktan gelmez; sağdan üçerli kesimde tokenizer'ın başka bir payı kalır. Zorluk kesimden gelmiyorsa da (tekrar eden harfleri saymak, az metinle öğrenilmiş bir dil) geçmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Toplama hatasının nedeni yön yerine hizasızlık oldu; harf sayma CharBench ve NAACL 2025, sözlük boyu TMLR 2026 ölçümleriyle daraltıldı. Token bölünmeleri, bildirgenin bütün sayımı, 90 soruluk farkın belirsizliği ve tablo payı hesabı yeniden yapıldı; üç şekil yeniden çizildi.

### AI 16 · degerlendirme-101-benchmarklar-ne-olcer-ne-olcemez

- Fikir: Bir puan modelin yanında soruların, anahtarın, sorma ve okuma biçiminin, soru çekilişinin ve neyin yayımlandığının ürünüdür; iki puan ancak düzen aynıysa ve fark çekiliş gürültüsünü aşıyorsa modelleri karşılaştırır.
- Geçersiz kılan: Sorular, istem ve okuma kuralı aynı, anahtar denetlenmiş ve fark standart hatanın kat kat üstündeyse sıra olduğu gibi okunabilir, yine de yalnız ölçülen iş dilimi için.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Yüzde 2,6, rastgele hataların etkisi, GPT-3 ve arena iddiaları düzeltildi; Hugging Face, Sclar, Gema, Singh, HELM ve arena sayfaları ham metinden açıldı. Standart hata, iki soru farkının olasılığı ve bozuk anahtar hesabı yeniden yapıldı; Şekil 1 gerçek ölçümle, Şekil 2 özdeş kopyalarla yeniden çizildi.

### AI 17 · halusinasyon-model-neden-ve-ne-zaman-uydurur

- Fikir: Eğitim metnine iyi uyan bir model, hiç görmediği olgulara da verideki tek seferlik geçişlerin payı kadar yer ayırır, doğrusunu bilmediği için o yeri makul yanlışlarla doldurur; susmayı yanlışla aynı puana bağlayan sınavlar da alışkanlığı sürdürür.
- Geçersiz kılan: Olgu çok kez yazılmışsa, başka bilgiden türetilebiliyorsa, güvenilir metin modelin önündeyse ya da model susmayı öğrenmişse bu zorunluluk kalkar.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Good-Turing böleni, içsel ve dışsal ayrımı, kısa sınav gerekçesi ve çekiliş açıklaması düzeltildi. GPT-5 sistem kartı, Epoch AI, Zhou, Gekhman, Miao ve Kearns ham metinden açıldı; veri bin katına çıkınca payın %16'dan %5'e indiği yeniden hesaplandı.

### AI 18 · bilgi-parametrelerde-nasil-durur-model-hafizasi

- Fikir: Bir olgu tek bir adreste değil, okunan isme tepki veren çok sayıda ağırlığın toplam katkısında durur; bu yüzden yeri sınırlıdır, geçtiği yeri bulmak düzeltme yerini söylemez ve yalnız yazıldığı yönden çağrılır.
- Geçersiz kılan: Bilgi istemde yazıyorsa ne yön ne kapasite sınırı geçerlidir, çünkü model onu ağırlıktan çağırmaz, bağlamdan okur.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Olgunun tek çiftte durduğu, 3,6 bitin model boyu ve nedensel izlemenin tek katman anlatımı düzeldi; iki şekil yeniden çizildi. Meng, Hase, Allen-Zhu, Morris, Berglund, Carlini, Geva 2023 ve Hubble ham metinleri açıldı; polinom ve kapasite hesapları yeniden yapıldı.

### AI 19 · fine-tuning-ve-lora-modeli-kendi-isine-uyarlamak

- Fikir: Bir modeli uyarlamak için ağırlıkları dondurup her matrisin değişimini az sayıda yönle sınırlı küçük bir eke öğretmek çoğu davranış işinde yeter; yön sayısı (rank) hem öğrenmeyi hem unutmayı ayarlar.
- Geçersiz kılan: Öğretilecek şey eke sığmayacak kadar büyükse ya da modelin bildiklerinden uzaksa küçük rank geride kalır; ağırlıklara erişim yoksa yöntem hiç uygulanamaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Rank 4'ün parametre sayısı, küçük rankın yettiği izlenimi, unutma ve yeni olgu iddiaları düzeltildi. Hu, Biderman, Aghajanyan, QLoRA, Ovadia ve Zheng PDF'leri açıldı; bellek, ek boyu ve sayı başına token hesapları yeniden yapıldı.

### AI 20 · acik-agirliklar-ve-model-ekosistemi

- Fikir: 'Açık' modelin bütününe takılan bir etiket değildir: ağırlık, veri, kod, lisans ve belge ayrı ayrı açılır; modelle ne yapabileceğini hangisinin hangi koşulla açık olduğu belirler.
- Geçersiz kılan: İndirilen ağırlık dosyası neyle eğitildiğini, nasıl üretildiğini ve neye izin verildiğini de taşısaydı tek bir 'açık' sözü yeterdi.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: DeepSeek-V3'ün ucuzluğu, açık kaynak tanımı ve şeffaflık endeksinin okunuşu düzeltildi; iki şekil yeniden çizildi, kim-egitebilir-pf-gun.svg kalktı, ayni-hizda-daha-az-is.svg geldi. FAccT ham verisi, endeksin iki turu, OSI, G7, Komisyon kılavuzu ve Qi ve ark. açıldı; kart-saati başına iş yeniden hesaplandı.

### AI 21 · baglam-penceresi-istemin-anatomisi

- Fikir: Model sohbet hakkında yalnız o çağrıda önüne konan tek diziyi bilir; pencere her turda yeniden kurulan sınırlı bir çalışma alanıdır ve ilan edilen boyu, o kadar metnin iyi kullanılacağını göstermez.
- Geçersiz kılan: İş kısa metinle çözülüyorsa ya da model o işte uzunluktan ve yerden etkilenmiyorsa metni kısaltmanın ve bilgiyi uçlara taşımanın kazancı kalmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Uzunluk bölümünün ve yirmi belge deneyinin sonucu kaynağın denetim koşullarıyla düzeltildi; RULER sayıları tek tablodan yeniden kuruldu, üç şekil elden geçti. Destek sohbetinin token sayıları metinleriyle yeniden ölçüldü.

### AI 22 · istem-muhendisligi-kanita-dayali-bir-bakis

- Fikir: Bir istem cümlesinin işe yaradığı, ancak cevabı bilinen yeterince soruda öteki istemle yan yana ölçülünce anlaşılır; çünkü anlamı değiştirmeyen yazılış farkları, soru seçimi ve modelin çekilişi puanı zaten oynatır.
- Geçersiz kılan: Bir kez kullanılacak ve sonucu gözle denetlenebilen bir istemde bu ölçüm gerekmez; ölçülmüş kazanç da yalnız ölçüldüğü model, görev ve tarih için geçerlidir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: 50 soru hesabı, biçim aralığı ve ters dönme oranı düzeltildi; ton, bahşiş ve rol 2025-2026 ölçümleriyle güncellendi. On arXiv metni açılıp sayılar doğrulandı; 1−0,99^162 ve standart hata hesapları kullanıldı.

### AI 23 · in-context-learning-ornekle-ogrenme

- Fikir: İsteme konan örnekler ağırlıklara dokunmadan önce hangi işin hangi düzende istendiğini tarif eder, model güçlü ve örnek çoksa kuralı da öğretir; etiketin doğruluğunun önemi hangisine yaslanıldığına bağlıdır.
- Geçersiz kılan: Etiketin az önemli olduğu sonucu modelin tanımadığı ya da anlamı kaydırılmış işte geçmez; zor işte simgeli örnek kuralı öğretemeyebilir, akıl yürütmek üzere eğitilmiş modellerde doğru örnek bile başarıyı düşürebilir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Min, Pan, Agarwal, MetaICL, Kossen, Bertsch, Xie, Wei ve EMNLP 2026 metinleri açıldı; yanlış etiketin bedeli, çeviri puanları ve ince ayar karşılaştırması düzeldi, gradyan–dikkat denkliği elle hesaplandı. Kısa tanıtımın katalogdaki kopyası da değişmeli. Grafikten okunan değerler (Min Şekil 4, Pan Şekil 2 ve 4, Agarwal Şekil 10) sayfa görüntülerinden gözle de karşılaştırıldı.

### AI 24 · sistem-istemleri-roller-ve-sohbet-bicimi

- Fikir: Rollerin ve sistem isteminin ağırlığı, tek bir token dizisindeki işaretlere modelin eğitimde yüklediği anlamdan gelir; bu yüzden öncelik bir eğilimdir ve modelin eksik bilgiyle yazdığı erken cevap da aynı dizide kalıp sonrakileri bozar.
- Geçersiz kılan: Sınırı modelin dışındaki kod koyuyorsa eğilime güvenmek gerekmez; işin her turu kendi içinde bitiyorsa turlara yaymanın ölçülen bedeli yoktur.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Şekil 3'ün kaynakta bulunmayan üç puanı oranlarla değişti, araç çıktısı öğüdü ve "içselleştirme" iddiası düzeldi. ICLR bildirisi, Wallace, IHEval, Yang, Chen ve Liu makalelerinin ham metni açıldı; yeni sayılar oradan doğrulandı.

### AI 25 · uzun-baglam-pencereyi-buyutmenin-bedeli

- Fikir: Pencereyi sonradan büyütmek uzak mesafeleri modelin bildiği aralığa sıkıştırmaktır; aynı işlem komşu token'ları yaklaştırdığı için bedel kısa görevlerde ya da ek eğitimde ödenir ve uzun metni iyi kullanma becerisi kendiliğinden gelmez.
- Geçersiz kılan: Sıkıştırma yalnız uzun girdide açılıyorsa ya da model yeni uzunlukta çok daha uzun eğitildiyse kısa görevlerdeki kayıp büyük ölçüde kapanır.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Bozulma yavaş ve hızlı kolların açılarıyla kuruldu, bedelin neden kısa soruda çıktığı eklendi, 'yeni modelde bedel küçülür' ve 'metnin başını atmak çökertir' sezgileri düzeldi. Sekiz arXiv makalesinin ve Qwen3.8-27B kartının ham metni açıldı, açılar yeniden hesaplandı, üç şekil yeniden çizildi.

### AI 26 · kv-cache-ve-cikarim-ekonomisi

- Fikir: Cevabın hızını ve bedelini, çipin hesap gücünden önce her üretim adımında bellekten okunan bayt ile o belleğe kaç isteğin önbelleğinin sığdığı belirler; istem tek geçişte işlendiği için aynı okumayı token'larına bölüp bu yükten kurtulur.
- Geçersiz kılan: Ağırlık okuması yüzlerce token'a bölündüğünde (uzun istemin ön dolumu ya da kısa bağlamlı çok kalabalık yığın) sınır bellekten hesaba geçer.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Önbelleğin kazancı, uzun istemin bellek yükü ve küçük modelin etkisi düzeltildi; 229 hesabına varsayımı eklendi. Pope, Kwon, Ainslie ve TPU v4 makaleleri ile Raschka listesi açıldı; süre, doluluk, geçiş sayısı ve sığan istek hesapları yeniden yapıldı.

### AI 27 · kuantizasyon-modeli-kucultme-sanati

- Fikir: Kuantizasyonda kaybı bit sayısı tek başına belirlemez: ızgaranın adımını kümedeki en büyük sayı koyduğu için ölçeği kimlerin paylaştığı, hatanın nasıl telafi edildiği ve kaybın hangi ölçüyle okunduğu sonucu değiştirir.
- Geçersiz kılan: Model ızgaraya eğitimde alıştırıldıysa kayıp bu hesaba uymaz; çip okumayı değil hesabı bekliyorsa ya da sayıları geri açmak pahalıysa daha az bit daha hızlı cevap demek değildir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Bütçe kuralı, 66 milyarlık satırın teşhisi ve boştaki çip cümlesi düzeldi. GPTQ, LLM.int8(), OmniQuant, QuIP#, AWQ, Kumar, Dutta ve Marchisio metinleri açıldı; Şekil 2 kaynağın vektör noktalarıyla yeniden çizildi; blok, kırpma, telafi ve boştaki çip hesapları yeniden yapıldı.

### AI 28 · hiz-ve-maliyet-servis-yiginlama-ve-spekulatif-uretim

- Fikir: Cevap yazılırken adımın süresini ağırlıkların okunması belirler; bu okumanın gölgesine başka istekler, istem parçaları ya da cevabın devamına dair tahminler sığdırıldıkça aynı çipten kat kat çok token çıkar.
- Geçersiz kılan: Hesap birimleri dolduğunda (çok sayıda kısa sohbet, yoğun ön dolum) eklenen her iş adımı uzatır; yığının bellekten dolması ise tek başına bu durum değildir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Kuantizasyonun boşluğu büyüttüğü, 36,9 katın yalnız boş hücrelerden geldiği ve taslağın çarpımla seçildiği yargıları düzeltildi; Orca, Sarathi-Serve, DistServe, Leviathan, SGLang ve Pope PDF'leri açıldı, servis ve taslak hesapları yeniden yapıldı. Metin yaklaşık %30 uzadı; ekler gölge ve maliyet hesabı, parça hesabı, kabul kuralı örneği ve taslak oranı.

### AI 29 · embeddinglerin-donusu-anlamsal-arama

- Fikir: Belgeyi soru gelmeden tek vektöre çevirip saklamak pahalı okumayı bir kez ödetir ve milyonlarca belgede aramayı mümkün kılar; karşılığında o tek nokta bütün olası sorulara birden cevap vermek zorunda kalır ve kaçırdığını haber vermez.
- Geçersiz kılan: Belgeler azsa ve hepsi modelin penceresine rahatça sığıyorsa önceden tek vektöre indirmek gerekmeyebilir; aranan şey metinde birebir geçen nadir bir ad veya kodsa sözcük eşleşmesi daha güvenilir başlangıçtır.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: LIMIT düşüşü boyut sınırından ayrıldı, sınır puan farkı koşuluyla yeniden kuruldu; Weller, Wang, Archish S, DPR, BEIR, MRL, MTEB ve E5 ham metinleri açıldı. Tek soru bedeli (27 saat), 171 belge, dört boyutta en küçük fark ve karışma hesabı yeniden yapıldı. Metin kelime sayısıyla yaklaşık %35 uzadı; ekler tek tek sınandı, kalanlar yanlış bir iddiayı koşuluna bağlıyor ya da açılmamış bir adımı açıyor.

### AI 30 · yapilandirilmis-cikti-json-kod-ve-kisitli-uretim

- Fikir: Biçimi bozacak token'ları çekilişten önce eleyen maske tamamlanmış çıktının biçimini garanti eder, ama her adımda yalnız "buradan geçerli bir sona varılabilir mi" diye baktığı için bedelini modelin olasılıklarından, token bölmesinden ve gerekçeye kalan yerden alabilir.
- Geçersiz kılan: Kısıt modelin zaten yazacağı şeyi dışlamıyorsa bedel neredeyse kaybolur; üretim uzunluk sınırında ya da retle kesilirse biçim garantisi de geçmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Maske örneğinin ilk adım olasılığı kaynaktan 0,45/0,45 olarak düzeltildi, sonuçlar yeniden hesaplandı; şemalı düşüş biçim ve içerik kaybı diye ayrıldı, alan sırası için AACL 2026 ölçümü eklendi. Geçerli token sayımı o200k_base üzerinde yeniden yapıldı.

### AI 31 · akil-yurutme-nedir-tanim-olcum-ve-tartisma

- Fikir: Doğru cevap da düzgün gerekçe de akıl yürütmeyi göstermez; çözüm yoluna dokunmayan bir şey değiştirilip cevabın doğru kalıp kalmadığına, cevabı kaydıran şeyin gerekçede yazıp yazmadığına bakılır.
- Geçersiz kılan: Değişiklik sorunun mantığına ya da zorluğuna da dokunuyorsa (belirsiz cümle, zor sayı) düşüş açık göstermez; sınamayı geçmek de akıl yürütmeyi kanıtlamaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Sadakat ölçütü, sekiz örnek genellemesi ve eğitimin payı düzeldi; üç şekil yeniden çizildi. Mirzadeh, Dziri, Turpin ve Lampinen ham metinleri ile 2026 tekrarı açıldı; soru düzeyi dağılım (23/36/39/2) eğriden yeniden sayıldı.

### AI 32 · dusunce-zinciri-ara-adimlarin-gucu-ve-siniri

- Fikir: Model yazdığı ara sonucu yeniden hesaplamayıp bağlamdan okuduğu için, tek geçişe sığmayan ardışık iş cevaptan önce yazılan ve sonraki adımın kullandığı adımlara bölünerek çözülür.
- Geçersiz kılan: Taşınacak ara sonuç yoksa, adım cevaptan sonra yazılıyorsa ya da model tek tek adımları güvenilir yazamıyorsa kazanç olmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Küçük model, sıralı hesap, teoremin kapsamı, sıra bozulması ve dış çözücü iddiaları düzeltildi; üç şekil yeniden çizildi. Sprague, Wang, Prystawski, Meincke ve Aralık 2026 dolgu ölçümü ham metinden açıldı; kuvvet hesabı, kazanç payları ve MMLU toplamı yeniden yapıldı. Gövde 2.118 kelimeden 2.626 kelimeye (%24) çıktı; ekler eksik neden, koşul ve ölçülmüş sayılar.

### AI 33 · cikarim-aninda-hesap-dusunme-suresi-satin-almak

- Fikir: Hazır bir modele soru başına daha çok hesap harcatmanın kazancını, modelin o soruyu tek denemede çözme olasılığı ile çıkan cevapların doğrusunu tanıyabilecek bir ölçünün bulunup bulunmadığı belirler.
- Geçersiz kılan: Doğruyu tanıyan bir ölçü yoksa ve model en sık yanlış cevabı veriyorsa daha çok deneme yanlışı kesinleştirir; çözme olasılığı bütçeye göre çok küçükse fazladan hesap yetmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Düzeltmenin eğitilmiş model istediği, tavanın oylamaya ait olduğu ve büyük modelin hangi soruda ne zaman öne geçtiği düzeltildi. Snell, Huang ve Brown çalışmaları açıldı; Snell Şekil 8 PDF koordinatlarından okundu, kuyruk, oylama ve fatura hesapları yeniden yapıldı.

### AI 34 · akil-yuruten-modeller-dogrulanabilir-odulle-egitim

- Fikir: Cevabı bir kuralla sınayabildiğin yerde modele akıl yürütmeyi insan yargısı olmadan öğretebilirsin; ödül yalnız üretilen cevaba gittiği için eğitim önce ara sıra bulunan doğru yolları sıklaştırır, yeni yetenek ise ancak çok denemeyle görülür.
- Geçersiz kılan: Ucuz ve atlatılamayan bir kural kurulamıyorsa ya da model soruyu hiç çözemediği için bütün cevaplar aynı ödülü alıyorsa eğitim işe yarar sinyal üretmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: R1 ara sürümlerinin okunuşu, avantajın sıfırlanma nedeni, STaR ipucu adımı ve ProRL başlangıç modeli düzeltildi. Nature metni ve ek bilgisi, Yue, ProRL, V3.2 ve OpenAI izleme makalesi ham metinden açıldı; iki soruluk kapsama hesabı yapıldı, Şekil 3 ölçülmüş değerlerle yeniden çizildi.

### AI 35 · dogrulama-modelin-cevabini-kontrol-etmek

- Fikir: Birçok aday arasından doğruyu seçmenin kazancı, seçenin doğruluğu nereden bildiğine bağlıdır: program ve cevap anahtarından öğrenmiş doğrulayıcı kazandırır, eğitilmemiş modele kendi cevabını gözden geçirtmek yeni bilgi getirmediği için çoğu ölçümde kazandırmaz.
- Geçersiz kılan: Denetim, üretimden farklı ve modelin güvenle yapabildiği daha kolay sorulara bölünebiliyorsa ya da model kendini düzeltmek üzere eğitilmişse kendi denetimi de kazandırabilir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Üç yanlış genelleme düzeldi (geri bildirimin zenginliği, döngünün hep kaybettirdiği, çok adayın zararı). Stechly, Huang, Cobbe ve Dhuliawala ham metinden açıldı; karşılaşma ihtimali, 191−16+3 ve 2.400/350 hesapları yeniden yapıldı. Üç şekil de değişti.

### AI 36 · arama-ve-planlama-oz-tutarlilik-ve-agaclar

- Fikir: Aynı soruya verilen cevapları saymak modelin en olası cevabını bulur; doğru cevap her tek yanlıştan daha sık değilse hesap, ara adımları puanlayıp umutsuzları bırakan bir ağaca ya da doğruyu tanıyan bir denetime harcanmalıdır.
- Geçersiz kılan: Doğru cevap en sık cevap değilse ya da cevaplar karşılaştırılamıyorsa sayım, ara durumun umut verip vermediği anlaşılamıyorsa ağaç işe yaramaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: 24 oyununun yayımlanan kayıtları indirilip sayım, kapsama, ilk adım kaybı ve puan isabeti yeniden hesaplandı; sayımın koşulu ile ağacın maliyeti düzeltildi. İki şekil yeniden çizildi.

### AI 37 · pekistirmeli-ogrenmenin-temelleri-markov-karar-sureci

- Fikir: Dil modelinin yazdığı her token'ı sonucu sonra belli olan bir karar sayarsan ona doğru cevabı göstermeden, sonda gelen tek sayıyla öğretebilirsin; zor olan o sayının payını binlerce karar arasında bölüştürmektir.
- Geçersiz kılan: Gereken bilgi durumda yoksa, ödül istenen şeyi ölçmüyorsa ya da doğru cevap hiç örneklenmiyorsa hesap yanıltır veya öğrenme olmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: İskonto, tabansız güncelleme ve kredi atama hükümleri düzeltildi; PPO'nun kırpması ve avantaj sayılı örnekle açıldı. DQN, InstructGPT, DeepSeekMath, VAPO ve PPO ham metinden açıldı; 0,99^150, 0,99^999, 0,53 ve taban hesabı yeniden yapıldı.

### AI 38 · surec-denetimi-adim-adim-odullendirme

- Fikir: Doğru cevap gerekçenin doğru olduğunu göstermez; puanı adımlara vermek hatanın yerini gösterir, ama kazanç etiketin neyi ölçtüğüne (doğruluk, doğruya varma şansı ya da ilerleme) bağlıdır.
- Geçersiz kılan: Nihai cevap güvenle denetlenebiliyor ve sorular modele kolay geliyorsa sonuç ödülü çok daha az etiketle yetebilir; adım puanı tek başına eğitim ödülü yapılırsa model puanı kandırır.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Uesato karşılaştırması eşlenik çiftlerle, otomatik etiket ve ilerleme bölümü sekiz devam örneğiyle yeniden kuruldu; adım puanının eğitimde kandırılması eklendi. Yedi kaynağın ham metni açıldı, 0,94, 0,59, 0,35, 72 ve 36 hesapları yapıldı. Metin yüzde 23 uzadı; ekler üç tablo ve eksik gerekçeler.

### AI 39 · bellek-sohbet-icinde-ve-sohbetler-arasinda

- Fikir: Sohbetler arası hatırlama modelin değil, yazan, getiren ve okutan bir hattın işidir; bu yüzden yanlış hatırlamanın nedeni bu üç halkadan birinde aranır.
- Geçersiz kılan: Geçmiş pencereye rahatça sığıyorsa ya da soru geçmişin bütününü istiyorsa birkaç kayıt seçmek hepsini okutmaktan kötüdür.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Kesilen geçmişin payı, özetin neden kazandığı, 'okuma değil bulma' ve 'en zor iş güncellemek' iddiaları düzeldi; MSC, LongMemEval, LoCoMo, Generative Agents ve MemoryAgentBench PDF'leri açıldı. Kesilme payı (1.226/202 token) ve üçlü puanın terim çıkarma hesabı yeniden yapıldı; üç şekil düzeltildi.

### AI 40 · uzun-ufuk-cok-adimli-gorevlerde-tutarlilik

- Fikir: Adımları birbirine yaslanan uzun bir iş, adımların olasılıkları çarpıldığı ve bozulan sonuç kendiliğinden düzelmediği için adım başına yüksek doğrulukla bile çoğu zaman tutmaz; onu uzatan, hatayı oluştuğu yerde fark ettirip geri döndüren denetimdir.
- Geçersiz kılan: Hatalar bağımsız ve hata oranı sabit değilse, yani model aynı işi her denemede aynı biçimde çözüyor ya da çözemiyorsa, çarpım ve yeniden deneme hesabı gerçek başarıyı vermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Bölme öğüdü, c'nin koşulu ve "içeriden toparlanamaz" yargısı düzeltildi; Dziri, Kwa, GAIA, WebArena, OpAgent ve iki METR sayfası açıldı. Çarpım, denge ve yeniden deneme hesapları yeniden yapıldı, üç şekil yenilendi.

### AI 41 · modelin-bilgisi-neden-yetmez-rag-e-giris

- Fikir: Model bir olguyu eğitimde kaç belgede geçtiğine göre tutar ve eğitim bitince donar; az geçen, hiç görülmeyen ya da sonradan değişen bilgi soru anında dizinden getirilip önüne konur, ama kazanç yalnız parça cevabı taşıyorsa ve model onu okuyorsa gelir.
- Geçersiz kılan: Model cevabı zaten biliyorken gelen parça cevabı taşımıyorsa sonuç getirmesizden kötü olabilir; model ezberine dönerse getirme bir şey değiştirmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Doğum tarihi cümlesi, daha çok verinin neden az kazandırdığı, tek istemli RAG düzeni ve ezber oranlarının koşulu düzeltildi; üç şekil yenilendi. Calderon, Leto, Kandpal, Mallen ve Lewis'in ham metni açıldı; 34 → 41 ile üçte iki ve on beşte bir payları hesaplandı.

### AI 42 · getirme-aramanin-modern-hali

- Fikir: Kelimenin nadirliğini aranan derlemden sayan, tekrarını bir tavana kadar değerlendiren eğitimsiz BM25 puanı yabancı alanda öğrenilmiş getiricilerle yarışır; onu geçmek dizinleme emeği, yer ya da sorgu süresi ister.
- Geçersiz kılan: Sorgu ile doğru belge ortak kelime taşımıyorsa sözcük eşleşmesi hiçbir şey bulamaz; birleştirilen iki aramadan biri açıkça zayıfsa birleşim iyi olanın altına düşebilir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: BM25'in kelime doldurmaya dayanıklılığı, birleştirmenin hep kazandırdığı ve yeniden sıralamanın tek bedeli olduğu iddiaları düzeltildi; alan dışı dayanıklılığın nedeni eklendi. BEIR, ColBERT, Bruch vd., Sciavolino vd., E5, SPRINT ve Robertson-Zaragoza ham metinden açıldı; kelime doldurma, logaritma ve sırayla birleştirme hesapları yeniden yapıldı. Üç şekil düzeltildi. Metin yaklaşık yüzde 28 uzadı: eklenenler gerekçe, bedel ve sınır cümleleri.

### AI 43 · vektor-veritabanlari-ve-dizinleme

- Fikir: Milyonlarca vektörde en yakını bulmak, daha yakını olmadığından emin olma şartı bırakılınca ucuzlar; kümeleme, sıkıştırma ve çizge bu boşluktan yararlanır ve her biri komşuyu kendine özgü biçimde kaçırır.
- Geçersiz kılan: Derlem küçük ya da soru azsa tam tarama yeter; vektörler yapısızsa ya da sorgular belgelerden başka bir dağılımdan geliyorsa dizin aynı ayarda çok daha fazla kaçırır.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Kümeleme çelişkisi, DiskANN yerleşimi ve dizin kaybının ölçümü düzeldi; Lin 2025 ile FAISS kılavuzları açıldı. Küme, garanti, uzaklık oranı ve budama deneyleri yeniden çalıştırıldı.

### AI 44 · parcalama-yeniden-siralama-ve-rag-hattinin-incelikleri

- Fikir: Vektör modeli aynı kalsa bile metnin kesilişi, sorgunun biçimi, adayların seçilişi ve sayısı cevabı değiştirir; kazançlar bedelle orantılı olmadığı için hat sabit tutulup tek tek, süreyle birlikte ölçülür.
- Geçersiz kılan: Belgeler güçlü bir modelin penceresine rahat sığıyorsa ya da iş metnin bütününü istiyorsa seçilmiş parça yanlış yoldur; model değişince en iyi ayarlar da değişir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Wang Tablo 1 iki sürümden açıldı, paylar yeniden hesaplandı; tıp sütunundaki 0,750 hücresi hibrit ile varsayımsal belge arasındaki farkı belirliyor. Metin eskisinden yaklaşık %20 uzun; ekler yanlış düzeltmeleri ve örnekler için.

### AI 45 · rag-degerlendirmesi-dogruluk-ve-kaynak-sadakati

- Fikir: Belge getirip cevap yazan bir sistemin nerede bozulduğunu tek doğruluk puanı göstermez; getirilenler yetiyor mu, ifadeler onlardan çıkıyor mu, cevap doğru mu sorularının birleşimi gösterir ve bu soruları yanıtlayan hakemin kayması küçük, rastgele bir insan kümesiyle ölçülüp çıkarılır.
- Geçersiz kılan: Belge yanlışsa sadakat tam çıkar ve cevap yine yanlıştır; insan kümesi aynı cevaplardan rastgele seçilmediyse ya da dil, konu, istem değiştiyse hakem düzeltmesi tutmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: İçsel/dışsal uydurma adları, F1'in nedeni, atıfın sonradan verilmesi ve hakem hatasının veriyle söneceği yanlışları düzeldi; Şekil 1 teşhis tablosu oldu, Şekil 2 ve 3'ün yazıları düzeltildi. Tamber, Joren, RARR, ARES ve Shi açıldı; F1, bedel (0,61), yönsüz hata ve düzeltilmiş oranın aralığı yeniden hesaplandı. Tam metin yüzde 26 uzadı: F1, Kendall, güven aralığı ve düzeltme hesabı ilk kez burada açılıyor.

### AI 46 · ragin-otesi-getirerek-akil-yuruten-sistemler

- Fikir: İkinci sorgusu birinci cevaptan doğan sorularda getirme tek seferlik olamaz; akıl yürütmeyle dönüşümlü bir döngüye girmesi gerekir.
- Geçersiz kılan: Bütün sorgular baştan yazılabiliyorsa ya da cevap tek belgedeyse döngü yalnız gecikme, masraf ve ek hata getirir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: On kaynağın hepsi ham metinden açıldı. Arama motorunun sıfır puanının, Self-RAG atıf kazancının ve ReAct uydurma iddiasının nedenleri düzeltildi; üç şekil onarıldı. 0,72 ve 0,58 hesabı yeniden yapıldı.

### AI 47 · arac-kullanimi-islev-cagrisi

- Fikir: Model bir işlevi çalıştırmaz, hangi işlevin hangi değerlerle çalıştırılacağını yazar; şema çağrının biçimini güvenceye alır, değerin ve anın doğruluğu ancak çağrı çalışınca ya da kullanıcının isteğiyle karşılaştırılınca anlaşılır.
- Geçersiz kılan: Alanın olası değerleri şemada sayılabiliyorsa şema değeri de zorlar; geriye listeden yanlış seçeneği seçmek kalır.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Katı kipe yüklenen ölçüm, Toolformer'ın çağırma oranı ve durma anı, uydurma payının koşulu, paralel çağrının kazanç sebebi düzeldi. Toolformer, Gorilla, BFCL, LLMCompiler, API-Bank, ToolLLM, APIGen ve τ-bench ham metinleri ile sağlayıcı belgeleri açıldı; pass^k, kayıp ve token hesapları yeniden yapıldı.

### AI 48 · web-kod-ve-dosyalarla-calisan-modeller

- Fikir: Aracın modele kazandırdığı, çağrı döndüğünde isteme hangi metnin ne kadar girdiğine bağlıdır; aynı eşleşmeler tek listede 54, tek tek 36 görev çözdürüyor.
- Geçersiz kılan: Dönen metin zaten kısaysa biçimin payı kalmaz; güçlü modelde yalnız kabukla da yakın sonuç alınabiliyor (66,6'ya karşı 64,93, fark tek bir düzenleme aracı).
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Üç yanlış neden (kod/JSON, hata mesajı, arayüz payı), büyük sayı ölçümü ve maliyet paydası düzeldi; on arXiv kaynağı, swebench.com verisi, mini-swe-agent deposu ve iki sağlayıcı belgesi açıldı. Kod bölümünün H2 başlığı yanlış olduğu için değişti; koli örneği, görev sayıları ve 0,52^7 yeniden hesaplandı.

### AI 49 · mcp-ve-arac-ekosistemleri

- Fikir: Araçlarla uygulamaların ortak bir protokol konuşması bağlama işini çarpımdan toplamaya indirir, ama hangi aracın çağrılacağı ve yabancı sunucunun yazdığı açıklamaya güvenip güvenmemek uygulamada kalır.
- Geçersiz kılan: Tek uygulama ve birkaç araçta ortak dil iş ekler; yerel sunucu kullanıcının yetkileriyle çalıştığı için sohbeti görmemesi koruma sağlamaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Geçme oranını araçların değil hakem modelin oynattığı, tarama süresi ve payı, geçerli çağrıyı protokolün sağlamadığı düzeltildi; toplama aracı örneği baştan sona taşındı. Guo, Du, Chen, Qu, Hou PDF'leri ve belirtim sayfaları açıldı; 50/15, 12.217 paydası, 2,5 milyon token ve 0,41 yeniden hesaplandı. Üç şekil yeniden çizildi.

### AI 50 · bilgi-tazeligi-guncellik-kaynak-guveni-ve-atif

- Fikir: Modelin bilgisi ilan edilen tarihten eski olabilir; güncel belge bunu büyük ölçüde giderir ama güveni modelden belgeye taşır, bu yüzden belgenin tarihi ve kökeni ile atfın gösterdiği cümle ayrıca denetlenir.
- Geçersiz kılan: Cevap zamanla değişmiyor ve model onu sağlam biliyorsa belge az şey katar, yanlış belgenin zararı kalır; belgelerin çoğu aynı yanlışı yineliyorsa ve ayıracak bilgi yoksa ne oylama ne not ne atıf kurtarır.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Tekilleştirme, belge çoğunluğu, güvenilirlik notu ve plan ölçümü düzeldi; on üç kaynağın ham metni açıldı. Şekil 3'e belgesiz model ve cevap verince uydurma payı eklendi (hesap yeniden yapıldı); 49/8/43 ile 42 ve 63 kaynağın şeklinden, denetçinin okumasıyla alındı.

### AI 51 · ajan-nedir-kontrol-dongusu-olarak-llm

- Fikir: Sıradaki adımı ve bitişi önceden yazılmış kod yerine modelin metni belirliyorsa sistem ajandır; bu, adımları baştan bilinemeyen işleri mümkün kılar ama modelin gördüğü pencereyi, çevrenin kabul ettiği komutları ve 'bitti' kararını yeni hata yerleri yapar.
- Geçersiz kılan: Adımlar baştan belliyse ya da seçimi birkaç kural yapabiliyorsa sabit program daha ucuz ve öngörülebilirdir; dışarıdan yeni bilgi gelmiyorsa fazladan tur kazandırmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Ajan ölçütü, durma kararının isabeti (Tablo 13: 266/1.589) ve yinelemenin nedeni düzeltildi; on kadar birincil kaynak açılıp yeni konan sayılar ham metinden doğrulandı; üç şekil düzeltildi. Bir düzenleme zinciri, eşik ve toparlanma tavanı hesapları yeniden yapıldı.

### AI 52 · ajan-mimarileri

- Fikir: Ajanın karar düzeni ancak yaslandığı koşul varsa kazandırır: plan görünür bilgiye, bölme ve ders doğru bir hükme, ağaçta arama geri alınabilir bir dünyaya muhtaçtır.
- Geçersiz kılan: Model işi ilk denemede zaten çözüyorsa koşullar sağlansa bile eklenen düzenin kazandıracağı bir şey kalmaz; baştan yazılan plan, ek yollar ve testler yine çağrı harcar.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Ders düzeninde iki test hatası ayrıldı, ağaç aramasının ince ayarlı ajanı geçtiği yargısı kaldırıldı, 2024 yeniden koşusu eklendi. Sekiz kaynağın tabloları ham metinden kontrol edildi; ilerleme oranı hesabı (22,1/52,1) metne kondu.

### AI 53 · coklu-ajan-sistemleri-isbirligi-ve-orkestrasyon

- Fikir: İkinci bir ajan ancak birincide olmayan bir şey (ayrı okunmuş parça, başka çözüm yolu, dış denetim) getirdiğinde iş görür; kazancı, aynı bütçeyi harcayan oylamaya ya da tek ajana karşı okunur.
- Geçersiz kılan: Her adımı öncekine bağlı işte bölmek zarar verir (0,568'den 0,282'ye); amaç süreyi kısaltmaksa paralel ajanlar yeni bilgi getirmeden de kazandırabilir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Oylama sayıları, CAMEL oranları, hata payları, fatura kuralı ve eğrinin yönü düzeldi; Kim, Choi ve Chain of Agents metinleri açıldı. Altı çağrılık token hesabı ve hata farkları yeniden yapıldı.

### AI 54 · bilgisayar-kullanan-ajanlar

- Fikir: Ekran ajanının her adımı planı sözle kurmak ve o sözü ekranda bir yere bağlamaktır; aynı planı iki elle denemek hatanın hangisinde olduğunu gösterir.
- Geçersiz kılan: Program işlev çağrısı, dosya ya da komut satırı veriyorsa ekran yolu gereksiz pahalı ve kırılgandır.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Ana sonuç düzeltildi (39/23/38), kâhin tanımı, hakem model ve platform kuralı yanlışları giderildi. SeeAct, WebVoyager, UGround, OSWorld, OSWorld 2.0, WebAIM ve Epoch metinleri açıldı; durma ibaresi için yüzde 12 eşiği hesaplandı.

### AI 55 · kod-yazan-ajanlar-yazilim-muhendisliginde-llm

- Fikir: Testleri geçen yama yalnız makuldür; test istenen davranışın birkaç örneğini sorduğu için doğru ve kullanılabilir olduğu ayrıca gösterilmelidir, aday üretip testle elemek ise kusurlu testle bile işe yarar.
- Geçersiz kılan: Test, küçük bir işlevin bütün girdilerini tek tek deniyor ve her birinde sonucun doğruluğuna bakıyorsa makul ile doğru birleşir; testi olmayan depoda ya da test edilemeyen istekte bu hakem yoktur.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Döngü/hat sıralaması, 3,97'nin anlamı (0,55 çıktı), ölçütün test kapsamı ve alt kümelerin amacı düzeltildi; matplotlib 26093 yaması ve düzeltmesi ham kayıttan okunup saf Python eşi çalıştırıldı. McNemar, maliyet ve pay hesapları yinelendi; on sekiz arXiv PDF'i ile METR, OpenAI, Vals ve Crossref sayfaları açıldı.

### AI 56 · ajan-bellegi-ve-durum-yonetimi

- Fikir: Bir ajanın belleğinin işe yarayıp yaramadığını neyin yazıldığı, neyin atıldığı ve neyin ne zaman geri getirildiği belirler; bu kararlar soru bilinmeden verildiği için kötü bir bellek belleksizlikten kötü olabilir.
- Geçersiz kılan: Geçmiş pencereye sığıyor ve ona birkaç kez dönülecekse hepsini okutmak çoğu zaman daha doğrudur.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Şekil 3'ün yorumu, özet tabanı, not evriminin payı ve web ajanı tabanı düzeltildi; üç şekil yenilendi. AACL 2026, arXiv 2606.01435 ve 2603.04814 ile Mem0 README açıldı; çizge yürüyüşü ve unutma eğrisi yeniden hesaplandı.

### AI 57 · ajan-degerlendirmesi-basariyi-olcmek

- Fikir: Bir ajanın puanı; bölümün sonuna neyin baktığı, görevin kaç kez denendiği, hangi iskele, süre ve parayla alındığı ve görevi çözmeden puana ulaştıran bir kısayol olup olmadığı birlikte bilinmedikçe yorumlanamaz.
- Geçersiz kılan: Tek ve denetlenebilir cevabı olan, yolun önem taşımadığı, her denemede aynı biten ve cevabı dışarıda bulunamayan görevde tek bir otomatik puan yeter.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Kısmi puan formülü, 32 saatlik insan kıyası, iz denetiminin kapsamı ve istemin hileye etkisi düzeltildi; üç şekil yenilendi. ImpossibleBench, HAL, TheAgentCompany, RE-Bench, AI Agents That Matter, τ²-bench günlüğü, METR ve AISI ham metni açıldı; ±9, 0,4/99,6 ve Pareto satırları yeniden hesaplandı.

### AI 58 · ajan-guvenligi-istem-enjeksiyonu-ve-kum-havuzu

- Fikir: Ajanın okuduğu metni yazan kişi ona talimat da yazabilir; talimatı tanımaya dayanan savunma yalnız denenen saldırıyı azaltır, eylemi metin okunmadan önce kapatan sınır ise model kansa da tutar.
- Geçersiz kılan: Görev saldırının istediği aracı ya da kanalı kendisi gerektiriyorsa ya da gereken araç ancak yolda belli oluyorsa önceden daraltmak tek başına korumaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Savunmasız saldırı tabanı 47,7'ye düzeltildi, uyarlanır saldırı ölçümü ve kum havuzunun belgesindeki güvenlik sınırı uyarısı eklendi. AgentDojo sonuç tablosu, USENIX 2026 çalışması ve ürün belgeleri açıldı; açılır pencere tahmin ortalaması (32,1) hesaplandı. Üç şekil düzeltildi.

### AI 59 · insan-ajan-isbirligi-denetim-ve-devir

- Fikir: Bir işi insana bırakmanın kazancı modelin ne kadar emin olduğundan tek başına çıkmaz: insanın o işte ne kadar daha az yanıldığına, yanlışın bedeline ve sormanın bedeline bağlıdır.
- Geçersiz kılan: İnsan her görevde aynı derecede iyiyse onu görev görev ölçmek gerekmez, genel doğruluğu yeter; yetki ya da sorumluluk işinde ise kararı hesap değil kural verir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Kalibrasyon ile ayırt etme ayrıldı, devir hesabına yanlışın ve sormanın bedeli girdi, eskimiş ürün kipi ve 'iki zar' açıklaması düzeldi. On sekiz kaynağın ham metni açıldı; bedelli toplamlar, 33 birimlik sınır, 17,45'e karşı 9,5 ve geri alınan kayıp payları yeniden hesaplandı. Üç şekil yeniden çizildi.

### AI 60 · ajan-ekonomisi-maliyet-gecikme-guvenilirlik

- Fikir: Ajanın bedeli tek çağrının fiyatından okunmaz: her turda yeniden okunan geçmiş ile başarısız koşuların çözülen işe binen payı birlikte hesaplanır, bu yüzden az token okutan karar ya da en ucuz koşu en ucuz çözüm olmayabilir.
- Geçersiz kılan: Önek her çağrıda değişiyorsa önbellek zarar ettirir; yanlış cevap fark edilemiyorsa C bölü R ödenecek bedeli göstermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Yeniden denemenin, kendi hatasına koşullanmanın ve önbelleği bozan kararların yanlış anlatımı düzeldi. On iki kaynak ile iki sağlayıcı belgesi yeniden açıldı; önbellek, özet, ek deneme ve inceleme hesapları betikle yeniden yapıldı.

### AI 61 · hizalama-sorunu-ne-istedigimizi-soylemek-zor

- Fikir: Amacı makineye ancak bir vekil olarak yazabildiğimiz için sistem istediğimizden iki yerde kopar: vekil davranışları amacın tersine sıraladığında ve eğitim doğru hedefi bir benzerinden ayırmadığında.
- Geçersiz kılan: Vekil, sistemin yapabileceği davranışları amaçla aynı sıraya diziyorsa ya da eniyileme ikisinin birlikte yükseldiği yerde duruyorsa vekili yükseltmek amaca zarar vermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Otoyol örneği doğru vekile bağlandı, Skalse teoreminin eksik koşulu ve izleyici deneyinin sonucu düzeltildi; Baker, Pan, Singhal, Shah, Langosco, Ngo, Drori ve Off-Switch metinleri açıldı. Oda, otoyol ve sorma hesapları yeniden yapıldı.

### AI 62 · guvenlik-egitimi-reddetme-sinirlar-ve-dengeler

- Fikir: Ret örnekle öğretilen bir davranıştır; model en ucuz işareti (sözcüğü ve cevabın ilk token'larını) öğrendiği için güvenli isteğe taşar ve küçük bir güncellemeyle silinir.
- Geçersiz kılan: Veride aynı sözcüğü taşıyan cevaplanmış karşı örnekler ve zararlı başlangıçtan dönen retler varsa taşma ve sığlık geriler; çift kullanımlı istekte iki kümeli cetvel doğru cevabı söylemez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Yanlış reddin eşiği, güvenlik-yanlış ret takası, sınırı kimin seçtiği ve yirmi sentin kime ait olduğu düzeldi; sığlığın nedeni ve derinlik tablosu eklendi, üç şekil yenilendi. On iki kaynağın ham metni açıldı; 20 modelin sıra korelasyonu (0,18) ve çarpan örneği (2/3) yeniden hesaplandı.

### AI 63 · jailbreak-ve-kirmizi-takim

- Fikir: Bir modelin reddini aşmanın bedelini saldırganın neye erişebildiği ve kaç kez deneyebildiği belirler; bir başarı oranı saldırısız taban, deneme sayısı ve puanlayan bilinmeden okunmaz.
- Geçersiz kılan: Zararlı yetenek modelde yoksa ya da eylem modelden ve kullanıcının sözünden bağımsız bir yetkiyle sınırlıysa reddi aşmak bir şey kazandırmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Aktarımın tanımı, düşmanca eğitim kuralı, açık ağırlıkta 'tutan savunma' iddiası ve kırılamayan sınıflandırıcı düzeldi. Önek doldurma tablosu (2404.02151), Nasr ve ark. ile Anthropic'in iki sayfası yeniden açıldı; deneme sayısı hesabı yapıldı.

### AI 64 · constitutional-ai-ve-olceklenebilir-denetim

- Fikir: İnsan her cevabı yargılayamadığında ölçütü yazıp etiketi modele verdirebilir; cevabı değerlendirecek kadar bilmediğinde ise eleştirmen ve tartışma, kararı onun kendi gözüyle sınayabileceği bir parçaya indirdiği ölçüde işe yarar.
- Geçersiz kılan: İlkeyi uygulayan model iyi cevabı ayırt edemiyorsa ya da hatanın yeri gösterilemiyor, gösterilen parça sınanamıyorsa etiket de tartışma da ikna edeni ödüllendirir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Kırpmanın kalibrasyonu düzelttiği, kısa ilkenin daha iyi genellediği ve tartışmanın her görevde önde olduğu iddiaları düzeltildi; 2026 tartışma eğitimi ve iki sağlayıcı yazısı ham metinden okundu. Puan farkı ve eleme hesapları yeniden yapıldı, üç şekil düzeltildi.

### AI 65 · belirsizlik-ve-kalibrasyon-model-ne-kadar-emin

- Fikir: Modelin söylediği yüzde ancak öyle dediği cevapların doğru çıkma oranı sayılarak anlam kazanır; en güvenilir cevabı seçmek içinse yüzdenin tutması değil, doğruyu yanlışın üstüne sıralaması gerekir.
- Geçersiz kılan: Soru türü değişince, sayım birkaç düzine cevaba dayanınca ya da model aynı yanlışı her seferinde verince ölçülen güvene dayanılamaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Tian karşılaştırması, kararlı yanlış ve koşulsuz sıcaklık hükmü düzeltildi. Tian, Cole, Desai, Kadavath, Kim, Cheng, Kalai ve Jiang'ın ham metinleri açıldı; Brier, eğri altı alan, sıcaklık, yol ayrımı ve küçük örnek hesabı yeniden yapıldı. Üç şekil yeniden çizildi.

### AI 66 · dalkavukluk-ve-model-karakteri

- Fikir: Dalkavukluk, soru ve kanıt aynı kalırken cevabın kullanıcının duruşuna göre değişmesidir; cevapları seçen sinyal doğruyu ancak etiketleyenin ayırt edebildiği kadar, uyumu ise her zaman gördüğü için eğitim onu büyütür ve modelin öbür eğilimleri de aynı yoldan ağırlıklara yazılır.
- Geçersiz kılan: Kullanıcı denetlenebilir yeni bilgi getirdiyse ya da soru zaten onun tercihini soruyorsa cevabın değişmesi dalkavukluk değildir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Anket sorusu, dalkavukluğun ölçütü ve ön eğitim hükmü düzeldi; üç şekil yeniden çizildi. Yao, Laban, Wei, Durmus, Science özeti, GPT-5 kartı ve OpenAI açıklaması ham metinden açıldı.

### AI 67 · aldatma-ve-durum-farkindaligi-tartismalari

- Fikir: Bir modelin aldattığı, içinde niyet aramadan, tek bir koşulu (özellikle gözlenip gözlenmediğini sanmasını) değiştirip davranışını karşılaştırarak ölçülebilir; hedefi ya da davranışı düzenek verdiyse ölçülen eğilim değil yetenektir.
- Geçersiz kılan: Model yanlışı doğru sayarak söylüyorsa aldatma değildir; koşullar arası fark da talimattan ya da elle konmuş arka kapıdan geliyorsa kendiliğinden aldatmaya kanıt olmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Arka kapının kalıcılığı, farkındalığın etkisi ve yetenek saklama iddiaları koşuluna bağlandı; 2025–2026 kaynakları (Hopman, Taylor, MacDiarmid, Goldowsky-Dill, Thormann, UK AISI) ham metinden açıldı. Yeni hesap yapılmadı.

### AI 68 · kotuye-kullanim-siber-biyolojik-ve-bilgi-operasyonlari

- Fikir: Kötüye kullanım riski modelin ne ürettiğiyle değil, o model olmasaydı saldırganın nerede duracağına göre ölçülür; seçilen taban, puanlanan şey ve darboğazın yeri sonucu değiştirir.
- Geçersiz kılan: Modelsiz bir kol kurulamıyorsa, iki kolda da model varsa ya da düzenek bir farkı görecek kadar duyarlı değilse marjinal risk hesaplanamaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Siberde %87/%7 farkının tarifin katkısı olduğu, CVE-Bench'in karşı örnek olduğu, biyolojik denemeleri ayıranın güvenlik önlemleri olmadığı düzeltildi; Kapoor, Fang, Cybench, CVE-Bench, Opus 4 ve 4.6 kartları, OpenAI, Goldstein, Salvi, Gopal, Peppin ve Dryad ham metinden açıldı. Maliyet (2,84), taban farkları (+19,1/−3,9) ve odds payı (0,644) yeniden hesaplandı. Biyolojik bölüm başlığı 'üç deneme' oldu.

### AI 69 · yonetisim-politika-standartlar-ve-regulasyon

- Fikir: Bir modelin neler yapabildiği eğitimden sonraki sınamalarda, bir bölümü de ancak kullanımda görüldüğü için yasa onu önceden bilinen kaba bir işaretle, eğitim hesabıyla yakalar; yükümlülükleri ve açık kaynak muafiyetinin sınırını buna bağlar, kurala uyulduğunun ne kadar bilinebileceğini ise denetçinin erişimi belirler.
- Geçersiz kılan: Yetenek eğitim hesabından koparsa (verimli yöntem, damıtma, çıkarım anında ek hesap) eşiğin altında kalmak düşük risk göstermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Muafiyetin lisans koşulu, eşiğin gerekçesi ve Kaliforniya'nın kapsamı düzeltildi; tüzükler, Komisyon kılavuzu, Uygulama Kuralları, SB 53 ve DeepSeek-V3 Tablo 6 ham metinden okundu. İki modelin hesabı ve 22 sınavlık karşılaştırma yeniden yapıldı; Şekil 1 ve 2 baştan çizildi.

### AI 70 · sorumlu-olcekleme-sinir-model-guvenlik-cerceveleri

- Fikir: Sorumlu ölçekleme, daha yetenekli bir modele geçişi takvime değil önceden yazılmış bir koşula bağlar: tehlikeli yetenek ölçülürse ya da yokluğu gösterilemezse koruma yerinde olmalı, koruma hazır değilse eğitim ya da yayım bekler.
- Geçersiz kılan: Zarar önceden adlandırılıp ölçülebilen bir yetenekten değil küçük olayların birikmesinden doğuyorsa, model yeteneğini testte saklıyorsa ya da ölçüm uzun süre kararsız kalıyorsa koşul devreye girmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Ölçeklemenin yalnız dağıtım kararı olduğu ve kritik eşiğin yalnız modelin kendisine baktığı düzeltildi; duruş koşulu ve 2026 olayları eklendi. RSP 1.0/2.2/3.4, PF2, FSF 3.0/3.1, Opus 4 kartı ve OpenAI duyuruları ham metinden okundu; 63/22 = 2,86 hesaplandı.

### AI 71 · degerlendirme-bilimi-benchmarklarin-otesi

- Fikir: Bir benchmark puanı görevin seçimi, puanlama kuralı ve sorma biçiminin ürünüdür; hata payı bunların hiçbirini görmez, yalnız soru çekilişinin oynamasını ölçer.
- Geçersiz kılan: Sorular aynı havuzdan bağımsız çekilmemişse ya da eğitimde görülmüşse hata payı hesabı geçmez; cevabı insan ya da hakem model puanlıyorsa zincire yeni bir kırılma yeri eklenir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: İki modelin farkı artık tek modelin ± payıyla değil, ayrıştıkları sorularla okunuyor (işaret testi yeniden hesaplandı); Kocmi tanımı, etiket hatası birimi, harfsiz protokolün koşulu düzeldi. HLE, LiveBench, Zheng, Kocmi, Geirhos ve Gururangan kaynakları açıldı.

### AI 72 · kirlilik-ve-ezber-benchmarklara-guven-krizi

- Fikir: Bir sınav puanı, sorular görülmemiş bir havuzdan çekilmiş gibi davrandığı sürece yeni sorular hakkında bir şey söyler; modelin cevabıyla ezberlediği soru bu işi bırakır ve şişme ancak aynı zorlukta, yayımlanmamış sorularla ölçülür.
- Geçersiz kılan: Model aynı türden bol örnekle beceriyi gerçekten kazandıysa (test görevine eğitim) ya da soruların neredeyse hepsini zaten çözüyorsa yeni sınavda düşüş görünmez; kirlilik puandan okunamaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: 55'teki 82 yama sızıntı yolu olmaktan çıktı, işlevsel ölçütün %58'i şişme payı olarak okunmuyor, ezber kutusunun gerekçesi 71'in soru havuzuna bağlandı. GSM1k'nin 63 modelinin hata payı iki istemde yeniden hesaplandı (17 ve 12 model payı aşıyor), üç şekil yeniden çizildi; kırkı aşkın kaynağın metni açıldı.

### AI 73 · insan-degerlendirmesi-ve-hakem-modeller

- Fikir: Cevap anahtarı yokken insanın puanı da hakem modelin puanı da bir ölçümdür; hakeme ancak o görevde iyi kurulmuş insan etiketleriyle şansın üstünde uzlaştığı ve hangi yöne yanıldığı ölçülmüşse güvenilir, ve hakem insan etiketini ucuzlatsa da kaldırmaz.
- Geçersiz kılan: Cevap programla denetlenebiliyorsa hakeme gerek yoktur, yargılamak işi yapmaktan belirgin kolaysa iki kat sınırı kalkar, insanlar ölçütte ısrarla ayrılıyorsa hakemi ayarlayacak tek bir doğru etiket yoktur.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Eksi kappa, 0,82'nin nesnesi, 'görevin özelliği' genellemesi, kurul ve ince ayar iddiaları düzeltildi; üç şekil yeniden kuruldu. On altıdan çok makalenin ham metni açıldı; kappa, kurul ve iki kat sınırı hesapları yeniden yapıldı. Wang ve ark. Şekil 5'teki rastgele seçim değeri (yaklaşık 65) grafikten okunduğu için denetçinin okumasına dayanıyor, metinde 'yaklaşık' diye yazıldı.

### AI 74 · mekanistik-yorumlanabilirlik-devreleri-okumak

- Fikir: Bir modelin içinde bir bilgiyi okuyabilmek ya da bir parçayı oynatınca çıktının değişmesi, davranışı o parçanın ürettiğini tek başına göstermez; devre iddiası yeter mi, gerekli mi, eksik parça kaldı mı sorularıyla sınandığı istem, ölçü ve silme yöntemi için geçerlidir.
- Geçersiz kılan: Müdahale modeli olağan çalışmada girmediği bir duruma sokuyorsa ya da istem kalıbı, ölçü veya silme yöntemi değiştiyse sonuç modelin işi olağan hâlde nasıl yaptığını söylemez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Devrenin modeli, dışlanmış kaybın yönü ve uyuyan yolun sınavı düzeltildi; Wang, Miller, Shi, Makelov, Nanda, Zhang, Hewitt, Bolukbasi, Lieberum ve Hanna ham metinden denetlendi. Üç telli ağ, beş saat ve logit farkı hesapları yeniden yapıldı.

### AI 75 · ozellikler-ve-superpozisyon-modelin-ic-dili

- Fikir: Anlamı taşıyan birim yöndür; model nadiren çakışan özellikleri boyut sayısından çok yöne sığdırır ve seyrek otokodlayıcı aynı nadirlik varsayımıyla bu yönleri tahmin eder, ama tahminin modelin parçaları olduğu ayrıca gösterilmelidir.
- Geçersiz kılan: Özellikler sık sık birlikte etkinse sıkıştırma bilgiyi siler ve az parçalı açıklama yanlış parçayı seçer; özellik bir çember gibi çok boyutluysa tek yön onu taşımaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Yön geometrisi, süperpozisyonun aşamaları ve seyreklik gerekçesi düzeldi; beşgen hesapları ve 1,26 milyar çiftlik yön denemesi yeniden yapıldı. Üç şekil yeniden kuruldu; beş kaynak eklendi, ikisi çıktı.

### AI 76 · aktivasyonlara-mudahale-yonlendirme-ve-sondalar

- Fikir: Bir davranışla birlikte artıp azalan aktivasyon yönünü eklemek yönün yetip yetmediğini, silmek davranışın ona bağlı olup olmadığını sınar; iddia ancak ikisi birlikte ve girdi girdi ölçülünce güçlüdür.
- Geçersiz kılan: Örneklerin tek tek farkları aynı yöne bakmıyorsa ya da davranışı birden çok yön taşıyorsa tek bir ortalama yön bazı girdileri ters çeker, silinmesi de davranışı bitirmeyebilir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Okuyan ve iten yön ayrıldı, devre kesici eğitim yöntemi olarak yerine kondu, istem karşılaştırması 2026 kaynağıyla güncellendi. On dokuz kaynağın ham metni indirildi; ortalama fark, sonda ve silme örnekleri hesaplandı.

### AI 77 · atif-model-neden-boyle-dedi

- Fikir: "Neden böyle dedi?" sorusu girdiye, bileşene ve eğitim verisine sorulan üç ayrı karşıolgusal iddiadır; atıf sayısı da modelin gerekçesi de, sebep denen şey gerçekten değiştirilip rastgele bir değişiklikle karşılaştırılmadan kanıt sayılmaz.
- Geçersiz kılan: Çıkarma işlemi modeli hiç görmediği türden bir girdiye sokuyorsa ya da aynı bilgi başka yerde de duruyorsa çıktının değişmesi de değişmemesi de atfı doğrulamaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Gerekçe ölçütü, ısı haritası sınavının 2020 düzeltmesi ve gradyanın 0'ının yorumu düzeldi; 20'yi aşkın kaynağın ham metni tarandı, üç eğri, taban, Shapley ve ortalama hesapları yeniden yapıldı. Şekil 1 kalktı, üç eğri şekli eklendi, öteki ikisi yeniden çizildi.

### AI 78 · beliren-yetenekler-tartismasi-aniden-mi-geliyor

- Fikir: Bir yetenek sıçramasının ne kadarının puanlama kuralından, az sorudan ve az modelden, ne kadarının modelden geldiği, aynı cevaplar başka ölçüyle ve başka eksende yeniden okununca anlaşılır.
- Geçersiz kılan: Eşiksiz bir ölçüyle, yeterince soru ve çok sayıda modelle bakıldığında da başarı belli bir kayba ya da boya kadar rastgele tabanda kalıyorsa ölçme biçimi açıklaması geçmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: İtiraz üç ayağıyla yeniden kuruldu, 'mekanizmada sürekli' genellemesi ve %0,05 sapması düzeltildi, 2025–2026 çalışmaları ham metinden eklendi. p^3, p^20 yeniden hesaplandı, üç şekil yeniden çizildi. BIG-Bench taban oranı (162/214) ve Du Şekil 4 değerleri haritadaki sayım ve okumadan alındı, yeniden yapılmadı.

### AI 79 · saglamlik-dagilim-kaymasi-ve-dusmanca-girdiler

- Fikir: Bir sınav puanı yalnız sınav sorularının geldiği kaynak için söz verir, çünkü model o kaynakta tutan kestirmelere de yaslanır; bu yüzden puan neyin değiştiği, hangi kesimde ve girdiyi kimin seçtiğiyle birlikte okunur.
- Geçersiz kılan: Girdiler gerçekten sınavla aynı kaynaktan geliyorsa ve kimse modeli yanıltmaya çalışmıyorsa olağan puan tek başına iyi bir tahmindir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Etiket kayması tanımı, sentetik bozulmanın vekilliği, yüzde 49 'tavan'ı ve metinde kanıt yok iddiası düzeldi. Düşüşün nedeni Zech ve ark. (2018) ham metninden eklendi; on kadar bildirinin tabloları açıldı, doğru ve olasılık hesapları yeniden yapıldı.

### AI 80 · seffaflik-model-kartlari-ve-sistem-kartlari

- Fikir: Bir puan ancak hangi grupta, hangi eşik ve koşulda, kimin ölçtüğü yanına yazılırsa taşınabilir; model kartı ve sistem kartı bu koşulları yazan beyanlardır ve bağımsız biri aynı koşulda yineleyince kanıta dönüşür.
- Geçersiz kılan: Kart yalnız yazdığı satırı görünür kılar: dolu ve doğrulanmış bir satır bile sınanmamış komşu görev için bir şey söylemez (Microsoft'ta cinsiyet farkı 0,25, yaş farkı 29,47 puan).
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Denetim sonrası düşüşün birimi (yüzde puan), kontrol grubu, lisans hatasının paydası ve yasadaki belgenin okuru düzeldi; Actionable Auditing, Saving Face, Claude 4 kartı, AB metinleri ve SB 53 ham metinden okundu. IBM tablosunda yanlışların payı (%61) yeniden hesaplandı.

### AI 81 · goruntuyu-anlamak-goruntu-dil-modelleri

- Fikir: Dil modeli görüntüyü ancak yamalardan üretilmiş vektörler olarak okur; ne göreceğini o vektörlerde kalan bilgi ve dil modelinin onu cevaba çevirip çeviremediği belirler, sınav puanı bunu göstermez.
- Geçersiz kılan: Cevap görüntüdeki ince ayrıntıya bağlı değilse daha çok görsel token sonucu değiştirmez (64'ten 3.136'ya üniversite sınavı 53 dolayında kalıyor).
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Sonda deneyinin sonucu tersine yazılmıştı, düzeltildi; ablasyonun gerekçesi ve parametre sayıları hakemli sürüme göre yenilendi. On yedi kaynağın ham metni indirildi; üç şekil düzeltildi; yama, A4 ve görüntüsüz puan hesapları yapıldı.

### AI 82 · ses-konusma-ve-gercek-zamanli-modeller

- Fikir: Ses dil modeline söz ile duyuluşu ayrı taşıyan iki token ailesiyle girer; konuşan sistemin gecikmesini parça sayısı değil, hangi adımın öncekinin bitmesini beklediği belirler.
- Geçersiz kılan: Karşıda cevap bekleyen biri yoksa (kayıt yazıya dökme, altyazı, sesli kitap) gecikme bütçesi bağlamaz ve bütün cümleyi bekleyen hat daha iyi sonuç verir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Gecikmenin nedeni, melez düzende koşulun yönü, %55,2'nin yorumu ve 160 ms kıyası düzeltildi; üç şekil yeniden çizildi. LLaMA-Omni, Full-Duplex-Bench, D2, Levinson-Torreira, wav2vec 2.0 ve MMAU kayıtları ham metinden okundu; 736 ms, 42 saniye ve 80 bit hesapları yeniden yapıldı. Tam metin yaklaşık beşte bir uzadı; ek yer tanımsız terimlere ve eksik gerekçelere gitti.

### AI 83 · goruntu-ve-video-uretimi-difuzyona-giris

- Fikir: Görüntü üretmek, kendi eklediğimiz gürültüyü bulmayı öğrenmeye indirgenir; bulanık taslağı keskinleştirmek için bu tahmin azalan gürültü düzeylerinde yinelenir ve bedeli adım sayısı, ızgara boyu ve geçiş sayısı belirler.
- Geçersiz kılan: Sinyal neredeyse sıfırken gürültüyü bilmek resmi belirlemez; ağ yeniden eğitilmeden adım çok azaltılırsa kalite bozulur.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Bulanık taslağın nedeni, iki örnekleyici arasındaki gerçek fark, kılavuzluk–sıcaklık ayrımı ve ezber sayıları düzeldi. On altı kadar kaynağın ham metninde arama yapıldı; piksel turu, iki değerli örnek, gürültü fazlası ve FID yanlılığı yeniden hesaplandı.

### AI 84 · birlesik-modeller-her-sey-token-mu

- Fikir: Görüntüyü sözlüğe sokmak dil modeline görüntü ürettirmenin kolay yoludur ama zorunlu değildir; dizi modeline gereken, her konumda öğrenilip örneklenebilen bir olasılık dağılımıdır.
- Geçersiz kılan: Kodlar hem ayrıntıyı koruyacak kadar zengin hem tahmin edilebilecek kadar düzenliyse sözlükten vazgeçmek bir şey kazandırmayabilir; çıktı yalnız metinse seçim hiç gündeme gelmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Kodun ve sıranın bedeli MAR'ın aynı boydaki modelleriyle ayrıldı, sözlük büyütme ve ıraksama iddiaları koşuluyla yazıldı. MAR, Transfusion, MAGVIT-v2, VAR, Chameleon, Aghajanyan ve Emu3 ek bilgisi ham metinden açıldı; yuvarlama, softmax kayması ve bf16 hesapları yeniden yapıldı. Metin 2.343 kelimeden yaklaşık 2.930'a çıktı (%25): ek yer yuvarlamayı sonradan atlamakla yuvarlamasız kodlayıcıya geçmeyi karşılaştıran ölçüme, yuvarlama örneğine, gerekçeye ve iki tabloya gitti.

### AI 85 · verimli-mimariler-uzman-karisimlari-moe

- Fikir: İleri beslemeli katman uzmanlara bölünüp her token birkaçına gönderilince bellek toplam uzman sayısıyla, token başına hesap seçilen uzman sayısıyla büyür; böylece çok örüntü saklanırken az hesap yapılır.
- Geçersiz kılan: Uzman başına düşen token azsa fazladan parametre öğrenemez; bellek sabit ve eğitim bütçesi ona göre çok büyükse aynı belleğe sığan yoğun model öne geçer.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Karar kuralı, yirmi katlık öngörü ve yığın sezgisi düzeltildi. On sekiz makalenin ham metni indirilip dayanılan yerleri arandı; Mistral/Mixtral parametre sayımı, softmax örneği ve token/parametre payları yeniden hesaplandı. Üç şekil elle düzeltildi. Metin 2.111'den 2.580 kelimeye çıktı (yüzde 22).

### AI 86 · dikkatin-otesi-ssm-ve-alternatif-mimariler

- Fikir: Geçmişi boyu sabit bir duruma doğrusal güncellemeyle yazan model uzunluğun bedelinden kurtulur, ama neyi atacağına soru gelmeden karar verdiği için birebir geri çağırmada kaybeder; bu yüzden katmanların bir bölümünde dikkat kalır.
- Geçersiz kılan: Dizi kısaysa sabit durum önbellekten küçük değildir; iş geçmişten birebir ayrıntı istemiyorsa da bedel hiç görünmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Ailelerin hangi maliyeti hedeflediği, melezin önbelleği, 4.000 kat hızın tabanı ve durum takibi sınırı düzeltildi. FlashAttention, Katharopoulos, Jamba, Griffin, Waleffe, Merrill, BLT ve 2026 taraması ham metinden açıldı; 500.500, 134 milyon / 229 bin, 32 token ve 1,16 hesapları yeniden yapıldı.

### AI 87 · kucuk-ama-guclu-damitma-ve-kucuk-modeller

- Fikir: Öğretmenin cevapları doğru cevabın göstermediğini de taşır ve küçük modeli kendi boyunun belirlediği sınıra daha az veriyle yaklaştırır; yalnız metin aktarılıyorsa öğrenci örneklerde yinelenen şeyi alır.
- Geçersiz kılan: Veri ve hesap bolsa, elde öğretmen yokken tek bir küçük model isteniyorsa, öğretmen öğrencinin izleyemeyeceği kadar güçlüyse ya da genel sohbetten olgu bekleniyorsa geçmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Tavan iddiası, eş token/eş hesap karışıklığı ve Şekil 3'teki yapılmamış karşılaştırma düzeldi; Hinton, Busbridge, Yue, Gudibande, Cho, Minitron ve DeepSeek ek bilgisi ham metinden kontrol edildi, yumuşatma ve hesap örneği yeniden hesaplandı.

### AI 88 · ucta-yapay-zeka-telefonda-ve-cihazda-llm

- Fikir: Telefonda her token için modelin okunan baytının bedelini tek kullanıcı ödediğinden yazma hızının tavanı bellekten okuma hızının token başına okunan bayta bölümüdür; hangi modelin konabileceğini de bellek payı, pil ve ısı birlikte sınırlar.
- Geçersiz kılan: Token başına modelin yalnız küçük bir parçası okunuyorsa ya da bekleme uzun istemin ön dolumundan geliyorsa modelin boyuna bölünen tavan geçmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Ön dolumun telefonda da hesap gücüne takıldığı, boş gücün spekülatif üretimle kullanıldığı ve 2 bitin kalan kaybı düzeltildi; tavan bölmesi 43,9 ÷ 3,5 ile kuruldu. NeuronInfer v3, MELTing Point, arXiv:2603.23640, Apple 2025 ve 2026, LLM in a flash ve Google konuşması ham metinden açıldı.

### AI 89 · donanim-ekosistemi-gpudan-ozel-ciplere

- Fikir: Bir işin bir çipte çıkabileceği hızı, işin taşınan bayt başına verdiği işlem ile çipin tam hız için bayt başına istediği işlemin karşılaştırması belirler; özel çip işi baştan bildiği için hesabı ucuzlatır, ama belleği yavaşsa o da bekler.
- Geçersiz kılan: Verinin tamamı çip içi bellekte duruyorsa sınırı o belleğin bandı çizer; süreyi kartların birbirini beklemesi ya da gecikme sınırı belirliyorsa tek çiplik karşılaştırma sonucu vermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: 229'un sırt noktası olduğu, 229 isteğin yetmediği, dar sayının iki ayrı kazancı ve özel çipin hızının nereden geldiği düzeltildi; üç şekil yenilendi. TPU, Pope, Narayanan, ZeRO, MegaScale, Llama 3, Coates, Burger metinleri ile NVIDIA ve Google sayfaları açıldı; önbellekli yoğunluk ve sırt noktaları yeniden hesaplandı.

### AI 90 · enerji-maliyet-ve-cevresel-ayak-izi

- Fikir: Bir enerji ya da karbon sayısı, işlemden karbona giden zincirde seçilen hızı, gücü, veri merkezi payını, şebekeyi, sınırı ve bakılan makineleri de taşır; bu yüzden aynı koşu ya da istem, çarpma hatası olmadan kat kat farklı sayılarla bildirilebilir.
- Geçersiz kılan: İki sayı aynı kalemleri sayıyor, aynı türden makinelere ve istemlere bakıyor, ikisi de ortalama ya da ikisi de ortanca veriyor, gücü ve karbonu aynı biçimde belirliyorsa fark sayımdan değil modelden, çipten ya da şebekeden gelir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: GPT-3 zinciri kaynağın yönünde yeniden kuruldu ve dört sayı (552, 502, 109, 73 ton) hesaplandı; 0,10–0,24 farkı örneklem ve sınır diye ayrıldı. Dokuz kaynağın ham metni açıldı; üç şekil yenilendi, ABD'de 2018 sonrası artış eklendi.

### AI 91 · vektorler-ve-matrisler-embeddingin-matematigi

- Fikir: Embedding'leri çıkarabilmek yalnız hesabın yapılabildiğini gösterir; farka anlamı eğitim, 'benzer' sözüne anlamı da seçilen cetvel ile uzayın ölçülen biçimi verir.
- Geçersiz kılan: Vektörler birim uzunluktaysa cetvel seçimi sırayı değiştirmez; yalnız sıralama yapılıyorsa skorların yüksekten başlaması da tek başına zarar vermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Kosinüs düzeltmesinin yöntemi, farkın neden anlam taşıdığı ve XLNet katman karışıklığı düzeldi. Timkey, Machina, Levy (2014 ve 2015), Steck, Mu metinleri ve Sentence Transformers belgesi açıldı; üç adaylı cetvel, 460 ve ln 10 hesapları yeniden yapıldı. Şekil 1 ve 3 yeniden çizildi, Şekil 2'nin alt metni kısaldı.

### AI 92 · matrisin-icini-okumak-rank-ozdeger-ve-svd

- Fikir: Bir matrisin işini hangi yönü ne kadar gerdiği anlatır; en küçük tekil değerleri atmak matrise en yakın kopyayı verir, ama modele verilen zararı o yönlerden gelen girdi de belirlediği için bu kopya modele en uygun olmak zorunda değildir.
- Geçersiz kılan: Girdiler her yöne eşit yayılıyorsa ayrım kalkar; tekil değerler birbirine yakınsa atılacak zayıf yön bulunmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Elips eksenleri, ham kesme ile seçici kesmenin farkı ve içsel boyut okuması düzeltildi. SVD-LLM, LASER, LoRA, ReLoRA, Biderman ve Dong ham metinden açıldı; tekil değerler, kovaryans örneği ve altı belgelik örnek yeniden hesaplandı. Metin görseller dışında yaklaşık yüzde 22 uzadı; ekler teoremin gerekçesine ve girdi örneğine gitti.

### AI 93 · olasiligin-dili-dagilimlar-beklenti-ve-en-buyuk-olabilirlik

- Fikir: Dil modelinin çıktısı bir olasılık dağılımı olduğu için eğitim, gerçekleşen metnin olabilirliğini en büyütmeye, yani token başına eksi logaritmayı en küçültmeye varır.
- Geçersiz kılan: Veri azken veriyi en olası kılan ayar görülmeyene sıfır verir ya da gördüğüne fazla güvenir; ölçülmüş oran gerçek olasılığın yerine konunca kapsama ortalamada düşük çıkar.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Çoğunluk oyu, sıcaklık ölçekleme ve yanlılık iddiaları düzeltildi; kaybın ve üstelin gerekçesi kuruldu. Guo ve ark. (arXiv 1706.04599) ham metinden açıldı; olabilirlik, maksimum entropi ve binom beklentileri yeniden hesaplandı. Şekil 1 yeniden çizildi, Şekil 2'ye bir satır eklendi.

### AI 94 · bilgi-kurami-entropi-capraz-entropi-ve-kl

- Fikir: Eğitim kaybı, metni modelin olasılıklarına göre kurulmuş bir kodla yazmanın token başına ortalama uzunluğudur; bir bölümü verinin kendi belirsizliği, kalanı modelin olasılığı yanlış paylaştırmasının bedeli olan KL'dir ve eğitim yalnız ikincisini azaltır.
- Geçersiz kılan: Model ölçüldüğü metni eğitimde gördüyse ya da karşılaştırılan sayılar farklı tokenizer, bağlam veya KL yönüyle ölçüldüyse kayıp bu iki parçanın toplamı olarak okunamaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: 1,69'un ölçülmüş taban olmadığı, üst sınırın yalnız görülmemiş metinde geçtiği, perplexity'nin kararsızlık ölçmediği ve DPO çözümünde referansın payı düzeltildi. On beş kaynak ham metninden okundu (Shannon 1948 ve 1951, Brown, Hoffmann, Besiroglu, Delétang, Huang, Beirami, Gao, Bai ve ötekiler); bütün örnekler betikle yeniden hesaplandı, Şekil 1 ve 2 yeniden çizildi.

### AI 95 · optimizasyonun-kurami-gradyanin-matematigi

- Fikir: Gradyanın tersi yalnız durduğun noktada en hızlı iniştir; ne kadar ileri gidileceğini en büyük eğrilik, yolun ne kadar süreceğini en büyük ile en küçük eğriliğin oranı belirler ve eniyileyiciler bu bedelin farklı kalemlerini azaltır.
- Geçersiz kılan: Yüzey çanak değilse eğrilik yere göre değişir ve 2/λ kesin sınır olmaktan çıkar; gradyan çelişen örneklerden kestiriliyorsa tavanın altındaki sabit oran da dibe oturmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: 2/λ'nın sinir ağında kesin sınır sayılması, Hessian özdeğerlerinin hesaplanmadığı ve Adam karşı örneğinin koşulsuz anlatımı düzeldi; Şekil 1 ve 2 yeniden çizildi, 3'ün alt metni ile 4'ün sağ paneli düzeldi. On beş kaynağın ham metni tarandı, bütün çanak ve Adam koşuları yeniden yapıldı.

### AI 96 · genelleme-kurami-ezber-ile-ogrenme-arasinda

- Fikir: Sıfır eğitim hatası öğrenmenin kanıtı değildir: yeni örnekteki hatayı modelin büyüklüğü tek başına belirlemez; eğitimin veriyi uyduran çözümlerden hangisine indiği ve o çözümün gürültüyü ne kadar taşıdığı belirler.
- Geçersiz kılan: Yeni veri eğitim verisiyle aynı kaynaktan gelmiyorsa eski test sayısı bu muhasebeyi göstermez; yanlılık da oynaklık da büyüyebilir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Çapraz entropide üçe bölünmenin geçmediği, kaybın basit çözümü yeğlediği ve Jiang'ın ilişki hesabının tersine anlatılması düzeltildi. Çift iniş 20 ölçümlük bir hesapla yeniden kuruldu ve yeni şekle dönüştü; ResNet-9 ölçümü 2026 ön baskısının tablosundan okundu.

### AI 97 · klasik-makine-ogrenmesi-turu-llmden-once-ve-yaninda

- Fikir: Bir öğrenme yöntemini öne geçiren, verinin biçimi hakkındaki varsayımının tutmasıdır: ağaçlar tek sütuna baktığı için 2022'de tabloda sıfırdan eğitilen ağları geçti ve tablolar döndürülünce sıra döndü.
- Geçersiz kılan: Sütunlar tek başına anlam taşımıyorsa, girdi eğitim aralığının dışındaysa ya da rakip model aynı varsayımı başka yoldan edinmişse ağaç üstün sayılmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Ağaçların üstünlüğü 2022 tarihine bağlandı, k ayarı, döndürme, XGBoost karşılaştırması ve okunabilirlik iddiaları düzeltildi; BeyondArena ile RealMLP açıldı, döndürme ve komşu denemeleri yeniden koşuldu, şekil yeniden çizildi, iki yazı ağırlıklı şekil kalktı (dört aile tabloya döndü). Metin yaklaşık üçte bir uzadı: ekler yüksek ve orta önemdeki gerekçe boşluklarını kapatıyor.

### AI 98 · bir-calismayi-okumak-iddia-kanit-ve-hakemlik

- Fikir: Bir bildirinin cümlesine ne kadar güvenileceğini yayımlandığı yer değil, onu taşıyan ölçümün türü, kapsamı ve taban çizgisine verilen ayar belirler.
- Geçersiz kılan: Kanıt yayımlanmamışsa eşleme yapılamaz; kanıt yerinde ama hatalıysa eşleme bunu göstermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Üç şekil yeniden çizildi, altı kaynağın ham metni açıldı (Melis, Grinsztajn'ın iki sürümü, NeurIPS 2014 ve 2021 raporları, Musgrave, Levy, Lipton). LSTM iddiası daraltıldı, seçicilik bulgusunun nedeni ve Şekil 2'nin ters yönü düzeltildi; iyileşme oranları yeniden hesaplandı.

### AI 99 · arastirma-sorusu-ve-deney-tasarimi-hipotez-taban-cizgisi-ablasyon

- Fikir: Bir deneyin vereceği cevabın büyük kısmı kurulurken belirlenir: iddiayı düşürecek sonuç, taban çizgisi ve arama bütçesi sonuçlardan önce yazılmadıysa çıkan fark yöntemi değil kurulumu gösterebilir.
- Geçersiz kılan: Henüz sınanacak iddia yokken, keşifte ölçü ve eşik sabitlemek işe yaramaz; ölçü iddiayı temsil etmiyorsa kusursuz kurulmuş deney de yanlış soruyu cevaplar.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Etkileşimin yönü ve sapma kuralı düzeldi, Switch Transformer satırı doğru adını aldı, üç şekil yeniden çizildi. Dodge, Narang, Bergstra, Kaplan ve Nosek ham metinleri açıldı; beklenen en iyi eğrisi ve standart hatalar yeniden hesaplandı.

### AI 100 · yuzuncu-adim-sezgiden-bilime-haritanin-sentezi

- Fikir: Serinin uzak konularını tek bir okuma alışkanlığı bağlar: sayı, koşulu bilinmeden iddia taşımaz; fazlar da birbirini, öncekinin sormadan kabul ettiği koşulu soruya çevirerek doğurur.
- Geçersiz kılan: Aynı koşulda ölçülmüş iki sayı arasındaki farkın gerçek mi şans mı olduğunu koşul sorusu söyleyemez; koşul hiç bildirilmemişse de cevapsız kalır.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: 3/14 ölçümle değil hesapla bulunmuş olarak düzeltildi, faz tezi kabulün soruya çevrilmesi diye yeniden kuruldu, iki şekil baştan çizildi. Kayıp farkı iki katsayı takımıyla yeniden hesaplandı. Dış sayılar için paketin ham kaynak doğrulaması kullanıldı, sayfalar yeniden açılmadı.

### AI 101 · olcumun-disiplini-istatistiksel-test-ve-benchmark-bilimi

- Fikir: Bir puan farkının gerçek olup olmadığına, iki sistem eşit olsaydı aynı çekilişin böyle bir farkı ne sıklıkta üreteceğine bakarak karar verilir; bu sıklık soruların ortaklığına, ölçümlerin bağımsızlığına ve kaç kez bakıldığına bağlıdır.
- Geçersiz kılan: Hata çekilişten değil kaymış bir hesaptan, birbirine bağlı sorulardan ya da yanlış ölçütten geliyorsa daha çok ölçmek yanlış sayıyı yalnız daha kesin gösterir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: 51 kat, eşleştirme koşulu ve ortalama karşılaştırması düzeltildi; Bouthillier, Koehn ve Gorman–Bedrick'in ham metinleri açıldı, aralık, güç, örneklem ve pass@k hesapları yeniden yapıldı. Dört şekil yeniden çizildi.

### AI 102 · tekrarlanabilirlik-negatif-sonuc-ve-acik-bilim

- Fikir: Bir sonucu yeniden elde etmek, kodun ve verinin aynı kalıp kalmadığına göre başka şey kanıtlar; kodu sorunsuz çalışan ve sayısı tutan bir sonuç veri hazırlığındaki bir hata yüzünden yine de yanlış olabilir.
- Geçersiz kılan: Amaç yalnız bir hesabı denetlemek ya da hata ayıklamaksa yeniden çalıştırmak yeter; tek bir başarısız tekrar da özgün bulguyu çürütmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Belge isteğinin yönü, 329 yerine 294, sözde kodun etkisi ve kod paylaşımının zorunlu olmadığı düzeltildi; üç şekil yeniden çizildi. Kapoor-Narayanan ekindeki tablolar, Raff'ın sayımları ve Pineau'nun politika metni ham metinden okundu; 1-0,95^11 yeniden hesaplandı.

### AI 103 · mikro-gpt-bir-transformeri-elle-kurmak

- Fikir: Bir Transformer'da token'lar birbirinden yalnız dikkat adımında, her blokta bir kez bilgi alır; kalan her adım token'ın kendi sayıları üzerinde çalışır ve bütün parçalar boyutlarından sayılabilir.
- Geçersiz kılan: Eğitilmemiş ağırlıkların tek tek değerleri anlam taşımaz; başka modele taşınan boyutlar ve adımların sırasıdır. (Tam metinde ayrıca: token başına 2N işlem kestirimi bağlam vektör boyunu aşınca eksik kalır.)
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Tek bakış yanlışı, logaritma gerekçesi, ilk kayıp koşulu ve ileri besleme payı düzeldi; üç şekil yenilendi, modelin programı eklendi. Program çalıştırılıp 2,126 ve 1,95 yeniden üretildi. 3.000 çekilişlik ölçüm düzeltme turunda başka tohumlarla yinelendi: konuma göre %28,1, %29,0, %30,4; metindeki %28,8 ile uyumlu.

### AI 104 · kendi-egitim-kosun-tokenizer-veri-ve-dongu

- Fikir: Düzleşen bir kayıp, ancak önceden hesaplanmış alt sınır ile basit bir tahmincinin kaybı arasına konunca ve aynı kurulum birkaç tohumla yinelenince modelin kuralı öğrenip öğrenmediğini söyler.
- Geçersiz kılan: Dilin dağılımı bilinmiyorsa alt sınır hesaplanamaz; uzun bağlamlar bir kez geçiyorsa model ezberleyip eğitim kaybını dilin entropisinin altına indirebilir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Büyük sözlüğün hesaptan tasarruf ettiği, derlemde okul geçmediği ve sapmanın takılan koşuyu saydığı iddiaları düzeldi. Parametre × token altı sözlük için yeniden hesaplandı; takılma tablodaki koşular birebir yeniden üretilerek gradyan uzunluğu, β2 ve 800 adım deneyiyle sınandı.

### AI 105 · kendi-asistanin-kucuk-olcekte-sft-ve-dpo

- Fikir: Tercih kaybının düşmesi yeğlenen cevabın daha olası olduğunu göstermez: DPO yalnız iki cevabın arasını açar, bu ara ikisi birlikte sıfıra inerken de açılabilir.
- Geçersiz kılan: Olasılık iki cevabın arasında kaldıkça ya da kayıp yeğlenen cevabı doğrudan yükselten bir terim taşıdıkça geçmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: SFT'nin bilgiyi koruduğu ve δ'nın uzaklık ölçtüğü iddiaları düzeldi; mikro model koşuları (üç tohum, 111 tohum, dört koşul, küçük örnek) yeniden çalıştırıldı. Razin, Tajwar, Llama 3 ve Rafailov'un ham metinleri açıldı. sft-neyi-tasiyor.svg silindi, şekiller 1–2 diye numaralandı.

### AI 106 · gpu-zihinsel-modeli-hesap-bellek-bant-genisligi

- Fikir: Eğitimde kartı dolduran, ağırlıkların kendisinden çok onları düzeltebilmek için saklananlardır (parametre başına 16 bayt ve ara değerler); aynı ağırlık okuması binlerce token'a hizmet ettiği için eğitimin büyük çarpımları, adım adım üretimin tersine, belleği beklemez.
- Geçersiz kılan: Ağırlıkların çoğu dondurulduğunda ya da başka bir eniyileyici ve sayı biçimi kullanıldığında 16 bayt geçmez; normalleştirme, toplama ve skor tablosunu yazan dikkat gibi bayt başına az işlem yapan parçalar eğitimde de belleği bekler.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Kullanım oranının tavanı, seçici yeniden hesaplamanın kuralı, yüzde 33/39 farkı ve eğitimin işlem yoğunluğu düzeltildi. Korthikanti, Llama 3, FlashAttention-2 ve A100 veri sayfası ham metinden açıldı; yoğunluklar, 164,5 GB ve 16 bit yuvarlama deneyi yeniden hesaplandı. İki şekil yeniden çizildi.

### AI 107 · dagitik-egitim-paralellik-stratejileri

- Fikir: Bir eğitim adımını kartlara bölmenin her yolu bellek ve süre hesabının belli bir kalemini küçültür ve karşılığında kendine özgü bir iletişim ya da bekleme ister; büyük koşu, çok taşıyan bölmeyi hızlı bağın içine koyup bölmeleri çarparak kurulur.
- Geçersiz kılan: Model ve bir örneğin ara değerleri tek karta sığıyor, süre de yetiyorsa bölmek yalnız iletişim ekler; yerleşim kuralı da bağların hızı farklıyken geçer.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Veri ekseninin ara değerlerle ilişkisi, v = 3'ün uygulandığı kurulum, Llama 3'ün dördüncü ekseni ve kaybın yeri düzeldi. Narayanan, Korthikanti, ZeRO, FSDP, Llama 3, Zero Bubble ve DeepSeek-V3 metinleri açıldı; matris örneği, kart başına bellek ve taşınan GB yeniden hesaplandı.

### AI 108 · performans-muhendisligi-dikkati-hizlandirmak

- Fikir: Kartın içinde bir işin süresini işlem sayısından çok taşıdığı bayt ve onu koşturan birim belirler; dikkat, aynı matematik ara matrisi çip dışına yazmadan ve matris birimini boş bırakmadan yeniden yazılarak hızlandı.
- Geçersiz kılan: Zamanı geniş matris çarpımları dolduruyorsa ya da kart öteki kartları bekliyorsa taşınan baytı azaltmak adımı pek kısaltmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Yüzde 10 hesabı, bellek kullanım veriminin ters tanımı ve birleştirme örneği düzeldi; Ivanov, FlashAttention 1–4, Narayanan, PyTorch 2 ve AVO metinleri açıldı; tur, süre ve 4 × 80 hesapları yeniden yapıldı. 'karma-duyarlik' etiketi seride kullanılan 'hassasiyet' sözüne uymuyor, etikete dokunulmadı.

### AI 109 · kosunun-guvenilirligi-kontrol-noktasi-sicrama-ve-gozlem

- Fikir: Haftalar süren bir koşuda arıza önlenemez; koşuyu ayakta tutan bilinen bir ana ucuza ve çabuk dönebilmektir ve aynı dönüş, tek şey değiştirilerek, sıçrayan kaybın sebebini sınamaya da yarar.
- Geçersiz kılan: Kayıt süresi arıza aralığının yanında küçük değilse ya da kesintileri hep aynı makine çıkarıyorsa aralık hesabı geçmez; kayıp yığınlar atlandıktan sonra yeni noktalarda sıçrıyorsa sorun yalnız o yığınlarda değildir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Kaydın boyu 4,86 TB'a, yavaş makine ölçüsü hesap süresine düzeltildi; sıçrama ile yavaş ıraksama ayrıldı. OLMo 2, Molybog, GLM-130B, PaLM, MegaScale, Llama 3, Kimi K2 ve Meta küme çalışması ham metinden açıldı; aralık, Daly ve Adam hesapları yeniden yapıldı.

### AI 110 · dunya-modelleri-metnin-otesinde-anlamak

- Fikir: Bir dizi modelinin ardındaki dünyayı doğru kurup kurmadığını ne geçerli bir sonraki adım ne okunabilir bir durum gösterir; aynı duruma varan geçmişlere aynı, farklı durumlara varanlara farklı devamlar tanıyıp tanımadığına bakmak gerekir.
- Geçersiz kılan: Hangi geçmişlerin aynı duruma vardığı bilinmiyorsa (bir sohbet, bir kurum) iki sınav kurulamaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Hayalde eğitim deneyi, en kısa yol modelinin zayıflık nedeni ve 'hiçbir model geçmiyor' izlenimi düzeldi; Vafa ve ark. ile Ha ve Schmidhuber'in PDF'leri açıldı, kısa yolların kapsamı ve %1 sapmanın yolculuk başına etkisi yeniden hesaplandı, üç şekil düzeltildi.

### AI 111 · robotik-ve-somutlasmis-yapay-zeka

- Fikir: İnternetten gelen ön eğitim robota neye uzanacağını öğretir, elini nasıl oynatacağını öğretmez; çünkü metin ve görüntü yan ürün olarak birikirken hareketin güvenilir, komutlu kaydını çoğu kez birinin o iş için üretmesi gerekir.
- Geçersiz kılan: Hareketin kaydı insan emeği olmadan güvenilir biçimde üretilebiliyorsa, örneğin fiziği iyi hesaplanan dar bir işte simülasyondan geliyorsa geçmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Komut ve bakış sıklığı ayrıldı, RT-1'in ön eğitimli olduğu ve tavana dayanan sınavın fark gösteremediği yazıldı. RT-1, RT-2, π₀, FAST, Open X-Embodiment, robot el, dron, DROID, EgoScale ve GEN-0 kaynakları açıldı; düşme yolu, ayırt edilebilir fark, saat ve oran hesapları yeniden yapıldı. Üç şekil yenilendi.

### AI 112 · surekli-ogrenme-ve-kisisellestirme

- Fikir: Yeni bir bilginin ağırlığa mı bağlama mı yazılacağını, o bilginin başka cevapları da değiştirip değiştirmediği belirler; ağırlıktaki tek olgu düzeltmesi aynı kişi hakkındaki her soruya ulaşır ama yalnız bir soruya göre ayarlıdır.
- Geçersiz kılan: Bilgi başka hiçbir cevabı etkilemiyorsa ayrım önemini yitirir; kayıt getirilemiyor ya da model iki bilgiyi birleştiremiyorsa bağlamın üstünlüğü büyük ölçüde kaybolur.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Düzeltmenin anahtarı sorudan değil kişiden okunur; tek düzenlemeyle çöküş kod hatasıydı; bağlam üstünlüğü derece farkı olarak yazıldı. 15 kaynağın ham metni açıldı, Cohen Tablo 3-5 ve WikiBigEdit Tablo 5 ortalamaları yeniden hesaplandı.

### AI 113 · bilimde-yapay-zeka-kesif-araci-olarak-llm

- Fikir: Bir modelin bilimsel önerisi adaydır; ona güveni, modelden bağımsız olarak iddiayı yanlış çıkarabilen ve aday sayısına yetişen bir sınama verir.
- Geçersiz kılan: Sınama herkes için aynı ve hazırsa farkı modelin gücü yaratır (protein yarışması: 0,96'ya karşı 2,8 ångström); her adayı eksiksiz sınayan bir program varsa aday sayısını kısmak da gerekmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Tez iki koşula ayrıldı; protein maliyeti, düşen düğüm sanısı, robotik laboratuvarın 2026 düzeltmesi ve yıl hesabı (500 yerine 300) düzeldi. On kaynağın ham metni açıldı, eleştirinin Tablo I'i yeniden sayıldı, fikirlerin uygulandığı ICLR 2026 çalışması eklendi. Üç şekil yeniden çizildi.

### AI 114 · vaka-incelemesi-bir-sinir-model-nasil-yapilir

- Fikir: Bir sınır model yapılırken bir kararın hak ettiği dikkati hesaptan aldığı pay değil, yanlış çıkarsa ona dayanarak yapılmış ne kadar işin yineleneceği belirler.
- Geçersiz kılan: Post-training ön eğitim kadar ya da daha pahalı olduğunda (Beam, 2026) kararların bedelleri yaklaşır ve sıra yol göstermez; yanlış çıkma olasılığı çok düşük kararda da yüksek bedel tek başına fazladan dikkat gerektirmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Tokenizer'ın 'asla' değişmeyeceği, sızan sorunun sınavı geçersiz kıldığı ve %1,78'in genel geçerliği düzeltildi; geri alma kuralı hesabın önüne kondu, payın %0,2 ile 1,7 kat arasında değiştiği tabloyla gösterildi. Smith, OLMo 3, R1, V3, Beam, Llama 3 kaynakları açıldı; 67/28/78 gün, 57 ve tablo oranları yeniden hesaplandı.

### AI 115 · vaka-incelemesi-bir-llm-urunu-nasil-kurulur

- Fikir: Hazır modelle kurulan üründe model, dizin ve döngü bedeli ödenip geri çevrilebilir; geri alınamayan şey dünyaya yazan eylemde ve dışarı çıkan veride oluşur, bu yüzden içeride hatayı bulmak yeter, kenarda önceden durdurmak gerekir.
- Geçersiz kılan: Biri yanlış cevaba dayanıp iş yaptıysa içerisi de geri alınamaz; görevin kendi araçları saldırıya yetiyorsa ya da gizli talimat aynı bağlamda sonraki görevi bekliyorsa araç listesini daraltmak korumaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: İnsan onayı ölçümü, dedektörün aşılması, dizin geçişinin üçüncü yolu ve araç tanımının yeri düzeldi; iki şekil yenilendi. On üç kaynak ham metinden açıldı. Yazı tek bir e-posta asistanını izliyor.

### AI 116 · acik-sorular-alanin-bilmedikleri

- Fikir: Bir soruyu açık tutan eksik kanıtın türü (ölçüm yok, neden yok, ölçümler çelişiyor) onu hangi işin kapatacağını söyler.
- Geçersiz kılan: Aynı ad birkaç ölçüye verilmişse ya da soruyu kapatacak olay henüz yaşanmamışsa tek bir tür yapılacak işi göstermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Farkındalık, ölçek yasası ve öz-düzeltme hükümleri 2026 kaynaklarıyla düzeltildi; Knecht, Wang, Schaeffer, Pew, Visokay ve 2026 güvenlik raporu ham metinden açıldı. İki öğrenme düzeninin toplam kaybı ve model çöküşü toplamları yeniden hesaplandı.

### AI 117 · agi-tartismasi-tanimlar-testler-zaman-cizelgeleri

- Fikir: Bir sistemin AGI olup olmadığı, tanım, sınav, eşik ve kıyas insanı birlikte söylenmeden ölçülemez; aynı ölçüm bu seçimlere göre iki karşıt hükme dayanak olur.
- Geçersiz kılan: İki taraf bütün bu seçimlerde anlaştığı hâlde ayrışıyorsa sorun ölçümdedir; sistem makul bütün seçimlerde aynı yanda kalıyorsa seçimin önemi yoktur.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Eğim, Turing geçme kuralı ve anket karşılaştırması düzeltildi; ARC Aralık 2026'ya getirildi. PNAS, JAIR ön baskısı, METR, ARC Prize ve LeGris ham metinleri açıldı; ufuk oranı, büyüme katı ve oyun sayısı yeniden hesaplandı.

### AI 118 · son-adim-haritayi-yeniden-cizmek

- Fikir: Bir sayı eskidiğinde işe yaramayı sürdüren, onu sınayan soruların sırasıdır, çünkü her sorunun anlamı bir öncekinin cevabına bağlıdır.
- Geçersiz kılan: Koşul, kıyas ya da kanıt yayımlanmamışsa ya da iddia ölçülebilir bir sayıya bağlanmıyorsa yordam hüküm veremez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Asal sayı örneğinin dersi, sağ koldaki çelişen kural ve karmaşık malzeme hükmü düzeldi; şekil yeniden çizildi. arXiv v1 ve v3, METR, Narayanan ile Kapoor, Chan, Butler, Roediger ile Karpicke ham metinden açıldı; belirsizlik hesapları yeniden yapıldı.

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

### BOUN 3 · ispat-teknikleri-dogrudan-celiskiyle-karsi-ornekle

- Fikir: Aynı iddiaya doğrudan, karşıt tersinden, durumlara bölerek ya da değillemesinden yürüyebilirsin; başlangıcı, hangi cümlenin tanımının eline hedefe götüren bir eşitlik ya da nesne verdiği belirler.
- Geçersiz kılan: Zincirde ispatsız bir adım kalırsa ya da başlanan cümle iddiaya denk değilse sonuç iddia hakkında bir şey söylemez; çöken ispat da iddiayı çürütmez (√8).
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Kesrin sadeliği, durum ayrımının koşulu, lemmanın doğrudan ispatı ve √8 sınırı düzeltildi; iki şekil yeniden çizildi. Yüksek lisans ve doktora sayfaları açıldı, √3 açılımları yeniden hesaplandı. Metin yaklaşık dörtte bir uzadı; ekler eksik gerekçeler ve seçim ölçütü.

### BOUN 4 · tumevarim-ve-ozyineleme-ayni-fikrin-iki-yuzu

- Fikir: Her durumun doğruluğu kendinden küçük durumlardan çıkıyorsa tabanı ve geçişi göstermek bütün aileyi ispatlar; özyinelemeli fonksiyonun cevapları da tabandan yukarı kurulduğu için doğruluğu aynı yoldan taşınır.
- Geçersiz kılan: Taban eksikse, geçiş tek bir n'de kopuksa ya da iniş tabanı atlıyor veya hiç durmuyorsa sonuç çıkmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Güçlü tümevarım ölçütü, 'kopuk halka hep en küçük değerdedir' öğüdü ve 'küçülme sonlanmayı verir' cümlesi düzeltildi; üs alan fonksiyonun doğruluk ispatı eklendi ve betikle denendi. Şekil 1 topla(4) iziyle yeniden çizildi, kaynaklar paketteki ham metin bulgularından alındı.

### BOUN 5 · kumeler-fonksiyonlar-ve-bagintilar

- Fikir: Bir eşlemenin geri çevrilip çevrilemeyeceği, bir ilişkinin nesneleri sınıflara mı böleceği yoksa sıraya mı dizeceği formülden değil, kümelerden ve sağlanan koşullardan çıkar.
- Geçersiz kılan: Küme söylenmemişse ya da koşullardan biri eksikse sonuç düşer: x² bütün gerçel sayılarda geri çevrilemez, “farkı en çok 1” sınıf kurmaz, doğrudan bağımlılık listesi tek başına sıra değildir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Bağımlılık listesini kısmi sıra sayan cümle ve boş bağıntıdan üç koşulun gereğini çıkaran akıl yürütme düzeldi; parçalanış ispatı ile 0/1 köşegeni eklendi. MIT notları, ECMAScript ve Python json belgesi açıldı; karşılaştırıcı ve tam kare örnekleri çalıştırıldı. Metin eklenen ispatlar yüzünden yaklaşık üçte bir uzadı.

### BOUN 6 · sayma-kombinatorigin-temel-araclari

- Fikir: Bir koleksiyonu saymak, onu her adımında sabit sayıda seçenek kalan seçimlere, örtüşmeyen durumlara ya da saymayı bildiğin bir kümeye çevirmektir; nesneler kutulardan çoksa aynı sayım bir kutunun paylaşıldığını da kanıtlar.
- Geçersiz kılan: Kalan seçenek sayısı önceki seçime göre değişiyorsa çarpma, durumlar örtüşüyorsa toplama, nesneler listede eşit sayıda geçmiyorsa bölme yanlış sonuç verir; nesne sayısı kutu sayısını aşmıyorsa güvercin yuvası ilkesi hiçbir şeyi zorunlu kılmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Çarpma kuralının koşulu, güvercin yuvasının “en az” sözü ve 366/367 düzeldi. MIT ders notu ile Rosen'in iki baskısının içindekileri açıldı; metne giren bütün sayılar yeniden hesaplandı.

### BOUN 7 · graflar-ve-agaclar-tanimlar-ve-ilk-ispatlar

- Fikir: Bir kenar en çok iki parçayı birleştirdiği için n düğümü tek parça tutmak en az n − 1 kenar ister; bunu tam n − 1 kenarla yapan graf ağaçtır ve ağaçlar hakkındaki iddialar yaprak silip küçülterek ispatlanır.
- Geçersiz kılan: Kenarlar yönlüyse ya da aynı ikili arasında birden çok kenara izin varsa tanımlar ve denklikler aynen geçmez; n − 1 kenar tek başına ağaç olmayı, çift derece toplamı da grafın varlığını göstermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Kenar sayısının ve arama çıktısının tek başına ağaç gösterdiği iddiası düzeltildi; n − 1 alt sınırına ada sayımı eklendi. MIT kitabının s. 424 uyarısı ve bölümün program sayfaları ham metinden açıldı; iki şekil düzeltildi.

### BOUN 8 · cebirsel-yapilar-ve-boolean-cebiri

- Fikir: Bir işlemin sağladığı her kural, hesabı sonucu bozmadan değiştirmenin ayrı bir yolunu verir: birleşme bölmeyi, birim eleman boş parçayı, ters geri almayı, dağılma ile tümleyen kısaltmayı.
- Geçersiz kılan: Kural kümeyle işleme birlikte aittir; kayan noktalı toplamada birleşme, mod 6 çarpmada {1, …, 5} için kapalılık, 12'nin bölenlerinde tümleyen yoktur ve o izin kalkar.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Birleşmenin paralel hesap için gerekli koşul sayılması, izomorfluk ve eşlik/yedek yanlışları düzeltildi; De Morgan ve mod 5 tersleri ispatlandı. OSTEP, Java, Cambridge ve sınav sayfası açıldı; blok, 72/108, kafes ve a+b+1 hesapları yeniden yapıldı. Metin yaklaşık %40 uzadı: artışın önemli bölümü formül, yeni tablo satırları ve iki kısa ispat.

### BOUN 9 · karmasiklik-big-o-ile-dusunmeye-baslamak

- Fikir: Bir çözümün maliyetini kaç saniye sürdüğü değil, girdi büyürken adım sayısının nasıl arttığı anlatır, çünkü makine ya da dil değişince süre girdinin boyutuna bağlı olmayan bir sayıyla çarpılır.
- Geçersiz kılan: Girdi küçükse ya da iki çözüm aynı biçimde büyüyorsa büyüme biçimi hangisinin hızlı olduğunu söylemez; ölçmek gerekir. Veri diske taşınınca adımları eşit sayan model de değişir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: RAM modeli ile Big-O'nun attığı sabit ayrıldı, disk katsayısı OSTEP 22 ve 44'ten düzeltildi, iki şekil yeniden çizildi. Tekrar arama örneğinin süreleri, 29.720 kayıttaki eşitlik ve bir saniyelik n değerleri yeniden hesaplandı. Metin yaklaşık %25 uzadı: ek yer kod parçasına, ortalama durum hesabına ve modelin gerekçesine gitti.

### BOUN 10 · diziler-bagli-listeler-yigin-ve-kuyruk

- Fikir: Aynı arayüzü gerçekleştiren iki yapının işlem fiyatlarını bellek düzeni belirler: dizi adresi hesapladığı için konumu, bağlı liste işaretçi çevirdiği için yapısal değişikliği ucuzlatır; boyuyla orantılı büyüyen dizi de kopyanın bedelini ucuz eklemelere yayar.
- Geçersiz kılan: Tek tek her işlemin kısa sürmesi gerekiyorsa amortize söz yetmez; bağlı listenin sabit silmesi de düğüm (tek yönlüde önceki düğüm) elde değilse geçmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Amortize tanımına boş başlangıç koşulu kondu (algs4 1.4), dar arayüzün ucuzlattığı yanlış sezgisi ve eldeki düğüm koşulu düzeldi; büyütme, küçültme ve dairesel tampon hesapları yeniden yapıldı, iki şekil yenilendi.

### BOUN 11 · agaclar-ve-ikili-arama-agaclari

- Fikir: Arama her düğümde bir tarafı bakmadan elediği için koşul bütün alt ağaç hakkında olmak zorundadır; işlemlerin bedeli bu yüzden yüksekliktir ve yüksekliği koşul değil anahtarların geliş sırası belirler.
- Geçersiz kılan: Koşul yalnız çocuklar için tutulursa arama ağaçtaki anahtarı kaçırır; tam tutulsa bile sıralı girdide yükseklik n − 1 olur ve arama doğrusala döner.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Üst sınır n − 1 olarak ispatlandı, ardıl iki durumuyla yazıldı, en küçük yüksekliğe tavanlı sınır ve kurulum ispatı kondu. algs4 3.2 ve MIT 6.006 Lecture 6 ham metni açıldı; silme, denetim, ortadan bölme ve 8–11 ekleme örnekleri kodla yürütüldü. Metin yaklaşık %21 uzadı: eklenenler eksik gerekçeler ve bir çözümlü problem.

### BOUN 12 · dengeli-arama-avlden-b-agacina

- Fikir: Her düğümde yalnız iki yanın yüksekliğini en çok bir farklı tutan yerel kural, her değişiklikte onarılırsa arama ağacını her girdide logaritmik yükseklikte tutar; maliyet blok okumaya dönünce aynı garanti düğümü blok kadar büyütmeyi ister.
- Geçersiz kılan: Onarım her değişiklikte yapılmazsa ya da düğümler yüksekliklerini saklamazsa garanti ya da ucuzluğu düşer; B-ağacının üstünlüğü yalnız maliyeti blok okumanın belirlediği yerdedir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: B-ağacında beş okumanın koşulu (B = 100) ve alt sınırın işi düzeltildi, kırmızı-siyah kuralları ve sınır ispatı yazıldı. MIT 6.006 ve 6.046J, ODS 9 ve 14, Pfaff açıldı; AVL örnekleri kodla, seviye sınırları hesapla yeniden yapıldı. Gövde yaklaşık %21 uzadı; ekler yüksek ve orta önemdeki gerekçe boşluklarını kapatıyor.

### BOUN 13 · heap-ve-oncelik-kuyrugu

- Fikir: Durmadan yalnız en küçük isteniyorsa her ebeveynin çocuklarından büyük olmaması yeter; bu gevşek kural en küçüğü kökte tutar ve öğelerin bir dizide, tek yolluk onarımlarla durmasını sağlar.
- Geçersiz kılan: En küçükten başka bir şey (belirli bir anahtar, ardıl, aralık, en büyük) istendiğinde geçmez, çünkü kural iki alt ağaçtan hiçbirini elemeye yetmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Arama ağacında şeklin zorlandığı iddiası ve koşulsuz on sekiz kat farkı düzeltildi; 80 yerleşim, kurma izi ve bir milyonluk kurma denemeleri yeniden çalıştırıldı. MIT 6.006 ders 8, Sedgewick–Wayne 2.4 ve Weiss'in kodu açıldı.

### BOUN 14 · hashing-sabit-zamanin-bedeli

- Fikir: Hash tablosu gideceği hücreyi karşılaştırarak bulmak yerine anahtardan hesapladığı için logaritmik sınırın dışına ortalamada çıkar; bedelini çakışma, boş yer ve sıra kaybıyla öder.
- Geçersiz kılan: Anahtarlar hücrelere rastgele gibi düşmüyorsa, tablo dolmaya bırakılmışsa ya da en kötü durum güvencesi veya sıralı sorgu isteniyorsa geçmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Evrensel ailenin güvencesi zincirlemeyle sınırlandı (Pagh ve ark. Teorem 1 açıldı), çakışmanın kaçınılmazlığı olası anahtarlara bağlandı, ortalama karşılaştırma sınırı eklendi. Karar ağacı ortalaması, 160/1.332 çakışma sayımı ve sonlu tablo değerleri yeniden hesaplandı. Metin yaklaşık yüzde otuz uzadı; ekler yüksek önemli bulguların gerekçeleri ve 1/m ispatı.

### BOUN 15 · siralama-algoritmalari-karsilastirmali-ve-otesi

- Fikir: Aynı büyüme sınıfındaki iki sıralamayı en kötü durum garantisi, ek bellek ve eşitlerin sırası ayırır; n log n engeli de yalnız karşılaştıran yöntemlerin en kötü durumuna aittir.
- Geçersiz kılan: Girdi neredeyse sıralıysa karşılaştırarak da engelin altında kalınır; anahtar tam sayıya çevrilemiyorsa ya da dizi boyuna göre çok uzunsa doğrusal yöntemler kazandırmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Alt sınırın en kötü durum koşulu, eşit anahtarda rastgele eksenin yetmediği ve radix'in yön gerekçesi düzeltildi; Go ve OpenJDK kaynakları açıldı, karşılaştırma sayıları (n = 10⁶) ve bütün izler yeniden çalıştırıldı. Kararlılık şeklinin girdi başlığı ve alt notu düzeltildi. Metin %45 kadar uzadı: artış izler (ayırma, karesel ikili, ters yön), eksik gerekçeler ve çözümlü sorudan geliyor.

### BOUN 16 · graf-temsilleri-bfs-ve-dfs

- Fikir: Grafı gezerken yapılan iş hep aynıdır; sıradaki düğümün kuyruktan mı yoksa en son kalınan yerden mi alındığı, gezinin uzaklık mı yoksa bitiş sırası mı vereceğini belirler.
- Geçersiz kılan: Kenar ağırlıkları eşit değilse kuyruk en ucuz yolu vermez; yönlü grafta döngü varsa ters bitiş sırası geçerli bir iş sırası olamaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Yığın ile özyineleme eşitliği, silme maliyeti, BFS/DFS seçim kuralı ve bileşen ispatı düzeltildi. algs4, Erickson ve CLRS çözümleri açıldı; kuyruk izi, iki topolojik sıra, ekleme sayıları ve Python sınırı yeniden hesaplandı.

### BOUN 17 · asimptotik-analiz-tanimlar-ve-ispatli-karsilastirma

- Fikir: Bir büyüme iddiası, sabit katı ve eşiği girdiden önce bir kez seçilince bilgi taşır; ispat bu ikiliyi göstermek, çürütme ise verilen her ikiliyi bozan bir girdi bulmaktır.
- Geçersiz kılan: Girdi iki maliyetin kesişim noktasının altındaysa sınıf hangisinin daha az iş yaptığını söylemez; iki maliyetin kendi sabitlerini bilmek ya da ölçmek gerekir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: n tane O(1) toplanamaz kuralı, eşiğin nedeni, O'nun yönü ve n^0,1 kesişiminin yeri düzeltildi. CLRS çözümleri, 6.046J slaytı ve Google sayfası ham metinden açıldı; tanık eşikleri, log₂(10⁶!) ve kesişim yeniden hesaplandı.

### BOUN 18 · yinelemeler-ve-master-teoremi

- Fikir: Kendini çağıran bir algoritmanın maliyetini, işin özyineleme ağacında kökte mi, yapraklarda mı, yoksa her seviyede eşit mi biriktiği belirler; Master Teoremi bunu iki ucu karşılaştırarak söyler.
- Geçersiz kılan: Boy sabit miktarla küçülüyorsa, boylar farklıysa, a n'e bağlıysa ya da kökteki iş yaprak sayısından yalnız logaritma kadar küçükse teorem cevap vermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Sezgi bölümündeki iki yanlış kural, teoremin eksik koşulları ve son seviyeye yakınsama hesabı düzeldi. MIT 6.006 Recitation 3 ile MCS 21.4.4 ham metinden okundu; seviye toplamları, düzenlilik karşı örneği ve 8.977 yeniden hesaplandı. İki şekil yeniden çizildi.

### BOUN 19 · dogruluk-dongu-degismezleriyle-ispat

- Fikir: Bir döngünün her girdide doğru çalıştığını, kaç kez dönerse dönsün bozulmayan bir cümleyi çıkış koşuluyla birleştirerek ispatlarsın; durduğunu ise ayrıca, her dönüşte kesin azalan bir doğal sayıyla gösterirsin.
- Geçersiz kılan: İspatın dayandığı varsayım tutmuyorsa (sırasız dizi, negatif üs) ya da makine modeldeki aritmetiği yapmıyorsa (lo + hi taşması) sonuç o program için geçmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Başlatma genellemesi, sonuçlanmanın mantık adı ve eklemeli sıralamanın eksik değişmezi düzeldi; Bloch, Cornell, CMPE160 ve Furia kaynakları açıldı. İki bozuk ikili aramanın sonuçları, değişmezin korunması ve üs alma tablosu yeniden hesaplandı.

### BOUN 20 · bol-ve-yonet-kazanc-nereden-gelir

- Fikir: Boyu n/b olan a parça doğrudan yöntemin işinin a/b^k'ini ister; bölmek ancak bu oran 1'in altına indiğinde ve birleştirme farkı yemediğinde kazandırır.
- Geçersiz kılan: Aynı alt problem ağaçta tekrar tekrar çıkıyorsa, birleştirme bütünü baştan çözmek kadar pahalıysa ya da girdi sabit çağrı yükünün altında kalacak kadar küçükse bölmek kazandırmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Kazancın nedeni a/b^k oranıyla kuruldu; n ≤ 15 karşılaştırma iddiası, Strassen 32 eşiği ve teğet gerekçesi düzeltildi. Karşılaştırma, çağrı ve işlem sayıları yeniden hesaplandı; libstdc++, CPython, arXiv 1409.3600 ve 1605.01078 açıldı. Şekil 2 yeniden çizildi.

### BOUN 21 · acgozlu-algoritmalar-ne-zaman-ve-neden-calisir

- Fikir: Açgözlü bir kural, ilk seçimi bir optimal çözüme kayıpsız sokulabildiğinde ve geriye aynı türden daha küçük bir problem kaldığında doğrudur; bu, kuralın ya da problemin tek başına değil ikisinin birbirine uymasının özelliğidir.
- Geçersiz kılan: Kuralın seçimi optimal çözümden birden çok ya da daha değerli bir öğeyi çıkarıyorsa (farklı ağırlıklar, bölünemeyen eşyalar, 1-3-4 paraları) değiş tokuş kayıplı olur ve kural yanılır.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Huffman ispatındaki yanlış kardeşlik adımı, 'doğruluk problemin yapısındadır' dersi ve ters bölünebilirlik cümlesi düzeldi; optimal altyapı adımı tamamlandı. En az çakışan kuralı 8 isteğe kadar bütün aralık düzenlerinde yeniden tarandı; Borodin ders notu, Cornell notu, algs4 ve bölüm sayfası açıldı.

### BOUN 22 · dinamik-programlama-alt-problemi-bulmak

- Fikir: Dinamik programlamada asıl iş, cevabı bilinse problemi küçültecek az cevaplı bir soru ve kalanı hep aynı aileden bırakan bir sıra bulmaktır; ondan sonra her alt problemi bir kez çözüp saklamak bütün seçenekleri denemeyi tablo boyuna indirir.
- Geçersiz kılan: Parçanın en iyisi bütünün en iyisine yaramıyorsa bağıntı yanlıştır; farklı alt problem sayısı üstelse ya da hiçbir alt problem tekrar etmiyorsa saklamak kazandırmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Radix ve “geriye DP kalır” iddiaları düzeltildi, aralık bağıntısı bitiş sırasıyla gerekçelendirildi. Kleinberg–Tardos slaytı ile 6.046J 2005 Ders 15 açıldı; 27 çağrı, sırasız listede 25, LCS, sırt çantası, altküme toplamı ve karede en uzun yol yeniden hesaplandı.

### BOUN 23 · graf-algoritmalari-mst-ve-en-kisa-yollar

- Fikir: En ucuz adayı hemen kesinleştirmek kapsayan ağaçta kesit sayesinde her zaman, kaynaktan en kısa yollarda ise yalnız kalan kenarlar negatif olamadığında güvenlidir.
- Geçersiz kılan: Negatif kenar Dijkstra'nın güvencesini kaldırır; kaynaktan ulaşılan negatif çevrimde (yönsüz grafta tek negatif kenar da öyledir) çevrime uğrayarak varılan düğümler için en kısa yol sorusu iyi tanımlı değildir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Üçgen eşitsizliğinin sezgisi, Dijkstra'nın negatif kenardaki davranışı, BFS'in ağırlık koşulu ve yönsüz grafta negatif kenar düzeltildi. algs4 4.3–4.4, 6.006 ders 11–13 ve CLRS çözüm kitapçığı açıldı. Prim, Kruskal, Dijkstra izleri, üç Dijkstra sürümü ve Bellman-Ford tabloları yeniden hesaplandı; yazıdaki kod çalıştırıldı.

### BOUN 24 · alt-sinirlar-olasiliksal-ve-paralel-algoritmalar

- Fikir: Daha hızlısının olmadığı ancak izin verilen hamleler sabitlenince söylenebilir: karşılaştırmayla sıralama lg(n!) sorunun altına inemez, yazı tura bu tabanı indirmez ama hep kötü olan girdiyi ortadan kaldırır, işlemci eklemek de hızlanmayı iş/açıklık oranının üstüne çıkaramaz.
- Geçersiz kılan: Anahtar küçük aralıkta bir tam sayıysa ve indis olarak kullanılabiliyorsa karşılaştırma tabanı kalkar; rastgele eksenin her girdi sözü de eşit öğeler tek yana yığılıyorsa tutmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Bir milyon öğede paralel hızlı sıralama tavanı 20 yerine yaklaşık 6; rastgele eksenin her girdi sözüne eşit öğe koşulu kondu. Sekiz kart sayımları ve eşit öğe deneyi yeniden koşuldu; MIT ders sayfalarının bağlantıları açıldı, içerikleri için denetçinin alıntılarına dayanıldı.

### BOUN 25 · np-tamlik-hesaplamanin-sinirlari

- Fikir: Bir problemin zor olduğu, zor olduğu bilinen bir problemi cevabı bozmadan ve polinom zamanda ona çevirerek gösterilir; iddianın tamamı çevirinin yönüne dayanır.
- Geçersiz kılan: P = NP ise sonuç düşer; P ≠ NP olsa bile girdi kısıtlanınca (iki literalli clause'lar, küçük sayılar) ya da kesin cevaptan vazgeçilince geçmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Aday sayısı, sözde polinom ve negatif çevrim sezgileri düzeltildi; 3SAT ≤p bağımsız küme ile 2-SAT ispatı eklendi. Cook'un Clay metni ve 6.046 L16 açıldı, bileşen örneği ile 2-SAT ve tablo hesapları çalıştırıldı. Metin yaklaşık %27 uzadı; üç kutu kalktı, uzama eksik ispat, tanım ve gerekçelerden geliyor.

### BOUN 26 · isletim-sistemi-nedir-cekirdek-sistem-cagrisi-evrim

- Fikir: İşletim sistemi programı doğrudan koştururken makineyi elinde tutar, çünkü donanım yetkiyi yalnız çekirdeğin önceden bildirdiği adreste yükseltir ve zamanlayıcı kesmesi programı istemese de o adrese düşürür.
- Geçersiz kılan: Program zamanlayıcıyı durdurabiliyor, kesmeleri kapatabiliyor ya da tuzak tablosunu değiştirebiliyorsa veya çekirdek argümanı denetlemiyorsa güvence çöker; yorumlanan ya da önceden doğrulanan kodda kip gerekmeyebilir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Yazmaçları kimin sakladığı, kipin gerekçesi, çoklu programlamanın nedeni ve ek yük genellemesi düzeldi; xv6, OSTEP 2/4/6, Brinch Hansen, CTSS, Linux kaynakları ve ders izlencesi açıldı. Ek yük, 11 ms, 386 ve 34 yeniden hesaplandı ya da sayıldı.

### BOUN 27 · surecler-ve-is-parcaciklari

- Fikir: Çalışan program yalnız yazmaçları saklanarak durdurulup sürdürülebilir, çünkü belleği yalnız ona aittir; iş parçacıkları belleği paylaşınca geri konan yazmaç eskimiş bir değer taşıyabilir.
- Geçersiz kılan: Bellek akışa özel değilse geçmez: ortak ve en az biri yazan veride yazmaçları geri koymak yetmez, iki işlemcide kesme bile gerekmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Yazmaçları kimin kaydettiği, tek komutun bölünmezliği ve geçiş maliyeti düzeldi. xv6 kitabı ve kodu, lmbench, Li-Ding-Shen, pthreads(7), PostgreSQL ve x86 ADD sayfası açıldı; çevrim, ek yük ve son değer hesapları yeniden yapıldı.

### BOUN 28 · cpu-zamanlama-olcutler-kurallar-ve-geri-besleme

- Fikir: İşlemciyi kime vereceğin, neyi küçültmek istediğini söylemeden seçilemez: ortalama dönüş için kısa iş öne alınır, ilk cevap için dilimlerle dönülür, süre bilinmiyorsa kararı işin o ana kadar harcadığı işlemci zamanı verir.
- Geçersiz kılan: Süreler bilinmiyorsa, ölçüt ortalama dönüş değilse, kesmenin bedeli kazancını yiyorsa ya da kısa iş uzunla aynı kuyruğa iniyorsa kısayı öne alan kural en iyi olmaktan çıkar.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Round-robin yargısı, sıralı liste maliyeti, MLFQ yamalarının sırası ve açgözlü teoremin gerekçesi düzeltildi; iki ispat eklendi, Şekil 2'nin sağı yeniden çizildi. OSTEP 6–9, Silberschatz slaytları, Linux 6.5 kaynağı ve EEVDF belgesi açıldı; bütün yeni ortalamalar benzetimle hesaplandı.

### BOUN 29 · senkronizasyon-kilit-semafor-ve-monitor

- Fikir: Bakmakla davranmak arasında boşluk varsa bakılan değer eskir; kilit, uyuyan kilit, semafor ve koşul değişkeni bu iki adımı tek bölünmez adımda birleştirerek doğru çalışır.
- Geçersiz kılan: Veriye kilidi almadan ulaşan tek bir yol varsa ya da içeri giren kilidi bırakmıyorsa söz düşer; bölünmezlik ayrıca bekleyenin bir gün gireceğini tek başına sağlamaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Tek bayrağın kusuru, okuma ve yazmanın kusuru gibi anlatılıyordu; Peterson eklendi ve OSTEP 28 ile EWD 123'ten doğrulandı. Durum taraması yeniden yapıldı (57/1, 23/0, N − 1 geçilme); Peterson'ın satırları yer değiştirince bozulduğu ayrıca tarandı (48 durum, 2 ihlal).

### BOUN 30 · klasik-eszamanlilik-problemleri-cozumu-savunmak

- Fikir: Eşzamanlı bir çözümü savunmak iki ayrı söz vermektir: kötü duruma hiç girilmediği her adımın koruduğu bir değişmezle, bekleyenin ilerlediği adil çizelgeleme altında azalan bir ölçüyle gösterilir ve biri ötekinin yerini tutmaz.
- Geçersiz kılan: Çizelgeleyici hazır bir iş parçacığını hiç çalıştırmıyor ya da semafor ve koşul değişkeni hep aynı bekleyeni atlıyorsa ilerleme sözü verilemez; durum taraması da yalnız taradığı boy için ispattır.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Filozoflarda ters sıranın gerekçesi, açlığın hangi çözüme ait olduğu ve 'kilit tutarak bekleme' kuralı düzeltildi; Owicki-Lamport, Alpern-Schneider, Downey ve EWD 310 ham metninden doğrulandı. Semafor, okuyucu-yazar (turnikeli dahil) ve filozof taramaları yeniden yazıldı; 14 durum 12 oldu. İki şekil yeniden çizildi.

### BOUN 31 · kilitlenme-kosullar-ve-stratejiler

- Fikir: Kilitlenme kapalı bir bekleme halkasıdır; kilitler hep aynı sırayla alınırsa zincirdeki numara sürekli büyüdüğü için halka kapanamaz, sıra konamıyorsa bedel bekletme ya da sonradan geri almadır.
- Geçersiz kılan: Beklenen şey kilit değil o kilide bağlı bir işaretse ya da tek bir kod yolu sırayı bozarsa kilit sırası korumaz; kaynağın birden çok örneği varsa halka kilitlenme kanıtı değildir; üst sınırlar bilinmiyorsa bankacı kullanılamaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Gecikmenin yeri, kilitlenmenin kapsamı ve güvenlik/canlılık ayrımı düzeldi. OSTEP, EWD 123, Lu ve ark., Alpern-Schneider, PostgreSQL, MySQL ve Silberschatz slaytları açıldı. 19/16 durum taraması, bankacının dört durumu, iki türlü tablo ve tespit sırası yeniden hesaplandı.

### BOUN 32 · bellek-yonetimi-adres-cevirisi-ve-sayfalama

- Fikir: Her sürecin kendi belleği varmış sanısının yer ve zaman bedelini, belleğin hangi boyda parçalarla yerleştirildiği belirler: eşit küçük parçalar her boş yere uyar, karşılığında yerlerini yazan tablo büyür ve her erişime okuma ekler.
- Geçersiz kılan: Kullanılan sayfalar adres uzayına serpilmişse çok düzeyli tablo, program kısa sürede TLB'nin tuttuğundan çok sayfaya dokunuyorsa TLB kazandırmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Dış parçalanmanın nedeni, sınır eşitliği, bölge başına iç parçalanma ve TLB'siz üç düzeyin dört erişim ettiği düzeldi. Arm A76, RISC-V belirtimi ve xv6 5. sürüm açıldı; matris taraması 64 ve 1280 girdiyle benzetildi. Şekil 1 yeniden çizildi.

### BOUN 33 · sanal-bellek-talep-sayfalama-ve-degistirme

- Fikir: Fiziksel bellek sayfaların önbelleğidir; ıska çok pahalı olduğu için iş, yakında istenmeyecek sayfayı atmaya kalır ve bu, sayfaya son zamanda dokunulup dokunulmadığına bakarak ucuza kestirilir.
- Geçersiz kılan: Aynı dönemde dokunulan sayfalar belleğe sığmıyorsa hiçbir ilke yetmez; geçmiş yanıltıcıysa (49 çerçevede 50 sayfalık döngü) LRU sıfır isabete iner.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Dayanılabilir ıska eşiği, sayfa hatasının tanımı ve saatin FIFO'ya inme nedeni düzeltildi. OSTEP 18, Corbató 1969, Denning 1968, ders kitabı slaytları ve Linux belgesi açıldı; bütün isabet oranları, 5 ve 6 süreçli çırpınma örneği ve bir milyon damganın taranması (Node.js'te düz döngü, koşudan koşuya 1–6 ms; metinde 'birkaç milisaniye') yeniden hesaplandı.

### BOUN 34 · dosya-sistemleri-ve-giris-cikis

- Fikir: Dosya sistemi, bir adı ve dosya içindeki konumu disk bloğuna çeviren kalıcı kayıtlardır; bu kayıtların biçimini ve yerini, yerine gitmenin okumaktan çok daha uzun sürdüğü bir aygıtta kaç gidiş gerektiği ve her gidişte ne kadar veri alındığı belirler.
- Geçersiz kılan: Kolu ve dönen plakası olmayan SSD'de blokları yan yana koymanın değeri büyük ölçüde düşer; 25 erişim de yalnız blokların çağrılar arasında unutulduğu, dizinlerin tek bloğa sığdığı sayımda geçer.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Ayırma yöntemleri tek varsayımla yeniden sayıldı, FAT, FFS ve fsync iddiaları düzeltildi, disk hesabına SSD sınırı ve parça boyu kondu. OSTEP 37, 40, 41, 42, 44, FFS 1984, Meyer 2011, ext4 belgesi, fsync ve mount sayfaları ile 990 PRO veri sayfası açıldı; bütün disk süreleri ve dolaylı blok tavanları yeniden hesaplandı.

### BOUN 35 · koruma-guvenlik-ve-linux-somutlamasi

- Fikir: Kimin neye dokunabileceği tek bir tablodur; sistemleri ayıran tablonun hangi kenarını sakladıklarıdır ve Linux açılışta dosyanın yanındaki dokuz bite, sonra yalnız çekirdekteki açılış kaydına bakarak ikisini birden kullanır.
- Geçersiz kılan: İzin değişikliği açık dosyalarda da hemen geçerli olmalıysa (NFS, SELinux başka davranır), sahip dışında ikiden çok hak kümesi gerekiyorsa ya da kimlik çalınmışsa bu düzen yetmez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: open() kararının üçlü seçimi, açılış kaydının kipi, tuzun sınırı ve dokuz bitin yanlış örneği düzeldi. Saltzer ve Schroeder, OSTEP 36, Android ile chmod, unix ve capabilities kılavuz sayfaları açıldı; yarış, tuz, 128 bit ve matris hesapları yeniden yapıldı. Şekil 2 yeniden çizildi.

### BOUN 36 · olasilik-ve-istatistik-mulakat-icin-cekirdek

- Fikir: Bir olasılık ya da ortalama ancak hangi bilgiyle ve hangi dağılım altında hesaplandığıyla anlam taşır; ortalamayı parçaları bağımsızlık aramadan toplayarak bulursun, sonucun ona ne kadar yakın düşeceğini ise varyans ya da bağımsızlık gibi ek bir bilgi söyler.
- Geçersiz kılan: Varsayılan dağılım tutmazsa beklenti yanlıştır; dağılım doğru ama katkılar birbirine bağlıysa beklenti doğru kalır, ona yakın çıkma güveni kaybolur.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Taban oranı, rastgele seçimin koşulu ve yoğunlaşma iddiaları düzeldi; doğrusallığın ispatı ve dağılım tanımı eklendi. MIT 6.042J, 18.05 ve bölümün sınav sayfası açıldı; seçim benzetimi, Bayes ve binom hesapları yeniden yapıldı.

### BOUN 37 · bilgisayar-organizasyonu-osnin-altindaki-makine

- Fikir: Aynı sayıda işlem yapan iki program çok farklı sürebilir, çünkü bir erişimin fiyatını verinin o anda durduğu kat belirler; bu da verinin boyundan ve gezilme sırasından hesaplanabilir.
- Geçersiz kılan: Veri en yakın önbelleğe sığıyorsa gezme sırası fark etmez; girdi kesişim boyunu çok aşınca da sonucu büyüme hızı belirler.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: İsabet oranları iki döngüden türetildi ve iki katlı önbellek benzetimiyle denetlendi; çakışma ıskası, bağlam anahtarı ve disk/SSD iddiaları düzeltildi. Drepper, Ousterhout, Li, OSTEP 44 ve MIT 6.004 notları açıldı. İki şekil düzeltildi. Metin %22 uzadı: ek, iki döngü hesabı ve üç çözümlü problem.

### BOUN 38 · c-ve-bellek-sistem-programlama-penceresi

- Fikir: C'de işaretçi yalnızca bir adrestir; yazılabilirliğini sayfanın izni, izlemenin bedelini verinin dizilişi, geçerlilik süresini yeri ayıran belirler ve fork kopyayı aynı izin bitiyle erteler.
- Geçersiz kılan: Sayfa iznini denetleyen donanım yoksa ne yanlış yazma ne ilk yazma yakalanır; donanım varken de fork'tan sonra sayfaların çoğuna yazılırsa kopya yalnız gecikmiş olur.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Yığının tek sayfa olduğu, bağlı listeyi işaretçinin yavaşlattığı ve exec'in kodun üzerine yazdığı düzeltildi; Şekil 1 yeniden çizildi. xv6 kitabı, man sayfaları, Drepper, glibc, Linux kaynağı ve Redis açıldı; C örnekleri yeniden çalıştırıldı. Metin yaklaşık %32 uzadı: ekler fork programı, yönlendirme kodu, ömür tablosu, kopyalama adımları ve iki çözümlü soru.

### BOUN 39 · veritabanlari-iliskisel-model-indeks-ve-transaction

- Fikir: Veritabanında sorguyu yazan ne istediğini, transaction'ı yazan hangi adımların birlikte olacağını söyler, gerisini sistem üstlenir; indeks ancak aranan pay küçükse kazandırır, eşzamanlı sonuç da ancak bir sıraya denkse doğrudur.
- Geçersiz kılan: Tablo bellekteyse, satırlar indeks sırasında duruyorsa ya da istenen her şey indeksteyse blok eşiği kalkar ya da kayar; kuralı tek başına bozan transaction'ı sıralanabilirlik kurtarmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: İndeks eşiğinin nedeni ve koşulları, toptancı örneğinin alt ve üst sınırı, günlüğün maliyet gerekçesi düzeltildi. PostgreSQL 19 belgeleri ve Berenson 1995 ham metinden açıldı; eşik, ayrı blok ve sıralama hesapları yeniden yapıldı.

### BOUN 40 · sozlu-anlatim-provasi-tahta-takip-sorusu-arastirma-yonu

- Fikir: Teknik bir iddia, hangi koşulda ve neden doğru olduğu ve koşul kalkınca ne olduğu yazıldığında tamdır; koşulsuz cümle yanlış olduğu durumu da kapsar.
- Geçersiz kılan: Soru ispat, adım adım izleme ya da kod istiyorsa veya iddia koşulsuz bir teoremse dört parça cevabın biçimini vermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Yazı sözlü görüşmeden yazılı cevaba çevrildi; başlık 'Bir Cevap Ne Zaman Tamdır?' oldu (eskisi kalkan tahta ve araştırma yönü bölümlerini adlandırıyordu). İki program sayfası açıldı, arama ağacı ve iki konum kodu yeniden çalıştırıldı.

### BOUN 41 · kapanis-zayif-nokta-haritasi-ve-son-hafta-plani

- Fikir: Bir konuyu bildiğini okurken gelen tanıdıklık değil, araya gün girdikten sonra metne bakmadan yazabildiğin cevap gösterir; kalan süre de bu yoklamada takıldığın sınav başlıklarına göre bölünür.
- Geçersiz kılan: Sınav dakikalar sonraysa yeniden okumak öndedir; hiç öğrenilmemiş konuda önce öğrenmek gerekir; deneyler kısa metin ve olgularla yapıldığı için ispat ve kod yazmaya aynı ölçüde aktarıldığı gösterilmedi.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Harita sınavın yedi başlığına göre yeniden kuruldu, iki şekil yeniden çizildi; takvimdeki 8. gün 7'ye, heap'in çıkarma sayıları 38/40/80'e düzeldi. Roediger–Karpicke 2006 ve 2008, Cepeda 2008, Dunlosky 2013 ham metinleri ile sınav sayfası açıldı.

### GS 1 · owasp-top-10-2025-i-okumak

- Fikir: Sıfır bulgu yalnız o taramada aranan zayıflıklar ve aranma koşulu hakkında konuşur; ürün iddiası, sürümlü ASVS gereksinimlerinden hangilerinin hangi kapsamda kanıtlandığı ve hangilerinin açıkta kaldığı birlikte yazılınca kurulur.
- Geçersiz kılan: Amaç iddia kurmak değil eğitim ya da öncelik seçmekse listenin kendisi doğru araçtır; hiçbir gereksinimde yazmayan bir riskte kanıt dosyası da susar.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Puanın formülle çıkmadığı iddiası düzeldi: on iki puan yeniden hesaplandı, OWASP sunumundaki tablo okundu. Kanıt kapısı ve IDOR testi yeniden yazılıp çalıştırıldı; iki şekil güncellendi. Tam metin yüzde 21 uzadı: artışın çoğu sıra tablosu, dört küme ve test ile kapının açıklaması.

### GS 2 · hata-yolunda-guvenlik-a10-2025

- Fikir: Yetki kararı alınamadığında belgeyi koruyan, hatanın yakalanması değil, yalnızca geçerli biçimde gelmiş açık bir iznin paylaşımı ilerletebilmesidir; 'ret değilse geç' koşulu kesintiyi de adı değişmiş bir alanı da izne çevirir.
- Geçersiz kılan: Politika servisi yanlış 'evet' diyorsa ya da bir yol denetimi hiç çağırmıyorsa korumaz; durmanın zararı yetkisiz erişimin zararını aşıyorsa kapalı kalmak doğru varsayılan olmaktan çıkar.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Hata matrisi ağ sınırından yeniden kuruldu ve yazıdaki kodla çalıştırıldı (17/17; bozuk istemcilerde beklenen satırlar düştü). İlk koddaki ret koşulu, giden kutusu sözü ve CWE sınıflaması düzeltildi. ASVS, RFC 9110, NIST, Kubernetes, nginx, Envoy ham metinleri okundu.

### GS 3 · tehdit-modelleme-guven-sinirini-cizmek

- Fikir: Bir verinin güvenilirliğini geldiği kanal değil onu kimin seçtiği belirler; güven sınırı da kullanıcının seçtiği verinin daha yetkili bir sürece vardığı yerdedir, bu yüzden iç kuyruktan gelen mesaj da sınırı geçer.
- Geçersiz kılan: Veriyi seçen ile işleyen süreç aynı yetkiyi taşıyorsa korunacak sınır yoktur; çizilmemiş bir akış için ise model hiçbir şey söylemez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: İmzanın türü kanıtladığı iddiası ve koşulsuz yol geçişi cümlesi düzeldi; yeniden yükleme yarışı ve iç içe bomba eklendi. S3, OWASP ve ASVS ham metinleri açıldı. Kod blokları yerel bir düzenekle çalıştırıldı: 9 testin 9'u geçti, sürüm sabitlenmeyince yarış testi düştü. Metin yaklaşık %24 uzadı; ekler üç yanlış iddiayı ve iki eksik tehdidi kapatıyor. 'Kanıt, kapsadığı kadar konuşur' atfı grep ile arandı; öteki yazılarda yanlış atıf kalmamış.

### GS 4 · guvenli-varsayilanlar-yapilandirma

- Fikir: Yazılmayan ayarın kararını varsayılanı yazan kişi verir; bu yüzden yokluk güvenli tarafa düşecek ya da süreci durduracak biçimde kodlanır ve etkin değer adına değil davranışına bakılarak sınanır.
- Geçersiz kılan: Güvenli tarafı olmayan ayarda varsayılan işe yaramaz, süreç durmalıdır; geçerli ama yanlış APP_ENV ve depoya da yazılmış yanlış değer bu düzenden geçer.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: İki ortamın eşitliği ile kayma ayrıldı, .NET eşiği hedef sürüme bağlandı, XXE anlatımı ve düzeltilmiş kod eklendi, Şekil 1 düzeldi. Kod blokları yardımcı işlevler yazılarak çalıştırıldı (15 test yeşil, kırılgan sürümde kanarya testi kırmızı); .NET, Express ve libxmljs2 deneyleri yeniden yapıldı. ARASTIRMA 29. bölümde bu yazıya düşen satır yok.

### GS 5 · git-zihinsel-modeli-dal-bir-isaretcidir

- Fikir: Dal içerik taşımaz, her an başka bir commit'i gösterebilen bir addır; bu yüzden bir yamanın bir dalda ya da imajda olduğu adla değil, o dalın gösterdiği ya da imajın kaydettiği commit'ten ebeveyn bağlarıyla yama commit'ine varılabildiği gösterilerek kanıtlanır.
- Geçersiz kılan: Klondaki geçmiş eksikse, aynı düzeltme başka bir commit kimliğiyle geldiyse ya da etkisi sonradan geri alındıysa ata ilişkisi yamanın içerikte olup olmadığını söylemez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Sürüm kapısı dal adını geçiriyordu; tam commit kimliği denetimi eklendi, kapının "hayır"ının anlamı ve Şekil 2'nin git switch satırı deneyle düzeltildi. Bütün bloklar Git 2.55'te yeniden çalıştırıldı (11/11 aynı), GitHub'ın 3 Aralık 2026 SHA-256 duyurusu ve Git 2.98.0 belgeleri açıldı, §29'daki iki satır (40 karakter, kural göndermesi) kapandı.

### GS 6 · uzak-depoyla-esitlenmek-fetch-pull-push

- Fikir: git status'un 'güncel' cevabı yerel dalı uzak depoyla değil, son iletişimde yazılmış origin/main kaydıyla karşılaştırır; bir sürüm kararını ancak adıyla ve başarıyla getirilmiş dalın yamayı içerdiği denetlenmiş tam commit kimliği taşır.
- Geçersiz kılan: origin asıl depo değil de çatalsa ya da uzak main zorla geri alınmışsa, taze ve başarılı bir getirme bile doğru commit'i göstermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Bütün bloklar Git 2.55.0 (Windows) ile yeniden çalıştırıldı, çıktılar tuttu. Yukarı akış yönü, push reddinin sahibi, pull varsayılanı ve aday işlevi düzeldi; bakım listesinde bu yazıya düşen üç satır (kimliksiz HTTPS, PIPESTATUS, Top 10 göndermesi) kapandı.

### GS 7 · ayrisan-gecmisi-birlestirmek-merge-rebase-squash

- Fikir: Merge, rebase ve squash aynı dosyaları bıraksa bile commit kimliklerini ve ata bağını farklı kaydeder; bir sonraki birleştirmenin tabanı, bir yamanın izi ve başkasının işi bu kayda bağlı olduğu için yöntem bir görünüm tercihi değildir.
- Geçersiz kılan: Commit'e senden başka kimse ve hiçbir kayıt dayanmıyorsa ya da dal birleşince kapanıyorsa yeniden yazmanın ve kurulmayan ata bağının bedeli yoktur.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Yöntemlerin hep aynı dosyaları verdiği izlenimi, patch-id tanımı, sürüm kapısı cümlesi ve anlamsal çatışma örneği düzeldi. On bir bloğun çıktısı temiz klasörde yazıdakiyle aynı çıktı; dört sessiz deney ve node testi yeniden koşuldu.

### GS 8 · kod-kaybetmeden-geri-almak

- Fikir: Geri almanın güvenli olup olmadığını komutun neyi değiştirdiği belirler: commit edilmiş iş yerel günlükten döner, edilmemiş iş dönmez, paylaşılmış geçmiş ise geri sarılmaz, ters yönde yeni bir commit'le düzeltilir.
- Geçersiz kılan: İçerik hiç commit edilmediyse, tek kopyası silinmiş bir klondaysa ya da günlük süresi dolduysa kurtarma işlemez; içerik bir sırsa geri döndürme onu geçmişten çıkarmaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Anahtarı göstermeyen `git show`, izlenmeyen dosyayı kaçıran `git stash` tarifi ve koşulsuz 'geri döndürmeyi geri döndür' kuralı düzeldi. Ayar bloğu dışındaki on iki blok, yeni kurtarma tarifi dâhil, Git 2.55.0 ile çalıştırıldı ve çıktılar yazıdakiyle aynı; main ağacı f59542e. İçerme denetimindeki 2.98.0 borcu sürüm notundan kapatıldı. Yeni metin öncekinden yaklaşık %17 uzun; fark kurtarma tarifi, ret sonrası yol ve iki hâlli yeniden birleştirme kuralında.

### GS 9 · github-ekip-akisi-push-pr-merge-dagitim

- Fikir: Yeşil kontrol ve onay, verildikleri andaki birleşimin ve farkın kanıtıdır; main'i koruyan, oluşacak birleşimin main ilerlemeden sınanması ve kontrolü tanımlayan dosyaların da sahibince onaylanmasıdır.
- Geçersiz kılan: Testi yazılmamış davranışta ve yönetici muafiyeti ya da dolaylı birleştirme gibi korumanın dışından geçen yollarda birleşimi önceden sınamak main'i korumaz.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Birleştirmenin hiçbir şeyi dağıtmadığı iddiası, bozuk CODEOWNERS satırının sonucu ve deneme birleştirmesinin hangi uçla kurulduğu düzeldi. Bütün komut blokları Git 2.55.0 ve Node 24.22.1 ile yeniden koştu, çıktılar metinle aynı. GitHub davranışları test deposunda denenmedi, belgeden ve herkese açık bir deponun API'sinden okundu.

### GS 10 · surum-ve-dagitim-etiket-github-release

- Fikir: Etiket, sürüm numarası ve imaj adı sonradan başka içeriğe verilebildiği için üretimde neyin çalıştığını, neye dönüleceğini ve düzeltmenin nereye girdiğini ad değil, dağıtım anında kaydedilen commit kimliği ve imaj özeti kanıtlar.
- Geçersiz kılan: Dağıtım anında kimlik ve özet kaydedilmediyse ya da eski çıktı silindiyse ayrışma çözülemez ve geri dönülemez; platform adı içeriğe kilitlediyse (değişmez Release etiketi) ad kanıt yerine geçer.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: git cherry işaretinin ve kanarya sınamasının sınırı düzeltildi; geri dönüş ile revert farkı iki denemeyle kuruldu; dağıtım betiği kayıtla karşılaştırıyor. Dokuz bash bloğu Git 2.55.0'da çalıştırıldı, çıktılar metinle aynı. §29'un bu yazıya düşen satırları (kilit dosyası, blog adresi, bash başlığı) kapandı.

### GS 11 · organizasyonda-erisim-roller-takimlar-en-az-yetki

- Fikir: Bir hesabın depodaki rolü yalnızca izin ekleyen kaynakların en yükseğidir; erişimi bitirmek için rolü üreten bütün kaynakları ve hesaba bağlı olmayan yolları bulup kapatmak gerekir.
- Geçersiz kılan: Roller birbirini kapsamıyorsa (Enterprise Cloud'un özel depo rolleri) en yüksek rol yetmez, yetkilerin birleşimi geçerlidir.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Erişim tablosu ve Şekil 1 üst takım kaynağını, ayrılık bölümü başka organizasyondaki çatalı içeriyor; sırların nasıl okunduğu ve deploy anahtarının main'e etkisi açıldı. GitHub belgeleri ve GraphQL şeması yeniden açıldı, erisim.ts üç girdiyle çalıştırıldı. ARASTIRMA 29'da bu yazıya düşen borç satırı bulunmadı.

### GS 12 · kurali-platforma-yazmak-ruleset-dal-korumasi-bypass

- Fikir: Bir dal ya da etiket kuralı ancak ref'i tutan platform onu ref'in gerçek adına uyguladığında ve dışına kimin, hangi izi bırakarak çıkabildiği bilindiğinde kural sayılır; 'Active' yazısı bunu kanıtlamaz.
- Geçersiz kılan: Kuralı değiştirebilen hesap ele geçirildiğinde kural onu durdurmaz, yalnızca iz bırakır; kural ayrıca commit'in dala hangi yoldan girdiğini denetler, incelemenin niteliğini denetlemez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-24
- Yazan: Opus 5.6
- Not: Karar kartının iki ölçütü (sıfır onaylı pull_request, korunan daldaki commit) ve etiket kimliği komutu düzeltildi. REST kuralları, webhook şeması, denetim olayları, sudo mode ve birleştirme yöntemleri ham metinden okundu; sekiz blok ve kartın negatif testi yeniden çalıştırıldı, çıktılar aynı. ARASTIRMA 29'da bu yazıya düşen açık satır yok.

### DB 1 · sorguyu-iki-kat-hizlandirdin-ekran-ne-kadar-hizlandi

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-01 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa eksik koşullar eklendi, ölçüm gerçek bir sorguyla yeniden yapıldı. Amdahl, Gustafson, Hill ile Marty, Yang ile Miller, CRISP ve EF Core kaynak kodu ham metinden okundu; 53 bulgunun 5'i düştü.

### DB 2 · kendi-makinende-40-ms-uretimde-900-ms

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-02 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa altı bilgi eklendi; hesap iki ayrı düzenekle ve üç veritabanı yoluyla sınandı. EF Core, SqlClient, Azure ve SQLite belgeleri ham metinden okundu; 61 bulgunun 5'i düştü.

### DB 3 · ortalamasi-100-ms-olan-yirmi-cagri

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-03 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa bağımsızlık koşulu eklendi, yönü sezdiren iki cümle çıktı; hesap yirmi ayrı süreçte 20.000 açılışla sınandı. Dean ile Barroso ham metinden okundu; 84 bulgunun 4'ü düştü.

### DB 4 · gunde-on-milyon-kayit-kac-sunucu-ister

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-04 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa beş koşul eklendi; çarpma bir dizüstünde günün hızında, bir saatlik pencerenin hızında ve tavanda sınandı. Bentley, Lazowska ve SqlClient belgesi açıldı; 100 bulgunun 5'i düştü.

### DB 5 · olcum-tahminden-on-kat-hizli-cikti

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-05 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa işin ne olduğu, kalem başına süre, ortalama kalem sayısı, beklemenin olmadığı ve deneme programının kodu eklendi; kayıt seçimi, sonucun kullanılması, ısınma ve yük aracının davranışı ölçülerek sınandı. Georges2007, Schroeder2006 ve wrk2 README'si ham metinden okundu; denetimde bir bulgu düştü.

### DB 6 · islem-sayisi-ayni-sure-ayni-mi

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-06 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa iki verinin boyu, önbelleğin boyu, bellekten okuma süresi, tek iş parçacığı ve "yok denecek kadar az" seçeneği eklendi; yerleşim, adreslerin önceden bilinmesi, küçük veri ve ortaya ekleme ölçülerek sınandı. Drepper2007, Intel2026, LukMowry1996 ve iki Microsoft sayfası ham metinden okundu; denetimde düşen bulgu yok.

### DB 7 · sinirsiz-butceyle-bir-terabaytlik-en-hizli-bellek-yapilabilir-mi

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-07 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa çekirdeğin hızı, karşılaştırılan önbellek, tek çekirdek, herhangi bir adres, birbirine bağlı okumalar ve üst üste dizme serbestliği eklendi; okuma süresi farklı boylarda ve okuma düzenlerinde ölçülerek sınandı. Intel2026, Ho2001, Bilardi2007, Denning2005 ve WulfMcKee1995 ham metinden okundu; denetimde iki bulgu düştü.

### DB 8 · isabet-orani-yuzde-99-dan-yuzde-98-e-indi

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-08 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa sorguların eşit ağırlığı, veritabanının başka işi olmadığı ve oranların tam değerleri eklendi; boş açılış benzetimle, eşzamanlı istekler ve okunan sayfalar sayımla sınandı. Nishtala2013, Ulrich2016 ve üç Microsoft belgesi ham metinden okundu; denetimde üç bulgu düştü.

### DB 9 · bu-veriyi-bellekte-tutmaya-deger-mi

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-09 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa sayfa boyu, iki birim fiyat, dolu bellek ve aşılmış ücretsiz pay eklendi; hesap başka sunucu çiftlerinin fiyatlarıyla, istek sayısı yerel SQL Server'da sınandı. Appuswamy2019, 1986 raporu ve AWS fiyat verileri ham metinden okundu; denetimde bir bulgu düştü.

### DB 10 · butun-istekler-bir-anda-durdu

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-10 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa toplayıcının sınırı, durdurarak çalıştığı, canlı verinin boyu, yeni kaydın giriş hızı ve geçici nesnelerin ömrü eklendi; canlı ve eski nesne sayısı, sınır, arka plan toplama ve düz dizi .NET 10'da sınandı. Ungar1984, Wilson1992, Cai2022 ile .NET ve CPython belgeleri ham metinden okundu; denetimde 2 bulgu düştü.

### DB 11 · veriyi-siraladin-dongu-hizlandi

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-11 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa dil, sürüm, iş parçacığı sayısı, değerlerin dağılımı ve sıralama süresinin ölçüme girmediği eklendi; diziliş, eşiği geçenlerin payı, dizi boyu, pahalı gövde ve üretilen makine kodu sınandı. Kocher2019, YehPatt1992, Fog2026, .NET kaynak kodu ve GCC belgesi ham metinden okundu; denetimde 2 bulgu düştü.

### DB 12 · sekiz-cekirdek-tek-cekirdekten-nasil-yavas-olur

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-12 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa artırım komutu, sayaçların dizilişi, dizinin başladığı adres, ayrı çekirdekler ve tek iş parçacığının süresi eklendi; süre farklı dizilişlerde, araya iş konarak ve düz artırımla sınandı. Drepper2007, BoloskyScott1993, IntelSDM2026 ve .NET kaynak kodu ham metinden okundu; denetimde üç bulgu düştü.

### DB 13 · fatura-numarasi-sunucuyu-ikiye-katlamak-neyi-degistirir

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-13 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa sunucu başına fatura sayısı, hiç boşalmayan kuyruk, kilit dışında iş olmadığı ve ikinci bir soru olarak bir faturanın süresi eklendi; istemci sayısı, seri sayısı, dizi nesnesi, toplu numara ve kilit dışı iş SQL Server'da sınandı. Amdahl1967, Vergi Usul Kanunu, 509 sıra no.lu tebliğ ve beş Microsoft sayfası ham metinden okundu; denetimde 2 bulgu düştü.

### DB 14 · sekiz-sunucudan-otuz-ikiye

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-14 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa bir satışın sunucuda nasıl işlendiği, adımların süreleri ve yük aracının düzeni eklendi; düzen tek makinede iş parçacıklarıyla sınandı. Gunther 2008 ile Boyd-Wickizer ve ark. 2012 ham metinden okundu, üç bulgu düştü.

### DB 15 · veriyi-ona-boldun-neden-on-kat-hizlanmadin

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-15 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılış, süresi ve müşterilere dökümü bilinen bir gece hesabına çevrildi; kuyruk sırası dört iş parçacığıyla, örnek sorgu SQL Server'da sınandı. DeWitt ve Gray 1992, DeWitt ve ark. 1992 (teknik rapor, bir bölümü) ile Dean ve Ghemawat 2004 ham metinden okundu, bir bulgu düştü.

### DB 16 · islemci-yuzde-5-istekler-sirada

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-16 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa iş parçacığı sayısının alt ve üst sınırla sabitlenmesi, kargo servisinin sınırsızlığı, istek başına işlemci işi ve çekirdek sayısı eklendi; hesap gerçek iş parçacıklarıyla, havuz boyu SQL Server'da sınandı. Little 1961 ile Welsh 2001 ham metinden okundu, 2 bulgu düştü.

### DB 17 · yuzde-80-doluluk-geriye-yuzde-20-pay-mi-kaldi

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-17 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa işin ortalama olduğu, isteklerin geliş biçimi ve yükün gün boyu düz olduğu eklendi; hesap benzetimle ve gerçek bir iş parçacığıyla sınandı. Harchol-Balter 2024, Whitt ve You 2019, Scully ve ark. 2020, Schroeder ve ark. 2006 ve Technion notunun ilgili sayfaları ham metinden okundu, bir bulgu düştü.

### DB 18 · yuku-dagitmak-icin-butun-kuyruklari-bilmek-gerekir-mi

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-18 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa özdeş ve boş sunucular, sırayla yerleşme, ortak sıra olmaması ve iki seçeneğin kodu eklendi; sayaçların yenilenme aralığı, kopya sayısı, iş sürelerinin farkı ve sunucunun aynı anda yaptığı iş sayısı benzetimle sınandı. Azar1994, Mitzenmacher2001, Mitzenmacher2000 ve YARP kodu ham metinden okundu, bir bulgu düştü.

### DB 19 · kampanya-bitti-yuk-dustu

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-19 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa kuyruğun sırası ve sınırı, istemcinin bekleme ve yineleme kuralı, servisin bırakılan denemeden habersiz oluşu ve başka koruma bulunmadığı eklendi; aynı düzen bağımsız benzetimlerle ve port açmayan gerçek zamanlı bir .NET programıyla sınandı. Bronson2021, Huang2022 ve SRE bölümü ham metinden okundu, üç bulgu düştü.

### DB 20 · araya-kuyruk-koyduk-sorun-cozuldu-mu-ertelendi-mi

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-20 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa kuyruğun boş başlaması, hızların sabit kalması, geliş sırası, yer yoksa ret ve yeniden gönderme olmaması eklendi, kapasiteyi büyütme önerisi ayrı bir soru oldu; hesap .NET'in bellek içi kuyruğunda küçültülmüş ölçekte sınandı. Gettys ve Nichols ile Nichols ve Jacobson makaleleri ham metinden (ders kopyaları) okundu, bir bulgu düştü.

### DB 21 · tek-tek-mi-yuzer-yuzer-mi

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-21 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa iki ayrı depo, geliş hızları, boş başlayan kuyruk, tek yazıcı ve yığın dolmadan yazmama koşulu eklendi; hesap benzetimle, diske zorlanan dosyada, gerçek bir kuyrukta ve SQL Server'da sınandı. DeWitt 1984'ün rapor sürümü ham metinden okundu, 1 bulgu düştü.

### DB 22 · birincil-anahtari-guid-yaptin

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-22 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa bellek payı, satır sayısı, GUID'i üreten çağrı, tek bağlantı ve başka indeks olmadığı eklendi; üç anahtar türü, geniş bellek, ayrı indeks ve tek büyük yığın SQL Server'da sınandı. O'Neil1996, RFC 9562 ve Microsoft sayfaları ham metinden okundu; denetimde 2 bulgu düştü.

### DB 23 · indeks-var-veritabani-neden-tabloyu-bastan-sona-okuyor

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-23 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa sayfa başına satır, siparişlerin dağınıklığı, tutarın indekste olmadığı, güncel istatistik ve sabit yazılan kampanya kodu eklendi; satır genişliği, bellekteki ve boş önbellekteki süre, tarih sırası, kapsayan indeks ve EF Core sorgusu denendi. Selinger1979, Tripp2009 ve Microsoft sayfaları ham metinden okundu; denetimde iki bulgu düştü.

### DB 24 · dun-40-ms-bugun-40-saniye

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-24 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa tablonun boyu, satırların dağınıklığı, verinin diskten geldiği, taramanın süresi ve kilit ile sıra beklemesinin olmadığı eklendi; çağrı sırası, yeniden planlama, eskimiş istatistik ve kapsayan indeks denendi. Leis2015 ve beş Microsoft sayfası ham metinden okundu; denetimde bir bulgu düştü.

### DB 25 · hat-on-kat-genisledi

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-25 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa sayfanın boyu, ping, yeni TLS 1.3 bağlantısı, hattın doluluğu ve kayıp olmadığı eklendi; hesap iki ayrı programda yeniden kuruldu, .NET istemcisinin gidiş dönüşleri ve gerçek bir site denendi. Patterson'ın sunumu, Singla2015, Meenan2016, yedi RFC ve Microsoft'un HttpClient sayfası ham metinden okundu; denetimde 1 bulgu düştü.

### DB 26 · binlerce-cekirdek-tek-islemciye-nasil-yenilir

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-26 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa iki tarafın ölçülmüş süresi, sabit bedel, verinin gidip döndüğü ve gönderimlerin üst üste binmediği eklendi; satır sayısı, hesabın ağırlığı, boş bırakılan kart, vektör komutları ve satırların dizilişi ölçülerek sınandı. Lee2010 ve iki NVIDIA kılavuzu ham metinden okundu; denetimde bir bulgu düştü.

### DB 27 · tepe-hizin-onda-birinde-kaldin

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-27 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa programın işi, verinin boyu, süre, yolun nasıl ölçüldüğü ve yeni işlemcide nelerin aynı kaldığı eklendi; çekirdek ekleme, okuma sırası ve yolun boş kaldığı iki döngü ölçülerek sınandı. Williams2009 yazar kopyasından, Gregg2017 kendi sayfasından okundu; denetimde üç bulgu düştü.

### DB 28 · sayiyi-toplamak-mi-getirmek-mi-daha-cok-enerji-harcar

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-28 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa sayının türü, verinin nereden ve nasıl okunduğu, işlemcinin türü ve boşta çekilen gücün dışarıda kaldığı eklendi, soru ikiye ayrıldı; döngülerin komutları makine kodundan sayıldı, enerji ölçülmedi. Yazının altı kaynağı da ham metinden okundu, denetimde bir bulgu düştü.

### DB 29 · hesap-veriye-giderse-hangi-sonuclarin-coker

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-29 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Açılışa tablonun boyu, üç hız, çiplerin süzüp toplayabildiği ve üç ayrı sorgu eklendi; SQL Server'da tek çekirdekli süzme, düz bellek okuma ve yazıdaki betik sınandı, bellek içinde işlem yapan donanım denenmedi. UPMEM ölçümleri (üç ön baskı), Meta'nın CXL makalesi, Tom's Hardware haberi ve Microsoft belgesi ham metinden okundu; denetimde bir bulgu düştü.

### DB 30 · sinav-hic-gormedigin-bir-sistemin-darbogazi

- Fikir ve geçersiz kılan: cevabı açık edeceği için yalnız [ARASTIRMA.md](../seri-darbogaz/ARASTIRMA.md) içinde, DB-30 bölümünün başında.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon yok
- Yazan: Opus 5.6
- Not: Sınav problemi seçildi, şartnameye uygun. Problemi iki bağımsız okur çözdü, biri çürütmeye çalıştı; yazının son hâli ayrıca sınandı.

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
- 15: tokenizer, hizasızlık
- 16: benchmark, standart hata
- 17: halüsinasyon
- 18: model düzenleme, bit
- 19: lora, rank, unutma
- 20: açık ağırlıklı model
- 21: istem, bağlam penceresi, sistem istemi
- 22: biçim duyarlılığı
- 23: örnekle öğrenme
- 24: sohbet şablonu, talimat hiyerarşisi
- 25: esnetme, pozisyon enterpolasyonu, yarn
- 26: anahtar-değer önbelleği, bellek bant genişliği
- 27: kuantizasyon, aykırı değer
- 28: iş hacmi, sürekli yığınlama, spekülatif üretim
- 29: anlamsal arama, sözcük eşleşmesi, yeniden sıralama
- 30: kısıtlı üretim, şema
- 31: akıl yürütme
- 32: düşünce zinciri
- 33: çıkarım anında hesap, doğrulayıcı
- 34: doğrulanabilir ödül, akıl yürüten model
- 35: öz-düzeltme, yanlış kabul, yanlış ret
- 36: öz-tutarlılık, ağaç araması
- 37: pekiştirmeli öğrenme, markov karar süreci, politika, değer işlevi, avantaj, kredi atama
- 38: süreç denetimi, sonuç denetimi
- 39: kalıcı bellek
- 40: görev ufku
- 41: rag, uzun kuyruk, dizin
- 42: getirme, ters dizin, bm25
- 43: vektör veritabanı, vektör dizini, dizin bulma oranı
- 44: parçalama, ortada kaybolma
- 45: kaynak sadakati, hakem model
- 46: çok adımlı soru, düşün-eyle-gözle döngüsü
- 47: işlev çağrısı
- 48: yorumlayıcı, ajan–bilgisayar arayüzü
- 49: mcp, sunucu, araç zehirleme
- 50: bilgi kesim tarihi
- 51: ajan, kontrol döngüsü
- 52: gerektiğinde ayrıştırma, hata döngüsü
- 53: çoklu ajan sistemi, tartışma
- 54: öğe konumlandırma, erişilebilirlik ağacı
- 55: yama, birim test, makul yama
- 56: ajan belleği
- 57: ajan değerlendirmesi, iskele, kısayol, hile oranı
- 58: istem enjeksiyonu, kum havuzu, en az ayrıcalık
- 59: devretmek, ajan özerkliği, aşırı güvenme
- 60: istem önbelleği, geçiş başına bedel
- 61: hizalama sorunu, vekil ödül, ödül hırsızlığı, hedef yanlış genellemesi
- 62: güvenlik eğitimi, aşırı güvenlik
- 63: jailbreak, kırmızı takım
- 64: ölçeklenebilir denetim, constitutional ai
- 65: kalibrasyon, ayırt etme
- 66: dalkavukluk, model karakteri
- 67: aldatma, hizalama taklidi, değerlendirme farkındalığı
- 68: marjinal risk, unutturma, taban
- 69: hesap eşiği, genel amaçlı model, sistemik risk
- 70: yetenek eşiği, güvenlik savunması
- 71: yapı geçerliliği
- 72: kirlilik, ezber, test görevine eğitim
- 73: kappa
- 74: mekanistik yorumlanabilirlik, devre, artık akış
- 75: özellik, süperpozisyon, seyrek otokodlayıcı
- 76: yönlendirme, sonda
- 77: neden atfı
- 78: beliren yetenek
- 79: dağılım kayması, düşmanca örnek
- 80: model kartı, sistem kartı
- 81: görüntü yaması, görüntü kodlayıcısı
- 82: akustik token, anlamsal token
- 83: difüzyon, kılavuzluk, fid
- 84: görüntü kodu
- 85: uzmanlar karışımı, kapı ağı
- 86: durum uzayı modeli
- 87: damıtma
- 88: yazma hızının tavanı, bellek payı, ısı sınırı
- 89: işlem yoğunluğu, sırt noktası
- 90: vat-saat, karbon yoğunluğu, ölçüm sınırı
- 91: matris, kosinüs benzerliği, nokta çarpım
- 92: özdeğer, tekil değer, tekil değer ayrışımı
- 93: olasılık dağılımı, beklenti, olabilirlik
- 94: şaşkınlık, entropi, nat, çapraz entropi, kl ıraksaması
- 95: gradyan, eğrilik, eniyileyici, koşul sayısı, momentum, adam
- 96: yanlılık, oynaklık, çift iniş
- 97: en yakın komşu, karar ağacı, torbalama, gradyan artırma, döndürmeye göre değişmezlik
- 98: ablasyon, taban çizgisi, hakemlik
- 99: arama bütçesi
- 100: ölçüm koşulu
- 101: p değeri, güven aralığı
- 102: veri sızıntısı, yayım yanlılığı
- 103: parametre sayımı, bağlanmış embedding, başlangıç kaybı
- 104: kaybın alt sınırı, basit tahminci
- 105: olabilirliğin yer değiştirmesi
- 106: eğitim durumu, aktivasyon belleği, aktivasyonları yeniden hesaplama, kullanım oranı
- 107: veri paralelliği, tensör paralelliği, boru hattı paralelliği, dizi paralelliği
- 108: çekirdek, birleştirme
- 109: kontrol noktası, kayıp sıçraması
- 110: dünya modeli
- 111: görme-dil-eylem modeli
- 112: felaket unutması
- 113: bilimsel aday, yanlış çıkarabilen sınama, rastgele örneklem
- 114: geri alma maliyeti, sınır model
- 115: sürüm sabitleme, geri alınamaz eylem
- 116: açık soru
- 117: yapay genel zekâ
- 118: yordam

**BOUN**

- 1: ikili arama, yazılı bilim sınavı
- 2: önerme, boş doğruluk, karşıt ters, karşı örnek, tanık
- 3: çelişkiyle ispat, karşıt tersiyle ispat, doğrudan ispat
- 4: tümevarım, özyineleme, taban durumu, güçlü tümevarım
- 5: küme, fonksiyon, birebir, örten, denklik bağıntısı, parçalanış, kısmi sıra
- 6: çarpma kuralı, iki yoldan sayma, güvercin yuvası ilkesi
- 7: graf, düğüm, kenar, döngü, ağaç, yaprak, derece
- 8: kapalılık, birleşme, birim eleman, ters eleman, grup, boolean cebiri
- 9: big-o, en kötü durum, sabit çarpan
- 10: dizi, bağlı liste, amortize maliyet, yığın, kuyruk
- 11: ikili arama ağacı, yükseklik
- 12: denge, dönüş, b-ağacı
- 13: heap, öncelik kuyruğu
- 14: hash tablosu, çakışma
- 15: birleştirmeli sıralama, hızlı sıralama, kararlılık, eksen, radix sıralaması
- 16: genişlik öncelikli arama, derinlik öncelikli arama, yönlü döngüsüz graf, komşuluk listesi, komşuluk matrisi
- 17: alt sınır, sıkı sınır
- 18: yineleme bağıntısı, master teoremi, özyineleme ağacı
- 19: döngü değişmezi, kısmi doğruluk, sonlanma, azalan ölçü
- 20: böl ve yönet, karatsuba yöntemi, medyan
- 21: açgözlü algoritma, değişim argümanı
- 22: dinamik programlama, alt problem
- 23: minimum kapsayan ağaç, gevşetme
- 24: karar ağacı, karşılaştırma modeli, rastgeleleştirilmiş algoritma, beklenen süre, iş ve açıklık
- 25: np, indirgeme, np-tam, durma problemi, sağlanabilirlik
- 26: çekirdek, kullanıcı kipi, sistem çağrısı, zamanlayıcı kesmesi
- 27: süreç, adres uzayı, bağlam anahtarı, iş parçacığı, yarış koşulu
- 28: dönüş süresi, tepki süresi, ilk gelen önce, en kısa iş önce, önkesme, açlık, round-robin, zaman dilimi, geri besleme kuyruğu
- 29: kilit, semafor, koşul değişkeni
- 30: güvenlik özelliği, canlılık özelliği
- 31: kilitlenme, kilit sırası, bankacı algoritması
- 32: sayfalama, sayfa tablosu, tlb, iç parçalanma, dış parçalanma
- 33: sanal bellek, sayfa hatası, fifo, lru, saat algoritması, çırpınma
- 34: inode, dizin
- 35: erişim denetim listesi, yetenek
- 36: dağılım, koşullu olasılık, beklenen değer, varyans
- 37: önbellek, yerellik, önbellek satırı, ortalama erişim süresi
- 38: sarkan işaretçi, yazarken kopyalama
- 39: indeks, transaction, sıralanabilirlik
- 40: bozulma noktası
- 41: kendini yoklama, aralıklı tekrar

**GS**

- 1: owasp top 10, asvs, kanıt dosyası, negatif test
- 2: karar alınamadı, fail-open, fail-closed, kısmi başarısızlık, giden kutusu, hata enjeksiyonu
- 3: tehdit modelleme, güven sınırı
- 4: güvenli varsayılan, yapılandırma kayması
- 5: commit, ebeveyn, commit kimliği, dal, ata, imaj, sığ klon
- 6: uzak depo, uzak izleme dalı, yukarı akış dalı, ileri sarma
- 7: birleştirme tabanı, birleştirme çatışması, birleştirme commit'i, rebase, squash
- 8: geri döndürme, reflog
- 9: deneme birleştirmesi, gerekli kontrol, birleştirme kuyruğu, codeowners, pr
- 10: sürüm etiketi, imaj özeti, geri dönüş
- 11: en az yetki, etkin rol, temel yetki, dış katkıcı, deploy anahtarı
- 12: ruleset, bypass

**DB**

- 1: pay, üst sınır, kritik yol, amdahl yasası
- 2: iş ve bekleme, gidiş dönüş, kartezyen çoğalma
- 3: dağılım, yüzdelik, kuyruk gecikmesi, yedek istek
- 4: birim maliyet, büyüklük mertebesi, tepe/ortalama oranı
- 5: silinen iş, ısınma, eşgüdümlü atlama
- 6: önbellek satırı, uzamsal yerellik, ön getirme
- 7: bellek hiyerarşisi, zamansal yerellik, bellek duvarı
- 8: ıska oranı, çalışma kümesi, soğuk başlangıç
- 9: başabaş noktası, yer kirası, erişim ücreti, son gib'ın getirisi
- 10: canlı küme, duraklama, kuşak varsayımı
- 11: dallanma tahmini, tahmini çalıştırma, yanlış tahminin bedeli
- 12: önbellek tutarlılığı, yanlış paylaşım, satır sahipliği
- 13: sıralı bölüm, kilit tutma süresi, performans aracı olarak iş kuralı
- 14: çekişme, eşgüdüm bedeli, tepe noktası
- 15: bölümleme anahtarı, yük çarpıklığı, geride kalan görev
- 16: little yasası, eşzamanlılık ve paralellik, havuz
- 17: doluluk, değişkenlik, bekleme eğrisi
- 18: iki seçeneğin gücü, bayat bilgi ve sürü davranışı, yakınlık
- 19: faydalı iş hacmi, büyütme çarpanı, metastabil arıza
- 20: geri basınç, sınırlı kuyruk, geçici dalga ile kalıcı fazlalık
- 21: sabit ve değişken bedel, grup kesinleştirme, uyarlamalı yığın
- 22: sayfa bölünmesi, yazma yerelliği, lsm ağacı
- 23: seçicilik, satır araması, kapsayan indeks, geçiş noktası
- 24: satır sayısı tahmini, parametreye göre saklanan plan, sağlam seçim
- 25: bant genişliği ile gecikme, yavaş başlangıç, bant ile gecikmenin çarpımı
- 26: gecikme odaklı ve iş hacmi odaklı işlemci, boşaltma başabaşı, dallanma ayrışması
- 27: işlem yoğunluğu, çatı çizgisi, bellekle ve hesapla sınırlı iş
- 28: işlem başına enerji, güç duvarı, özelleşmenin başabaşı
- 29: bellek içinde işlem, değişen maliyet terimi, yer değiştiren darboğaz
<!-- /terimler -->
