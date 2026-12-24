---
article_id: "article_6fb91bf1-b15c-4294-ace0-a8572e17fb51"
slug: "dun-40-ms-bugun-40-saniye"
source_hash: sha256:d89e9f22c6e6774f3b44be7fd4e6166986b2657017a5ad97b17d5740f7be5918
approved_at: 2026-12-24
explains: ["satır sayısı tahmini", "parametreye göre saklanan plan", "sağlam seçim"]
relies_on: ["kapsayan indeks"]
---

Bir sorgunun süresini, kaç satır geldiği kadar, veritabanının o satırlara hangi yoldan gittiği de belirler; yol ise sorgu çalışmadan önce, bir tahmine bakılarak seçilir ve sonraki çağrılar için saklanır.

Bir rapor 1.000 hareketi olan müşteride 40 ms, 1 milyon hareketi olan müşteride 40 saniye sürüyor. Kod, indeks ve sunucu aynı. İndeks müşteri numarasını tutuyor ama tutarı tutmuyor; bir müşterinin satırları 50 milyon satırlık tabloya dağılmış durumda. Bu tabloyu baştan sona okumak, yani taramak 2 saniye. Büyük müşterinin raporu ne kadar sürmeliydi?

40 ms'yi 1.000'e bölünce satır başına 40 mikrosaniye, onu 1 milyonla çarpınca 40 saniye çıkıyor. Demek iki rapor da her satırı indeksten bulmuş, tutar için tabloya ayrıca uğramış. Tarama, kaç satır eşleşirse eşleşsin 2 saniye tutar; büyük rapor da kabaca bu kadar sürmeliydi. İki yol 50.000 satırda eşitlenir (2 saniye / 40 mikrosaniye). Küçük müşteri bu geçiş noktasının çok altında, büyük müşteri çok üstünde kalıyor.

Yolu seçen sorgu eniyileyicisi ikisini deneyip karşılaştırmaz. İstatistiğe, yani kolondaki değerlerin önceden çıkarılmış özetine bakıp kaç satır geleceğini kestirir; buna satır sayısı tahmini denir. Rapor ilk kez küçük müşteriyle açılmıştı, 1.000 satır için indeks doğru yoldu. SQL Server yeniden hesap yapmamak için bu planı sakladı ve büyük müşteride de kullandı. İlk çağrıdaki değere göre kurulup sonrakilere uygulanan plana parametreye göre saklanan plan denir. İlk raporu büyük müşteri açsaydı bu kez küçük müşteri 40 ms yerine 2 saniye beklerdi.

Planı her çağrıda yeniden kurdurmak iki müşteriye de kendi yolunu verir; tek tabloluk denememizde bedeli çağrı başına 2 ms kadardı. Yine de tahmine bağlı kalırsın. Bu sabah iki müşteri birleştirildi, 200.000 eski hareket yeni bir numaraya geçti diyelim. SQL Server istatistiği ancak yeterince satır değişince yeniler; o zamana kadar yeni numarayı tanımayan eniyileyici çok az satır bekler, indeksi seçer ve rapor 2 yerine 8 saniye sürer.

Bu yüzden her seçeneği en küçük müşteride, en büyük müşteride ve tahminin tutmadığı durumda hesapla; süre sözünü bozanı ele, kalanlardan bütün raporların toplam süresi en küçük olanı al. Raporun 5 saniyede gelmesi gerekiyor ve tahmine güvenemiyorsan herkese tarama yaptırabilirsin: küçük müşteri 50 kat uzun bekler, ama kimse 2 saniyeyi geçmez. Tahmin yanılsa da süresi sınırlı kalan planı almaya sağlam seçim denir. Raporlar sıklaşınca bu seçim tutmaz: saniyede 3 rapor gelirken disk iki saniyede tek bir tarama bitirebiliyorsa raporlar birikir. O zaman küçük müşterileri 40 ms'lik indeks yoluna döndürmek için her çağrıda yeni plana geçer, numaraları değiştiren işin sonunda istatistiği yeniler ve yeni numaranın planının gerçekten taramaya geçtiğine bakarsın.

Raporun 1 saniyede gelmesi isteniyorsa büyük müşteride iki yol da yetmez. Tutarı da içeren bir kapsayan indekste müşterinin satırları tutarlarıyla yan yana durur, tabloya uğramak gerekmez. 1 milyon satır tablonun ellide biridir; taramanın hızıyla okunursa kabaca 40 ms eder, hesap on kat şaşsa da 1 saniyenin altında kalır. İki müşteri için de en iyi yol aynı olunca planın kime göre saklandığı fark etmez; karşılığında indeks büyür, her yeni harekette tutar bir kez daha yazılır.

50.000 satır bu sunucunun sayısıdır; iki yolun süresini kendi verinde ölçmen gerekir. Eniyileyici satır sayısını doğru bilse de sayfaların bellekte olup olmadığına bakmaz; tablosu belleğe sığan denememizde, 10.000 satırlık müşteride daha hızlı olan indeks yolu yerine taramayı seçti.
