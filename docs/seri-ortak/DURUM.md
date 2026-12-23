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
| AI | 118 | 3 | 3 | 3 | 3 | 115 |
| BOUN | 41 | 2 | 2 | 2 | 2 | 39 |
| GS | 12 | 2 | 2 | 2 | 2 | 10 |
| **Hepsi** | 171 | 7 | 7 | 7 | 7 | 164 |

Sıradaki yazı: AI: AI 1 · tahmin-makinesi-yapay-zekaya-ilk-bakis · BOUN: BOUN 3 · ispat-teknikleri-dogrudan-celiskiyle-karsi-ornekle · GS: GS 1 · owasp-top-10-2025-i-okumak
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

### AI 5 · sonraki-kelimeyi-tahmin-etmek-dil-modelinin-dogusu

- Fikir: Dili modellemek, metnin her yerinde sıradaki token'a olasılık vermektir; bunu dizileri sayarak yapmak geçmiş uzadıkça birebir eşleşme kalmadığı için tıkanır, tahminle birlikte öğrenilen vektörler ise bir diziden öğrenileni hiç görülmemiş benzerine taşıdığı için tıkanmaz.
- Geçersiz kılan: Kelimenin kendisi eğitimde geçmediyse ya da ağ derlemi ezberleyecek kadar uzun eğitildiyse taşıma çöker; düşük perplexity de ancak aynı, görülmemiş metinde ve aynı parçalamayla karşılaştırma sağlar, bir görevin yapılabildiğini göstermez.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: N-gram'ın neyi aradığı, sinir ağının neden genellediği, perplexity'nin neyi ölçtüğü ve GPT-3'ü bigram'dan neyin ayırdığı düzeltildi; Bengio'nun kazancı %24 yerine %19, Shannon'ın deneyi 129 harf yerine doğru deneyin 102 simgesi oldu. On bir kaynağın ham metni açıldı; iki sayılık vektörlü küçük bir ağ 30 başlangıçla eğitildi (yeni Şekil 4), seri içi dizi kapsaması ve bütün hesaplar yeniden yapıldı.

### AI 7 · transformer-modern-dil-modellerinin-mimarisi

- Fikir: Dikkat getirdiğini yalnız ortalar; onu her konumda ayrı işleyen bir katmanla eşleyip çıktıyı girdinin üstüne eklemek üst üste konabilen bir blok verir ve hiçbir konum aynı katmandaki öbürünü beklemediği için bilinen bir metnin bütün konumları tek geçişte işlenir.
- Geçersiz kılan: Model kendi metnini yazarken her adım bir önceki token'ı bekler; dizi çok uzadığında da karesel büyüyen skorlar hesabı ve belleği doldurur.
- Durum: okundu · tam metin düzenlendi · özet yazıldı · anlam denetlendi · kapı geçti · revizyon 2026-12-23
- Yazan: Opus 5.6
- Not: Öz-dikkat ile yinelemeli katmanın işi aynı ölçüyle yeniden hesaplandı, bloğun iki parçalı oluşunun nedeni ve çeviri kolunun farkı düzeltildi. Press, Haviv, Liu, Wang ve Llama 3 metinleri açıldı; kaynakçaya üç kaynak eklendi.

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

- 5: dil modeli, bigram, perplexity
- 7: dikkat, transformer, blok, ileri beslemeli katman, artık bağlantı, dikkat başı, pozisyon kodlaması, nedensel maske, token
- 94: şaşkınlık, entropi, bit, nat, dağılım, çapraz entropi, kl ıraksaması, ampirik dağılım

**BOUN**

- 1: ikili arama, yazılı bilim sınavı
- 2: önerme, boş doğruluk, karşıt ters, karşı örnek, tanık

**GS**

- 2: karar alınamadı, fail-open, fail-closed, kısmi başarısızlık, giden kutusu, hata enjeksiyonu
- 5: commit, ebeveyn, commit kimliği, dal, ata, imaj, sığ klon
<!-- /terimler -->
