---
article_id: "article_d9d8fff8-1d53-4ebf-bbdc-8a26ec734662"
slug: "olcum-tahminden-on-kat-hizli-cikti"
source_hash: sha256:3e6a3b5240429b347cdf86d9f470a46ceed8214028a6b0ac4590a47f95d85698
approved_at: 2026-12-24
explains: ["silinen iş", "ısınma", "eşgüdümlü atlama"]
relies_on: ["yüzdelik"]
---

Saatle bulduğun süre, hesabını ancak program o hesabın anlattığı işi yaptıysa sınar; başka bir iş yaptıysa gördüğün sayı doğru olsa da hesabı ne çürütür ne doğrular.

Kâğıtta, kalem başına 0,1 ms ve ortalama yirmi kalemle bir fatura 2 ms tutuyor; bir milyon faturalık gece işi 33 dakika sürecek. Bunu sınayan programın aynı örnek faturayı bir milyon kez işliyor, dönen sonucu kullanmıyor ve tur başına 0,2 ms gösteriyor. Gece işi gerçekten on kat çabuk mu bitecek?

Bunu söyleyemezsin, çünkü örnek faturada iki kalem var. 2 × 0,1 = 0,2 ms; kâğıt da saat de o küçük fatura için aynı sayıyı veriyor. Deneme kalem başına süreyi doğruladı, ortalama kalem sayısına dokunmadı; faturalarda ortalama kırk kalem olsaydı da ekranda 0,2 görürdün. Bir milyon tur bunu düzeltmez; tekrar, rastgele oynayan hatayı küçültür, her turda aynı kalan yanlışı olduğu gibi bırakır. Benzer bir denemede uydurma faturalarla kayıt başına, hep aynı üç kalemlik faturada 0,25 ms, ortalaması yirmi kalem dolayında 500 farklı faturada 2,4 ms ölçtük.

Ölçümün hesabı sınaması için kayıtlar gerçektekilere benzemeli, bölünce çıkan sayı bir kaydın süresi olmalı, dönen sonucun içeriği okunmalı. On altı fatura yan yana işlenirken geçen süreyi fatura sayısına bölersen birini olduğundan ucuz görürsün. Sonucu okumazsan derleyici, kimsenin kullanmadığını görebildiği hesabı çıkarabilir; silinen iş denen bu durumda saat boş döngüyü ölçer. Üç koşul sağlandığı hâlde fark duruyorsa hesabını değiştirir, hızlı sonuca o zaman sevinirsin.

Kayıtları gerçektekilerden rastgele seçmek bu benzerliğe her zaman yetmez. Bin kayıttan 999'u 1 ms, biri 1.000 ms sürüyorsa ortalama 2 ms'dir, ama rastgele seçtiğin 200 kayda beş denemenin dördünde ağır olan hiç düşmez ve saat 1 ms gösterir. Kayıtları önce boyuna göre sıralar, kat kat büyük olanları sayıp ötekilerden ayırır, iki grubu ayrı ölçüp ortalamalarını bütün kayıtlar içindeki paylarıyla toplarsın.

Baştaki program yeni açılıp yalnız on tur dönse sayı bu kez yükselirdi. .NET yöntemleri ilk çağrılarda makine koduna çevirir ve ilk turlar bu süreyi de taşır; sürenin oturmadığı bu bölüme ısınma denir. Uzun işte ısınmayı ölçümün dışında bırakırsın; birkaç kayıt işleyip kapanan aracı ise açılıştan kapanışa ölçersin, çünkü kullanıcı onu da bekler.

Bir web hizmetinde isteklerin nasıl geldiği de işin parçasıdır. 8 saniye boyunca 10 ms'de bir istek gelsin, her biri 2 ms sürsün; sunucu bir ara bir saniye durup sonra birikenleri hemen yanıtlasın. İstek gönderip süreleri ölçen yük aracı her seferinde önceki yanıtı bekliyorsa o saniyeyi tek istekle geçirir. Kalan yedi saniyenin 700 hızlı isteği yanında tek yavaş istek %1'i bulmaz; 99. yüzdelik, yani isteklerin %99'unun aşmadığı süre, 2 ms görünür. Kullanıcılar ise gelmeyi sürdürür ve 800 istekten 100'ü duruşa rastlar: ilki 1.000 ms bekler, her sonraki 10 ms daha az. En uzun sekizi, yani %1'i ayrılınca kalanların en uzunu 920 ms'dir; 99. yüzdelik odur. Aracın sunucuyla birlikte yavaşlayıp en kötü anları kaçırmasına eşgüdümlü atlama denir. İstekler birbirini beklemiyorsa onları takvime göre gönderen bir araç seçersin; tek sıra yürüyen gece işinde yanıtı beklemek doğrudur.

Ne kadar özen gerektiği, kararının hangi sayıda değiştiğine bağlı. Süreler denememizdeki kadar dağılıyorsa, yani ortalamadan tipik uzaklıkları ortalamanın 1,22 katıysa, 200 rastgele faturanın ortalaması gerçeğinden %17 sapabilir; daha çok dağılıyorsa sapma büyür, faturalar aynı boydaysa bir tanesi bile yeter. Gece işine bir saat ayrıldıysa sınır 3.600 saniye / 1.000.000, yani fatura başına 3,6 ms'dir; 2 ms ile arası %17'den çok daha geniş. Tahmin 5, sınır 4,8 ms olsaydı 200 fatura ikisini ayıramazdı; o zaman tek kaydı daha özenle ölçmek yerine kararın sorduğunu ölçersin: dolu makine saniyede istenen sayıda kayıt bitiriyor mu? Ölçmeden önce, tahminin yanlış olsaydı deneyinin başka bir sayı gösterip göstermeyeceğini sor.
