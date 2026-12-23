---
article_id: "article_fa0b9232-7ac9-48db-b9c7-96670c5500cf"
slug: "seffaflik-model-kartlari-ve-sistem-kartlari"
source_hash: sha256:1cda0aec9853fdd5929640a254fc125c82291779cb66b5145c500d51fba09876
approved_at: 2026-12-24
explains: ["model kartı", "sistem kartı"]
relies_on: ["model", "istem enjeksiyonu"]
---

Bir modelin puanı, hangi grupta, hangi koşulda ve kimin tarafından ölçüldüğü yanına yazılmadıkça yanlış okunur, çünkü aynı model koşul değişince bambaşka bir sayı verir.

IBM'in, fotoğraftaki yüzü kadın ya da erkek diye etiketleyen bir hizmeti vardı. 2017'de dışarıdan iki araştırmacı onu sınadı ve genel hatayı yüzde 12,1 buldu. Sonucu gruplara bölünce açık tenli erkeklerde yüzde 0,3, koyu tenli kadınlarda yüzde 34,7 hata çıktı. Koyu tenli kadınlar fotoğrafların beşte biriydi, ama yanlışların beşte üçü onlardaydı. Yalnız cinsiyete bölmek de yetmezdi: bütün kadınların hatası yüzde 20,3'tü, çünkü açık tenli kadınlardaki iyi sonuç ötekini örtüyordu. Ortalama en kötü grubu gizler; bu yüzden puan gruplara ve kesişimlerine bölünerek yazılır.

Bölmek de tek başına yetmez. Ertesi yıl IBM hizmetini yeniledi ve koyu tenli kadınlarda yüzde 3,46 hata bildirdi. Dışarıdaki ölçüm yeni sürümde aynı grup için 16,97 buldu. IBM yalnız modelin yüzde 99'dan emin olduğu yanlışları saymıştı, araştırmacılar bütün yanlışları. Bir model en çok kararsız kaldığı yüzlerde yanılır; onları saymayınca hata düşer, ama buradaki farkın ne kadarının bundan geldiği bilinmiyor. Her fotoğrafa cevap verecek bir ürün için bütün yanlışları sayan ölçüm gerekir; hangisine baktığını ancak bu güven eşiği yazılmışsa anlarsın.

**Model kartı**, bu koşulların yazıldığı kısa belgedir: model ne için yapıldı, hangi veriyle eğitildi ve sınandı, ne hata sayıldı, sonuç hangi gruplarda ne çıktı. Ama kullandığın şey çoğu zaman çıplak model değil, çevresinde süzgeçleri ve kuralları olan bir üründür. **Sistem kartı** bu çevreyi de belgeler. Örneğin bir karta göre model, okuduğu sayfaya saldırganın gizlediği talimatların önlemsizken yüzde 71'ini, önlemlerle yüzde 89'unu durduruyor. Modeli o önlemler olmadan kullanırsan ikinci sayıya güvenemezsin.

İki kartı da geliştirici yazar, yani elindeki bir beyandır. Yazmak iddiayı sınanabilir yapar: IBM sayısını eşiğiyle yazdığı için sayım farkı görülebildi. Yine de sayı, bağımsız biri aynı koşulda yineleyene kadar kanıt sayılmaz. Uygulamada sınanacak satır bile çoğu kez yoktur: 2022'de incelenen 32 bin kartın yalnız yüzde 15,4'ünde değerlendirme bölümü doluydu ve sonuç yazanlar genellikle tek puan veriyordu.

Dışarıdan doğrulanmış bir satır da yalnız kendi görevi için konuşur. IBM ile birlikte denetlenen Microsoft'un hizmeti sonradan ünlülerin fotoğraflarıyla da ölçüldü. En iyi ile en kötü grup arasındaki fark cinsiyet görevinde çeyrek puan, daha önce dışarıdan denetlenmemiş yaş tahmininde 29 puandı. Modeli kartın sınamadığı bir işe koyacaksan kendin ölçmen gerekir.
