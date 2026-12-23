---
article_id: "article_8ac0c0b8-aa30-49d8-b838-0850d9059cc1"
slug: "ham-modelden-asistana-post-training-haritasi"
source_hash: sha256:3513867dd49ec84b58386f58387d75faac8468ebd4df0006bb9e284f2b0bce56
approved_at: 2026-12-23
explains: ["post-training", "ince ayar", "hizalama", "hizalama vergisi"]
relies_on: ["ön eğitim", "parametre", "model"]
---

Bir dil modelini asistana çeviren eğitim ona çoğunlukla yeni bilgi vermez, bildiklerinden hangisini önce söyleyeceğini değiştirir. Ön eğitim modele yalnız metin sürdürmeyi öğretir. "Türkiye'de kaç il var?" cümlesinin ise iki makul devamı vardır: bilgi veren bir sayfada sıra 81'dedir, bir sınav kâğıdında sıradaki soruda. Soru tek başına geldiğinde metnin hangi türden olduğu anlaşılmaz. Model bu yüzden bazen cevabı, bazen başka bir soruyu yazar.

Sorunun önüne cevaplanmış iki soru koyarsan belirsizlik kalkar. Metin artık her sorudan sonra cevap gelen bir metindir ve düzeni sürdürmek 81'i yazmaktır. Modelin hiçbir parametresi değişmedi. Bilgi zaten oradaydı, sen onu öne çıkaran bağlamı kurdun. Ama bu örnekleri her seferinde yeniden yazman gerekir. Ön eğitimden sonra yapılan ve **post-training** denen eğitim, aynı alışkanlığı parametrelere yazar. Modelin mimarisi ve boyu aynı kalır, ilk seçeneği değişir. Davranışı böylece insanın niyetiyle örtüştürmeye **hizalama** denir.

Eğitim klasik biçimiyle üç adımda ilerler. Önce insanlar örnek isteklere cevap yazar ve model bu cevaplarla eğitilir. Hazır bir modeli böyle küçük ve amaca dönük bir veriyle bir kez daha eğitmenin adı ince ayardır. Sonra insanlar, modelin aynı isteğe verdiği birkaç cevabı iyiden kötüye sıralar. Ayrı bir model bu sıralamalardan, bir cevaba insanın vereceği türden bir puan vermeyi öğrenir. Son adımda asıl model yeni cevaplar yazar, puanlayıcı onları puanlar ve parametreler yüksek puana doğru oynatılır.

İlk adımda durulmaz, çünkü isteklerin çoğunun tek doğru cevabı yoktur. "Kariyerim için beş fikir ver" isteğine yazılmış bir örnek cevap, modelin önerdiği bambaşka beş fikrin iyi olup olmadığını söylemez. Bunun için yargı gerekir. Yargıyı sıralatarak almak işi kolaylaştırır; iyi cevabı kendisi yazamayan biri bile iki cevaptan iyisini seçebilir. Son adımda on binlerce yeni cevap çıkar, hepsini insana okutmak yerine puanlayıcıya verirsin.

Bilginin çoğu zaten modelde olduğu için bu eğitim az hesapla da büyük fark yaratabilir. GPT-3'ün 2022'de böyle eğitilen sürümlerine InstructGPT adı verildi. İlk ve son adımın hesabı, ön eğitiminkinin yüzde 1,8'iydi. İnsanlar InstructGPT'nin cevaplarını aynı boydaki ham GPT-3'ünkilere yüzde 85 oranında tercih etti. Yüz kattan fazla küçük bir InstructGPT bile büyük ham modeli geçti. Karşılaştırma modelin ne kadar bildiğini değil, isteneni yapıp yapmadığını ölçüyordu.

Modelin eski becerilerini de aynı parametreler taşır. Son adım cevabın puanını yükseltmeye çalışırken o becerilerin bozulduğunu ölçmez. İlk denemede büyük model, başına çözülmüş örnekler konan bir metinden soru cevaplama sınavında 100 üzerinden 69,8'den 52,0'a düştü. Bu kayba hizalama vergisi denir. InstructGPT'nin son hâlinde bu adıma ön eğitim metni de karıştırıldı. Eski hedef de hesaba katılınca puan 69,9'a döndü, bazı başka sınavlarda ise kayıp tamamen kapanmadı.

Post-training, modelde bulunmayan bir bilgiyi öne çıkaramaz. İl sayısı okuduğu metinlerde vardı. Geçen ay kurulmuş bir şirketin telefon numarası orada yoksa ilk seçenek yapılacak bir cevap da yoktur. Böyle bir olguyu ince ayarla yazmaya çalışırsan model onu yavaş öğrenir. Öğrendikçe uydurması da artar; olası neden, bilmediği şeyi söylemeye alışmasıdır. Öne çıkan cevabın iyi sayılması da sıralamayı yapanların yargısına bağlıdır. InstructGPT'nin değerlendiricileri, karşılaştırmaların dörtte birinden fazlasında aynı cevapta birleşmedi.
