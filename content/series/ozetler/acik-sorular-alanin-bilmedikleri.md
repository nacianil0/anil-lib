---
article_id: "article_4397ec39-4482-468b-a0a1-d1ba75775d47"
slug: "acik-sorular-alanin-bilmedikleri"
source_hash: sha256:49900402ba7bbcb551e4806c70fdd9900143d4d2c1471832d766c11cfd8f9d0f
approved_at: 2026-12-24
explains: ["açık soru"]
relies_on: ["dil modeli", "kayıp", "öz-düzeltme", "model çöküşü"]
---

Bir soruya "açık" demek kendi başına bir şey söylemez; neyi bilmediğini, soruyu hangi kanıtın kapatacağını yazabildiğinde bilirsin. "Bu model şehri anlıyor mu?" sorusuna hangi sonucun evet dedirteceği yazılamaz; ölçsen de herkes sonucu başka okur. "Aynı kavşağa varan iki yol tarifini denemelerin kaçında aynı sayıyor?" sorusunun cevabı ise bir sayıdır. Kanıtı yazamadığında önce soruyu değiştirmen gerekir.

Yazabildiğinde çoğu zaman üç durumdan birindesin: ölçüm hiç yoktur, ölçüm vardır ama nedeni bilinmez ya da iki ölçüm çelişir. Her birinin işi ayrıdır. İlkinde ölçersin, gerekiyorsa önce aracını kurarsın. "Ne kadar" sorusu orada kapanır; "neden" sorusunda ise ölçüm yalnız açıklanacak şeyi verir.

İkinci durumda ölçümü yinelemek işe yaramaz, çünkü yarışan açıklamaların hepsi o ölçümü zaten verir. Bir dil modelinin kaybı, yani ortalama tahmin hatası, eğitimde yumuşak iner. Her kelime baştan sona yavaş yavaş öğreniliyor olabilir; her biri bir anda, ama başka bir zamanda öğreniliyor da olabilir. İkisinde de ortalama eğri aynı çıkabilir. Tek bir kelimenin eğrisi onları ayırır: birinde yokuş, öbüründe basamak. Sınanacak yer, açıklamaların farklı sonuç söylediği yerdir.

Üçüncü durumun örneği öz-düzeltme. Bir çalışma kendi cevabını gözden geçiren modelin kötüleştiğini, öbürü iyileştiğini söylüyor. İkinci çalışmanın tablosunda aynı model, aynı yarışma sorularında kendini düzeltince yüzde 52,6'dan 41,4'e düşüyor; düzeltmeye eğitilince 60,0'dan 64,4'e çıkıyor. Aynı ad iki ayrı işlemi taşıyormuş: modele düzeltmesini söylemek ve modeli bunun için eğitmek. Koşulları yan yana yazmak yalnız aday bulur. Eğitimi sorumlu tutabiliyoruz, çünkü tabloda model ve sorular aynı, yalnız eğitim farklı.

Bulunan cevap da sınandığı koşulda geçer. Matematikte yanlışı görmek hesabı yeniden yapmayı ister. Bir ad listesini adları tek tek sorarak denetlemek ise yazmaktan kolaydır; orada eğitilmemiş model de yanlışlarının çoğunu ayıklayabiliyor.

Kararlar soruların kapanmasını beklemez. Geri dönebileceğin bir şeyi deneyebilirsin, ama yanlış çıktığını hangi işaretten anlayacağını baştan yazdıysan. Yazamıyorsan deneme bir şey öğretmez.

Bu ayrım her soruya yetmez. Modellerin, modellerin ürettiği veriyle eğitildikçe bozulmasına model çöküşü denir. "Çöküş önlendi mi?" diye soran biri hatanın sınırsız büyümesini, öbürü üretilmiş verinin gerçek verinin yerini tutmamasını kastediyor olabilir. Aynı koşulda birine evet, öbürüne hayır denebildiği için koşulları eşlemek yetmez, önce tanım ayrılır. Gelecekte veri toplayanların eski insan metnini koruyup korumayacağı ise üç duruma da girmez. O olay henüz yaşanmadı; onu bir araç değil, verilecek kararlar kapatacak.
