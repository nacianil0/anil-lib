---
article_id: "article_4e930544-f765-47ec-bf6e-4a4b2fb018da"
slug: "in-context-learning-ornekle-ogrenme"
source_hash: sha256:6f910775360bb34f1509c7f55b6beda8153d693519e08901913791f77df3b768
approved_at: 2026-12-24
explains: ["örnekle öğrenme", "ağırlık"]
relies_on: ["dil modeli", "istem", "etiket", "ön eğitim", "ince ayar"]
---

Bir dil modeline birkaç çözülmüş örnek gösterdiğinde modelin içinde hiçbir ayar değişmez; değişen, sürdüreceği metindir. Model önündeki diziyi en olası biçimde devam ettirir, örnekler de o diziyi kurar. Buna **örnekle öğrenme** denir.

İsteme şunları yazdığını düşün: "film harikaydı → olumlu", "berbat bir gece → olumsuz", "fena değildi → olumlu", en altta da "izlemeye değer →". Yorumları ayırmasını söylemedin, ama satırın en olası devamı "olumlu". Örnekler burada bir tarif gibi çalışıyor: hangi iş isteniyor, cevap hangi sözcüklerden seçilecek, hangi düzende yazılacak. Model övgüyü yergiden ayırmayı ön eğitimde zaten öğrenmişti; liste ona bildiği işlerden hangisini istediğini söyledi.

Bu yüzden örneklerdeki etiketleri, yani cevapları karıştırmak çoğu zaman az zarar verir. "Olumlu" ile "olumsuz" yanlış satırda dursa da işin ne olduğu bellidir. Cevapları silip yalnız yorumları alt alta dizersen kazancın çoğu gider, çünkü sürdürülecek bir düzen kalmaz.

Şimdi etiketlerin anlamını kaydır: olumsuz cümlelere "nötr", nötrlere "olumlu", olumlulara "olumsuz" de. Bildiği iş artık modeli yanıltır; yeni kuralı örneklerden çıkarması gerekir. Bir deneyde büyük bir model 8 örnekle cümlelerin yaklaşık yarısını, 64 örnekle yüzde 92 kadarını doğru ayırdı. Görünüşe göre örnek çoğaldıkça listedeki kural alışkanlığı yeniyor. Büyük modeller bunu genellikle daha iyi yapar, ama içeride nasıl yaptıkları tam bilinmiyor. Burada etiketlerin doğru olması şarttır, çünkü model kuralı onlardan okur. Demek ki yanlış etiketin bedeli, modelin işi bilip bilmediğine bağlı.

Kendi işinde bunu ölçebilirsin. Aynı soruları örneksiz, doğru etiketli örneklerle ve etiketleri bilerek yanlış yazılmış örneklerle sor. Örneksiz cevaplar zaten iyiyse örnek gerekmez. Örneksiz kötü, iki liste de iyiyse örnekler işi tarif ediyordur. Yalnız doğru etiketli liste iyiyse model kuralı örneklerden alıyordur.

Başarı örnekle arttığı için buna öğrenme denebilir. Ama ağırlıklar, yani modelin eğitimde ayarlanan sayıları, olduğu gibi kalır; örnekler istemden çıkınca kazanılan da gider. İnce ayar ise örnekleri ağırlıklara işler: bedelini baştan ödersin, sonra listeyi her çağrıda göndermezsin. Hangisinin ucuz olduğu, işi kaç kez yaptıracağına bağlıdır.

Örnek eklemek her zaman işe yaramaz. "Bu cümle doğruysa şu da doğru mu?" gibi zor bir işte, cevaplar anlamsız simgelerle yazılınca deneydeki en büyük model bile 32 örnekle soruların yarısından azını doğru cevapladı. Uzun akıl yürütmek üzere eğitilmiş modellerde doğru örnekler bile başarıyı düşürebiliyor, çünkü model örnekteki çözümü kopyalayabiliyor; onlara önce örneksiz sor.
