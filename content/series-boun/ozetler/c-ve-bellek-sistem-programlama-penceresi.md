---
article_id: "article_0a3ffcc2-e270-476a-bcb0-d9af6912c388"
slug: "c-ve-bellek-sistem-programlama-penceresi"
source_hash: sha256:1db07da6841d51a91852bd21f556350a52a68569b4c9c71bb3020935b10e45cf
approved_at: 2026-12-24
explains: ["sarkan işaretçi", "yazarken kopyalama"]
relies_on: ["süreç", "çekirdek", "sayfa hatası", "sayfa tablosu", "bağlı liste", "dizi"]
---

C'de işaretçi yalnızca bir bellek adresidir; oraya yazıp yazamayacağını, onu izlemenin kaça mal olduğunu ve ne zamana kadar geçerli kaldığını söylemez. İlkini adresin bulunduğu sayfanın izni, ikincisini verinin bellekteki dizilişi, üçüncüsünü o yeri kimin ayırdığı belirler.

İzin, belleğin sabit boyutlu parçaları olan sayfalara ayrı ayrı verilir: kod yazılamaz, veri çalıştırılamaz. Yasak bir erişimde işlemci komutu yürütmez, sayfa hatası doğurur ve kararı işletim sisteminin çekirdeğine bırakır. Çekirdek programı sonlandırır. İzin denetlenmeseydi program bozuk veriyle sürer, sonra ilgisiz bir yerde çökerdi; şimdi hata yapıldığı satırda görünür.

Bedel dizilişten gelir, çünkü bellek işlemciye 64 baytlık satırlar hâlinde taşınır. Dört baytlık sayıların dizisinde on altı eleman bir satırı paylaşır. Düğümleri belleğe saçılmış bir bağlı listede ise her düğüm kendi satırını getirtir. Satır getirmek 240, gelmiş satırdan okumak 3 işlemci çevrimi sayılırsa dizide eleman başına ortalama 18, listede 240 çevrim düşer. Suçlu işaretçi değil, saçılmadır: 16 baytlık düğümler art arda dizilince bir satırı dördü paylaşır, bedel 62 çevrime iner.

Geçerliliğe gelince, yerel değişkenin yeri fonksiyon dönünce, `malloc` ile alınan yer `free` denince geri alınır. Geri almak silmek değildir; yer başkasına verilebilir hâle gelir. Böyle bir yeri gösteren adrese **sarkan işaretçi** denir. Bir süre doğru değeri okutabilir, bu yüzden programın bir kez çalışması doğruluğunu göstermez.

Sayfa izni başka bir işe daha yarar. x = 100 iken bir süreç `fork` çağırsın. Bu çağrı sürecin bir kopyasını, çocuğu yaratır ve bir söz verir: çocuk, belleğin o anki hâlinin ayrı bir kopyasını görür. Çocuk x'i 101 yapar, ebeveyn sonra baktığında yine 100 bulur. Çocuk kopya olduğu için x ikisinde de aynı adrestedir. O adresi fiziksel belleğe her sürecin kendi sayfa tablosu bağlar; iki tablo ayrı yerleri gösterebilir.

Sözü tutmak için bütün belleği baştan kopyalamak gerekmez. Kimse yazmadıkça gerçek bir kopya ile paylaşılan sayfa ayırt edilemez; söz ancak ilk yazmada bozulur. Çekirdek bu yüzden iki tabloyu aynı fiziksel sayfalara yöneltir ve yazma iznini ikisinde de kaldırır. Çocuk x'e yazmaya kalkınca sayfa hatası doğar. Çekirdek tablodan ayrı tuttuğu kayda bakar, sayfanın yazılabilir olduğunu görür, yalnız o sayfayı kopyalar, çocuğun tablosunu kopyaya yöneltip izni açar ve komutu yeniden çalıştırtır. Buna **yazarken kopyalama** denir. Yazılan yer kod olsaydı kayıtta da izin bulunmaz, süreç sonlandırılırdı.

Çocuk çoğu kez birkaç sayfaya yazıp başka bir programa dönüşür ve devraldığı belleği bırakır; ertelenen kopyaların çoğu hiç yapılmaz. Geriye çocuğun sayfa tablosunu kurmak kalır: 4 KiB'lık sayfa başına 8 bayt, 1 GiB için yaklaşık 2 MiB.

Kazanç az yazmaya bağlıdır. `fork`'tan sonra sayfaların çoğuna yazılırsa kopyaların hepsi yine yapılır, üstüne sayfa başına bir hata ödenir. Bellek de `fork` sırasında değil, program sıradan bir atama yaparken bitebilir. Sayfa iznini denetlemeyen bir işlemcide yöntem hiç kurulamaz, çünkü ilk yazmayı yakalayacak bir şey yoktur.
