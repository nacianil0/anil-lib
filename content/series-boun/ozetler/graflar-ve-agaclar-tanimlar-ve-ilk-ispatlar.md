---
article_id: "article_13f4a74b-8d5b-4363-a38d-2db536b3cd53"
slug: "graflar-ve-agaclar-tanimlar-ve-ilk-ispatlar"
source_hash: sha256:4baf767989f6991524b27a0934d4c0de01aedb48f6f47fd29db05d92d131d61c
approved_at: 2026-12-24
explains: ["graf", "düğüm", "kenar", "döngü", "ağaç", "yaprak", "derece"]
relies_on: ["tümevarım"]
---

Dört bilgisayarı birbirine ulaşır hâle getirmek en az üç kablo ister, çünkü bir kablo en çok iki ayrı adayı birleştirir. Kablosuz dört makine dört adadır. Her kablo ada sayısını en çok bir azaltır, bire inmek üç kablo tutar. Aynı sayım kişiler ya da klasörler için de geçer. Nesnelere **düğüm**, iki nesneyi bağlayan ilişkiye **kenar** dersen elinde bir graf olur; n düğümü tek parça yapmak en az n − 1 kenar ister.

Üç kabloyu zincir gibi takarsan dört makine de birbirine ulaşır. Aynı üç kabloyla ilk üç makine arasında üçgen kurarsan dördüncü dışarıda kalır. Üçgenin son kablosu zaten birbirine ulaşan iki makineye gittiği için hiçbir adayı birleştirmemiş, yalnız bir döngü kapatmıştır: kabloları ve aradaki makineleri yinelemeden başladığın yere dönen bir tur. Bu yüzden döngüdeki bir kenarı silmek bağlılığı bozmaz; öbür taraftan dolaşırsın. Bağlı bir grafta döngü kalmayana kadar her adımda döngüdeki bir kenarı silersen geriye **ağaç** kalır: bağlı ve döngüsüz graf. Hiçbir kenarı boşa gitmediği için tam n − 1 kenarı vardır. Her iki düğüm arasında tek yol bulunur, çünkü ikinci bir yol birincisiyle döngü kapatırdı. Bedeli, hangi kenar koparsa kopsun ikiye ayrılmasıdır.

Bir grafın ağaç olduğunu göstermek için kenarları saymak yetmez; üçgen ile dışarıda kalan makinede de üç kenar var. Bağlılık, döngüsüzlük ve n − 1 kenar koşullarından ikisini göstermen yeter, üçüncüsü onlardan çıkar. Bağlı ve n − 1 kenarlı bir grafta döngü olsaydı, oradan bir kenar silince n − 2 kenarla bağlı kalırdı; ada sayımı buna izin vermez.

Ağaçlar hakkındaki iddialar çoğu zaman tümevarımla, yani büyük durumu küçüğüne dayandırarak ispatlanır. Büyük ağacın tek kenarlı bir düğümünü, yani bir yaprağını silersin. Yapraktan geçip giden yol olmadığı için kalan yine ağaçtır ve küçük durumda bildiğini ona uygularsın. En az iki düğümlü ağaçta silinecek yaprak hep bulunur: en uzun yolun ucundaki düğümün bir komşusu daha olsaydı ya yol uzardı ya da bir döngü kapanırdı. Küçük ağaca düğüm ekleyerek ilerlersen iddiayı yalnız böyle ürettiğin ağaçlar için ispatlarsın.

Bir düğümün derecesi, ona değen kenarların sayısıdır. Her kenarın iki ucu olduğundan dereceleri toplarken onu iki kez sayarsın; toplam hep çifttir. Yedi kişilik grupta herkesin tam üç arkadaşı bu yüzden olamaz: toplam 21 ederdi. Toplamın çift çıkması ise böyle bir graf olduğunu göstermez. Üç kişide 2, 2 ve 0 arkadaş isteyen düzenin toplamı 4'tür, ama iki arkadaşı olan kişi öteki ikisiyle de arkadaş olacağından kimse arkadaşsız kalamaz.

Bütün bunlar kenarın yönü yokken ve iki düğüm arasında en çok bir kenar varken geçerlidir. Dört makineyi tek yönlü üç bağlantıyla zincire dizersen birinciden sonuncuya mesaj gider, sonuncudan birinciye gitmez; n − 1 bağlantı artık yetmez.
