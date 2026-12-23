---
article_id: "article_b7d892a3-a696-472a-840e-1ddf681246e0"
slug: "dikkat-mekanizmasi-baglami-tartmayi-ogrenmek"
source_hash: sha256:996f4da01b9b6508044e92dc9527513205da1d0a64c61785c6f662d92c8b4dc9
approved_at: 2026-12-23
explains: ["dikkat", "sorgu", "anahtar", "değer", "softmax"]
relies_on: ["token", "vektör", "eğitim", "parametre", "dil modeli"]
---

Bir kelimenin cümledeki anlamını yanındaki kelimeler belirler; model de kelimenin vektörünü her cümlede, onlardan farklı büyüklükte paylar alarak yeniden hesaplar. "Serin denizde yüz" ile "cebimde yüz lira"da model "yüz" için aynı başlangıç vektörünü okur. Birinin eylem, ötekinin miktar olduğunu ancak komşulardan öğrenebilir. Her anlam için ayrı bir vektör saklamak da yetmezdi, çünkü hangisinin seçileceğini yine komşular söylerdi.

Komşuların düz ortalamasını almak üç kelimelik cümlede iş görür. Yirmi sıradan kelimenin arasında ise "denizde" ortalamada erir. Paylar bu yüzden kelimeye göre belirlenmelidir; bunu yapan işleme **dikkat** denir.

Tartabilmek için her token, yani metnin her parçası, üç vektör çıkarır. Sorgu neyi aradığını, anahtar kendini neyle tanıttığını, değer sonuca ne kattığını taşır. Üçü ayrıdır, çünkü "yüz" anlamını kendine benzeyen bir kelimede değil, "lira"da bulur. "Lira"nın anahtarı parayla ilgili olduğunu söyleyip onu buldurur, değeri ise "yüz"e miktar anlamını verir. Üçünü de başlangıç vektöründen üç ayrı parametre takımı üretir. "Denizde"ye pay vermek sonraki kelimenin tahminini iyileştiriyorsa eğitim, bu parametreleri o payı büyütecek yönde değiştirir.

"Yüz"ün sorgusu, aynı başlangıç vektöründen çıktığı için iki cümlede de aynıdır: su mu, para mı? Bu sorgu her anahtarla boyut boyut çarpılıp toplanır. İkisinde de büyük olan boyut toplamı büyütür; aranan ile bulunan örtüştükçe skor artar. Skorlar negatif olabildiği için pay yerine geçemez; **softmax** onları, hiçbiri negatif olmayan ve toplamı 1 eden paylara çevirir. Yeni vektör, değerlerin bu paylarla alınmış ortalamasıdır ve o iki koşul sayesinde değerlerin arasında bir yerde kalır.

Elle seçilmiş küçük sayılarla birinci cümlede "serin" 0,15, "denizde" 0,69, "yüz"ün kendisi 0,15 pay alır. Eylem yönündeki değerleri 1, 2 ve 1'dir, ortalama yaklaşık 1,7 eder; miktar yönünde yalnız "yüz"ün 1'i vardır, 0,15 çıkar. İkinci cümlenin tamamı görülebiliyorsa 0,69'luk pay "lira"ya düşer, iki sonuç yer değiştirir. Model iki anlamı hiçbir yerde saklamadı. Aynı soruyu başka komşulara sordu.

Komşunun uzaklığı payı değiştirmez, çünkü sorgu her anahtarla doğrudan karşılaştırılır. Bedeli, her token'ın her token için skor üretmesidir: metin on kat uzayınca skor sayısı yüz katına çıkar.

Dikkat, göremediği komşudan bir şey öğrenemez. Soldan sağa yazan bir dil modelinde token yalnız kendisine ve öncekilere bakar, yoksa tahmin edeceği kelimeyi önceden görmüş olurdu. "Cebimde yüz lira"da "yüz", "lira"yı görmez, miktara eğilir ama kararsız kalır ve "lira" yazılınca da düzeltilmez. Ayrımı, geriye bakabilen "lira"nın vektörü taşır. Bütün cümle görülse bile, içinde hem "lira" hem "denizde" varsa tek tartı iki ipucunu aynı ortalamada karıştırır; bizim sayılarımızla paylar eşit çıkar ve "yüz" ortada kalır. Bütün cümleyi görmek kelimelerin sırasını da öğretmez: "yüz lira" ile "lira yüz"de "yüz" aynı payları ve aynı sonucu alır.
