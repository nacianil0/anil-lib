---
article_id: "article_fc782600-a7e3-4584-ab7f-db480d1a46ab"
slug: "getirme-aramanin-modern-hali"
source_hash: sha256:a8b3d5f186e98d1939ba6e75a752c9c7461c6e95ba7ba7530afc9bb4b7f01e24
approved_at: 2026-12-24
explains: ["getirme", "ters dizin", "bm25"]
relies_on: ["anlamsal arama", "eğitim", "model", "vektör"]
---

Bir belgenin soruyla ilgisini hiçbir şey öğrenmeden, yalnız ortak kelimeleri sayarak ölçebilirsin; yeter ki her kelimeyi aranan belgelerdeki nadirliğiyle tart ve tekrarını giderek daha az say.

Bir soru için büyük bir yığından ilgili belgeleri bulup sıralama işine **getirme** denir. Kelimelere bakan yöntem belgeleri tek tek okumaz. Önceden bir ters dizin kurulmuştur: her kelimenin karşısında geçtiği belgeler ve orada kaç kez geçtiği yazılıdır. Soru gelince yalnız sorudaki kelimelerin satırları okunur.

Bir milyon belgenin 900.000'inde "ve", 50'sinde "kuokka" (küçük bir keseli hayvan) geçsin. "ve" belgeleri birbirinden ayırmaz, "kuokka" ayırır. En yaygın puanlama olan **BM25** bu yüzden ilkine 0,1, ikincisine 9,9 ağırlık verir; ağırlık, belge sayısının kelimeyi taşıyan belge sayısına oranının logaritmasıdır. Sorulan şey "bu belge kuokka hakkında mı?"dır ve cevap "kesinlikle evet"ten öteye gidemez. Bu yüzden ağırlık aynı zamanda tavandır: en büyük payı ilk geçiş getirir, sonrakiler giderek az ekler, toplam 9,9'a varamaz. Uzun belge her kelimeyi zaten daha çok geçirdiği için geçiş sayısı uzunluğa göre de kısılır. Ortalama uzunluk 200 kelimeyse, yaygın ayarlarla, 100 kelimelik belgede bir kez geçen "kuokka" 5,65 puan eder; 400 kelimelik belgede dört kez geçerse yalnız 6,49.

Bu puanda eğitilen bir şey yoktur. Nadirlik aranan belgelerden sayıldığı için, yığın değişince kendiliğinden yenilenir. Anlamsal arama ise soruyu ve belgeyi birer vektöre çevirip öğrenilmiş bir anlam haritasına yerleştirir, yakın düşenleri eşler; eğitimde görmediği bir adı yanlış yere koyabilir. Böyle bir model kendi alanının sorularında doğru parçayı ilk yirmi sonuca BM25'ten daha sık soktu (%80,1'e %64,4), adları soran yabancı bir kümede ise geride kaldı (%49,7'ye %72,0). Çok daha fazla veriyle eğitilmiş sonraki modeller yabancı kümelerin ortalamasında BM25'i geçti, ama her kümede değil.

Kelime saymanın kör noktası bellidir: sorudaki kelimeyi taşımayan belge, aynı şeyi söylese de görünmez. "Kuokka insandan kaçmaz" yazan sayfa "uysal" diye arayana çıkmaz. Sayfaya cevaplayabileceği soruları önceden bir modele yazdırıp eklersen çıkar; bedeli hazırlık emeğidir. Belgeyi tek vektöre sıkıştırmayıp her kelimesi için bir vektör saklarsan, sorudaki her kelime belgede anlamca en yakınını bulabilir; bedeli yerdir. Bulunan adayları soruyla birlikte ikinci bir modele okutmak ise sıralamayı düzeltir, ama her soruda zaman alır ve ilk aramanın kaçırdığı belgeyi geri getiremez.

İki aramayı birlikte çalıştırırsan puanlarını olduğu gibi toplama. Ölçekleri ayrıdır ve sırayı belgeler arasındaki fark belirler: BM25 iki belgeye 18,4 ile 9,1, anlamsal arama 0,29 ile 0,61 vermişse ikincinin 0,32'lik farkı birincinin 9,3'lük farkını kapatamaz. Puanları önce aynı aralığa getirip ağırlıkla toplayabilirsin; ağırlığı seçmek için cevabını bildiğin sorular gerekir. Ya da puanları bırakıp yalnız sıralara bakarsın. İki listede birden görünen belge öne çıkar, yalnız bir aramanın bulabildiği doğru belge geriye düşebilir. Aramalardan biri açıkça zayıfsa birleşik sonuç, iyi olanın tek başına verdiğinin altında kalabilir.
