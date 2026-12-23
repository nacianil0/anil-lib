---
article_id: "article_f72eac04-184d-4ffa-a1c5-3f935ca61b47"
slug: "insan-degerlendirmesi-ve-hakem-modeller"
source_hash: sha256:d7297f4b6524f0755a89fd75ea28184dce04413410fd1d6c98702a37820b3946
approved_at: 2026-12-24
explains: ["hakem model", "kappa"]
relies_on: ["model", "dil modeli", "etiket"]
---

Cevap anahtarı olmayan bir işte puanı bir insan ya da bir model verir. O puan da bir ölçümdür; ancak kimin, hangi soruya bakarak verdiği ve başkalarıyla ne kadar uzlaştığı bilinince okunur. Bir özetin iyi olup olmadığına ya da iki cevaptan hangisinin daha iyi olduğuna karar veren dil modeline **hakem model** denir. Ona güvenmek için onu insanla, insana güvenmek için de insanları birbiriyle karşılaştırman gerekir.

İki kişi yüz cevabı "iyi" ya da "kötü" diye etiketlesin ve 80'inde anlaşsın. İki etiketi yarı yarıya kullanıyorlarsa hiç okumadan da 50'sinde buluşurlardı; 80, şansın epey üstündedir. Ama ikisi de yalnız onar cevaba "kötü" demiş ve bu onlar hiç çakışmamış olabilir. Yine 80'inde anlaşmış görünürler. Aranan şey kötü cevaplarsa bir kez bile buluşmamışlardır. **Kappa** denen ölçü, şansın getireceği uzlaşmayı çıkarır ve kalanı şansın açık bıraktığı paya böler. İlk durumda 50'nin 30'u kapanmıştır, kappa 0,60 olur. İkincide ikisi de %90 "iyi" dediğinden okumadan da 82 cevapta buluşurlardı (0,9 × 0,9 + 0,1 × 0,1); 80 bunun altında kaldığı için kappa −0,11'dir. Sıfır, iki etiketin birbirinden habersiz olduğunu söyler.

Hakemi de aynı yolla, aynı cevaplara verilmiş insan etiketleriyle sınarsın. Çıkan sayı göreve, sorunun ne kadar somut olduğuna ve etiketi kimin koyduğuna göre değişir. Aynı hakem, bir özetin kaynağına sadık olup olmadığında insanla 0,72 kappa aldı, bir konuşmanın güvenli olup olmadığında −0,24. Sayının yanına insanların kendi uzlaşmasını koyarsın. O da düşükse çoğu kez ya soru bulanıktır ya da etiketleyenler özensizdir; önce bunu düzeltirsin. Yalnız hakeminki düşükse hakem o işi yapamıyordur.

Uzlaşma yüksekken bile hatalar bir yöne yığılabilir. Bir deneyde hakem, 80 soruda aynı iki modelin aynı cevaplarını karşılaştırdı. Küçük model, cevabı önce yazılınca 2 soruda, sonra yazılınca 66 soruda kazandı. İki yöne eşit dağılan hatalar toplamda birbirini götürür; bir yöne yığılan hata, kaç bin karar okutursan okut yerinde kalır. Sıranın etkisini her soruyu iki sırayla sorarak azaltırsın. Geriye kalan kaymayı insanla ölçersin.

Diyelim hakem bir modelin binlerce cevabını okudu ve %82'sine doğru dedi. Bunlardan rastgele yüz tanesini, kaynağa bakan bir uzmana da okutursun. Uzman aynı yüz cevabın 90'ını doğru, hakem 82'sini doğru buluyorsa hakem 8 puan eksik sayıyordur; toplam puanı 90'a düzeltirsin. Uzman yanılıyorsa düzeltilmiş puan da yanılır.

Binlerce ucuz karar, insan etiketine olan ihtiyacı sanıldığı kadar azaltmaz. Hakem o yüz cevaptaki 10 yanlışın 8'ini yakaladı, 2'sini kaçırdı, 10 doğru cevaba da boş yere "yanlış" dedi. Uzman artık modelin 10 yanlışı yerine hakemden ayrıldığı 12 cevabı sayıyor. Başka bir yüz cevapta bu sayı da en az öteki kadar oynardı; tahmin keskinleşmedi. Hakem en az puanladığı model kadar yanılıyorsa hep böyle olur: 2 yanlışı kaçırıp toplamda en az 10 kez yanılan hakem, en az 8 kez de boş yere "yanlış" demiştir. İşaretlerinin en az yarısı boştur. Hakeme bu yüzden daha az ağırlık veren yöntemler bile, ispatlanmış sınıra göre, yüz insan etiketinden en çok iki yüz etiketlik kesinlik çıkarır. Yeni ve güçlü bir modeli ondan eski bir hakeme puanlattığında bu durumdasın.

Yargılamak işi yapmaktan belirgin kolaysa bu sınır kalkar. Cevap bir programla denetlenebiliyorsa hakeme gerek yoktur. İnsanların ısrarla ayrıldığı bir soruda ise, örneğin bir şakanın kırıcı olup olmadığında, hakemi ayarlayacak tek bir doğru etiket bulunmaz. Orada önce kimin yargısını ölçtüğünü seçmen gerekir.
