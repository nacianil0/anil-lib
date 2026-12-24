# BOUN serisi: kaldığı yerden devam kaydı

Bu dosya, seriyi hiç bilmeyen yeni bir sohbetin "Mülakat Aynası: Boğaziçi CmpE" serisinin elden
geçirilmesini doğru adımdan sürdürmesi için yazıldı. İş 2026-12-23'te, ilk iki yazıdan sonra site
sahibinin kararıyla ertelendi; yarım kalmış yazı yok. Kullanıcı “BOUN serisine devam et” dediğinde bu
dosyayı baştan sona oku, sonra **[İlk adım](#ilk-adım)** bölümünden başla. Kayıt kendiliğinden ya da
zamanlanmış olarak çalıştırılmaz.

## Amaç

Yayındaki 41 yazıyı eski modeller yazdı. Her yazı baştan sona elden geçirilir ve ona özgün bir
**öğretici özet** yazılır. Okur iki metinden birini ya da ikisini okur: özet tek başına fikri, nedenini,
kullanımını ve sınırını verir; tam metin ayrıntıyı. Fark okurken hissedilmeli: "akıcı görünüp
açıklamayan" yerler kapanır, hesap yeniden yapılır, kuşkulu iddianın kaynağı ham metinden açılır, iyi
çalışan bölüm fark olsun diye değiştirilmez. Yeni yazı, sıra, slug, adres ve erişim değişikliği yoktur.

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

Tabloyu `python -X utf8 tools/series/ozet-akisi/devam.py boun --write` yeniler (`al.py` kendiliğinden
çağırır). "Bulgu", haritada bekleyen kusur sayısıdır.

<!-- durum:bas -->

41 yazı: 2 bitti, 0 yarım, 39 başlanmadı. Sıradaki: 3, “İspat Teknikleri: Doğrudan, Çelişkiyle, Karşı Örnekle”.

| # | Yazı | Durum | Bulgu (yüksek/orta/düşük) | Özetinde açacağı terimler |
|---|---|---|---|---|
| 1 | Yazılı Bilim Sınavı: Ne Bekleniyor, Bu Seri Nasıl Çalışıyor? | bitti | kapandı | yazılı bilim sınavı, ikili arama |
| 2 | Önermeler ve Niceleyiciler: Mantığın Dili | bitti | kapandı | önerme, boş doğruluk, karşıt ters, karşı örnek, tanık |
| 3 | İspat Teknikleri: Doğrudan, Çelişkiyle, Karşı Örnekle | başlanmadı | 5/18/20 | çelişkiyle ispat, karşıt tersiyle ispat |
| 4 | Tümevarım ve Özyineleme: Aynı Fikrin İki Yüzü | başlanmadı | 6/11/20 | tümevarım, özyineleme, taban durumu |
| 5 | Kümeler, Fonksiyonlar ve Bağıntılar | başlanmadı | 6/30/14 | küme, fonksiyon, birebir, denklik bağıntısı, parçalanış |
| 6 | Sayma: Kombinatoriğin Temel Araçları | başlanmadı | 4/19/9 | çarpma kuralı, güvercin yuvası ilkesi |
| 7 | Graflar ve Ağaçlar: Tanımlar ve İlk İspatlar | başlanmadı | 2/16/18 | düğüm, kenar, derece, ağaç |
| 8 | Cebirsel Yapılar ve Boolean Cebiri | başlanmadı | 7/19/19 | birleşme, birim eleman, grup |
| 9 | Karmaşıklık: Big-O ile Düşünmeye Başlamak | başlanmadı | 4/20/22 | big-o, en kötü durum, sabit çarpan |
| 10 | Diziler, Bağlı Listeler, Yığın ve Kuyruk | başlanmadı | 3/24/15 | yığın, kuyruk, bağlı liste, amortize maliyet |
| 11 | Ağaçlar ve İkili Arama Ağaçları | başlanmadı | 4/17/16 | ikili arama ağacı, yükseklik |
| 12 | Dengeli Arama: AVL'den B-Ağacına | başlanmadı | 3/17/14 | denge, b-ağacı |
| 13 | Heap ve Öncelik Kuyruğu | başlanmadı | 4/19/18 | heap, öncelik kuyruğu |
| 14 | Hashing: Sabit Zamanın Bedeli | başlanmadı | 4/23/11 | hash tablosu, çakışma |
| 15 | Sıralama Algoritmaları: Karşılaştırmalı ve Ötesi | başlanmadı | 5/20/13 | birleştirmeli sıralama, hızlı sıralama |
| 16 | Graf Temsilleri, BFS ve DFS | başlanmadı | 4/20/22 | genişlik öncelikli arama, derinlik öncelikli arama, yönlü döngüsüz graf |
| 17 | Asimptotik Analiz: Tanımlar ve İspatlı Karşılaştırma | başlanmadı | 4/15/28 | alt sınır, sıkı sınır |
| 18 | Yinelemeler ve Master Teoremi | başlanmadı | 4/17/18 | yineleme bağıntısı, master teoremi |
| 19 | Doğruluk: Döngü Değişmezleriyle İspat | başlanmadı | 4/26/15 | döngü değişmezi |
| 20 | Böl ve Yönet: Kazanç Nereden Gelir? | başlanmadı | 5/21/17 | böl ve yönet |
| 21 | Açgözlü Algoritmalar: Ne Zaman ve Neden Çalışır? | başlanmadı | 2/17/24 | açgözlü algoritma, değişim argümanı |
| 22 | Dinamik Programlama: Alt Problemi Bulmak | başlanmadı | 5/15/23 | dinamik programlama, alt problem |
| 23 | Graf Algoritmaları: MST ve En Kısa Yollar | başlanmadı | 6/25/18 | minimum kapsayan ağaç, gevşetme |
| 24 | Alt Sınırlar, Olasılıksal ve Paralel Algoritmalar | başlanmadı | 6/22/16 | rastgeleleştirilmiş algoritma, iş ve açıklık |
| 25 | NP-Tamlık: Hesaplamanın Sınırları | başlanmadı | 6/34/17 | np, indirgeme, np-tam |
| 26 | İşletim Sistemi Nedir? Çekirdek, Sistem Çağrısı, Evrim | başlanmadı | 6/27/17 | çekirdek, kullanıcı kipi, sistem çağrısı |
| 27 | Süreçler ve İş Parçacıkları | başlanmadı | 5/22/25 | süreç, iş parçacığı, bağlam anahtarı, adres uzayı, yarış koşulu |
| 28 | CPU Zamanlama: Ölçütler, Kurallar ve Geri Besleme | başlanmadı | 6/18/24 | round-robin, en kısa iş önce |
| 29 | Senkronizasyon: Kilit, Semafor ve Monitör | başlanmadı | 5/27/22 | kilit, semafor, koşul değişkeni |
| 30 | Klasik Eşzamanlılık Problemleri: Çözümü Savunmak | başlanmadı | 9/20/22 | güvenlik özelliği, canlılık özelliği |
| 31 | Kilitlenme: Koşullar ve Stratejiler | başlanmadı | 6/32/22 | kilitlenme, kilit sırası |
| 32 | Bellek Yönetimi: Adres Çevirisi ve Sayfalama | başlanmadı | 4/19/25 | sayfalama, sayfa tablosu, tlb |
| 33 | Sanal Bellek: Talep Sayfalama ve Değiştirme | başlanmadı | 4/22/22 | sayfa hatası, lru |
| 34 | Dosya Sistemleri ve Giriş/Çıkış | başlanmadı | 8/13/16 | inode, dizin |
| 35 | Koruma, Güvenlik ve Linux Somutlaması | başlanmadı | 7/27/17 | erişim denetim listesi, yetenek |
| 36 | Olasılık ve İstatistik: Mülakat İçin Çekirdek | başlanmadı | 9/24/10 | koşullu olasılık, dağılım, beklenen değer |
| 37 | Bilgisayar Organizasyonu: OS'nin Altındaki Makine | başlanmadı | 7/21/22 | önbellek, yerellik |
| 38 | C ve Bellek: Sistem Programlama Penceresi | başlanmadı | 9/25/21 | sarkan işaretçi, yazarken kopyalama |
| 39 | Veritabanları: İlişkisel Model, İndeks ve Transaction | başlanmadı | 6/34/17 | indeks, transaction |
| 40 | Sözlü Anlatım Provası: Tahta, Takip Sorusu, Araştırma Yönü | başlanmadı | 11/21/6 | — |
| 41 | Kapanış: Zayıf Nokta Haritası ve Son Hafta Planı | başlanmadı | 9/33/15 | — |

<!-- durum:son -->

## İlk adım

Bütün komutlar deponun kökünde, Git Bash'te çalışır. Site sahibinin çalıştığı checkout'ta dal değiştirme;
ayrı bir klonda çalış.

1. **Sınav sayfalarını yeniden aç.** Aşağıdaki [sınav bilgisi](#sınav-bilgisi) 2026-12-23'te doğrulandı.
   İki adresi aç ve karşılaştır. Değiştiyse önce BOUN 1'i, `SOZLESME.md` §4'ü ve bu dosyayı düzelt.
2. **Klonu ve yazım kopyasını kur.**
   ```bash
   git fetch origin && git switch -c feature/boun-ozet origin/main
   corepack pnpm install --frozen-lockfile
   node tools/series/ozet-akisi/kopya.cjs
   ```
3. **İlk grubu yazdır:** BOUN 3–12.
   ```bash
   node tools/series/ozet-akisi/uret.cjs boun-1 "BOUN 3-12" boun:3-12
   ```
   Basılan yolu Workflow aracına `scriptPath` olarak ver. Bu işte Workflow kullanmayı site sahibi istedi.
   Betik her yazı için bir yazar, yalnız özeti gören bir okur, tam metinle karşılaştıran bir denetçi ve bir
   düzeltici çalıştırır, en çok üç tur döner. Girdisi hazırdır: haritayı ya da kaynakları yeniden çıkartma.
4. **Onaylananları al, kapılardan geçir.**
   ```bash
   python -X utf8 tools/series/ozet-akisi/al.py boun:3-12
   bash tools/series/ozet-akisi/kapi.sh
   PUBLIC_LAUNCH=1 corepack pnpm build && corepack pnpm test:e2e
   ```
   Denetçi ile yalnız özeti gören okur kararlarını çalışma klasöründeki `yazim/boun-NNN-denetim.json`
   dosyasına yazar. `al.py` onayı olmayan yazıyı nedeniyle söyleyip atlar, ötekileri alır. Atlanan yazının
   bulgularını oku, düzelt ya da yazıyı tek başına yeniden koş. Bir yazıyı aldıktan sonra depoda düzelttiysen
   `al.py` onu ezmez: düzeltmeyi yazım kopyasına taşı, yeniden denetlet, sonra yalnız onu `--uzerine-yaz`
   ile al.
5. **Özetleri sırayla kendin oku** (1–12), 3, 4 ve 7. ölçütlere bak. Kusur kalıpsa önce `rehber.md`'yi
   düzelt, sonra sonraki grubu başlat.
6. **Yayımla.** `main`'e gönderme izni 2026-12-23'teki sohbete aitti; yeni sohbet ilk göndermeden önce bir kez
   sorar. `main`'e giden her commit canlı siteyi günceller. Gönderdikten sonra
   `node tools/series/ozet-akisi/canli-kontrol.mjs <canlı adres> <commit>`; bozulursa `git revert`.
7. Sonraki gruplar: 13–22, 23–32, 33–41. Bitince `kopya.cjs --sil`.

Yazı başına ölçülen maliyet yaklaşık 1,6 milyon ağırlıklı tokendı; on yazı 14 ajanla yan yana yürür.

## Nerede ne var

| Ne | Nerede |
|---|---|
| Harita ve denetim: her yazının fikri, cevapladığı soru, terimleri, bulguları (alıntı, kanıt, öneri), yeniden yapılmış hesapları, kaynağı açılmış iddiaları, ona gönderme yapanlar, iyi çalışan yerleri | `devam/harita/boun-NNN.json` |
| Kaynak doğrulama sonuçları | aynı dosyada `iddialar` (kaynak adresi, durum, ham metnin söylediği) |
| Terim defteri: hangi özet hangi terimi açar | `devam/terimler.json` |
| BOUN 1 ve 2'nin yazar raporları, öteki yazılar için bıraktıkları notlar (`baska_yazi`) | `devam/yazim/` |
| Haritaların andığı küçük deneyler (10, 16 ve 28. yazılar) | `devam/deney/` |
| Yazıların fikri, durumu, yazanı | [DURUM.md](../seri-ortak/DURUM.md) |
| Kaynak defteri, eski bakım turları | [ARASTIRMA.md](ARASTIRMA.md) |

`paket.py` bunların bir yazıya gereken parçasını tek dosyada toplar; başka yazarların notları da pakete
kendiliğinden girer.

## Sınav bilgisi

2026-12-23'te resmî sayfalardan doğrulandı. Sayfa metinleri depoya alınmadı.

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

- **BOUN 1'in başlığı değişti** ("Yazılı Bilim Sınavı: Ne Bekleniyor, Bu Seri Nasıl Çalışıyor?"), çünkü
  eskisi kalkmış bir sınavı anlatıyordu. Slug aynı kaldı: okurun adresi ve kaydı ona bağlı. Aynı nedenle iki
  başlık da değişti: "Kapı çalınmadan önce" → "Sınav kâğıdını açmadan önce", "On beş dakikanın aritmetiği" →
  "Üç saatin aritmetiği".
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

## Bilinen kusurlar

- **BOUN 1'in özeti uzun** (724 kelime). İçeriği sınandı ve doğru; seriye dönünce yarısına indirilip yeniden
  sınanmalı. BOUN 2'ninki yaklaşık 500 kelime, yerinde.
- **3–41 arası yazılar eski hâlleriyle yayında.** 6, 10, 25, 36, 39, 40 ve 41 sözlü mülakatı yer yer bugünün
  kuralı gibi anlatıyor; 40'ın konusu sözlü provası, doktora sözlüsüne ve yazılı cevabı sesli denemeye göre
  yeniden kurulmalı. Başlık yalnız bugün yanlışsa değişir.
- **BOUN 10, 13 ve 41** terimlerin İngilizcesini "sınav İngilizce" diye gerekçelendiriyor; dil yayımlanmadı.
- **Yol haritasındaki iki faz adı** ("Mülakatın Dili: Matematiksel Temel ve İspat", "Destekleyici Temeller ve
  Mülakat Provası") eski sınavdan kalma. Okurun adresi değişmediği için bekletildi.
- Haritalar 2026-12-23'teki metne göre çıkarıldı. O günden sonra değişen bir iddia (sürüm, tarih, sayfa)
  görürsen kaynağına yeniden bak.
- `erisim-matrisi.svg` koyu temada: mavi zemindeki tek "—" 3,99:1, eşik 4,5:1. Yazıya sıra gelince `--text-muted` yap;
  445 şeklin kalan küçük yazıları üç temada eşiğin üstünde (24 Aralık 2026 ölçümü).
