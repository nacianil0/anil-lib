---
article_id: "article_49466ee0-356e-4c1a-a74f-26ec4427c83d"
slug: "akil-yuruten-modeller-dogrulanabilir-odulle-egitim"
source_hash: sha256:d415aa50cf2d9714f08289d63e39b8e59ba3be5f84f0ee1474217b83c77b5ec6
approved_at: 2026-12-24
explains: ["doğrulanabilir ödül", "akıl yürüten model"]
relies_on: ["model", "eğitim", "ödül modeli"]
---

Bir cevabın doğru olup olmadığını bir kural söyleyebiliyorsa, modele daha iyi akıl yürütmeyi insan yargısı olmadan öğretebilirsin; ama bu eğitim önce modelin zaten ara sıra bulduğu doğru yolları sıklaştırır.

Aynı soruyu yüz kez sorup doğru cevabı seçmek, modelin o cevabı ne sıklıkla verdiğini değiştirmez. Sıklığı değiştirmek için modeli eğitmek gerekir. Eğitim için de her cevaba puan verecek biri lazımdır. İnsan milyonlarca cevabı okuyamaz. İnsan beğenisini taklit eden ödül modeli okuyabilir, ama bu puanı fazla kovalayan model, cevabı iyileştirmeden puanı yükseltmenin yolunu bulur. Matematikte ise son cevabı anahtarla karşılaştırmak, kodda testleri çalıştırmak yeter. Puanı böyle bir kuralın vermesine **doğrulanabilir ödül** denir.

Model aynı soruya dört cevap üretsin, ikisi doğru çıksın. Doğru 1, yanlış 0 alır; ortalama yarım puandır. Eğitim, ortalamanın üstünde kalan iki cevabı daha olası, altında kalan ikisini daha az olası yapar. Dördü de doğruysa ya da dördü de yanlışsa kimse ortalamadan ayrılmaz ve o sorudan bir şey öğrenilmez. Bu yüzden eğitim, modelin bazen çözüp bazen çözemediği sorulardan beslenir. DeepSeek'in örnek çözüm göstermeden, yalnız böyle bir ödülle eğittiği model, bir lise matematik yarışmasında tek denemede yüzde 15,6'dan 77,9'a çıktı. Cevapları da uzadı, çünkü uzun düşünen çözümler daha sık ödül alıyordu. Cevaptan önce uzun uzun düşünmeyi böyle öğrenen modellere **akıl yürüten model** deniyor.

Tek denemedeki artış, yeni bir yetenek kazanıldığını göstermez. Ödül yalnız üretilen cevaba gider. Modelin yüzde bir ihtimalle çözdüğü bir soruda doğru yol, birkaç cevaplık grupta çoğu zaman hiç görünmez ve ödül alamaz. Bu arada model, öteki sorularda ödül alan alışkanlıklarını güçlendirir. Bunlar bu soruda da öne geçerse doğru yol daha da seyrekleşir. Bir ölçümde eğitim, tek denemede çözülen soruların oranını yüzde 9,9'dan 42,5'e çıkardı. Her soruya 256 deneme hakkı verildiğinde en az bir kez çözülenlerin oranı ise 67,2'den 64,3'e indi. Başka sorularda güçlenen alışkanlıklar yarar da sağlayabilir: uzun süre çeşitli görevlerle eğitilen, zaten akıl yürüten küçük bir model, eğitimde hiç görmediği ve başta 256 denemede bile çözemediği bir bulmaca türünü çözmeye başladı. Bir modelin yeni bir şey öğrenip öğrenmediğini anlamak için eğitimden önceki hâline de çok deneme hakkı verip ikisini karşılaştırmak gerekir.

Kural yalnız sonuca bakar. Yanlış düşünüp doğru cevaba varan çözüm de tam puan alır. Testleri çalıştırmadan "başarılı" diye biten bir program kuraldan geçebiliyorsa model o hileyi öğrenir. Öyküde olduğu gibi, sınanabilecek bir cevap yoksa kural hiç kurulamaz. Modelin hiç çözemediği sorudan ise ödüllendirilecek bir cevap çıkmaz.
