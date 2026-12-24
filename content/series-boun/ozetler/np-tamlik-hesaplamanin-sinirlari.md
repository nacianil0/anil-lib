---
article_id: "article_80eba0f5-067c-4906-b677-9bc6fc56922c"
slug: "np-tamlik-hesaplamanin-sinirlari"
source_hash: sha256:d1e7f32faf1d4ed916b1a8a70971cba14140afbc3b71bb621aa8cf9e71df9ac3
approved_at: 2026-12-24
explains: ["np", "indirgeme", "np-tam", "durma problemi", "sağlanabilirlik"]
relies_on: ["çelişkiyle ispat", "düğüm", "kenar", "graf"]
---

Bütün algoritmaları tek tek eleyerek bir problemin zor olduğunu gösteremezsin; zor olduğunu bildiğin bir problemi ona çevirirsin. Yenisini hızlı çözen bir algoritma çıksaydı, girdiyi önce çevirip eskisini de hızlı çözerdi.

En uç sınırda hiç algoritma yoktur. **Durma problemi**, verilen bir programın verilen bir girdide durup durmadığını sorar ve onu hiçbir program çözemez. Çözen bir program olsaydı, ona sorup tersini yapan ikinci bir program yazardın: kendisine verilen program kendi metni üzerinde duruyorsa sonsuza kadar dönsün, dönüyorsa dursun. Bu ikinci program kendi metniyle çalışınca duruyorsa dönmesi, dönüyorsa durması gerekir. Demek ki ilki de yoktur. Makine değiştirmek kurtarmaz, çünkü bir bilgisayar ötekini taklit edebilir.

Karşına çıkan zor problemlerin çoğu ise çözülür, yalnız hızlısı bilinmez. "Hızlı", sürenin girdi boyutunda polinom olması demektir; bu ölçü alışılmış bilgisayarlar arasında değişmez. Cevabı EVET olan her girdinin kısa ve hızla denetlenen bir kanıtı varsa, HAYIR olan hiçbir girdi de o denetimi geçemiyorsa problem **NP**'dedir. Sağlanabilirlik sorusunu al. Elinde (x ∨ y ∨ ¬z) gibi parçalardan oluşan bir formül var; bu parça x doğruysa, y doğruysa ya da z yanlışsa sağlanır. Değişkenlere bütün parçaları birden sağlayan değerler verilebilir mi? Değerleri gösterirsen denetlemek kolaydır, bulmak için bilinen hızlı bir yol yoktur. Hızlı çözülen problemler de NP'dedir; hızla denetlenen her şeyin hızla çözülüp çözülmediği, yani P = NP olup olmadığı, Aralık 2026 itibarıyla açıktır.

NP'deki her problem bu formül sorusuna çevrilebilir. Kanıtı denetleyen program küçük mantık kapılarından bir devre olarak yazılır, her kapı da formülde birkaç küçük parçaya dönüşür. Formülü sağlayan değerler, aranan kanıtın bitlerini verir. Kendisi NP'de olan ve NP'deki her problemin çevrilebildiği probleme NP-tam denir. İlki bulununca, NP'de olan yeni bir probleme onu çevirmek yeter: her problem ona, o da yenisine çevrilmiş olur.

Cevabı değiştirmeyen bu hızlı çeviriye **indirgeme** denir. Formülü grafa indirgeyelim. Her parça için üç düğümlü bir üçgen çiz, köşelerine üç koşulu yaz; x ile ¬x gibi çelişen köşeleri de birbirine bağla. Dört parça varsa sor: aralarında hiç kenar olmayan dört düğüm seçilebilir mi? Formülü sağlayan değerler varsa her üçgenden doğru çıkan bir koşulun köşesini al; x ile ¬x birlikte doğru olamayacağı için aralarında kenar çıkmaz. Tersine, böyle dört düğüm varsa her üçgenden bir tane gelmiştir, çünkü bir üçgenin köşeleri birbirine bağlıdır. Çelişen köşeler de bağlı olduğundan dört koşul birlikte doğru yapılabilir ve formülü sağlar. EVET EVET'e, HAYIR HAYIR'a gider. Demek ki graf sorusunu hızlı çözen, formülü de hızlı çözerdi.

Bütün iddia çevirinin yönüne dayanır. Graf sorusunu formüle çevirseydin zorluğu hakkında hiçbir şey öğrenmezdin, çünkü kolay problemler de formüle çevrilir.

Sonuç koşulludur: P ≠ NP ise, her girdide kesin cevap veren hızlı bir algoritma yoktur. Girdi kısıtlanınca zorluk kalkabilir. Parçalarda üç yerine iki koşul varsa, biri yanlış çıkınca öteki zorunlu olur; bu zorunlulukları izleyen bir algoritma hızla bitirir. "Verilen pozitif tam sayılardan bazılarının toplamı tam T eder mi?" sorusu da NP-tamdır, ama T küçükse ara toplamların tablosu hemen biter. T'ye eklenen her bit girdiyi bir bit uzatır, tabloyu ise iki katına çıkarır.
