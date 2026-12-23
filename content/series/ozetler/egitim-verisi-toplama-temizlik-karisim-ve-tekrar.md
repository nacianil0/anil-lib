---
article_id: "article_23ea987c-09e7-424a-bab6-2ad1dcb328b6"
slug: "egitim-verisi-toplama-temizlik-karisim-ve-tekrar"
source_hash: sha256:a477988dceb67f2d3f34f863fa9f7716594e713f2399eeafb242a7a8828514f6
approved_at: 2026-12-23
explains: ["tekilleştirme", "model çöküşü"]
relies_on: ["dil modeli", "token", "kayıp", "eğitim", "aşırı öğrenme"]
---

Bir dil modelinin ne öğreneceğini, hangi metnin kaç kez okunacağına karar veren seçimler belirler ve bir seçimin iyi olup olmadığı ancak attığı metne ve eğittiği modele bakınca anlaşılır. Kuralı okumak yetmez. C4 derlemini, yani dev bir web metni yığınını kuranlar, sakıncalı sözcükler listesinden bir sözcük içeren her sayfayı atmıştı. Kural makul görünüyordu, ama cinsel sağlığı anlatan bir tıp sayfasını da götürür. Atılanlar sayılınca liste, Afrikalı Amerikalı İngilizcesi sayılan belgelerin %42'sini, beyazlarda yaygın İngilizcedekilerin %6,2'sini elemiş çıktı. Kaliteyi listeye değil bir modele puanlatırsan tanım yine birinindir; bu kez puanlayan modele verilen talimatta durur.

Kopyaları silmek daha masum görünür. **Tekilleştirme**, birbirinin kopyası belgeleri bulup her kümeden birini bırakır; böylece model aynı cümleyi on binlerce kez okuyup ezberlemez. Ama kopyayı nerede aradığın da bir seçimdir. Web'in farklı günlerde yapılmış yirmi taramasını düşün. Yüz sayfa hepsinde duruyor, her birinde ayrıca yalnız o gün bulunan yüz sayfa var. Kopyaları her taramanın kendi içinde ararsan 2.000 kalıcı, 2.000 geçici sayfa kalır, yani derlemin yarısı kalıcıdır. Yirmisinde birden ararsan 2.000 geçici sayfaya karşı 100 kalıcı kalır ve payları %4,8'e iner. Hiçbir sayfa yok olmadı, ağırlıklar değişti.

FineWeb derlemini kuranlar iki yoldan da eşit miktarda veri alıp model eğitti ve aramayı her taramanın içinde tutan yol kazandı. Eski bir taramada, yenilerde kopyası bulunduğu için silinen sayfalarla bir model, kalanlarla bir model daha eğittiler; silinenler daha iyi çıktı. Muhtemel neden, yıllarca ayakta kalan sayfanın bir günlük sayfadan çoğu zaman daha değerli olması.

Metin yetmeyince bütün derlemi baştan okutabilirsin. Her tekrarda okunan token bir öncekinden aynı oranda daha az öğretir: dördüncü okumada değeri taze metnin 0,82'sidir, dört okumanın toplamı da 3,7 taze okuma eder. Kayıp, yani modelin tahmin hatası, veri miktarına zayıf bağlı olduğu için bu eksik neredeyse görünmez; bir ölçümde dört okumanın kaybı, dört kat taze veriyle eğitilenden yalnız %0,5 yüksek çıktı. Değer hep aynı oranda küçüldüğünden toplam 16,4 taze okumayı aşamaz. Bu hesap yalnız kazancın söndüğünü söyler. Tekrar uzarsa model metni ezberlemeye başlar ve görmediği metindeki kaybı geri yükselir.

Metni modele yazdırmak da ağırlıkları değiştirir. Bin cümlede bir geçen bir olgu, modelin ürettiği bin cümlede 0,999^1000, yani %37 olasılıkla hiç geçmez. Sonraki model yalnız bu cümlelerle eğitilirse olguyu öğreneceği yer kalmaz. Kuşaklar ilerledikçe seyrek olanlar böyle silinir; buna **model çöküşü** denir. Gerçek metin eğitimde yerini korursa yiten olgu oradan geri gelebilir.

Bir derlemde kazandıran seçimi başka derleme olduğu gibi taşıyamazsın. Aynı ek tekilleştirme, kopyası bol OSCAR derleminde modelin sınav puanını yükseltti, daha önce temizlenmiş C4'te düşürdü. Dört okumanın neredeyse bedava olması da derlemin tamamı eşit tekrarlandığında geçerlidir. Başka bir deneyde verinin yalnız binde biri yüz kez tekrarlanınca model, yarısı büyüklüğünde bir modelin düzeyine kadar geriledi.
