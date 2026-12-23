---
article_id: "article_5778a2e7-d37a-4668-ac74-5c47d9c9c944"
slug: "mikro-gpt-bir-transformeri-elle-kurmak"
source_hash: sha256:930ade0d1793c5257ccc71c72e82a869e93c48261bd13e3daa2acea045767960
approved_at: 2026-12-24
explains: ["parametre sayımı", "bağlanmış embedding", "başlangıç kaybı"]
relies_on: ["token", "sözlük", "vektör", "embedding", "parametre", "matris", "transformer", "blok", "dikkat", "sorgu", "anahtar", "değer", "dikkat başı", "softmax", "nedensel maske", "ileri beslemeli katman", "artık bağlantı", "pozisyon kodlaması", "kayıp"]
---

Bir Transformer'ın içinde token'lar birbirinden yalnız dikkat adımında, her blokta bir kez bilgi alır; geri kalan her adım, token'ın kendi sayıları üzerinde çalışır. Bunu görmek için modeli her sayısını izleyebileceğin kadar küçültelim: dört sayılık vektörler, iki blok, yedi kelimelik bir sözlük, toplam 364 parametre. Dilin tek kuralı var: içinde "kedi" geçen cümle "uyudu" ile, "köpek" geçen "havladı" ile biter.

"Başla kedi bugün" dizisinden sonra ne geleceğini "bugün"ün vektörü söyleyecek. Bu vektör, "bugün"ün embedding satırı ile üçüncü sıranın konum satırının toplamıdır: (−0,74 ; −0,03 ; 0,00 ; 0,60). İçinde "kedi" hakkında hiçbir şey yok, oysa fiili özne belirliyor. Dikkat bu boşluğu kapatır. Her token ne aradığını söyleyen bir sorgu, kendini tanıtan bir anahtar ve vereceği bilgiyi taşıyan bir değer üretir. "Bugün"ün sorgusu görünen token'ların anahtarlarıyla karşılaştırılır ve paylar çıkar; iki dikkat başından birincisinde "başla"ya 0,441, "kedi"ye 0,243, kendisine 0,316. Değerler bu paylarla toplanır, iki başın bulduğunu birleştiren bir matristen geçer ve "bugün"ün vektörünün üstüne eklenir. Sonra ileri beslemeli katman vektörü tek başına işler ve bulduğunu yine üstüne ekler. Vektör böylece dört sayı kalır, bloklar da üst üste konabilir. İkinci blokta "bugün" yeniden "kedi"ye bakar; bu kez okuduğu, birinci blokta kendi öncesine bakmış bir "kedi"dir.

"Uyudu" da modele verilmişse "bugün" onu görmemelidir, çünkü tahmin edeceği cevap odur. Yasak skor bu yüzden softmax'tan önce eksi sonsuz yapılır. Pay sonradan silinip öyle bırakılsaydı, öteki paylar "uyudu"nun skoruyla birlikte hesaplanmış olacağı için cevabın izini taşırdı.

En sonda vektör, girişteki embedding tablosunun yedi satırıyla tek tek çarpılır; hangi satıra benziyorsa o kelimenin skoru yükselir, softmax skorları olasılığa çevirir. Aynı tablonun iki uçta kullanılmasına **bağlanmış embedding** denir; ayrı bir çıktı tablosunun 28 parametresini kurtarır.

Bu parametreleri saymak için boyutları bilmek yeter: dört sayıyı dört sayıya çeviren matris 16 sayı, yani 16 ağırlık tutar. Dikkatte böyle dört matris var: sorgu, anahtar, değer ve birleştirme; toplamı 64. İleri beslemeli katman vektörü önce genişletip sonra daraltır ve payını bu genişleme belirler. Burada dört sayıyı sekize açıyor ve matrisleri 4 × 8 + 8 × 4 = 64 ağırlıkla dikkate eşit; büyük modellerde alışılmış olan dört katta onun iki katını tutar.

Ağırlıklar rastgele çekildiği için model "uyudu"ya yalnız 0,061 veriyor. Kayıp, doğru kelimeye verilen olasılığın eksi logaritmasıdır; bütün cümlelerde ortalaması 2,126. Yedi kelimeye eşit olasılık veren biri ln 7, yani 1,946 alırdı. Rastgele kayırılan her kelime ötekilerden pay alır. Logaritma sıfıra yaklaştıkça dikleştiği için doğru kelimeden eksilen pay kaybı, ona eklenen aynı miktarın düşürdüğünden çok artırır; doğru kelimeyi bilmeden kayıran model bu yüzden ortalamada zarar eder. Zararın boyu, ağırlıkların ne genişlikte çekildiğine bağlıdır; dar çekilseydi kayıp 1,95 olurdu. Buradan bir denetim çıkar: yeni kurduğun modelin ilk kaybı ln(sözlük boyu)ndan belirgin uzaksa, eğitmeden önce kurulumda hata ararsın.

Eğitilmemiş bir modelde payların kendisi bir şey anlatmaz; "başla"nın 0,441 alması onun önemli olduğunu göstermez. Bu küçük modelden başkalarına taşınan, boyutlar ve adımların sırasıdır.
