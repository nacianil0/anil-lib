---
article_id: "article_370107f0-5edb-4333-a0b2-9eca323aba8a"
slug: "bellek-yonetimi-adres-cevirisi-ve-sayfalama"
source_hash: sha256:787d9abaf7b7ed73702c2aef3d9b74ba5593b21700e1fbf05a21c02e8e79080b
approved_at: 2026-12-24
explains: ["sayfalama", "sayfa tablosu", "tlb", "iç parçalanma", "dış parçalanma"]
relies_on: ["süreç", "adres uzayı", "çekirdek"]
---

Her program belleğin sıfırdan başladığını ve yalnız kendisine ait olduğunu sanır; bu sanıyı donanım, programın kullandığı her adresi çalışma anında gerçek yerine çevirerek kurar. Çevirinin neye mal olacağını, belleği hangi boyda parçalarla dağıttığın belirler.

Bir sürecin gördüğü bellek, yani adres uzayı 16KB olsun, ama süreç bunun yalnız 3KB'sini kullansın: başta 1KB kod, 4KB'den sonra 1KB veri, en üstte 1KB yığın. En ucuz çeviri tek bir toplamadır. Sürecin bellekte başladığı yer her adrese eklenir, sınırını aşan adres reddedilir. Bunun için süreç tek parça durmalıdır; 16KB kaplar, 13KB içeride boş bekler (iç parçalanma). Üç bölgeyi ayrı yerlere koyarsan 3KB yeter. Ne var ki bölgelerin boyu programdan programa değişir; programlar gelip gittikçe farklı boyda delikler kalır. Üç ayrı yerde 8KB boşsa toplam 24KB vardır, ama 20KB'lik bir parça hiçbirine sığmaz (dış parçalanma).

**Sayfalama** bu derdi boyları eşitleyerek bitirir. Adres uzayı sayfalara, bellek aynı boyda çerçevelere bölünür; her sayfa her boş çerçeveye uyar. Karşılığında bir kayıt gerekir: sayfa tablosu, hangi sayfanın hangi çerçevede durduğunu yazar. Her sürecin kendi 0. sayfası olduğu için her sürecin kendi tablosu vardır. Sayfa 1KB ise 4200 numaralı adres 4 × 1024 + 104'tür, yani 4. sayfanın 104. baytı. Tablo 4. sayfa için 7. çerçeveyi gösteriyorsa aranan bayt 7 × 1024 + 104 = 7272'dedir. 104 değişmez, çünkü sayfa çerçeveye bütün hâlinde konur. Koruma da tablodan gelir: süreç, tablosunda yazmayan bir çerçeveye ulaşamaz ve tabloyu yalnız çekirdek değiştirebilir.

Tablonun ilk bedeli yerdir. 32 bitlik adres, 4KB'lik sayfa ve 4 baytlık satırla süreç başına 4MB tutar; satırların çoğu da yalnız "bu sayfa kullanılmıyor" der. Bu yüzden tablonun kendisi de sayfa boyunda parçalara bölünür, içinde kullanılan sayfa olmayan parça hiç ayrılmaz ve var olan parçaların yerini üstteki bir dizin tutar. 4KB'lik bir parça 1024 satır tutar, yani 1024 × 4KB = 4MB'lik adresi karşılar. Program adreslerin yalnız ilk ve son 4MB'sini kullanıyorsa iki parça ve dizin yeter, toplam 12KB. Ama çeviri artık her düzeyde bir okuma ister.

İkinci bedel bu okumalardır. Tablo bellekte durduğu için üç düzeyli bir tablo her veri erişimine üç okuma ekler; bir yerine dört erişim olur. İşlemcinin içinde son çevirileri saklayan küçük bir yapı, **TLB**, bunu önler. Küçük olması yeter, çünkü programlar çoğu zaman aynı adreslere ve onların komşularına döner: çevirilerin yüzde 99'u orada bulunursa ortalama 1 + 0,01 × 3 = 1,03 erişime iner.

İki çare de kullanımın toplu olmasına dayanır. Her satırı bir sayfa tutan 1024 satırlık bir matrisi sütun sütun gezersen aynı sayfaya ancak 1024 adım sonra dönersin; 64 çeviri tutan bir TLB onu çoktan atmıştır ve ortalama yeniden dörde çıkar. Kullanılan sayfalar adres uzayına serpilmişse tablonun her parçası ayrılır; üstüne dizin de eklenince tablo tek parça hâlinden büyük olur. Sayfayı büyütmek tabloyu kısaltır, ama her bölgenin yarım kalan son sayfasında daha çok yer boşa gider.
