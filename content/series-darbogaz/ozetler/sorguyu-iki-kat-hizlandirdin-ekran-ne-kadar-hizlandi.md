---
article_id: "article_d2fe8db7-5599-43d0-940c-c05b1b25b313"
slug: "sorguyu-iki-kat-hizlandirdin-ekran-ne-kadar-hizlandi"
source_hash: sha256:be8632110dd2e5d346fbe1949bab28b088f5a4251f2143800c5691d007487b34
approved_at: 2026-12-24
explains: ["pay", "üst sınır", "kritik yol", "amdahl yasası"]
relies_on: []
---

Bir parçayı ne kadar hızlandırırsan hızlandır, toplam süreden en fazla o parçanın kendi süresini silebilirsin.

2.000 ms'de açılan bir sipariş ekranı düşün. Beş iş sırayla çalışıyor: yetki denetimi 200 ms, sipariş sorgusu 300, stok bilgisi 450, kargo ücreti 1.000, çizim 50. Bir indeks sorguyu 150 ms'ye indirdi, yani iki kat hızlandırdı; ötekiler aynı kaldı. Ekran da iki kat hızlandıysa artık 1.000 ms'de açılıyor olmalı. O 1.000 ms nereden silindi?

İndeksin sildiği 150 ms. Sırayla yürüyen işlerde ekranın süresi parçaların toplamı olduğundan, yeni süre 1.850 ms, hızlanma yaklaşık 1,08 kat. Sorgu hiç çalışmasaydı bile geriye öteki dört işin 1.700 ms'si kalır, 1,18 kattan öteye geçemezdin. Bu üst sınırı indeksi yazmadan da bulabilirsin. Sorgunun toplam süredeki payı %15; sorgu yok olsa da eski sürenin %85'i kalır, 1 / 0,85 yine 1,18 eder. Amdahl yasası denen kural budur. Gerçek bir sorguyla, yetki, stok ve kargonun süresini kendimiz sabitleyerek denedik: sorgu 152 ms, ekran 153 ms kısaldı.

Aynı sorgu bir gece işinde bambaşka sonuç verir. Kayıt başına 300 ms sorgu, 15 ms yazma varsa sorgunun payı %95'tir; indeks 315 ms'yi 165'e indirir, iş 1,9 kat hızlanır. Nereden başlayacağını seçerken önce parçayı kafanda sıfıra indir, toplamın kaça düştüğüne bak.

Buraya kadarki hesap işler sırayla yürüdükçe geçerli. Yetki denetiminden sonra iki kol aynı anda başlasın: birinde sorgu ve ardından stok bilgisi, toplam 750 ms; ötekinde kargo ücreti, 1.000 ms. Çizim ikisini de beklediğinden ekran 200 + 1.000 + 50 = 1.250 ms'de açılır. İndeks kısa kolu 600 ms'ye indirir, ekran yine 1.250 ms'de açılır, çünkü beklenen kol öteki. Birbirini bekleyen işlerin en uzun süren zincirine kritik yol denir; bu zincirin dışındaki bir işi kısaltmak ekranı kısaltmaz.

Kritik yol da yerinde durmaz. İndeks yokken kargo ücretini 500 ms'ye indir. Uzun kol artık 750 ms'liktir, ekran 200 + 750 + 50 = 1.000 ms'de açılır; kestiğin 500 ms'nin 250'si ekrana geçti. Az önce boşa giden indeks şimdi bu kolu 600 ms'ye indirir. Kol hâlâ uzun olduğundan 150 ms'nin tamamı geçer.

İki hesap da işin boyu ve öteki işlerin süresi değişmedikçe tutar. Hızlanan ekranda 50 yerine 500 sipariş gösteriyorsan eski paylar geçmez, yeniden ölçersin.
