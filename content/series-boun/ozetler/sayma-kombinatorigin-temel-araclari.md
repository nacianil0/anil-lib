---
article_id: "article_c9cea4e9-3a25-4cc5-a6a0-4c830ee5fc7c"
slug: "sayma-kombinatorigin-temel-araclari"
source_hash: sha256:eeebe8f4bc60a8d6fdabc1859c6de558b539968f9aaf0179a4b96d50a08ebc9d
approved_at: 2026-12-24
explains: ["çarpma kuralı", "iki yoldan sayma", "güvercin yuvası ilkesi"]
relies_on: ["küme"]
---

Tek tek yazamayacağın kadar çok şeyi, her adımında kaç seçenek kaldığını bildiğin seçimlere çevirerek sayarsın. Bunun için önce neyi ayrı saydığını söylemen gerekir: sıra değişince yeni bir sonuç oluyor mu, aynı nesne iki kez seçilebiliyor mu?

On kişiden üç kişilik bir ekip kurup içlerinden birini sorumlu seçeceksin. Ekibi sırayla seçersen ilk yere 10, ikinciye 9, üçüncüye 8 aday kalır. Kimlerin kaldığı önceki seçime bağlıdır, kaç kişinin kaldığı bağlı değildir. Her seçimin altında eşit sayıda devam bulunduğu için bu sayıları çarparsın: 10 · 9 · 8 = 720. **Çarpma kuralı** budur. Ama ekipte sıra yoktur ve aynı üç kişi bu listede 3 · 2 · 1 = 6 farklı sırayla geçer. Altıya bölünce 120 ekip kalır. Her ekipten üç kişi sorumlu olabilir, sonuç 360'tır. Aynı yoldan, n kişiden kurulabilecek bütün ikililerin sayısı n(n − 1)/2 çıkar: sıralı listede n(n − 1) satır vardır ve her ikili iki kez geçer.

Şimdi ters yönden say. Önce sorumluyu seç, 10 yol. Kim olursa olsun kalan dokuz kişiden iki üye seçersin, 9 · 8 / 2 = 36 yol: yine 360. İki hesap aynı kümeyi saydığı için eşit çıkmak zorundadır; tutmasaydı birinde yanılmış olurdun. Buna iki yoldan sayma denir. On yerine n yazarsan aynı gerekçe, iki yoldan çıkan ifadelerin her n için eşit olduğunu ispatlar. Ama soruyu iki yolda da aynı yanlış anladıysan sonuçlar yine tutar.

Adımları göremiyorsan, saymak istediğin şeyi saymayı bildiğin bir şeyle eşle. Bir kümenin her alt kümesi, her eleman için "içeride mi?" sorusuna verilen evet ve hayırlardan oluşan bir listedir. n elemanda her soruya iki cevap olduğundan 2ⁿ alt küme vardır.

Çarpma, kalan seçenek sayısı önceki seçime göre değişince geçmez. İkinci rakamı birinciden büyük olan iki rakamlı dizilerde ilk rakam 0 iken 9, 1 iken 8, 9 iken 0 seçenek kalır. Diziler ilk rakama göre örtüşmeyen gruplara ayrıldığı için bu kez toplarsın: 45. Gruplar örtüşseydi ortak olanları iki kez saymış olurdun. Bölmenin de koşulu vardır: her sonuç listede eşit sayıda geçmelidir. Üç çeşit çörekten sırayla iki tane alırsan 9 satır çıkar. Farklı iki çeşit iki satırda, aynı çeşitten iki çörek tek satırda geçer; sıra önemsizken cevap 9 / 2 değil, 3 + 3 = 6'dır.

Bazen sayım, tek bir örnek göstermeden bir şeyin var olduğunu kanıtlar. Yüz kişilik bir grupta her ayda en çok sekiz kişi doğmuş olsaydı toplam 12 · 8 = 96'yı geçmezdi; demek ki bir ayda en az dokuz kişi doğmuş. **Güvercin yuvası ilkesi** bunun en yalın hâlidir: nesne sayısı kutu sayısını aşıyorsa bir kutuda en az iki nesne vardır, çünkü her kutuda en çok bir nesne olsaydı nesne sayısı kutu sayısını geçemezdi. İlke hangi kutu olduğunu söylemez. Onu kullanırken asıl iş, neyi nesne neyi kutu sayacağını seçmektir.

Hash tablosu, her anahtardan bir numara hesaplar ve anahtarı o numaralı göze, yani kovaya koyar. Olası anahtarlar kovalardan çoksa, hangi hesabı seçersen seç, aynı kovaya düşen iki anahtar vardır. Bu, senin tablondaki anahtarların çakışacağını göstermez: bin kovaya üç anahtar koyduğunda nesneler kutulardan azdır ve ilke hiçbir şeyi zorunlu kılmaz. Çakışma ancak kovadan çok anahtar sakladığında kesinleşir.
