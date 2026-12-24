---
article_id: "article_95fcd2e4-41da-4870-958a-7e1886a9a5e3"
slug: "acgozlu-algoritmalar-ne-zaman-ve-neden-calisir"
source_hash: sha256:bf2ffbfccc5cdc21bf5a75532739977da1799e2d22cb7672569167401b728508
approved_at: 2026-12-24
explains: ["açgözlü algoritma", "değişim argümanı"]
relies_on: ["karşı örnek"]
---

Her adımda bir kurala göre seçip seçtiğine geri dönmeyen bir yöntem iki koşul sağlanınca en iyi sonucu verir: yaptığı seçim en iyi çözümlerden birine kayıpsız sokulabilmeli, kalan küçük problemin en iyi çözümü de bu seçime eklenince bütünün en iyisi çıkmalı. Böyle çalışan yöntemlere **açgözlü algoritma** denir. Kuralın makul görünmesi doğru olduğunu göstermez.

Tek bir odaya, çakışmayan en çok toplantıyı yerleştireceksin. İstekler 0'dan 10'a, 1'den 2'ye, 3'ten 4'e ve 5'ten 6'ya. En erken başlayanı seçen kural uzun toplantıyı alır, öbür üçü onunla çakıştığı için elenir ve odada tek toplantı kalır. En erken biteni seçen kural kısaları sırayla alır ve üç toplantı yerleştirir. Problem aynı, yalnız kural değişti.

Farkı, seçimin en iyi plandan kaç toplantı çıkardığı yaratıyor. Uzun toplantıyı plana sokmak için üçünü birden atman gerekir. En erken biten toplantıda bu olmaz. Onunla çakışan toplantılar o bitmeden başlar ve ondan önce bitmez. Öyleyse onun bitişinden hemen önce hepsi birden sürüyordur, yani birbirleriyle de çakışırlar. Çakışan toplantılar aynı planda duramayacağı için bir planda bunlardan en fazla biri bulunur. Bir en iyi plan al, o biri varsa çıkar ve yerine en erken biteni koy. Plan küçülmedi. Demek ki en erken biteni içeren bir en iyi plan vardır ve onu seçmek sana bir şey kaybettirmez. Bu akıl yürütmeye **değişim argümanı** denir.

Geriye, seçtiğin bittikten sonra başlayan toplantılar kalır; bu da aynı problemin küçüğüdür. Kalanlara en iyi planın yerleştirdiğinden daha çok toplantı sığsaydı, başına ilk seçimini ekleyip en iyi plandan daha büyük bir plan kurardın. Bu olamaz. Öyleyse aynı seçimi kalanlarda yineleyerek en iyi plana varırsın.

Başka bir kuralı da aynı soruyla sınarsın: ilk seçimini en iyi çözüme sokmak için neyi çıkarman gerekiyor? Hiçbir zaman kaybetmediğini gösterebiliyorsan ispatın çekirdeği elindedir. İki öğe ya da daha değerli bir öğe çıkabiliyorsa, kuralı bozan karşı örneği oradan kurarsın. Küçük girdilerle denemek bunun yerini tutmaz. Her adımda en az toplantıyla çakışanı seçen kural sekiz isteğe kadar hiç yanılmaz; on bir istekli bir örnekte ise en iyi plandan iki toplantıyı birden çıkarıp yanılır.

Kural aynı kalıp problem biraz değişince de değiş tokuş kayıplı hâle gelebilir. Toplantıların değeri farklı olsun ve toplam değeri büyütmek iste: 0'dan 2'ye süren 1, 1'den 5'e süren 10 değerinde. En erken biteni seçen kural ilkini alır ve 10 yerine 1 değerinde kalır, çünkü değiş tokuşta çıkardığın toplantı, yerine koyduğundan on kat değerli olabiliyor. Para üstünü en az parayla vermek için sığan en büyük parayı seçen kural 1, 5, 10, 25 ve 50 kuruşta doğrudur. Orada küçük paralar bir büyüğün tutarına ulaştığında onları daha az parayla değiştirebilirsin; üç tane 10'un yerini bir 25 ile bir 5 tutar. Paralar 1, 3 ve 4 olsaydı 3 + 3 için böyle bir karşılık bulunmazdı: kural 6'yı 4 + 1 + 1 ile öder, oysa iki para yeterdi.
