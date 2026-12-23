---
article_id: "article_963a38f0-e30b-40ce-8bf4-a90226c8b4dc"
slug: "kv-cache-ve-cikarim-ekonomisi"
source_hash: sha256:e5f2a82233019f494b4af6ddcb3e1aefb6751f767282e355f9c6c12bf92aaf9e
approved_at: 2026-12-24
explains: ["anahtar-değer önbelleği", "bellek bant genişliği"]
relies_on: ["dil modeli", "token", "parametre", "dikkat", "dikkat başı", "sorgu", "anahtar", "değer", "istem"]
---

Cevabın ne hızla yazılacağını, dil modelinin yaptığı hesaptan önce, her adımda bellekten kaç bayt okumak zorunda olduğu belirler.

Model bir token'ı işlerken geçmişe yalnız dikkat adımında bakar ve eski token'lardan iki şey ister: eşleşmede kullanılan anahtar ile bilgiyi taşıyan değer. Her token yalnız kendinden öncekilere bakabildiği için bu ikisi, arkadan gelenlerle değişmez. Bir kez hesaplanıp saklanırlar ve eski token'lar modelden bir daha geçmez. Bu depoya **anahtar-değer önbelleği** denir. O olmasaydı her yeni token için bütün metin baştan geçerdi; 500 token'lık bir isteme 500 token'lık cevap yazmak 375 kat fazla token işletirdi.

Geriye yalnız yeni token'ın işi kalır; küçüktür ama modelin bütün ağırlıklarını, yani eğitimde ayarlanmış sayılarını ister. Her biri 2 baytsa 13 milyar parametreli bir modelde 26 gigabayt tutarlar. Çarpmaları yapan birimlerin yanındaki hızlı bellek onları alamayacak kadar küçük olduğundan, çipin büyük ve yavaş belleğinde dururlar ve her geçişte baştan çekilirler. Bir saniyede okunabilen bayt sayısına **bellek bant genişliği** denir. Saniyede 1.200 gigabayt okuyan bir çip, kâğıt üzerinde ağırlıkları yaklaşık 22 milisaniyede okur, bir token'ın hesabını 0,1 milisaniyede bitirir.

İstemin bütün token'ları baştan bellidir, tek geçişte işlenir ve aynı okumayı paylaşır; bu hızla 2.048 token 0,2 saniyede biter. Cevapta her token bir öncekinin yazılmasını bekler, bu yüzden her adım ağırlıkları yeniden okur. O uzunlukta bir cevabı yazmak 45 saniye alır. İlk kelimenin ne zaman geleceği istemin uzunluğuna, sonraki akışın hızı ise bant genişliğine bağlıdır.

Sunucu bu bekleyişi, bir okumayı birçok isteğe bölerek değerlendirir: ağırlıklar bir kez okunur, her isteğe birer token yazılır. Önbellek ise bölünmez. Her istek kendininkini getirir; o da hem yer tutar hem her adımda baştan okunur. 2.048 token'lık bir sohbetin önbelleği 1,7 gigabayttır. Aynı çipin 34 gigabaytlık belleğinde ağırlıklardan kalan yere böyle dört sohbet sığar; hesap gücünün çoğu boşta dursa da beşincisi bekler. Sohbet uzadıkça sığan istek azalır, akış da yavaşlar.

Dikkatin yan yana çalışan başlarından her biri kendi anahtar-değer çiftini saklar. Birkaç başa aynı çifti kullandırmak önbelleği küçültür. Her baş ne arayacağını kendisi seçtiği için kalite az düşer. Aynı metinle başlayan istekler de o kısmın önbelleğini ortak kullanabilir. Ama bir token'ın anahtarı ve değeri önündeki metne bağlıdır; baştaki bir kelime değişince ondan sonrası yeniden hesaplanır. Sabit talimatı başa, kişiye göre değişen bilgiyi sona koymak bu yüzden ucuzdur.

Uzun bir belge verip tek kelimelik cevap istediğinde sınır yer değiştirir. Ağırlık okuması binlerce token'a bölündüğü için süreyi artık hesap belirler; daha hızlı bir bellek pek işe yaramaz, belgeyi kısaltmak yarar. Önbelleğin kazancı da ancak sunucu onu tuttukça sürer. İki soru arasında atılırsa sohbetin bütün geçmişi yeniden işlenir; tutulursa sen düşünürken bile yer kaplar.
