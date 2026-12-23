# Özet ve Tam metin: iki görünümlü okuma — tasarım

Tarih: 2026-12-23
Durum: uygulanıyor. Onay adımlarındaki kararlar görev belgesinin ölçütlerine göre verildi.

## 1. Amaç

Okur bir seriyi yalnız öğretici özetleri okuyarak izleyebilmeli, merak ettiği yerde tam metne geçmeli, sonra özetlerle
kaldığı yerden sürmeli. Tam metinler yeniden yazıldığı için eski konumlar ve vurgular da yeni metinde ya doğru yere
gitmeli ya da bulunamadığını söylemeli.

Hedef olmayanlar: arşive özet, özette vurgu ve yer imi, yeni rota, yeni panel, özet için model çağrısı.

## 2. Bugünkü durum ve kısıtlar

- Yazılar her istekte diskten okunur; erişim denetimi sayfada, içerikten önce yapılır.
- `/seri/<slug>` hesapsız açılır, alt yolu girişe yönlenir. Yeni rota erişim kuralını değiştirir.
- Okuma kaydı tek parça `localStorage` kaydıdır ve katı şemayla okunur. Tanımadığı kayıt türü ya da sürüm, eski sekmede
  bütün kaydı boş sayar.
- İlerleme yazı kimliğine göre tek kayıttır; son yazan kaydın tamamını ezer.
- `/gizlilik`, hesapsız okumada çerez yazılmadığını söyler.
- `recordPosition` oran 0,9'u geçince yazıyı tamamlar; ekrana sığan metnin oranı ilk ölçümde 1'dir.

## 3. Yaklaşımlar

**Görünüm**

| Yol | Neden seçildi / elendi |
|---|---|
| Tek sayfa, iki gövde, `?gorunum=ozet\|tam` | **Seçildi.** Erişim ve rota aynı kalır, geçiş anında olur, geri tuşu ve doğrudan bağlantı çalışır |
| `/seri/<slug>/ozet` rotası | Erişim kuralını ve rotaları değiştirir; geçişte sunucuya gider |
| Tercihi çerezde tutup sunucuda tek gövde basmak | `/gizlilik` sözünü bozar |

**Özet ilerlemesi**

| Yol | Neden seçildi / elendi |
|---|---|
| Aynı ilerleme deposunda ayrı kimlik: `<articleId>~ozet` | **Seçildi.** Şema, tablo ve uç aynı kalır, migration yoktur. Eski sekme kaydı saklar ama göstermez. Son yazan kural yalnız kendi kaydını ezer |
| Yazının kaydına yeni alanlar | Eski istemci alanları siler; bir cihazdaki özet ötekindeki tam metin konumunu ezer |
| Yeni kayıt türü ya da yeni tablo | Eski sekmede bütün kaydı geçersiz kılar ya da ikinci bir eşitleme yolu ve migration ister |

**Değişen metinde konum ve vurgu**

| Yol | Neden seçildi / elendi |
|---|---|
| Kayıt biçimi aynı; çözümlemede bağlam ve fark payı aranır | **Seçildi.** Eldeki kayıtlar yeniden yazılmaz, geri alınabilir |
| Metne sabit paragraf kimliği koymak | Eldeki kayıtlara yaramaz, bütün yazılara elle bakım ekler |

## 4. İçerik ve üretim

- Özet dosyası: `content/<seri>/ozetler/<slug>.md`. Üst veri: `article_id`, `slug`, `source_hash` (özetin onaylandığı
  tam metnin `content_hash`'i), `approved_at`, `explains` (bu özetin açıkladığı terimler), `relies_on` (açıklamadan
  kullandığı terimler).
- Gövdede başlık, görsel ve ham HTML olmaz: başlık kimlikleri ve SVG kimlikleri tam metninkiyle çakışır.
- `summary` alanının adı belgelerde "kısa tanıtım"dır; "öğretici özet" yalnız bu dosyadır. Kodda `summary` ve `ozet`.
- `check-series-ozet.cjs` beş durumda düşer: özet yok, başka yazıya ait, iki yazıda aynı, tam metinden kopya, tam metin
  sonradan değişmiş. Ayrıca `relies_on` terimlerinin daha önceki bir özette açıklandığını denetler.
- `ozet-onayla.cjs` adı verilen özetlerin `source_hash`'ini günceller; toplu onay seçeneği yoktur. Hash eşitleme aracı
  özet dosyasına dokunmaz, yalnız hangisinin yeniden okunacağını söyler.
- Aynı denetim `pnpm test` içinde de koşar; eskimiş özet `pnpm check`'i düşürür.

## 5. Okuyucu

**Görünüm**

- Sunucu iki gövdeyi de aynı erişim denetiminden sonra basar. Tam metin DOM'da önce gelir. Özet okunamazsa sunucu
  `console.error` yazar, sayfa tam metni açar ve özet isteyen okura bir cümle gösterir.
- Görünüm sırası: `?place`, `?highlight` ya da bir başlık adresi (`#…`) varsa tam metin → `?gorunum` → kayıtlı tercih →
  tam metin.
- Boyanmadan önce `<head>` betiği istenen görünümü `html[data-reading-view]` niteliğine yazar; gövdelerin ve görünüme
  bağlı denetimlerin görünürlüğünü yalnız CSS belirler. Böylece öbür görünüm hiç boyanmaz.
- Tercih `anil-lib:reader-preferences:v1` kaydında `readingView` olarak durur ve yalnız okur seçince yazılır. Aynı yazı
  içinde geri ve ileri gitmek de seçimdir; bağlantıyla gelmek değildir.
- Geçiş, tarayıcı geçmişine bir kayıt ekler ve önceki kaydı kendi görünümüyle damgalar (`history.state.gorunum`; Next'in
  kendi alanları korunur, yeni kayda yalnız bizimkiler yazılır). İkinci geçiş yeni kayıt açmaz, `history.back()` ile
  ilkine döner; iki görünüm arasında gidip gelmek Geri tuşunu doldurmaz.
- Özet görünümünde sonraki, önceki ve liste bağlantıları `?gorunum=ozet` taşır; tam metinde bağlantılar eskisi gibidir.
- Yer: iki görünümün konumu ayrı saklanır. Geçişte ziyaret içindeki paragraf bellekten, yoksa kayıttan aynı karede geri
  gelir. Yazıyı başından okuyan, ayar değişince başta kalır.
- Özetin tamamlanması: sonu görülmüş **ve** tahmini okuma süresinin %40'ı kadar görünür kalmış olmalı; ya da okur kendi
  işaretler. Oran tek başına özeti tamamlamaz.

**Araç çubuğu** (yalnız seri okuyucusu; arşivin çubuğu değişmedi)

- Tek satır: solda okuma listesi (telefonda "Bölüm 05", geniş ekranda liste düğmesi ve yazının adı), ortada Özet / Tam
  metin denetimi (`radiogroup`; ok tuşu geçer, geçiş canlı bölgede söylenir), sağda adlarıyla İçindekiler, İşaretler,
  Ayarlar. Telefonda üç araç tek "Menü" düğmesinin arkasındadır. Hiçbir düğme yalnız simge değildir; liste düğmesi
  dışında.
- Sözcükler sığmadığında (okurun kendi harf aralığıyla 320 px) çubuk ikinci satıra kırılır, taşmaz.
- Panel tektir: telefonda alttan açılan sayfa, geniş ekranda düğmesinin altında açılan kutu. Aynı anda biri açık olur,
  adı ve kapatma düğmesi vardır, Escape ve dışarı basmak kapatır, odak düğmesine döner. Panel açılırken sayfa kıpırdamaz.
- Bölümün sonu tek bloktur (`series-chapter-end.tsx`): tamamlama, sıradaki bölüm, önceki bölüm, seriye dönüş. Sayfalı
  düzende aynı işler sayfa çevirme satırında durur (`series-pager.tsx`). Önceki, sonraki ve tamamlama bu yüzden araç
  çubuğundan çıktı.
- Bildirim tektir ve altta durur (`reader-notice.tsx`): kaldığın yer, değişen metin, işaretlendi, kaldırıldı. Açıklayan
  bildirim okuru bekler, onaylayan kendiliğinden gider; eylemi olan "Geri al" taşır.
- İşaretleme: cümle seçilince "İşaretle" düğmesi çıkar; fareyle seçimin yanında, dokunmayla altta. İşaretli sözcükler
  yeniden seçilince aynı düğme "İşareti kaldır" olur. Özet görünümünde içindekiler, yer imi ve işaret gösterilmez.
- Ayarlar yalnız o ekranda bir şey değiştirenleri gösterir: telefonda sütun genişliği, sayfalı düzen ve odak modu yoktur;
  sayfalı düzende birbirinden ayırt edilmeyen genişlikler elenir (`distinct-widths.ts`). Sıfırlama geri alınabilir.
- Şekil büyütülünce geçmişe bir kayıt eklenir: telefonun Geri tuşu şekli kapatır, yazıdan çıkarmaz.

## 6. Seri sayfası, ana sayfa, pano

- Üç sayfanın da tek dolu düğmesi vardır ve aynı adı taşır: "Seriye başla" ya da "Kaldığın yerden devam et". Hangi bölümü
  açacağı düğmenin yanında yazar. Hesabı `readSeries` (`src/lib/reader/series-view.ts`) bir kez yapar; üçü de onu okur.
- Seri sayfasında "Bölümler"in yanında aynı görünüm denetimi durur; durumlar, sayılar ve "devam et" seçili görünüme göre
  hesaplanır, öteki görünümde tamamlananlar yanında söylenir. Tercih yoksa en son okunan görünüm esas alınır.
- Fazlar `<details>` olarak durur ve yalnız okunan faz açık gelir; `#faz-07` fazı açar, elle açılanlar Geri'de korunur.
  Betik çalışmasa da açılır. Yayımlanmamış bölümler tek kapalı "Hazırlanan bölümler" satırındadır.
- Pano: en üstte son okunan bölüm, altında seriler; işaret ve yer imi bölümleri yalnız doluyken ayrı ayrı çıkar, boşken
  tek bölüm nasıl yapılacağını söyler.
- Hesaplı okurun kaydı gelene kadar sıfır gösterilmez: "Kaldığın yer hesabından alınıyor…". Alınamazsa bir cümle ve
  "Yeniden dene" çıkar, okuma beklemez (`recordState`).

## 7. Veri

- `readingUnitId(articleId, view)` birim kimliğini üretir; `recordPosition` özet birimini oranla tamamlamaz.
- Sunucu, serinin her yazısı için iki birimi de geçerli sayar; seri sıfırlama ikisini de siler ve bütün istemcilere iki
  kimliği birden bildirir. Hesap sıfırlama ve hesap silme aynı tabloyu zaten bütünüyle siler.
- Eski sunucu özet yazmasını `unknown_article` diye geri çevirir; kayıt cihazda durur ve sunucu yenilenince yeniden
  gönderilir. `currentArticleId` her zaman yazı kimliğidir.
- Yönetim istatistikleri özeti ayrı sayar; özet okumak da etkinliktir. `/gizlilik` özet ilerlemesini ve görünüm tercihini
  anlatır.

## 8. Metin değişince yer bulma

- Vurgu: metin aynen bulunmalı. Tek geçen uzun alıntı kabul edilir; kısa ya da yinelenen metin, kayıtlı ön ve arka
  bağlama yeterince benziyorsa ve ikinci adaydan açıkça öndeyse kabul edilir. Aksi hâlde bulunamadı denir, alıntı durur.
- Konum: aynı paragraf → aynı paragrafın düzenlenmiş hâli (sözcük örtüşmesi, açık fark) → aynı bölümün başı → bölüm
  kaldırıldıysa yazının başı. Son iki durumda okuyucu bunu söyler (`stored-place.ts`, `resume-notice.tsx`).
- Paragrafı kaydedilmemiş eski kayıt, bölümü duruyorsa oranla açılır; oran o bölümün dışına çıkarırsa bölümün başına.
- `?highlight=` bağlantısının cümlesi yoksa okur bölümün başına götürülür ve söylenir; işaretler panelinde alıntı
  "Metin değişti, yeri bulunamadı" notuyla durur ve silinebilir.
- Arşiv metni değişmez; arşivde bugünkü davranış aynen kalır.

## 9. Doğrulama

- Birim testleri: birim kimliği, birleştirme, eşitleme, sıfırlama, eski şemayla gidiş-dönüş, görünüm çözümü, ön boyama
  betiği, özet tamamlama kuralı, yer bulma, denetleyicilerin beş hatası.
- E2E: `reading-views` (C1–C8), `reader-controls` (dokunma boyu, işaretleme, ayarların etkisi, şekil, eşitleme hataları,
  320 px, %200, klavye), `series-pages` (seri sayfası, ana sayfa, pano), `two-devices` (atılabilir PGlite üzerinde iki
  cihaz), `edited-text` (değişen metin), arşivin eski testleri.
- D1: başlangıç commit'indeki gövdeden üretilen konum ve vurgular yeni gövdede denenir; sonuç doğru, bulunamadı, yanlış
  diye sayılır.
