---
article_id: "article_63de9671-33cd-403a-92e7-746b16585236"
slug: "dinamik-programlama-alt-problemi-bulmak"
source_hash: sha256:b29103c5204402cb6abc88df23009ada47bba2adad4a62bc1e9eb246f297156d
approved_at: 2026-12-24
explains: ["dinamik programlama", "alt problem"]
relies_on: ["açgözlü algoritma"]
---

Hangi seçimin iyi olduğu ancak sonrasına bakınca anlaşılıyorsa seçmeyi ertele: önce geriye kalabilecek küçük soruları çöz, sonra seçenekleri karşılaştır. Aynı küçük soru yeniden geldiğinde de baştan çözmek yerine sakladığın cevaba bak. Bu yönteme **dinamik programlama**, aynı sorunun daha küçük bir girdi için sorulmuş hâline **alt problem** denir.

Tek salon için beş toplantı isteği geldiğini düşün; parantezdeki sayı toplantının değeri: A 09–11 (4), B 11–13 (8), C 12–15 (11), D 13–15 (5), E 13–17 (10). Çakışmayanlardan toplam değeri en büyük programı arıyorsun; biri biterken öteki başlıyorsa çakışmazlar. Hep en erken biteni alan açgözlü algoritma, yani her adımda hemen karar verip geri dönmeyen yöntem, A, B, D'yi seçer ve 17'de kalır; D'yi alırken E'yi kaçırdığını görmez. Her toplantı için hem almayı hem almamayı sonuna kadar denersen doğru cevabı, 22'yi bulursun. Ama bu deneme aynı sorulara defalarca döner: yalnız 6 farklı soru için 27 kez hesap yapar. Saklamanın kazancı bu tekrardan gelir; hiçbir soru tekrar etmiyorsa saklamak işi azaltmaz.

Zor olan, doğru alt problemi bulmaktır. Önce, cevabını bilsen problemi küçültecek ve az cevabı olan bir soru sor. Burada soru şu: listedeki son toplantı programda mı? Cevabı bilmediğin için ikisini de denersin. Sonra, her cevaptan geriye kalanın yine aynı türden bir soru olmasını sağla. Toplantıları bitiş saatine göre sıralamak bunu sağlar. Son toplantıyı almazsan geriye ondan öncekiler kalır. Alırsan geriye en geç o başlarken bitenler kalır ve liste bitişe göre sıralı olduğu için bunlar her zaman listenin baş tarafıdır. Böylece bütün alt problemler "ilk j toplantıyla en çok ne kazanılır?" biçimini alır; boş listeyle birlikte altı tane. Liste karışık olsaydı baş tarafa çakışan bir toplantı girebilir, hesap olanaksız bir programın toplamını verebilirdi.

Geriye kalan parçanın yalnız en iyi toplamını bilmek yeter. O parça en iyisi olmasaydı yerine en iyisini koyardın; parçadaki hiçbir toplantı aldığınla çakışmadığı için program geçerli kalır, toplam artardı.

Şimdi küçükten büyüğe doldur. Her satırda iki sayıyı karşılaştır: alırsan toplantının değeri artı geriye kalanların en iyisi, almazsan bir önceki satır. A için 4. B için 8 + 4 = 12. C için 11 + 4 = 15, almazsan 12. D için 5 + 12 = 17, almazsan 15. E için 10 + 12 = 22, almazsan 17. Programı sondan okursun: E alınmış, geriye A ile B kalmış; B alınmış, geriye A kalmış; A da alınmış. C kendi satırında kazandığı hâlde programda yok, çünkü o satır yalnız ilk üç toplantının cevabıdır. Doldurma sırasının tek şartı, her satırın yalnız dolmuş satırlara bakmasıdır.

Yöntem, parçaların en iyisi bütünün en iyisine yaramadığında yanlış cevap verir. Köşeleri sırayla q, r, t, s olan bir karede q'dan t'ye, hiçbir köşeden iki kez geçmeyen en uzun yol iki kenardır: q, r, t. Oysa q'dan r'ye en uzun yol öteki taraftan dolaşır ve üç kenar sürer: q, s, t, r. r'den t'ye en uzun yol da üç kenardır. İki uzun parçayı birleştirince aynı köşelerden yeniden geçersin. Alt probleme "hangi köşeler kullanıldı" bilgisini eklemek hatayı giderir, ama bu kez farklı alt problem sayısı her yeni köşeyle ikiye katlanabilir ve tablo doldurulamayacak kadar büyür.
