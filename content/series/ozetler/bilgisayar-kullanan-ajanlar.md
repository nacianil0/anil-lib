---
article_id: "article_25d8925e-4196-465b-a945-6cec9f36f61c"
slug: "bilgisayar-kullanan-ajanlar"
source_hash: sha256:103251bb8495da624bd7788cd5ec2c4571f550d0ecf04b1fdfd101ece5c283e5
approved_at: 2026-12-24
explains: ["öğe konumlandırma", "erişilebilirlik ağacı"]
relies_on: ["model", "ajan", "işlev çağrısı"]
---

Bir programı insan gibi ekrandan kullanan ajanın her adımı iki ayrı iştir: ne yapacağını sözle kurar, sonra bu sözü ekranda tek bir öğeye ya da noktaya bağlar. Söz yanlış olabilir ya da söz doğruyken el yanlış yere gidebilir. Dışarıdan ikisi de yanlış bir tıklama gibi görünür, ama onarımları farklıdır.

Bir alışveriş sayfasındaki "Sepete ekle" düğmesini al. Ajan, yani bir işi adım adım yürüten model, "Sepete ekle düğmesine bas" der. Ekran ona iki biçimde verilmiş olabilir. **Erişilebilirlik ağacı**, tarayıcının ya da işletim sisteminin görme engelliler için hazırladığı öğe listesidir. Düğme orada 1582 numaralı satırdır, ajan bu numarayı yazar. Ekran görüntüsünde ise bir nokta yazması gerekir: (651, 133). Ağaç, geliştiricinin ad vermediği düğmeyi adsız gösterir; görüntü de kaydırınca çıkacak olanı bilmez.

Sözü ekrandaki yerine bağlamaya **öğe konumlandırma** denir ve iki yolun hatası başkadır. Numara listede yazılıdır, model onu kopyalar. Listede olmayan bir numara hata mesajı döndürür, listedeki yanlış numara ise sessizce başka bir öğeye basar. Koordinat hiçbir yerde yazmaz, model onu rakam rakam tahmin eder. İlk rakamı şaşırıp (851, 133) yazarsa tıklama yine kabul edilir, 200 piksel sağa basılır ve uyarı gelmez. Ajan bunu ancak yeni ekrana bakıp beklediği değişikliği ararsa anlar.

Hatanın sözde mi elde mi olduğunu, aynı planı iki ayrı elle denemek gösterir. 2024'teki bir çalışmada model her adımda ne yapacağını yazdı. Bu sözleri, öğeyi bir listeden seçen en iyi otomatik yöntem ekrana bağlayınca 100 adımın 39'u doğru çıktı. Aynı sözleri bir insan okuyup modelin kastettiği öğeyi işaretleyince 62'si doğru oldu. İnsan doğru öğeyi aramadı, modelin dediğine uydu; bu yüzden 62, planın kendi puanıdır. Aradaki 23 adım elde kaybedilmişti. Kalan 38'inde model baştan başka bir şey istemişti. Bunları kusursuz bir tıklama da kurtaramaz, ama bir bölümü ölçütün saymadığı başka bir doğru yol olabilir.

Nereye emek vereceğin buna bağlıdır. Kayıp eldeyse konumlandırma ayrıca öğretilebilir: sayfa çizilirken her öğenin yeri zaten bilinir, tarifini de bir model yazar; milyonlarca örnek elle işaretlenmeden çıkar. Kayıp plandaysa daha iyi bir el bir şey kazandırmaz. İnsanın bir iki saatini alan işlerde tıklama hâlâ aksar, ama eksik ya da yanlış bırakılan sonuç daha sık görülür: ajan baştan verilen bir koşulu unutur ya da denetlemeden bitirdiğini söyler.

39 ile 62, 2024'ün bir modeline ve web görevlerine aittir, kendi işinde yeniden ölç. Program bir işlev çağrısı, dosya ya da komut satırı veriyorsa ekran yolunu hiç seçme: hesap tablosunun dosyası elindeyse toplamı kod alır, düğme aramak işi yavaşlatır ve yanlış yere basma riski ekler.
