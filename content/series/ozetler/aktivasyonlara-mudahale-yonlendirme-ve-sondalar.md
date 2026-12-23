---
article_id: "article_752ba5d1-db6e-45a8-be33-f856be42dfc6"
slug: "aktivasyonlara-mudahale-yonlendirme-ve-sondalar"
source_hash: sha256:0596e893eca4f5647411d536032582cee213624ce36f8ea0bbb5ce670ad460a5
approved_at: 2026-12-24
explains: ["yönlendirme", "sonda"]
relies_on: ["model", "katman", "aktivasyon", "istem"]
---

Model cevabını, çalışırken ürettiği ara sayılardan hesaplar; bir davranış bu sayılarda belirli bir yönle birlikte artıp azalıyorsa, o yöndeki değere dokunmak davranışı da değiştirebilir. Ne istemi değiştirmen gerekir ne de ağırlıkları, yani modelin eğitimde öğrendiği sayıları. Model metni işlerken her katmanda uzun bir sayı listesi, yani aktivasyon üretir. Yön de aynı uzunlukta bir listedir. Onu aktivasyona ekleyerek ya da oradan silerek davranışı değiştirmeye **yönlendirme** denir.

Yönü bulmak için iki yığın istem toplarsın: davranışı gösterenler ve göstermeyenler. Her yığının aktivasyon ortalamasını alıp birini öbüründen çıkarırsın. İki yığında aynı dağılan ne varsa bu çıkarmada götürüşür, yığınları düzenli olarak ayıran şey kalır. Yalnız iki sayılık bir aktivasyon düşün: ilki zararlılık işareti, sonraki isteğin uzunluğu. Zararlı yığında (4, 3) ile (4, 1), öbüründe (1, 3) ile (1, 1) varsa ortalamaların farkı (3, 0) çıkar: uzunluk silinmiş, zararlılık kalmıştır. Bütün zararlı istekler uzun, zararsızlar kısa olsaydı uzunluk da yöne karışırdı.

Bu yönle iki ayrı soru sorabilirsin. Aktivasyonu (3, 1) olan bir istekte birinci sayıya 2 ekleyip (5, 1) yaparsan, yönün davranışı doğurmaya yetip yetmediğini görürsün. Birinci sayıyı silip (0, 1) bırakırsan, davranışın bu yöne bağlı olup olmadığını görürsün. On üç açık modelde böyle bulunan bir yön eklenince model zararsız isteği de reddetti, silinince zararlı isteği yerine getirdi. İddiayı güçlü kılan, ikisinin birden ölçülmesi. Yalnız ekleseydin, modelin olağan çalışmada hiç kullanmadığı bir yolu uyandırmış olabilirdin. Silmeyi her katmanda yapmak gerekir, çünkü sonraki katman isteğe yeniden bakıp yönü geri yazabilir.

Aynı yığınlarla bir **sonda** da eğitilebilir: aktivasyondaki sayıları katsayılarla çarpıp toplayan ve davranışın izi orada mı diye okuyan küçük bir sınıflandırıcı. Ama iyi okuyan yön, iyi iten yön olmayabilir. Sonda yalnız ayırmayı öğrenir; bunun için davranışla ilgisi olmayan sayılardan da yararlanabilir. O zaman bu yönde itmek onları da oynatır.

İtmenin kuvveti de sınırlıdır. Çok itmek aktivasyonu modelin eğitimde görmediği bir yere taşır; cevap isteğe uymaz olur, metin bozulur. Üstelik ortalama, örneklerin aynı yöne baktığını söylemez. İki yığındaki istemleri çift çift eşle: dört çiftin farkları +3, +3, −1, −1 ise ortalama +1'dir, ama bu yönde itmek çiftlerin yarısında modeli davranıştan uzaklaştırır. Farklar birbirine ne kadar az benzerse itme o kadar az tutar; kırk davranış kümesinin bazılarında girdilerin yarıya yakını ters gitti. Bu yüzden ortalama etkiyle birlikte kaç girdinin ters gittiğine bakılır. Davranışı birden çok yön taşıyorsa birini silmek de onu bitirmeyebilir.

Bir davranışı değiştirmek için önce istem denenir. Ocak 2025'te iki küçük modelde, cevabın istenen kavramı taşımasına, isteğe uymasına ve akıcılığına birlikte bakan bir ölçümde sabit yön 2 üzerinden 0,239, düz istem 0,894 aldı. Yönünü ve kuvvetini eğitimle öğrenen, bütün katmanlarda birden iten bir müdahale ise 2026'da aynı iki modelde istemi geçti. Bir kural, kullanıcı "önceki talimatı yok say" dese de tutacaksa aktivasyona dokunmak öne çıkar, çünkü müdahale kullanıcının yazdığı metnin dışında durur. Davranışın nedenini sınamak için de bu yol gerekir: istemle tek bir yönü ekleyip silemezsin. Değişiklik modelin her kopyasında kalacaksa ağırlığa yazılır.
