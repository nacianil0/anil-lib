---
article_id: "article_369f2a20-9858-4b6f-8478-ca0972833d43"
slug: "dikkatin-otesi-ssm-ve-alternatif-mimariler"
source_hash: sha256:61b7a376634ce50d5e2d591630f74b6bbbc468aa08f311b26a58f3814e13608f
approved_at: 2026-12-24
explains: ["durum uzayı modeli"]
relies_on: ["token", "dikkat", "transformer", "katman", "parametre"]
---

Okuduğu her şeyi saklayan bir dil modeli metin uzadıkça pahalanır. Okuduğunu boyu değişmeyen bir özete yazan model bu bedelden kurtulur, ama neyi atacağına soruyu görmeden karar vermek zorunda kalır.

İlk yolu Transformer kullanır. Dikkat, her yeni token'ı, yani kelimeyi ya da kelime parçasını, kendisiyle ve kendinden önceki bütün token'larla karşılaştırır. Bininci token bin karşılaştırma ister; toplam 1.000 token'da 500.500, 2.000 token'da iki milyon eder. Geçmişin kaydı da bellekte durur ve her token'la büyür.

İkinci yolu **durum uzayı modeli** kullanır. Geçmişi, "durum" denen sabit boylu bir sayı kümesinde taşır; her token bu durumu biraz küçültüp üstüne kendini ekler. Durum tek bir sayı olsun ve her adımda yarıya insin. Girdi 1, 0, 2 ise durum önce 1, sonra 0,5, sonra 0,25 + 2 = 2,25 olur. Geçmiş ne kadar uzun olursa olsun yeni token'ın işi aynıdır.

Eski yinelemeli ağlar da geçmişi böyle bir özette taşıyordu. Terk edildiler, çünkü eğitimde her adım bir öncekinin bitmesini bekliyordu. Burada güncelleme yalnız çarpma ve toplama olduğu için bekleme kalkar: "yarıya indir, 0 ekle" ile "yarıya indir, 2 ekle", önceki durum bilinmeden "dörtte bire indir, 2 ekle" diye birleştirilebilir. Uzun bir dizi böyle parça parça, aynı anda hesaplanır. Çarpan her adımda değişebilir, yeter ki onu önceki durum değil token belirlesin. Mamba adlı model önemsiz bir token'da durumu korur, önemli olanda eskisini silip yenisine yer açar.

Bedel aynı örnekte görünür. 5, 0, 1 girdisi de 2,25'te biter; "ilk sayı neydi?" diye sorulunca 1 ile 5'i ayıracak bir şey kalmamıştır. Daha büyük bir durum çakışmayı azaltır, ama hangi ayrıntının isteneceğini yine bilemez. Dikkat her şeyi sakladığı için soruyu görünce arar. 2,8 milyar parametreli Mamba, metnin devamını tahmin etmede aynı boydaki bir Transformer'dan iyidir. Yetmiş kayıttan uzun bir telefon rehberinde istenen numarayı bulmada ise yedi kat küçük bir Transformer'ın gerisine düşer. Ortalama tahmin başarısı bunu gizler, çünkü token'ların ancak %6 kadarı eski bir ayrıntıyı geri çağırmayı gerektirir.

Kaybedilen, eski bir kaydı bulup kopyalama becerisidir. Bulunan kayıt sonraki katmanlara aktarıldığı için geçmişin tamamına birkaç katmanda bakmak yeter. Geçmişi taşıyan katmanların çoğunu sabit durumla kuran melez modeller rehberi çözer. Sekiz katmandan yalnız biri dikkatse saklanan geçmiş de yaklaşık sekizde bire iner, ama metin uzadıkça büyümeyi sürdürür. Dikkati son bin token'la sınırlarsan büyüme durur, daha eski numaralar da kaybolur.

Uzun bir kaydın genel gidişini izlemeye sabit durum yeter; kaydın başında bir kez söylenmiş hesap numarasını isteyen iş, geçmişe doğrudan bakan bir yol ister. Birkaç cümlelik bir istemde özet tutmak bellek kazandırmaz, çünkü durum baştan ayrılan sabit bir yerdir. 2,8 milyarlık Mamba'da, aynı boydaki bir Transformer'ın yaklaşık 32 token için sakladığı kadar yer tutar.
