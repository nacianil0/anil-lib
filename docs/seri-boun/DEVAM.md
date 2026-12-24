# BOUN serisi: devam kaydı

2026-12-23'te başlayan elden geçirme 2026-12-24'te bitti: "Mülakat Aynası: Boğaziçi CmpE" serisinin 41
yazısının tam metni düzeltildi, hepsine öğretici özet yazıldı ve hepsi bağımsız okur ile denetçiden geçti.
Elden geçirilecek yazı kalmadı. Kullanıcı “BOUN serisine devam et” derse bunu söyle ve ne istediğini sor:
yeni yazı mı, bir yazının düzeltilmesi mi, yoksa değişen sınav bilgisinin işlenmesi mi? Kayıt kendiliğinden ya
da zamanlanmış olarak çalıştırılmaz.

## Kalite ölçütleri

Kuralların tamamı [STANDART.md](../seri-ortak/STANDART.md) dosyasında, yazarın ve denetçinin iş tarifi
[ozet-akisi](../../tools/series/ozet-akisi/README.md) klasöründedir. Bir yazı şu koşullarda biter:

1. Özet tek başına üç soruya cevap verir: fikir ne ve neden doğru, benzer durumda nasıl kullanılır, ne
   zaman geçmez. Tam metni görmemiş bir okur bunu yalnız özetten yapabilmiştir.
2. Özetteki her olgu, sayı ve koşul tam metinle aynıdır. Bunu yazarı olmayan bir denetçi, hesapları
   yeniden yaparak doğrulamıştır; yüksek ya da orta önemde açık bulgu kalmamıştır.
3. Özette açıklanmadan geçen her uzmanlık terimi bu serinin daha önceki bir özetinde açılmıştır.
4. Özet, sıradaki yazının cevabını vermez. Tam metnin girişi özeti yinelemez.
5. Anlamı değiştiren düzeltme birincil kaynaktan doğrulanmış ve tarihlenmiştir; okurun öğrendiği değiştiyse
   `revised_at` ile `revision_note` konmuştur.
6. Eski metinden üretilen örnek okur kayıtlarında (konum, vurgu) "yanlış yer" sıfırdır.
7. Arka arkaya üç özet aynı cümle kalıbıyla açılmaz; on özet yan yana ortak bir iskelet göstermez. Bunu
   ana oturum özetleri sırayla okuyarak denetler.

Seri şu koşullarda biter: 41 özet onaylı, özetler baştan sona bir kez arka arkaya okunmuş,
`src/lib/content/series-ozet.test.ts` içindeki `COMPLETE` listesine `"boun"` eklenmiş, bütün testler geçmiş,
canlı site kontrol edilmiş.

## Yazı yazı durum

<!-- durum:bas -->

41 yazı: 41 bitti, 0 yarım, 0 başlanmadı. Seri bitti.

| # | Yazı | Durum | Bulgu (yüksek/orta/düşük) | Özetinde açacağı terimler |
|---|---|---|---|---|
| 1 | Yazılı Bilim Sınavı: Ne Bekleniyor, Bu Seri Nasıl Çalışıyor? | bitti | kapandı | yazılı bilim sınavı, ikili arama |
| 2 | Önermeler ve Niceleyiciler: Mantığın Dili | bitti | kapandı | önerme, boş doğruluk, karşıt ters, karşı örnek, tanık |
| 3 | İspat Teknikleri: Doğrudan, Çelişkiyle, Karşı Örnekle | bitti | kapandı | çelişkiyle ispat, karşıt tersiyle ispat |
| 4 | Tümevarım ve Özyineleme: Aynı Fikrin İki Yüzü | bitti | kapandı | tümevarım, özyineleme, taban durumu |
| 5 | Kümeler, Fonksiyonlar ve Bağıntılar | bitti | kapandı | küme, fonksiyon, birebir, denklik bağıntısı, parçalanış |
| 6 | Sayma: Kombinatoriğin Temel Araçları | bitti | kapandı | çarpma kuralı, güvercin yuvası ilkesi |
| 7 | Graflar ve Ağaçlar: Tanımlar ve İlk İspatlar | bitti | kapandı | düğüm, kenar, derece, ağaç |
| 8 | Cebirsel Yapılar ve Boolean Cebiri | bitti | kapandı | birleşme, birim eleman, grup |
| 9 | Karmaşıklık: Big-O ile Düşünmeye Başlamak | bitti | kapandı | big-o, en kötü durum, sabit çarpan |
| 10 | Diziler, Bağlı Listeler, Yığın ve Kuyruk | bitti | kapandı | yığın, kuyruk, bağlı liste, amortize maliyet |
| 11 | Ağaçlar ve İkili Arama Ağaçları | bitti | kapandı | ikili arama ağacı, yükseklik |
| 12 | Dengeli Arama: AVL'den B-Ağacına | bitti | kapandı | denge, b-ağacı |
| 13 | Heap ve Öncelik Kuyruğu | bitti | kapandı | heap, öncelik kuyruğu |
| 14 | Hashing: Sabit Zamanın Bedeli | bitti | kapandı | hash tablosu, çakışma |
| 15 | Sıralama Algoritmaları: Karşılaştırmalı ve Ötesi | bitti | kapandı | birleştirmeli sıralama, hızlı sıralama |
| 16 | Graf Temsilleri, BFS ve DFS | bitti | kapandı | genişlik öncelikli arama, derinlik öncelikli arama, yönlü döngüsüz graf |
| 17 | Asimptotik Analiz: Tanımlar ve İspatlı Karşılaştırma | bitti | kapandı | alt sınır, sıkı sınır |
| 18 | Yinelemeler ve Master Teoremi | bitti | kapandı | yineleme bağıntısı, master teoremi |
| 19 | Doğruluk: Döngü Değişmezleriyle İspat | bitti | kapandı | döngü değişmezi |
| 20 | Böl ve Yönet: Kazanç Nereden Gelir? | bitti | kapandı | böl ve yönet |
| 21 | Açgözlü Algoritmalar: Ne Zaman ve Neden Çalışır? | bitti | kapandı | açgözlü algoritma, değişim argümanı |
| 22 | Dinamik Programlama: Alt Problemi Bulmak | bitti | kapandı | dinamik programlama, alt problem |
| 23 | Graf Algoritmaları: MST ve En Kısa Yollar | bitti | kapandı | minimum kapsayan ağaç, gevşetme |
| 24 | Alt Sınırlar, Olasılıksal ve Paralel Algoritmalar | bitti | kapandı | rastgeleleştirilmiş algoritma, iş ve açıklık |
| 25 | NP-Tamlık: Hesaplamanın Sınırları | bitti | kapandı | np, indirgeme, np-tam |
| 26 | İşletim Sistemi Nedir? Çekirdek, Sistem Çağrısı, Evrim | bitti | kapandı | çekirdek, kullanıcı kipi, sistem çağrısı |
| 27 | Süreçler ve İş Parçacıkları | bitti | kapandı | süreç, iş parçacığı, bağlam anahtarı, adres uzayı, yarış koşulu |
| 28 | CPU Zamanlama: Ölçütler, Kurallar ve Geri Besleme | bitti | kapandı | round-robin, en kısa iş önce |
| 29 | Senkronizasyon: Kilit, Semafor ve Monitör | bitti | kapandı | kilit, semafor, koşul değişkeni |
| 30 | Klasik Eşzamanlılık Problemleri: Çözümü Savunmak | bitti | kapandı | güvenlik özelliği, canlılık özelliği |
| 31 | Kilitlenme: Koşullar ve Stratejiler | bitti | kapandı | kilitlenme, kilit sırası |
| 32 | Bellek Yönetimi: Adres Çevirisi ve Sayfalama | bitti | kapandı | sayfalama, sayfa tablosu, tlb |
| 33 | Sanal Bellek: Talep Sayfalama ve Değiştirme | bitti | kapandı | sayfa hatası, lru |
| 34 | Dosya Sistemleri ve Giriş/Çıkış | bitti | kapandı | inode, dizin |
| 35 | Koruma, Güvenlik ve Linux Somutlaması | bitti | kapandı | erişim denetim listesi, yetenek |
| 36 | Olasılık ve İstatistik: Sınav İçin Çekirdek | bitti | kapandı | koşullu olasılık, dağılım, beklenen değer |
| 37 | Bilgisayar Organizasyonu: OS'nin Altındaki Makine | bitti | kapandı | önbellek, yerellik |
| 38 | C ve Bellek: Sistem Programlama Penceresi | bitti | kapandı | sarkan işaretçi, yazarken kopyalama |
| 39 | Veritabanları: İlişkisel Model, İndeks ve Transaction | bitti | kapandı | indeks, transaction |
| 40 | Bir Cevap Ne Zaman Tamdır? İddia, Koşul, Mekanizma, Bozulma Noktası | bitti | kapandı | — |
| 41 | Kapanış: Zayıf Nokta Haritası ve Son Hafta Planı | bitti | kapandı | — |

<!-- durum:son -->

## Bir yazı düzeltilecekse

Bütün komutlar deponun kökünde, Git Bash'te çalışır. Site sahibinin çalıştığı checkout'ta dal değiştirme;
ayrı bir klonda çalış.

1. **Sınav sayfalarını aç**, aşağıdaki [sınav bilgisi](#sınav-bilgisi) ile karşılaştır. Değiştiyse önce BOUN 1'i,
   `SOZLESME.md` §4'ü ve bu dosyayı düzelt.
2. **Klonu ve yazım kopyasını kur.**
   ```bash
   git fetch origin && git switch -c feature/boun-duzeltme origin/main
   corepack pnpm install --frozen-lockfile
   node tools/series/ozet-akisi/kopya.cjs
   ```
3. **Yazıyı yazdır ve sınat.** `node tools/series/ozet-akisi/uret.cjs <ad> "<açıklama>" boun:<sıra>`; basılan yolu
   Workflow aracına `scriptPath` olarak ver. Yazı kapısı karşılaştırmayı `c6948b1` commit'ine göre yapar; o günden
   sonra yayımlanan bir yazıda `--taban=HEAD` gerekir (`yollar.cjs` ve `yollar.py` içindeki `TABAN` birlikte değişir).
4. **Al, kapılardan geçir, yayımla.** `al.py boun:<sıra>`, `kapi.sh`, yapı ve tarayıcı testleri; sonra
   `canli-kontrol.mjs <canlı adres> <commit>`. `main`'e gönderme izni her sohbette yeniden sorulur.
5. **Ona gönderme yapan yazılara bak.** Yazarlar başka yazılar için not bırakır (`baska_yazi`); alıntılanan
   cümle hedefte hâlâ duruyorsa düzelt.

Yazı başına ölçülen maliyet yaklaşık 1,3–1,6 milyon ağırlıklı tokendı; on yazı 14 ajanla yaklaşık yirmi dakikada bitti.

## Nerede ne var

| Ne | Nerede |
|---|---|
| Harita ve denetim: her yazının fikri, sorusu, terimleri, eski metindeki bulgular, yeniden yapılmış hesaplar, kaynağı açılmış iddialar | `devam/harita/boun-NNN.json` |
| Terim defteri: hangi özet hangi terimi açar | `devam/terimler.json` |
| Haritaların andığı küçük deneyler (10, 16 ve 28. yazılar) | `devam/deney/` |
| Yazıların fikri, geçmediği yer, düzeltilenler, yazan model | [DURUM.md](../seri-ortak/DURUM.md) |
| Kaynak defteri, eski bakım turları | [ARASTIRMA.md](ARASTIRMA.md) |

## Sınav bilgisi

2026-12-23'te resmî sayfalardan doğrulandı, 2026-12-24'te yeniden okundu; değişmemişti. Sayfa metinleri depoya alınmadı.

- `https://cmpe.bogazici.edu.tr/graduate/ms-program/` (sayfanın değişiklik tarihi 2026-12-20): yüksek lisansta
  bütün adaylar **yazılı** bilimsel sınava girer. 12 sorudan 6'sı çözülür: bilgisayara ve programlamaya
  giriş bölümünün 3 sorusu zorunludur, kalan 3 soru mühendislik matematiği (lineer cebir, olasılık ve
  istatistik; 3 soru) ile ileri konulardan (veri yapıları ve algoritmalar, işletim sistemleri, sayısal
  tasarım, ayrık yapılar; 6 soru) seçilir. Sınavın dili yazmaz.
- `https://adaylar.bogazici.edu.tr/tr-TR/Sayfa/Basvuru/Lisansustu/Bilgisayar_Muhendisligi`: 2026 sınavı 25
  Aralık, 09.00–12.00. Yazılıya ön değerlendirmeyi geçenler çağrılır. Doktorada aynı yazılı ve 28 Aralık'ta
  sözlü var.
- `https://cmpe.bogazici.edu.tr/graduate/phd-program`: **sözlü yalnız yüksek lisansta kalktı**; doktorada
  yazılıyı geçen sözlüye girer.
- `https://cmpe.bogazici.edu.tr/docs/ms/` hâlâ sözlüyü anlatıyordu; tarih taşıyan birinci sayfa esas alındı.
  Değişikliğin kaynağı `bouncmpe/bouncmpe.github.io` deposunun 236 numaralı değişiklik önerisidir (15 Aralık 2026).

## Kararlar ve gerekçeleri

- **Üç yazının ve iki fazın adı değişti**, çünkü kalkmış bir sınavı anlatıyorlardı; slug'lar ve faz kimlikleri aynı
  kaldı, okurun adresi ve kaydı onlara bağlı. 1: "Yazılı Bilim Sınavı: Ne Bekleniyor, Bu Seri Nasıl Çalışıyor?"
  (yazıdaki iki başlık da değişti: "Sınav kâğıdını açmadan önce", "Üç saatin aritmetiği"). 36: "Olasılık ve İstatistik:
  Sınav İçin Çekirdek". 40: "Bir Cevap Ne Zaman Tamdır? İddia, Koşul, Mekanizma, Bozulma Noktası"; tahta ve araştırma
  yönü bölümleri de kalktı. Fazlar: "Sınavın Dili: Matematiksel Temel ve İspat", "Destekleyici Temeller ve Sınav Provası".
- **"## Mülakatta nasıl görünür" başlığı 41 yazıda da kalır**, okurun kayıtlı yeri başlığa bağlı. Altındaki
  metin konuyu açıklama, çözme ve ispatlama becerisi olarak kurulur; sözlü sınav bugünün yüksek lisans
  kuralı gibi anlatılmaz.
- **Seriye konu eklenmedi.** Sınavın programlamaya giriş ve lineer cebir konuları ile sayısal tasarımın
  büyük kısmı seride yok; bu, ilk yazıda ve seri sayfasında okura söyleniyor.
- **Özet 300–550 kelime.** Site sahibinin örneği 300 kelimeydi. Uzunluk hedef değil: bir paragraf çıkınca
  üç sorudan biri cevapsız kalmıyorsa paragraf fazladır.
- **Terim defteri elle kuruldu**, yazı başına en çok beş çekirdek terim. Sözcük eşleştirerek üretilen ilk
  sürüm eş anlamlıları kaçırdı, on yazıya hiç terim vermedi.
- **Yazan ile onaylayan ayrıdır**, üçüncü kişi yalnız özeti görür. Yazarın kendi işini onayladığı ilk
  denemede kaçan kusurların çoğunu bu ikisi buldu.

## Denenip tutmayan yollar

- **En yüksek eforla ve bütün dosyalar verilerek yazdırmak:** yazı başına 4–10 kat pahalı çıktı ve her denetim
  turunda özet şişti (bir özet 1.034 kelimeye ulaştı). Şimdiki akışta her ajan tek dosyalık paketini okur, efor
  yüksektir ama en yüksek değildir, düzeltme turunda özet uzamaz.
- **Aynı işi iki koşuya vermek:** iki uçtan birbirine yürüyen iki harita koşusu ortadaki yazıları iki kez
  çıkardı. Her yazının tek sahibi olur.
- **`.claude/agents/` altında özel ajan türü:** açık oturumda tanınmadı. Akış varsayılan ajan türünü kullanır.
- **Başlığı yalnız yazının başındaki alanda değiştirmek:** katalogla ayrışınca sayfa 500 verdi. Araç artık başlığı
  da eşitliyor; başlık değişen yazının sayfası yine de açılıp bakılır.
- **Yazım kopyasını klasör olarak silmek:** paylaşılan `node_modules` bağlantısının içine girebilir. `kopya.cjs --sil`
  önce bağlantıyı kaldırır.

## Bilinen kusurlar ve doğrulanamayanlar

- **Serinin adı** ("Mülakat Aynası") eski sınavdan kaldı; ad değişikliği site sahibinin kararı.
- **Sınavın biçimi yayımlanmadı:** soruların açık uçlu olup olmadığı, puanlama ve sınavın dili bilinmiyor; yazılar
  bunu varsayım diye söylüyor.
- **Seride olmayan sınav konuları:** programlamaya giriş (zorunlu üç soru), lineer cebir, sayısal tasarımın büyük
  kısmı ve sanal makineler (CMPE322 izlencesinde bir hafta).
- Bölümün izlence sayfaları (`registration.bogazici.edu.tr/ais`) betikle çizildiği için ham metinleri okunamadı;
  onlara dayanan künyeler 23 Aralık 2026'daki okumadan geliyor.
