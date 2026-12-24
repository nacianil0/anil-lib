---
article_id: "article_af059184-faf5-4f7e-a38f-72e361d05f4a"
slug: "cebirsel-yapilar-ve-boolean-cebiri"
source_hash: sha256:1d409d77ce4a42ee4badc661ed10a1606cc9531480c187c278741e27922d9503
approved_at: 2026-12-24
explains: ["kapalılık", "birleşme", "birim eleman", "ters eleman", "grup", "boolean cebiri"]
relies_on: ["küme", "önerme"]
---

Bir işlemin hangi kurallara uyduğunu bilmek, onunla ne yapabileceğini bilmektir, çünkü her kural hesabı sonucu bozmadan değiştirmenin bir yolunu verir.

Üç veri bloğun olsun: 101, 110 ve 100. Biri kaybolursa geri hesaplayabilmek için üçünü bir özet blokta topluyorsun. Bitleri XOR'larsan, yani her sütunda 1'lerin sayısı tekse 1 yazarsan, özet 111 çıkar. OR'larsan, yani sütunda en az bir 1 varsa 1 yazarsan, yine 111 çıkar. İkinci blok kaybolursa XOR özetine kalan ikisini eklersin: 111 ⊕ 101 ⊕ 100 = 110. OR özetinde kayıp blok 110 da olabilir, 010, 011 ya da 111 de.

Farkı dört soru ortaya çıkarır. İlki kapalılıktır: sonuç aynı kümede kalıyor mu? Kalmıyorsa öbür sorulara geçilmez. İkincisi **birleşme**: (a ∗ b) ∗ c ile a ∗ (b ∗ c) her zaman eşit mi? Eşitse parantezin yeri önemsizdir; uzun bir hesabı sırasını bozmadan istediğin yerden bölüp parçalarını ayrı hesaplarsın. Üçüncüsü birim eleman: hiçbir şeyi değiştirmeyen bir eleman var mı? Bloklarda bu 000'dır ve boş kalan bir parçanın cevabıdır. Dördüncüsü ters eleman: her elemanı birime döndüren bir eleman var mı?

XOR dördünü de geçer; böyle yapılara **grup** denir. Her blok kendisinin tersidir: 101 ⊕ 101 = 000. Blokların yerini de değiştirebildiğin için, kalanları özete eklediğinde eşler buluşup silinir, geriye kayıp blok kalır. OR ilk üç soruyu geçer, dördüncüde kalır: 1 olmuş bir biti hiçbir ekleme 0'a çeviremez.

Kümelerin birleşimi ile kesişimi, önermelerin "veya"sı ile "ve"si de OR gibi yalnız dördüncü soruda kalır. İki işlemde de sıra önemsizdir; "veya"nın birimi hep yanlış, "ve"ninki hep doğru olan önermedir. Birbirlerine dağılırlar: "x ve (y veya z)" ile "(x ve y) veya (x ve z)" aynıdır, "ve" ile "veya" yer değişince de öyle. Her x'in tümleyeni, x′, vardır: "x veya x′" hep doğru, "x ve x′" hep yanlıştır. Bu kurallara uyan yapıya **Boolean cebiri** denir. "(x ve y) veya (x ve y′)" ifadesinde dağılma ortak x'i dışarı aldırır; içeride kalan "y veya y′" hep doğru, yani "ve"nin birimi olduğu için düşer, geriye x kalır. Adımlar yalnız kurallara dayandığından devrelerde ve kümelerde de geçer: bir x kümesinin y'de olan elemanlarıyla olmayanlarını birleştirirsen x çıkar.

Bir kural, kümeyle işleme birlikte aittir; kümeyi değiştirince kaybolabilir. Toplama tam sayılarda birleşmelidir. Bilgisayarın ondalık sayılarında değildir, çünkü her ara sonuç yuvarlanır: 0,1, 0,2 ve 0,3'ü iki ayrı parantezle toplayınca son basamak farklı çıkar, listeyi bölmek de sonucu oynatabilir. Kuralın eksikliği ise yalnız ona dayanan yolu kapatır. Çıkarma birleşmeli değildir, uzun bir çıkarmanın yarılarını birbirinden çıkaramazsın; ama toplama birleşmelidir, çıkarılacakları iki parçada toplayıp en sonda düşebilirsin.
