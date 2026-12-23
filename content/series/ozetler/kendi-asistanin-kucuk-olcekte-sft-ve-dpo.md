---
article_id: "article_9bfbad22-d1b8-4943-aadd-2b5dd4dd40b6"
slug: "kendi-asistanin-kucuk-olcekte-sft-ve-dpo"
source_hash: sha256:714739822ad75541622567ade4778fb0de095c428e2e42ce04a5d30bba0d24eb
approved_at: 2026-12-24
explains: ["dpo", "olabilirliğin yer değiştirmesi"]
relies_on: ["model", "kayıp", "parametre", "denetimli ince ayar"]
---

Modele iki cevaptan birini yeğletirken kaybın düşmesi, yeğlediğin cevabın artık daha sık geleceğini göstermez. Kayıp yalnız iki cevabın arasına bakıyorsa, ikisi birlikte yok olurken de düşebilir.

Kedinin uyuduğu, köpeğin havladığı dört cümleyi bilen küçük bir model düşün. "Kedi"den sonra "bugün" ile "dün"e yarı yarıya olasılık veriyor ve ikisi de doğru. Sen "bugün"ü yeğliyorsun. Düzeltilecek yanlış yok, yalnız bir tercih yerleştireceksin. Bunun iki yolu var.

Denetimli ince ayar (SFT) istediğin cevabı hedef gösterir ve onun olasılığını yükseltir. Kaybı doğrudan o olasılıktan hesaplanır; "bugün" düşerse kayıp büyür ve eğitim onu geri iter. Bu güvence yalnız gösterdiğin cümlelerde geçerlidir. Bütün cümleler aynı parametrelerden çıktığı için, "kedi bugün uyudu"yu öğretmek "kedi dün" ile başlayan cümleyi de değiştirir ve kayıp bunu görmez; bazı denemelerde kedi dün havlamaya başladı.

Doğrudan tercih optimizasyonu (DPO) ise iki cevabı yan yana koyar ve tek bir şeye bakar: aralarındaki oran, eğitimden öncekine göre yeğlenenin lehine ne kadar açıldı? Ara açıldıkça kayıp düşer.

Bir denemede "bugün" 0,497, "dün" 0,501 ile başladı. DPO'dan sonra "bugün" 0,0011'e, "dün" 0,0005'e indi. "Bugün" artık "dün"den iki kattan fazla olası, yani ara istenen yönde açıldı ve kayıp 0,69'dan 0,19'a düştü. Ama model ikisini de söylemiyor: olasılığın 0,994'ü, karşılaştırmada hiç geçmeyen "uyudu"ya gitti. Eğitimine başka rastgele ağırlıklarla başlamış bir modelde aynı ayar "bugün"ü beklendiği gibi 0,684'e çıkardı. Kayıp orada da 0,19'du; ona bakarak ikisini ayıramazsın.

Olasılığın üçüncü bir sözcüğe kaçmasının nedeni, modelin bütün sözcüklerin puanını aynı birkaç iç sayıdan okumasıdır. "Bugün" ile "dün" içeride birbirine çok benziyorsa bu sayılar değişince ikisinin puanı neredeyse birlikte oynar. Aralarını biraz açmak bile büyük bir değişiklik gerektirebilir; o değişiklik "uyudu"nun puanını daha çok yükseltirse olasılık ona gider. "Uyudu" DPO'nun kaybında geçmediği için onu durduran bir şey yoktur. Yeğlenen cevabın böyle düşmesine **olabilirliğin yer değiştirmesi** denir ve büyük modellerde de görülür: bir modeli zararlı istekleri reddetmeye yöneltmek için yapılan tercih eğitimi, ret oranını yüzde 74'ten 33'e indirdi.

Bu yüzden DPO ile eğitirken kaybın yanında yeğlediğin cevabın kendi olasılığını ya da modelin ürettiği cevapları izlemek gerekir. Kayba yeğlenen cevabı yükselten küçük bir SFT terimi eklemek ve birbirine çok benzeyen çiftleri ayıklamak düşüşü seyrekleştirir.

Olasılık iki cevabın arasında kaldığı sürece bu tehlike yoktur. Orada birinin kaybettiğini öteki kazanır; ara açılmışsa yeğlenen gerçekten yükselmiştir. SFT'de de hedef gösterdiğin cevap düşmez, orada gözlenecek şey eğitimde hiç göstermediğin bilgidir.
