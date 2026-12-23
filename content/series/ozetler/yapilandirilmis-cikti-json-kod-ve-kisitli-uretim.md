---
article_id: "article_a37e544d-fb75-401b-891b-ae6b095f6b35"
slug: "yapilandirilmis-cikti-json-kod-ve-kisitli-uretim"
source_hash: sha256:1c8887e905361da0667a2d2648f783ae14a6c429c818a484177c299b8f2349c1
approved_at: 2026-12-24
explains: ["kısıtlı üretim", "şema"]
relies_on: ["model", "token", "istem"]
---

Modelden cevabını belli bir biçimde yazmasını istemek o biçimi garanti etmez. Garanti için biçimi bozacak parçaları seçilmeden elemek gerekir, ama bu eleme cevabın içeriğini de değiştirebilir.

Biçim, cevabı bir program okuyacaksa önemlidir. Program "cevap" adlı alanı arar; alan yoksa ya da bir ayraç eksikse durur. Model her adımda sıradaki token'ı, yani metin parçasını, olasılıklara göre çeker. **Kısıtlı üretim** bu çekilişten hemen önce araya girer. Biçimin kurallarını bilen bir denetçi, o ana kadar yazılanı geçerli biçimde sürdüremeyecek token'ların olasılığını sıfırlar ve çekiliş kalanlar arasında yapılır. Üretim yarıda kesilmezse çıktı biçime uyar.

Denetçi her token için "buradan geçerli bir sona varılabilir mi?" diye sorar. O sonun modele göre ne kadar olası olduğuna bakmaz. Diyelim istem, 0 ve 1'lerden oluşan ve 1 ile biten bir dizi istiyor. Biçim kuralı ise bundan habersiz: yalnız 00000'ı ve 1 ile başlayan beş haneli dizileri geçerli sayıyor. Model ilk hanede 0 ile 1'e eşit olasılık veriyor. İkisinden de geçerli bir sona varılabildiği için denetçi karışmıyor, üretimlerin yarısı 0 ile başlıyor. Serbest olsa model 0'dan sonra 1'i yazana kadar sürdürürdü; kısıt onu beşinci sıfırda durmaya zorluyor. Öteki dalda da son hane ancak yarı yarıya 1 çıkıyor. Bu hesapla başarı yüzde 25'te kalır. Gerçek bir modelde ölçülen de buna yakın: yüzde 90'dan 30'a düştü ve hiçbir biçim kuralı çiğnenmedi. Denetçi, modelin beş sıfırda durmayı çok düşük olasılıklı bulduğunu hesaba katsaydı 0'a neredeyse hiç pay bırakmazdı.

İkinci bedel, kuralların karakterlerle, modelin ise token'larla çalışmasından gelir. Bir token iki üç işareti birden taşıyabilir. İşaretleri tek tek bekleyen bir denetçi onu tanımaz ve eler; model aynı metni kendi seçmeyeceği parçalarla yazmak zorunda kalır. Bir matematik ölçümünde doğruluk bu yüzden yüzde 41,5'ten 30,8'e düştü. Token'ı karakter karakter okuyan bir denetçiyle kayıp kapandı.

Üçüncüsü şemadan, yani hangi alanların isteneceğini söyleyen tariften gelir. Model her adımda kendi yazdığına bakarak devam eder. Önce "gerekçe: 3 × 4 = 12", sonra "cevap: 12" yazıyorsa cevaba geldiğinde hesap ortadadır. Alanlar ters sıradaysa cevabı hesapsız verir. Yalnız bu sıranın değiştirildiği bir ölçümde küçük bir modelin matematik doğruluğu yüzde 31'den 80'e çıktı; serbest metinde de 80'di. Bu yüzden, model adımlarını ayrı bir düşünme bölümünde yazmıyorsa, gerekçe alanı önce gelmeli ve içinde işlemin kendisi bulunmalı.

Kısıt modelin zaten yazacağı şeyi dışlamıyorsa bedel küçülür. Kapalı bir listeden seçimde, seçenekler istemde de yazılıysa, kısıt yardımcı bile olabilir. Garanti de iki yerde biter. Uzunluk sınırında kesilen cevap yarım kalır ve okunamaz. Tamamlanan cevap ise yanlış olabilir: "cevap: 13" de biçime kusursuz uyar. Program önce üretimin neden bittiğine, sonra biçime, sonra içeriğe bakmalıdır.
