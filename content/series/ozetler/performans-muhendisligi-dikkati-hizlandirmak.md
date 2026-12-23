---
article_id: "article_a8ba5966-f811-496e-872e-ab6832679b7c"
slug: "performans-muhendisligi-dikkati-hizlandirmak"
source_hash: sha256:3559ed320e4b03732733f137f8ecaf18458e389d07de3c9348f448b1727401e9
approved_at: 2026-12-24
explains: ["çekirdek", "birleştirme"]
relies_on: ["dil modeli", "katman", "token", "dikkat", "softmax", "matris"]
---

Bir işin kartta ne kadar süreceğini, yaptığı işlem sayısından çok, kart belleğinden kaç bayt getirip götürdüğü ve çipin hangi biriminde koştuğu belirler.

BERT-large adlı dil modelinin bir katmanında softmax, yani dikkat skorlarını paylara çeviren adım, 453 mikrosaniye sürüyor. Aynı katmandaki geniş bir matris çarpımı ise 171 kat çok işlem gerektiriyor ve 451 mikrosaniyede bitiyor. Fark yoldan geliyor. Çarpım, kartın büyük ama yavaş belleğinden getirdiği her sayıyı çipin içinde yüzlerce kez kullanır; süresini hesap belirler. Softmax 5,3 kat çok sayı taşır, her biri için bir iki işlem ister; çip zamanının çoğunu beklemekle geçirir. Böyle adımlar katmandaki işlemlerin binde ikisi, ama sürenin yüzde 39'u.

Karta iş, **çekirdek** denen ayrı programlar hâlinde gönderilir. Her çekirdek girdisini kart belleğinden okur, sonucunu oraya yazar. Art arda gelen küçük adımlar tek çekirdekte toplanırsa ara sonuç çipin içindeki küçük ve hızlı bellekte kalır. Buna **birleştirme** denir: aritmetik aynı kalır, yol kısalır. Şartı, bekleyen ara sonucun o belleğe sığmasıdır; sayılar tek tek işleniyorsa bekleyen pek azdır.

Dikkat bu şarta takılır. Bir token'ın ötekilere verdiği skorlar bir satır oluşturur. Softmax her skordan bir sayı üretir ve onu satırdaki bu sayıların toplamına böler; toplam ise son skor gelmeden bilinmez. Birlikte işlenen satırlar uzun dizide çipe sığmadığı için dev skor tablosu kart belleğine yazılıp geri okunur.

Çıkış, satırı parça parça toplamaktır. Skorlardan üretilen sayılar 1, 2, 4, 1; bunlarla ağırlıklandırılacak değerler 10, 20, 30, 40 olsun. İlk ikisi gelince pay 1 × 10 + 2 × 20 = 50, payda 3 olur ve o skorlar atılabilir. Son ikisi eklenince pay 210, payda 8, sonuç 26,25'tir; bütün satırı bekleyip hesaplamakla aynı. Bekleyen artık iki küçük toplam olduğundan tablo kart belleğine hiç yazılmaz. GPT-2 ölçümünde işlem yüzde 13 arttı, çünkü eğitimde hatayı geriye taşıyan adım da o tabloyu ister ve saklanmayan tablo yeniden hesaplanır; yine de taşınan bayt dokuzda bire, süre altıda bire yakın bir değere indi.

Yol kısalınca birim farkı görünür. Çipin en hızlı birimi yalnız matris çarpar; softmax kat kat yavaş birimlerde yürürken o boş bekler. Bu yüzden yöntemin sonraki sürümleri, ilkinin her parçada yaptığı bölmeyi sona bıraktı, softmax'ı da sıradaki parçanın çarpımıyla aynı anda yürüttü. Böyle bir ayar belirli bir çipe göredir. Çıkabildiği en yüksek hız 3,2 kat artan yeni bir çipte eski kod yalnız 1,7 kat hızlandı ve yeniden yazıldı.

Başka bir programı hızlandırırken de önce neyin beklendiğine bakılır. Çip veri bekliyorsa taşınan baytı, birim zaten doluysa işlemi azaltmak gerekir.

Kazancın tavanını, hızlanan dilimin süredeki payı belirler. BERT-large katmanında yüzde 39'luk dilim bedava olsaydı hız en çok 1 ÷ 0,61 = 1,64 katına çıkardı. Model genişledikçe geniş çarpımların payı büyür, bu tavan da alçalır. Zamanı onlar dolduruyorsa ya da kart öteki kartların sonucunu bekliyorsa, daha az bayt taşımak eğitim adımını pek kısaltmaz.
