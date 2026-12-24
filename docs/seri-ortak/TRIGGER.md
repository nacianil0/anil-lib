# Serileri sürdürme: buradan başla

Bu dosya, önceki sohbeti hiç görmemiş bir oturum için yazıldı; yalnız bunu okuyup doğru adımdan sürdürebilirsin.
İşi her zaman kullanıcı başlatır. Dosya kendiliğinden ya da zamanlanmış olarak çalıştırılmaz.

## Amaç

Anıl Lib, site sahibinin önce kendisi için kurduğu Türkçe öğrenme sitesidir: `https://anil-lib.vercel.app`. Site
sahibi aynı zamanda serilerin okurudur; aşağıda ondan "kullanıcı" diye söz ediliyor. Her yazının iki metni vardır:
ayrıntılı **tam metin** ve fikri, nedenini ve sınırını tek başına öğreten **öğretici özet**. 23–24 Aralık 2026'daki iş,
eski modellerin yazdığı yazıları baştan sona düzeltmek, hepsine özet yazmak ve Darboğaz serisini üretmekti. O iş bitti.
Bundan sonrası yeni yazı üretimi ya da tek tek düzeltmedir.

## Seri başına durum (24 Aralık 2026)

| Seri | İçerik ve adres | Biten | Kalan |
|---|---|---|---|
| Yapay Zekâ | `content/series`, `/seri` | 118 | 0 |
| BOUN | `content/series-boun`, `/boun` | 41 | 0 |
| Güven Sınırı | `content/series-guvenlik`, `/guvenlik` | 12 | 13 yeni yazı (13–25), hiçbiri başlanmadı |
| Darboğaz | `content/series-darbogaz`, `/darbogaz` | 30 | 0 |
| Değişmez | yalnız `content/series-degismez/roadmap.json` | 0 | 30 yeni yazı; sözleşmesi ve kod kaydı da yok |
| Kanıt Yükü | yalnız `content/series-kanit/roadmap.json` | 0 | 30 yeni yazı; sözleşmesi ve kod kaydı da yok |

"Biten" şu demektir: tam metin elden geçti ya da yeni yazıldı, özeti onaylı, yazarı olmayan bir okur ile bir denetçi
sınadı, `main`'de ve canlıda. Yarım kalmış yazı yok.

## Sıradaki ilk somut adım

1. Aşağıdaki "Durumu doğrula" komutlarını çalıştır. Beklenenden farklı bir çıktı varsa önce onu açıkla.
2. Kullanıcı ne istediğini söylediyse onu yap. Yalnız "devam et" dediyse sırada **Güven Sınırı 13 ve 14** var:
   [seri-guvenlik/TRIGGER.md](../seri-guvenlik/TRIGGER.md) dosyasını baştan sona izle. Her çağrıda iki yazı ve iki özet
   üretir, sonra durur. Sıradaki yazıların tasarımı `docs/seri-guvenlik/YOL-HARITASI.md`'de hazır.
3. Değişmez ve Kanıt Yükü'ne kullanıcı istemeden başlama. İlk iş, Darboğaz'ınki örnek alınarak sözleşmeyi yazmaktır.

Bir yazının düzeltilmesi istenirse yol [seri-boun/DEVAM.md](../seri-boun/DEVAM.md) "Bir yazı düzeltilecekse"
bölümündedir ve dört seri için aynıdır.

## Okunacak dosyalar

Sırayla ve yalnız gerekeni oku:

1. [STANDART.md](STANDART.md): bütün serilerin ortak yazı ve özet kuralları (15 KB).
2. Çalışacağın serinin `SOZLESME.md`'si, sonra `HANDOFF.md`'sinin başı.
3. `YOL-HARITASI.md`'den yalnız yazacağın yazının kaydı.
4. `.wolf/cerebrum.md`: arayüz kararları ve yinelenmeyecek hatalar.

[DURUM.md](DURUM.md) 200 KB'dir; bütünüyle okuma. Tek yazının kaydı: `grep -A8 "^### BOUN 30 " docs/seri-ortak/DURUM.md`.
Darboğaz, Değişmez ve Kanıt Yükü'nün `YOL-HARITASI.md` dosyaları cevapları içerir.

## Komutlar ve beklenen çıktıları

Hepsi deponun kökünde, Git Bash'te çalışır. Node 24 ve `corepack` gerekir.

**Durumu doğrula** (bir dakikadan kısa):

| Komut | Beklenen |
|---|---|
| `git fetch origin && git rev-parse main origin/main` | iki satır aynı |
| `git status --porcelain --untracked-files=all` | boş; yeni oturumda OpenWolf kancası `.wolf/memory.md`'ye başlık yazdığı için yalnız o dosya görünebilir |
| `corepack pnpm install --frozen-lockfile` | hatasız biter |
| `node tools/series/ozet-durum.cjs \| tail -1` | `Sıradaki — AI: kalmadı · BOUN: kalmadı · GS: kalmadı · DB: kalmadı` |
| `node tools/series/check-series-ozet.cjs --series=boun` | `Sorun yok.` (`ai`, `guvenlik` ve `darbogaz` için de) |

**Yayından önceki kapılar:**

| Komut | Beklenen |
|---|---|
| `bash tools/series/ozet-akisi/kapi.sh` | 25 satır `[tamam]`, çıkış kodu 0; birim testleri, tip denetimi ve eslint içindedir (3–4 dakika) |
| `PUBLIC_LAUNCH=1 corepack pnpm build` | çıkış kodu 0 |
| `corepack pnpm test:e2e` | veritabanı istemeyen testler geçer; hesap ve eşitleme testleri veritabanı yoksa atlanır |

Veritabanı isteyen 61 test, Neon'un yerine geçen yerel bir düzenekle koşar; kurulumu depo dışındaki
`sinama-duzenegi` klasöründe (aşağıda). 24 Aralık'taki son tam koşu: 277 geçti, 3'ü koşulu oluşmadığı için atlandı, düşen yok (`877f255`).

**Yayımla ve denetle:**

```bash
git fetch origin                       # origin/main ilerlediyse önce onu kendi dalına al
git push origin HEAD:main              # force yok
SHA=$(git rev-parse origin/main)       # hemen sabitle, sonra 90 saniye bekle
node tools/series/ozet-akisi/canli-kontrol.mjs https://anil-lib.vercel.app $SHA   # 51/51 geçti
```

`main`'e giren her commit canlı siteyi günceller ve bekleyen migration'ı canlı veritabanında çalıştırır. Canlı denetim
bozuk çıkarsa hemen `git revert` ve yeniden push.

## Kullanıcının geçerli kuralları

- **Cevap gizliliği.** Kullanıcı Darboğaz'ın okurudur ve önce kendi tahminini yapar: "cevapları ve sınav problemlerini
  sohbete, görev listesine, commit veya PR metnine yazma." Aynı kural Değişmez ve Kanıt Yükü için de geçerlidir.
  Darboğaz ekran görüntüsü cevabın başladığı yerde biter; özetinin görüntüsü verilmez.
- **Git.** Force push, `reset --hard` ve `git clean -x` yok. Uzak dal silmek onay ister. Commit, PR, belge ve yazıya yapay
  zekâ imzası ya da atfı eklenmez. Git kimliği değiştirilmez.
- **Depo herkese açıktır.** Anahtar, kişisel bilgi ve kişisel dosya yolu yazılmaz.
- **Değişmeyenler.** Yazı kimliği, slug, sıra, adres, erişim ve seri adı; değişmesi gerekiyorsa sor. Yazı başlığı yalnız
  bugünkü gerçeği yanlış söylüyorsa değişir. Arşiv (`/read`, `content/articles`, `content/catalog.json`) korunur.
- **Yazım.** Bir yazıyı tek ajan yazar ve kendi işini onaylamaz. Bütün ajanlar Opus 5.6 olur, her biri modelini sonucuna
  yazar; başka modelden gelen sonuç yeniden yaptırılır. İddia araç özetinden değil kaynağın ham metninden doğrulanır.
  Doğrulanamayan iddia uydurulmaz; çıkar ya da belirsizliğiyle yazılır. Bot duvarı ve güvenlik filtresi aşılmaz, kaydedilir.
- **Ana oturumun işi.** Git, katalog, durum kaydı, `.wolf`, migration, build, portlar ve yayın ajana verilmez. Özetleri
  sırayla okuyup terim zincirini, erken verilen cevabı ve kalıplaşmayı ana oturum denetler.
- **Arayüz.** `.wolf/cerebrum.md`'deki kararlar durur. Hiçbir ayar ya da bilgi silinmez. Ayarlar, İçindekiler ve soru
  kutularında 1366×768'de kaydırma çubuğu çıkmaz; aynı işi yapan seçiciler her yerde aynı görünür.
- **Kullanım.** Ücretli kullanım kredisi açılmaz. Kullanıcı 24 Aralık'ta kullanım limitini başka işe ayırdı: açıkça
  istemedikçe ajan ya da workflow başlatma.

**İzinler.** 23 Aralık 2026'da seri işi için verilen izin: kapılardan geçen parçayı onay ve PR beklemeden, force
kullanmadan `main`'e göndermek; yerelde denenmiş, ekleyici ve geri alınabilir migration'ı canlı veritabanına uygulamak;
her push'tan sonra canlıyı denetlemek ve bozulursa hemen geri almak. Bu izin o işe aitti. Yeni sohbet ilk push'tan önce bir
kez sorar. Canlı veriye doğrudan yazmak, erişimi genişletmek ve yeni ücretli hizmet açmak her zaman sorulur.

## Token'ı koruyan çalışma biçimi

- Tek bir düzeltme için akış kurma: metni ve özeti elle düzelt, `sync-series-hashes.cjs --write` ile `ozet-onayla.cjs --write`
  çalıştır, bir kez bağımsız denetlet, kapılardan geçir.
- Çok yazılık işte [ozet-akisi](../../tools/series/ozet-akisi/README.md) kullanılır: her ajan yalnız kendi yazısının paketini
  okur, yazan ajan düzeltmeyi de yapar, ikinci turda yalnız değişen yer sınanır. İki turda kapanmayan bulguyu yeni ajan
  açmadan ana oturum karara bağlar.
- Sayma, biçim, hash ve bağlantı denetimi betiğin işidir, ajanın değil. Aynı işi iki ajana verme.
- Ölçülen maliyet: yazı başına 1,3–1,6 milyon ağırlıklı token; on yazı yaklaşık yirmi dakika.
- Yapıyı ve tarayıcı testlerini her yazıda değil, birlikte yayımlanan yazılar için bir kez koş. Yanında ajan çalışırken testleri
  dörtten çok şeride bölme; zaman aşımı üretir. Durdurduğun bir koşunun alt süreçlerini de kapat, yoksa aynı `.next`
  klasörüne iki yapı yazar.
- Komut çıktısını kısalt. Bu depoda `git diff` ve `git add` her dosya için satır sonu uyarısı basar: `2>/dev/null` ekle.
- Limitte duran workflow'u baştan başlatma, kayıtlı sonuçlarından sürdür. Bekleyen işi yoklama; bitince haber gelir.

## Açık sorunlar

**Kullanıcının kararını bekleyenler**

- Uzak dal `feature/ozet-okuma`: bütün işi `main`'de, silinebilir.
- Darboğaz README'de ve ana sayfanın herkese açık yüzünde anılmıyor. README'nin seri tablosu da eski.
- Özetteki bir paragraftan tam metindeki karşılığına bağ yok; siteyi ilk kez gören iki okur da aradı.
- Seri adı "Mülakat Aynası" kalkmış sözlü sınavdan kaldı. Darboğaz 11, 12, 22 ve 29'un başlıkları cevabın yönünü sezdiriyor.
- Hesapsız okumayı yeni hesaba taşımak, telefonda iki yana yaslamayı kapatmak, bilinmeyen adrese giriş yerine 404 vermek,
  ayrı bir hata rengi, yönetim tarihlerinde Türkiye saati, "işaret" ile "vurgu" için tek sözcük.
- Giriş ve hesap güvenliğiyle ilgili öneriler depo dışındaki `guvenlik-onerileri.md` dosyasında, çünkü depo herkese açık.

**Bilinen kusurlar**

- Darboğaz 7, 14, 18 ve 19'un kaynakçası okurun göremeyeceği deneme dosyalarını anıyor.
- Arşivde: "tamamlandı" işareti kaldırılınca yeniden geliyor, içeriğe geç bağlantısı ve dokunuşla işaretleme aksıyor.
- İki geniş hizalı BOUN bloğu telefonda yatay kayar; bilerek bırakıldı.
- 24 Aralık'ta değişen BOUN, Güven Sınırı ve Darboğaz şekillerinin renk kontrastı toplu ölçülmedi; yazarlar açık ve koyu
  temada gözle baktı.

**Doğrulanamayanlar**

- Canlıdaki migration'lar başarılı dağıtımdan çıkarsandı, veritabanına bakılmadı. Hesap akışları canlı sitede denenmedi.
- Gerçek telefon, Safari ve Firefox denenmedi; testler Chromium'da koşar.
- Darboğaz 30'un son hâlini baştan sona çözecek bağımsız okuru güvenlik filtresi durdurdu; hesabı denetçi ve ana oturum
  yeniden yaptı. Darboğaz'da gerçek ağ, üretim sunucusu ve HTTP dayanıklılık paketi denenmedi.
- Güven Sınırı'nın GitHub davranışları belgeden ve yerel depodan geliyor; gerçek bir organizasyonda denenmedi.
- Açılamayan kaynaklar: `rand.org`, `science.org`, `iso.org` ve OpenReview (bot denetimi), LBNL 2024 raporu. Bölümün izlence
  sayfaları (`registration.bogazici.edu.tr/ais`) betikle okunamıyor. Yayıncı sayfaları betiğe 403 verir; künyeleri DOI kaydından
  doğrulandı.
- BOUN sınavının soru biçimi, puanlaması ve dili yayımlanmadı; yazılar bunu varsayım diye söylüyor.

## Dallar

Kapıdan geçemediği için bekleyen iş yok. `origin`'de `main` dışında iki dal var:

| Dal | İçinde ne var | Ne yapılır |
|---|---|---|
| `wip/hesap-tur2` | Hesap, gizlilik ve yönetim ekranlarının ilk arayüz denemesi (3 commit). Aynı iş `main`'e başka bir uygulamayla girdi; dal yalnız kaybolmasın diye gönderildi | Birleştirme. Kullanıcı isterse silinir |
| `feature/ozet-okuma` | 23–24 Aralık işinin eski ara dalı; bütün commit'leri `main`'de | Kullanıcı isterse silinir |

Yerelde bir de `feature/ozet-sesleri` var: Yapay Zekâ özetlerini seslendiren ayrı bir oturumun işi, kullanıcının isteğiyle durdu ve
commit'lenmedi. Worktree'sine, dalına ve ses dosyalarına dokunma.

## Depo dışındaki dosyalar

`C:\dev\anil-lib-notlar` klasörü git'e girmez ve **cevap içerir**: kullanıcıya gösterme, sohbete aktarma, depoya kopyalama.

| Yol | Ne |
|---|---|
| `anil-lib-uc-seri-agent-devri.md` | Darboğaz, Değişmez ve Kanıt Yükü'nün kullanıcıdan gelen devri: 90 yazının soruları, **cevapları**, kaynakları. "Devir durumu" bölümü 23 Aralık'ta kaldı; güncel durum bu dosyadadır |
| `anil-lib-uc-seri-tasarimi.md` | Üç serinin tasarımı; **cevap içerir** |
| `calisma-verisi/darbogaz/` | Darboğaz'ın yazı başına kaynak, ölçüm ve denetim notları ile deney kodu; **cevap ve sınav çözümü içerir** |
| `calisma-verisi/harita-ai/` | Yapay Zekâ yazılarının eski metin üstünden çıkarılmış haritaları ve açılmış kaynakları |
| `calisma-verisi/yazim/` | Yazarların raporları |
| `guvenlik-onerileri.md` | Kullanıcının kararını bekleyen giriş ve hesap güvenliği önerileri |
| `sinama-duzenegi/` | Veritabanlı testler için yerel düzenek; `OKU.md` ile başlar |
| `openwolf-ham/` | OpenWolf'un ajanların geçici dosyalarından kendiliğinden tuttuğu ham günlük; yerel yol içerdiği için depoya girmedi |
