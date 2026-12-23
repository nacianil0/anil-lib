---
article_id: "article_c3e7f280-95ab-4d61-8f34-71b0a5e9d4c2"
slug: "bir-calismayi-okumak-iddia-kanit-ve-hakemlik"
source_hash: sha256:8597b33cbd7c44b3d0219a495ae55c1a6f39e24c98075ecf8ba7df99c4c01f58
approved_at: 2026-12-24
explains: ["ablasyon", "taban çizgisi", "hakemlik"]
relies_on: ["model", "sinir ağı", "dil modeli", "perplexity", "transformer"]
---

Araştırma bildirilerinde iddialar özette, kanıtlar tablolarda durur ve ikisi aynı boyda olmayabilir. Sonuç tek cümleye sığdırılırken hangi koşulda ölçüldüğü kolayca düşer. Bir sonuca ne kadar güveneceğini görmek için özetteki her cümleyi ayrı bir iddia say, onu taşıyan ölçümü bul ve cümleyi o ölçümün boyuna indir.

2018'de yayımlanan bir çalışmanın özeti, iyi ayarlanmış LSTM'in daha yeni modelleri geçtiğini söylüyor. LSTM, metni sırayla okuyup okuduklarının özetini taşıyan eski bir dil modeli türü. Tablolarda yalnız iki yeni model var, ikisi de LSTM'le aynı aileden. Kelime tahmin edilen iki metin kümesinde LSTM önde; harf harf tahmin edilen üçüncüsünde değil. Kanıtın taşıdığı cümle şu: üç akraba model arasında ve kelime düzeyindeki iki kümede LSTM önde. Büyük dil modellerinin kurulduğu Transformer ise hiç ölçülmemiş; cümle onu kapsamaz.

Aynı çalışma, karşılaştırmaların neden yanıltabildiğini de gösteriyor. Ölçü perplexity: modelin sıradaki kelimede kaç eşit seçenek arasında kalmış kadar kararsız olduğu, yani düşük olan iyi. 2016'da yayımlanmış sayılarda LSTM 69,0'da, yeni rakiplerden biri 65,4'teydi. İkisi aynı otomatik ayar aramasından geçince LSTM 58,3'e, rakibi 62,2'ye indi ve sıra tersine döndü. Yeni yöntemi öneren ekip kendi ayarlarını özenle ararken **taban çizgisini**, yani karşılaştırdığı eski yöntemi, eldeki ayarlarla çalıştırmış olabilir. O zaman farkın ne kadarının yöntemden, ne kadarının ayardan geldiği bilinemez. Kazancın yeni yöntemin hangi parçasından geldiğini **ablasyon** arar: parça çıkarılır, aynı ölçüm tekrarlanır.

Kanıtın türü de güveni değiştirir. "LSTM önde" cümlesinde olduğu gibi tablo iddianın kendisini ölçmüşse araya akıl yürütme girmez; yalnız ölçümün koşullarına bakarsın. Tek bir şey değiştirilmiş ve sonuç oynamışsa o şeyin etkisinden söz edilebilir. "Farkı bu üç etken açıklıyor" gibi bir cümleye ise akıl yürütmeyle geçilir: her etken tek tek sınanmış, ama üçünün birlikte farkın ne kadarını ürettiği ölçülmemiş olabilir. Karşılığını bulamadığın cümle yanlış demek değildir, ama onu ölçülmüş gibi aktaramazsın.

Bildirinin hakemlikten, yani alandaki birkaç uzmanın değerlendirmesinden geçmiş olması bu işin yerini tutmaz. NeurIPS konferansı 2021'de 882 bildiriyi iki ayrı komiteye değerlendirtti. Bir komitenin kabul ettiklerinin yüzde 50,6'sını öbürü reddetti. Öbürü kararını kurayla, yine yüzde 22,7'lik kabul oranıyla verseydi yüzde 77,3'ünü reddederdi. Karar kuradan iyi, ama tek bir kabul çok şey söylemiyor. Bu sayı iki komitenin ne kadar anlaştığını gösterir, seçtiklerinin iyi olup olmadığını göstermez.

Eşleştirmenin yetmediği yerler de var. Kapalı bir modelin raporu eğitim verisini ve ayar aramasını yazmıyorsa eşleyecek kanıt yoktur. Kanıt yerinde ama hatalıysa her şey birbirine uyar, sonuç ise yanlış olabilir. Sinir ağı eğitiminde çok kullanılan Adam yönteminin bildirisinde bir teorem ve ispatı vardı; hakemlerden geçti, ispatın yanlış olduğu üç yıl sonra gösterildi. Yöntemin işe yaradığını deneyler ayrıca gösteriyordu.
