---
article_id: "article_5316c1ca-05cf-4852-82ac-504f751fdbe4"
slug: "graf-temsilleri-bfs-ve-dfs"
source_hash: sha256:17ff284e5572e6316222c218d0c38538889643700946aab324dbb62ff8df27fb
approved_at: 2026-12-24
explains: ["genişlik öncelikli arama", "derinlik öncelikli arama", "yönlü döngüsüz graf", "komşuluk listesi", "komşuluk matrisi"]
relies_on: ["graf", "düğüm", "kenar", "kuyruk"]
---

Bir grafı gezerken yaptığın iş hep aynıdır: gördüğün düğümü bir kez işaretler, komşularına bakarsın. Sıradaki düğümü nereden aldığın, gezinin sonunda elinde uzaklıkların mı yoksa bir iş sırasının mı kalacağını belirler.

Bir arkadaşlık ağı düşün; kişiler düğüm, arkadaşlıklar kenar olsun. Herkesin yanına arkadaşlarını yazarsan (komşuluk listesi) yalnız var olan bağlara bakarsın; bütün ağı gezmek, kişi ile arkadaşlık sayısının toplamıyla orantılı sürer. Her çifte bir hücre ayıran tablo (komşuluk matrisi) "bu ikisi arkadaş mı?" sorusunu tek adımda cevaplar, ama birinin arkadaşlarını bulmak için bütün satırı okutur. Bir milyon kişi ve on milyon arkadaşlıkta listeler, her arkadaşlık iki kişide yazdığı için 20 milyon kayıt tutar; gezi kişilerle birlikte 21 milyon adımdır, tabloyla bir trilyon. Olası bağların çoğu gerçekten varsa bu fark kapanır ve tablo öne geçer.

Ada, Berk ve Can birbirinin arkadaşı olsun, Deniz'i de yalnız Berk tanısın. Ada'dan başla ve gördüklerini kuyruğa koy; ilk giren ilk çıkar. Önce Berk ile Can girer. Berk'in arkadaşlarına bakınca Deniz'i görürsün, o da Can'ın arkasına eklenir. İki adım ötedeki biri ancak bir adım ötedeki birinin listesinde ortaya çıkar; o sırada bir adım ötedekilerin hepsi zaten önündedir. Bu yüzden kişilere uzaklık sırasıyla ulaşırsın ve herkesi ilk görüşün, ona en az adımla varışındır. Buna **genişlik öncelikli arama (BFS)** denir. Kimi kimin listesinde gördüğünü yazarsan en kısa zinciri sondan başa okursun. İşareti kuyruğa girerken koymalısın, yoksa aynı kişi onu gören her arkadaş için yeniden sıraya girer.

**Derinlik öncelikli arama (DFS)** ise ilk arkadaşa geçer, onun henüz görülmemiş ilk arkadaşına iner, tıkanınca en son ayrıldığı kişiye dönüp listesine kaldığı yerden bakar. Ada'dan Berk'e, Berk'ten Can'a gider. Can, Ada'nın arkadaşı olduğu hâlde ikinci adımda bulunur; derinlik yalnız izlediğin yolun boyudur. Karşılığında bitiş sırasını kazanırsın: listesi tükenen düğüm biter, bu da ondan inilen herkes bittikten sonra olur.

Birbirini bekleyen işler bununla dizilir. Ok, önce yapılacak işten onu bekleyene gitsin: kod inince sunucu da arayüz de derlenebilir, yayın ikisini birden bekler. DFS koddan sunucuya, oradan yayına iner ve arayüze en son uğrar. Uğrama sırası yayını arayüzün önüne koyduğu için işe yaramaz. Bitiş sırası yayın, sunucu, arayüz, kod olur; tersten okuyunca her iş beklediklerinden sonra gelir. Çünkü bir iş bittiğinde onu bekleyenlerin hepsi çoktan bitmiştir. Bunun için okları izleyerek başladığın işe hiç dönememen gerekir, yoksa bekleyenlerden biri hâlâ yarıda olabilir. Böyle bir grafa yönlü döngüsüz graf (DAG) denir.

"Oraya varılır mı?" ya da "ağ kaç parça?" diye soruyorsan iki gezi de olur. Arama yalnız bağları izlediği için bir parçanın dışına çıkamaz; gördüğü herkesin bütün arkadaşlarına baktığı için içeride de kimseyi atlamaz. Görülmemiş biri kaldıysa başka bir parçadadır ve oradan yeniden başlarsın.

Kuyruk yalnız kenar sayar. Bir yere doğrudan yol 10 dakika, aktarmalı yol 1 + 1 dakika sürüyorsa BFS tek kenarlı olanı, yani yavaşı seçer. İki iş birbirini bekliyorsa da geçerli bir sıra yoktur. DFS'in bitiş listesini tersten okuyunca en az bir iş, beklediğinden önce durur; döngüyü böyle anlarsın.
