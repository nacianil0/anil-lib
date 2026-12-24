---
article_id: "article_08956efb-a52d-4328-8849-efbde296632e"
slug: "organizasyonda-erisim-roller-takimlar-en-az-yetki"
source_hash: sha256:c31ee8371b08acdee6f4b3e18dddf820356301ecfe2d18f37a13bfa899827db3
approved_at: 2026-12-24
explains: ["en az yetki", "etkin rol", "temel yetki", "dış katkıcı", "deploy anahtarı"]
relies_on: ["sürüm etiketi"]
---

Bir depoya kimin yazabildiğini, hesaba rol veren bütün kaynaklar birlikte belirler; bu yüzden birini takımdan çıkarmak erişimini bitirmeyebilir.

Bir ekip, deposuna beş hesabın yazdığını sanıyor. Roller tek tek okununca dokuz çıkıyor. Fazladan gelenlerden biri destek çalışanı: kod yazmıyor, hiçbir takımda değil, depoya adıyla eklenmemiş. Yetkisi organizasyonun **temel yetkisinden** geliyor, yani bütün üyelere bütün depolarda uygulanan rolden. O ayar burada Write, yani yazma düzeyinde; depoda silinecek bir satır yok.

GitHub'da organizasyonun içinde rol beş yerden gelir: organizasyonun sahibi (owner) olmak, temel yetki, takım üyeliği, depoya adıyla eklenmek ve bütün depolar için birden verilen organizasyon rolleri. Her kaynak yalnızca izin ekler; belgelerde bir üyeyi tek bir deponun dışında tutan bir ret kuralı tarif edilmiyor. Düşük rol yüksek olanı aşağı çekemediği için en yükseği kalır ve hesabın etkin rolü o olur. Takımından da Write alan bir geliştiriciyi o takımdan çıkarınca bir şey değişmez, çünkü temel yetki Write vermeyi sürdürür. Etkin rol, istediğin düzeye ancak o düzeyin üstündeki bütün kaynaklar indirilince iner.

En az yetki, her hesabın yalnızca işinin gerektirdiği erişimi taşımasıdır. Write düzeyindeki temel yetki bunu bozar: yarın açılacak depoya da bütün üyeler yazar ve hiçbirine bundan düşük rol verilemez. Ele geçirilen destek hesabı, etiketi koruyan bir kural yoksa yayımlanmış bir sürüm etiketini başka koda taşıyabilir. Ayar yine de hemen kapatılmaz, çünkü her gece rapor gönderen bir bot da aynı yoldan yazıyor. Önce bota adıyla ve nedeniyle yazma verilir, rolü düşecek hesaplar listelenip duyurulur, temel yetki en son kaldırılır. Kalıcı işlerde rol takıma verilir; böylece hesabın neden yazabildiği görünür ve kişi takımdan ayrılınca o rol de gider.

Kaynağı kaldırmak yetkiyi her zaman kaldırmaz. Bir üye dış katkıcıya, yani organizasyona üye olmadan belirli depolara erişen bir hesaba çevrilirse takımlarından gelen roller hesabın kendisine geçer. Bazı yollar hesaba bağlı değildir. Deploy anahtarı tek bir deponun SSH anahtarıdır; yazma izniyle eklendiyse özel yarısını elinde tutan yazar. Ayrılan bir taşeronun hesabı çıkarılsa bile firmasının sunucusundaki anahtar, silinene kadar yazmayı sürdürür. Ayrılık bu yüzden kişinin elindeki yolların listesiyle başlar.

Düzeltilen listeden destek çalışanı ve taşeron çıkıyor, yeni bir geliştirici giriyor; sayı dokuzdan ancak sekize iniyor. Kazanç, her satırda nedenin, rolü üreten bütün kaynakların ve bitiş koşulunun yazılı olması. Platform bu koşulları izlemediği için liste düzenli aralıklarla gerçek rollerle karşılaştırılır.

"En yükseği kalır" kuralı, üstteki rol alttakinin bütün yetkilerini içeriyorsa geçer. Bir şirketin kendi tanımladığı roller birbirini kapsamayabilir; orada yetkilerin birleşimine bakılır. Erişim listesi dışarı çıkmış bir klonu geri getirmez, hiç kimsenin yapmaması gerekeni de yasaklamaz.
