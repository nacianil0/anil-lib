---
article_id: "article_a8b818b9-700f-46d5-be6e-75c8b781cd3a"
slug: "sinirsiz-butceyle-bir-terabaytlik-en-hizli-bellek-yapilabilir-mi"
source_hash: sha256:b062c098d10a701bd13abdc3d0627b6f44ea8edb06563fef2ed2badb95959586
approved_at: 2026-12-24
explains: ["bellek hiyerarşisi", "zamansal yerellik", "bellek duvarı"]
relies_on: []
---

Aynı tür hücrelerden yapılan iki belleğin büyüğü daha geç yanıt verir, çünkü istenen yeri daha çok yerin arasından seçmek ve sinyali daha uzağa götürüp getirmek gerekir; para bu farkı kapatmaz.

Bir çekirdek, içindeki 48 KB'lık önbellekten bir değeri saatinin 5 vuruşunda, yani 5 çevrimde (1,25 nanosaniye) alıyor. Bütçen sınırsız; bugünün hücrelerinden ve tellerinden istediğin kadar alıp bugünkü yöntemlerle üst üste de dizebiliyorsun. Tek bir çekirdeğe, bir terabaytın hangi adresini isterse istesin 5 çevrimde yanıt verebilir misin?

Veremezsin. Önbellekteki hızlı hücrelerden bir terabayt yan yana dizilince kenarı 46 santimetre olan bir levha tutar. Işık 5 çevrimde 18,7 santimetre öteye gidip dönebilir. Belleği bu yarıçapta, üst üste iki yuvarlak levhaya bölersen her yerine yetişir; ışık hızı tek başına engel değil. Oysa çipteki sıradan tel ışıktan yirmi kat kadar yavaştır. Sinyal onunla bir santimetre kadar öteye gidip döner, o çevreye tek levhada bir gigabayt dolayında bellek sığar. Sürenin bir bölümü de okumaya ve doğru yeri seçmeye gider; bellek iki katına çıktıkça seçim bir ikiye ayırma daha ister. 32 KB'lık bir önbellek 3 çevrimde yanıt verebiliyor; burada da okumaya ve seçmeye o kadarı yetse yola 2 çevrim kalır, menzil en çok 4,5 milimetreye, bir levhaya sığan bellek 0,2 gigabayta iner. En az 5.000 levha, çekirdeğin altındaki ve üstündeki toplam 9 milimetreye sığmalıdır. Levha başına 2 mikrometreden az düşer; bugün üst üste dizilen belleklerden birinde kata kırk küsur mikrometre düşüyor. Hücreler ve teller geliştikçe sayılar değişir. Aygıtların en küçük bir boyu ve sinyalin en yüksek bir hızı olduğu sürece, bellek büyüdükçe en uzak yerine ulaşma süresinin artması değişmez.

Bu yüzden büyük belleğin önüne küçük ve hızlı olanı konur; buna bellek hiyerarşisi denir. İşe yaraması, programların az önce dokunduklarına kısa süre sonra yeniden dokunma eğilimine, yani zamansal yerelliğe dayanır. Boşa yakın bir makinede okuma 16 KB'lık dizide 1,4, 1 GB'lık dizide 146 nanosaniye dolayında sürdü. Okumaların yüzde birini büyük diziye yolladığımızda ortalama 3 nanosaniyeyi geçmedi. Yüzde onunu yollayınca 17 ile 18 nanosaniye ölçtük. Hesap biraz altında, 0,9 × 1,4 + 0,1 × 146 = 15,9; bunun yalnız 1,3'ü yakındaki okumalardan geliyor. Daha hızlı bir işlemcinin böyle bir programa neredeyse bir şey katmadığı bu sınıra bellek duvarı denir.

Kendi sisteminde uzağa giden okumaların payını, böyle bir okumanın süresiyle ve isteğin yaptığı okuma sayısıyla çarp; uzaktaki belleği hızlandırmak isteği en çok bu kadar kısaltır. Yüz bin okumada yüzde birlik pay, 146 nanosaniyeyle 0,15 milisaniye eder; istek 20 milisaniye sürüyorsa büyük belleği hızlandırmaya para verme. Okumalar terabaytın her yerine eşit dağılıyorsa neredeyse hepsi uzağa gider; 1 GB'ta ölçülen süreyle bile çarpım 14,6 milisaniyeye çıkar ve öndeki küçük bellek bir şey kazandırmaz. O zaman birlikte okunan verileri yan yana koyarsın.

Sıra düzenliyse ya da adresler önceden belliyse beklemeler üst üste biner ve uzaktaki okuma ucuza gelir. Makine doluyken yaptığımız ayrı bir denemede, her okumanın sıradaki adresi verdiği dağınık gezi okuma başına 359 nanosaniye sürdü, sıralı gezi 14. Veriyi bir kez baştan sona tarayan rapor hiçbir şeye yeniden dokunmaz; ona hızlı bellek almazsın, sırayı korursun.

Belleği yalnız birkaç kat büyüteceksen üst üste dizmek işe yarar, yanıt az gecikir. Tek çekirdek koşulu kalkarsa terabayt da çok sayıda çekirdeğe bölünerek kurulur. Her çekirdek çoğunlukla kendi parçasıyla uğraşıyorsa bu iyi bir seçimdir; başkasının parçasındaki değeri ise yine bekler.
