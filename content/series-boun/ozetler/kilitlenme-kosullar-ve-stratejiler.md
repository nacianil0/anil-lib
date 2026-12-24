---
article_id: "article_80837c80-ea35-42cd-a1e0-a350f0c7aad9"
slug: "kilitlenme-kosullar-ve-stratejiler"
source_hash: sha256:c7b4718c3013c3df7fb283717af09a64e6c3e2a286bc168dd8e4d02247f466a8
approved_at: 2026-12-24
explains: ["kilitlenme", "kilit sırası", "bankacı algoritması"]
relies_on: ["iş parçacığı", "kilit"]
---

Kilit bekleyen iş parçacıkları birbirini sonsuza kadar bekletiyorsa bekleyişler kapalı bir halka kurmuştur; herkes kilitleri aynı sırayla alırsa o halka kapanamaz.

İki iş parçacığı ve iki kilit düşün. Birincisi L1'i alıp L2'yi, ikincisi L2'yi alıp L1'i istiyor. İkisi de ilk kilidini aldıysa her biri ötekinin bırakmasını bekler, ama bırakması gereken de beklemektedir. **Kilitlenme** budur: bir kümedeki herkes, yalnız o kümeden birinin yapabileceği bir şeyi bekler.

Kalabalık bir grupta da halka kapanmak zorundadır. Takılanın istediği kilidi biri tutuyor. Tutan beklemiyor olsaydı işini bitirip kilidi bırakırdı; demek ki o da birini bekliyor. İş parçacıkları sonlu sayıda olduğu için bu zinciri izlersen sonunda daha önce uğradığın birine dönersin. Kilitlenme için dört şey gerekir: kilidi aynı anda yalnız biri tutabilir, bekleyen elindekini bırakmaz, kilit kimseden zorla alınamaz ve zincir başa döner. Birini ortadan kaldırman yeter. Dördüne izin veren kod ise ancak zamanlama denk gelince takılır; testte görmemiş olman güvence değildir.

Kod yazanın en kolay değiştirebildiği, sonuncusudur. Kilitlere numara verirsin ve herkes küçükten büyüğe alır; buna **kilit sırası** denir. Örnekte artık ikisi de L1'den başlar. İkincisi elinde hiçbir şey yokken bekler; birincisi L2'yi de alır, işini bitirip ikisini bırakır. Çok kilitte de aynı neden işler. Beklediğin kilidin numarası elindekilerin hepsinden büyüktür, onu tutan daha da büyüğünü bekler. Numara zincir boyunca hep büyür; halkanın kapanması için ise senin elindeki küçük numaraya geri dönmesi gerekirdi.

Sıra koyamıyorsan ama her işin en fazla ne kadar kaynak isteyeceğini biliyorsan, tehlikeli isteği baştan bekletebilirsin. Bankacı algoritması isteği verilmiş gibi yapıp sınar: kalan kaynak, işlerden birinin daha isteyebileceği en fazlaya yetiyor mu? Yetiyorsa o işi bitmiş, elindekileri geri vermiş sayar ve aynı soruyu ötekiler için sorar. Hepsi bitebiliyorsa isteği karşılar. Diyelim istek verilirse 100 parçalık belleğin 62'si dağıtılmış olacak ve iki işin her biri 39 parça daha isteyebilecek. Boştaki 38 parça hiçbirine yetmez, istek bekler. Bu durum kilitlenme değildir; işler o 39'u hiç istemeyebilir. Bankacı böylece hiç yaşanmayacak takılmalar için de bekletir.

Üçüncü yol kilitlenmeye izin vermek, halkayı sonradan bulup içindeki birinin yaptığını geri almaktır. Yarım kalan işin geri alınabildiği veritabanlarında bu iyi çalışır. Yalnız, halka her zaman kilitlenme demek değildir. Aynı kaynaktan birbirinin yerine geçen iki tane varsa ikincisi halkanın dışındaki birinin elinde olabilir; o kimseyi beklemiyorsa işini bitirir ve halka çözülür.

Kilit sırasının da korumadığı bir durum var. Kilidi tutarken başkasının göndereceği bir işareti beklersen ve o da işareti göndermek için aynı kilide muhtaçsa, tek kilitle ikiniz de takılırsınız; sıraya konacak ikinci bir kilit yoktur. Sırayı tek bir kod yolunun bozması da güvenceyi kaldırır.
