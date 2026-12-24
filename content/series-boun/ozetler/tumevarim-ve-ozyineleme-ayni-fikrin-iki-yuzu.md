---
article_id: "article_83074b17-3164-47fc-9bac-0073f002be24"
slug: "tumevarim-ve-ozyineleme-ayni-fikrin-iki-yuzu"
source_hash: sha256:28da8b4f1d4f4da1f62ff5916ccc3f35ea3c6cc037ba96d966ac70842b7d9b17
approved_at: 2026-12-24
explains: ["tümevarım", "özyineleme", "taban durumu", "güçlü tümevarım"]
relies_on: []
---

Bir durumun doğruluğu bir önceki durumun doğruluğundan çıkıyorsa, en alttaki durumu ve bu geçişi göstermek sonsuz sayıda durumun hepsini ispatlar.

topla(1) = 1 ve n ≥ 2 için topla(n) = topla(n − 1) + n diye tanımlanmış bir fonksiyon, kendini bir küçük sayıyla çağırıp dönen cevaba n ekler. Bir cevabı aynı sorunun daha küçük hâlinin cevabından kurmaya **özyineleme** denir. topla(4) çağrısı 3'e, 2'ye, 1'e iner. topla(1) kimseyi çağırmadan cevap verir; burası taban durumudur. Cevaplar oradan yukarı çıkar: 1, 3, 6, 10.

Bu cevapların her n'de n(n + 1)/2 formülüne uyduğunu nereden bilirsin? Rastgele bir n hakkında tek başına konuşamazsın, tanım seni hep bir küçüğe gönderir. Ama iki şey gösterebilirsin. topla(1) formüle uyar: 1 · 2/2 = 1. topla(n) uyuyorsa bir sonraki de uyar: n(n + 1)/2'ye n + 1 eklersen (n + 1)(n + 2)/2 çıkar, bu da formülün n + 1'deki değeridir.

**Tümevarım** bu ikisinin yettiğini söyler. Formül bir yerlerde bozulsaydı bozulduğu bir en küçük sayı olurdu, çünkü 1'in altına inilmez. Bu sayı 1 olamaz, orayı gösterdin. Öyleyse bir öncesi vardır ve orada formül tutar. Önceki tutuyorsa bunun da tuttuğunu göstermiştin, demek ki bozulan sayı yoktur.

İspatlayacağın şeyi varsaymış olmazsın. Formülü seçtiğin tek bir n için doğru sayar, oradan n + 1'e geçilebildiğini gösterirsin. "Her n için doğru" diye başlasaydın ispatlanacak bir şey kalmazdı.

Geçiş bazen daha geriye yaslanır. 8'den başlayarak her tam sayıyı 3'leri ve 5'leri toplayarak kurabilirsin: n − 3'ün kuruluşunu al, bir 3 ekle. Burada n'den küçük bütün durumları doğru sayarsın; buna güçlü tümevarım denir. Üç geri gidince 9 ile 10, 8'in altındaki 6 ile 7'ye düşer. Bu yüzden 8, 9 ve 10'u elle gösterirsin: 3 + 5, 3 + 3 + 3, 5 + 5.

Kendini çağıran bir fonksiyonun doğru çalıştığı da böyle ispatlanır. İddia "n için doğru cevabı döndürür" olur. Tabanın cevabını kontrol eder, küçük çağrıların doğru döndüğünü varsayıp büyük cevabın onlardan doğru kurulduğunu gösterirsin. Çağrıların tabana vardığını ayrıca gösterirsin, sayının küçülmesi yetmez. Tek tabanı 0 olan ve kendini n − 2 ile çağıran bir fonksiyon 7'den 5'e, 3'e, 1'e iner, 0'ı atlayıp −1'e geçer ve hiç durmaz.

Geçiş tek bir yerde kopuksa ötesi ispatlanmamış kalır. "Her gruptaki atlar aynı renktedir" iddiası tek atta doğrudur. Adım, bir at daha eklenmiş grubu "sonuncu hariç hepsi" ve "birinci hariç hepsi" diye ikiye ayırır; varsayım gereği her parça tek renktir, iki rengi ortak atlar eşitler. Büyüyen grupta en az üç at varsa bu kusursuz işler. İki at varsa her parçada bir at kalır, ortak at yoktur ve iddia çöker. Bu yüzden adımdaki her cümlenin hangi n'lerde tuttuğuna bakarsın.

Pozitif kesirlerde iniş hiç durmayabilir, her kesrin yarısı da pozitif bir kesirdir. Bozulan kesirlerin bir en küçüğü olmayabileceği için bu gerekçe orada kurulamaz. Rastgele bir n'den doğrudan sonuca varabiliyorsan tümevarıma ihtiyacın olmaz. Tümevarım elindeki formülü doğrular, formülü bulmaz.
