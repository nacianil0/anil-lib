---
article_id: "article_49b1d889-6668-4fe8-adc6-a230cd947384"
slug: "degerlendirme-bilimi-benchmarklarin-otesi"
source_hash: sha256:df614af99d204ee8c4634a5a9a37c49510098b44754737c6af74ed22b3741355
approved_at: 2026-12-24
explains: ["yapı geçerliliği"]
relies_on: ["benchmark", "model"]
---

Bir benchmark puanı modelin yeteneğiyle birlikte sınavı kuranların kararlarını da taşır: hangi görevin seçildiğini, cevabın nasıl sayıldığını, sorunun nasıl sorulduğunu. Hata payı bu kararları görmez, yalnız hangi soruların denk geldiğinden doğan oynamayı ölçer.

Bir deney bunu gösteriyor. Bir model, on dört bin soruluk dört şıklı bir sınavda yüzde 53,1 alıyor. Aynı sorular yeniden soruluyor, yalnız doğru cevap bu kez hep A şıkkına konuyor. Puan 68,2'ye çıkıyor. Model bir şey öğrenmedi. Bazı şıkları içeriğe bakmadan yeğliyordu; doğru cevap yeğlediği yere gelince bu eğilim puana yazıldı. Başka sorular çekilseydi iki puan da büyük olasılıkla bir puandan az oynardı. Aradaki on beş puanı hiçbir hata payı haber vermezdi.

Akıl yürütme gibi bir yetenek doğrudan görülmediği için puana dolaylı bir yoldan varılır. Bir görev seçilir, puanlama kuralı konur, sorular belirli bir biçimde sorulur, çıkan sayıdan bir iddiaya geçilir. Şık deneyi sorma biçimini bozuyordu. Görev seçimi de yanlış olabilir; görevin yeteneği ne ölçüde karşıladığına **yapı geçerliliği** denir. Bir sınav için insanlara bir cümle verilip ondan çıkan, onunla çelişen ve ikisine de uymayan cümleler yazdırıldı; modelden iki cümlenin ilişkisini bulması isteniyordu. Yalnız ikinci cümleyi okuyan basit bir model yüzde 67 aldı; hep aynı cevap 34 getirirdi. Oysa çelişki tek cümleden anlaşılamaz. Model, çelişki yazanların "hiç kimse" gibi olumsuz sözcüklere kaydığını yakalamıştı. Yüksek puan, cümleler arasındaki ilişkiyi anlamaktan gelmiyordu.

Bu bozukluklar daha çok soruyla geçmez. Soru eklemek şansın payını küçültür, çünkü şansla kazanılan ve kaybedilen sorular kısmen birbirini götürür. Yanlış seçilmiş görev ya da kayırılan şık ise puanı hep aynı yana iter ve ortalamada silinmez. Bu yüzden iki modelin farkı istatistik açısından anlamlı çıktığında öğrendiğin, farkın soru şansıyla kolay açıklanamadığıdır. Farkın akıl yürütmeden geldiği buradan çıkmaz; yanlış ölçen bir cetvel de her seferinde aynı sonucu verebilir.

Başka bir puana bakarken ne kadarının düzenden geldiğini, yeteneğe dokunmadan düzeni değiştirerek ararsın. İstemi başka sözcüklerle yazarsın, hiçbir şey bilmeyenin kaç alacağını hesaplarsın, görevi kestirmeden çözen bir yol ararsın. Kaynağı bulunan etki bazen giderilebilir: her cevap sırayla dört yere de konur ve modelin ona verdiği olasılıkların ortalaması alınırsa kayırma hepsine eşit düşer.

Hata payının kendi işini yapması da soruların aynı havuzdan, birbirinden bağımsız çekilmesine bağlıdır. Aynı okuma parçasına bağlı on soru, parçayı yanlış anlayan modelde birlikte düşer; on ayrı kanıt diye sayılırsa pay olduğundan küçük görünür. Model soruları eğitimde görmüşse puan, görmediği soruları temsil etmez. Cevabı anahtar yerine bir insan ya da başka bir model puanlıyorsa, puanlayanın kendi hataları da ölçüme katılır ve onları ayrıca sınamak gerekir.
