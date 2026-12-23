---
article_id: "article_bff5d1a5-b14e-4a4a-992a-2e5df2e0e80b"
slug: "halusinasyon-model-neden-ve-ne-zaman-uydurur"
source_hash: sha256:671cf06713168828172d394e127c6679fc3b6a6777ef018a4fb68423ef47ac11
approved_at: 2026-12-24
explains: ["halüsinasyon"]
relies_on: ["dil modeli", "kayıp", "örnekleme"]
---

Akıcı yazmak, okunmuş metinlere benzemektir; doğru yazmak ayrı bir iştir. Dil modeli bu yüzden bilmediği bir konuda da kusursuz cümleler kurar. Makul görünen yanlış bir iddiayı kesin bilgi gibi vermesine **halüsinasyon** denir ve eğitim metninde tek bir hata bulunmasa da ortaya çıkar.

Modelin okuduğu metinlerde bin kez doğum günü yazılmış, bunların iki yüzü de doğum günü yalnız bir kez geçen iki yüz ayrı kişiye ait olsun. Bu bin geçişten rastgele birini kenara ayır. Beşte bir olasılıkla o iki yüz kişiden birine denk gelirsin ve kalanlarda onu bulamazsın; ötekiler kalanlarda en az bir kez daha geçer. Aynı türden yeni bir metindeki doğum günü de kenara ayırdığın geçiş gibidir: aynı kaynaktan gelir, yalnızca henüz okunmamıştır. Modelin hiç görmediği birine ait olma olasılığı bu yüzden kabaca beşte birdir. Bir kez geçenler uydurulacak olanlar değildir; hiç görülmemişlerin ne kadar yer tuttuğunu haber verirler.

İyi bir tahminci bu beşte biri yok sayamaz. Eğitimin küçültmeye çalıştığı kayıp, metnin gerçek devamına ne kadar az olasılık verildiyse o kadar büyür. Yeni kişilere sıfıra yakın olasılık veren model onlarla her karşılaştığında ağır öder. Kaybı en küçük tutan, onlara gerçekteki payları kadar yer ayırmaktır. Ama yer ayırmak doğrusunu bilmek değildir: 365 aday gün vardır, model kanıtsız birini seçer ve neredeyse kesin yanılır. Cümleyi "bilmiyorum" diye de bitirmez, çünkü okuduğu metinlerde insanlar öyle bitirmez. Böylece yazdığı doğum günlerinin kabaca en az beşte biri uydurma olur; gördüklerini de karıştırıyorsa oran yükselir. Örneklemeyi, yani sözcükleri olasılıklarına göre çekilişle seçmeyi kapatmak bunu gidermez, model bu kez hep aynı yanlışı yazar.

Sonraki eğitim ona susmayı öğretebilirdi, ama sınavların çoğu yanlışa da "bilmiyorum"a da sıfır verir. Tahminlerinin onda biri tutan bir model yüz soruda 10 puan alır; hep susan sıfırda kalır. Her yanlış 1/3 puan götürseydi doksan yanlış 30 puan silerdi, sonuç −20 olurdu ve susmak kazanırdı. Araştırmacılara göre modeller bu sınavlarda iyi görünecek biçimde ayarlandığı için tahmin etme alışkanlığı sürüyor.

Buradan, hangi cevaptan kuşkulanacağın da çıkar. Küçük bir kasabanın kuruluş yılı risklidir; bir ülkenin başkenti defalarca yazıldığı için çok daha güvenlidir. Kuşkulandığında soruyu birkaç kez sor. Model cevabı biliyorsa olasılık tek yerde toplanır ve neredeyse hep o gelir, bilmiyorsa adaylara yayılır ve çoğu kez başkası gelir. Sözcükleri değil anlamları karşılaştır: "1897" ile "1897 yılında" aynı cevaptır. Cevapların değişmemesi ise doğruluğu kanıtlamaz, çünkü metinlerden öğrenilmiş bir yanlış da her seferinde aynı gelir.

Bu zorunluluk, eğitim metnini taklit eden ve başka dayanağı olmayan model içindir. İki sayıdan hangisinin küçük olduğunu model hiç okumamış olsa da bulabilir. Güvenilir bir metni önüne koyarsan tarihi hatırlaması gerekmez; onu yanlış okuyabilir, ama cevabı metinle karşılaştırabilirsin. "Bilmiyorum" demeyi öğrenen model de o yeri uydurmayla doldurmaz, buna karşılık bildiği bazı sorularda da susar.
