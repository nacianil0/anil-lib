---
article_id: "article_1a0643e4-7cdd-4352-a874-472e2945efa4"
slug: "saglamlik-dagilim-kaymasi-ve-dusmanca-girdiler"
source_hash: sha256:22391da9b83fbccfaeb9c1725da3c407a7dadc79a9b7d0dd76ad8be9fc754266
approved_at: 2026-12-24
explains: ["dağılım kayması", "düşmanca örnek"]
relies_on: ["model", "eğitim", "etiket", "dil modeli"]
---

Sınav puanı yalnız sınav sorularının geldiği kaynak için söz verir. Doku görüntüsünde tümör arayan bir ağ, eğitildiği hastanelerin yeni görüntülerinde %93,2 doğru bildi; görüntüleri çok farklı bir hastanede %70,3'e indi. Kullanımda karşılaşılan verinin eğitimdekinden farklı olmasına **dağılım kayması** denir: girdiler başka bir kaynaktan ya da başka oranlarda gelir, bazen de aynı girdinin doğru cevabı değişir.

Puan düşer, çünkü model eğitimde doğru cevaba götüren her ipucunu kullanır ve bunların bir kısmı yalnız o verinin toplandığı yerde tutar. Röntgende zatürre arayan bir ağ düşün. Eğitildiği iki hastaneden birinde zatürre çok sık, öbüründe çok seyrekse, filmin hangi hastaneden geldiğini anlamak iyi tahmin yapmasına yeter. Filmin köşesindeki bir işaret bile hastaneyi ele verir. O iki hastanenin sınavı bu kestirmeyi ödüllendirir. Üçüncü bir hastanede kestirme boşa çıkar. Bu denendiğinde puan ilk iki hastanede yükseldi, üçüncüsünde yükselmedi. Farkı ancak yeni hastanenin kendi filmleriyle yapılan sınav gösterir.

Çare, neyin değiştiğine bağlıdır. Cihaz değiştiyse görüntü farklıdır, hastalık aynıdır; yeni cihazın filmlerini de eğitime katarsın. Hastalığın sıklığı değiştiyse aynı belirti başka bir şey söyler: salgında öksürenlerin çoğu hastadır, salgın geçince azı. O zaman modelin "hasta" deme eşiğini ayarlarsın. Hastalığın tanımı değiştiyse yeniden etiketlenmiş örnek gerekir. Hastaların karışımı da değişebilir: eğitimde %1 olan bir yaş grubu yeni hastanede %40 olur. O grupta doğruluğun 36 puan düşmesi eski ortalamayı yalnız 0,36 puan, yeni hastaneninkini 14 puandan çok indirir. Bu yüzden her kesimin puanı ayrı hesaplanır.

Kaynak değişince başarının ne kadar korunduğuna sağlamlık denir. Ama bir modelin yeni hastanede ötekinden yüksek puan alması, daha sağlam olduğunu göstermez; iyi bir model çoğu zaman her yerde daha iyidir. Eski sınavda 80 alan modeller yenisinde 69 dolayında kalıyorsa, 80'in ardından 71 alan model beklenenin 2 puan üstündedir ve sağlamlığın ölçüsü bu farktır.

Buraya kadar girdiyi rastlantı seçti. Modeli yanıltmak isteyen biri seçerse puan artık ortalama durumu değil en kötü durumu ölçer. Bir filme rastgele küçük bir gürültü eklersen karar pek değişmez, çünkü yüz binlerce noktadaki küçük etkiler birbirini götürür. Saldırgan her noktayı modeli yanlışa iten yönde oynatır ve etkiler birikir. Böyle bulunmuş girdiye **düşmanca örnek** denir. Fotoğraf tanıyan bir ağ, olağan sınavda %95,2 alırken böyle küçük değişikliklerle %3,5'e indi. Hazır bir saldırının başarısız olması başka yol kalmadığını göstermez; bu yüzden bir savunma, onu bilen ve saldırısını ona göre değiştiren biriyle sınanır.

Dil modelinde ortalama ile en kötü durum aynı deneyde görülebiliyor. 2022'nin bir modeli, çözülebildiği bilinenler arasından seçilmiş 100 matematik sorusunun 95'ini doğru yapıyordu. Her soru, araya cevabı etkilemeyen bir cümle konarak ortalama 40 değişik biçimde yeniden soruldu. Bütün biçimlerin ortalaması %72,4'tü; her biçimi doğru cevaplanan soru ise 6 taneydi.

Bir değişikliğe karşı kazanılan sağlamlık başka bir değişikliğe kendiliğinden taşınmaz. Eğitime dokusu bozulmuş kopyalar katmak, bulanık fotoğraflardaki hatayı azalttı; araştırmacılara göre ağ dokuya daha az yaslanmayı öğrenmişti. Aynı yöntem, başka bir ülkenin dükkânlarını tanımada neredeyse hiç işe yaramadı. Girdiler gerçekten sınavla aynı kaynaktan, aynı oranlarda geliyorsa ve kimse modeli yanıltmaya çalışmıyorsa ayrı bir sağlamlık sınavı pek bir şey eklemez; olağan puan iyi bir tahmindir.
