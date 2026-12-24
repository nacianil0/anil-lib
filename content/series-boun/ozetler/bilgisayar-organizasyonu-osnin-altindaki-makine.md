---
article_id: "article_10e5a169-82f9-49ef-8b2d-296c2f49149e"
slug: "bilgisayar-organizasyonu-osnin-altindaki-makine"
source_hash: sha256:5da73a9c0289e9cf56e8d58ccd72547c41d5a01dd2b4bbacb8113b5a667847ee
approved_at: 2026-12-24
explains: ["önbellek", "yerellik", "önbellek satırı", "ortalama erişim süresi"]
relies_on: []
---

Aynı sayıda işlem yapan iki programdan biri ötekinden birkaç kat geç bitebilir, çünkü bir verinin gelme süresi o anda nerede durduğuna bağlıdır. Veri işlemcinin hemen yanındaysa üç çevrim kadar sürer, ana bellekteyse iki yüzü aşar. (Çevrim, işlemci saatinin iki vuruşu arasındaki süredir.)

Bütün veri yakında duramaz. Hızlı bellek hücresi daha çok yer kaplar ve pahalıdır; üstelik bellek büyüdükçe sinyalin yolu uzar, hızlı hücreden yapılanı bile yavaşlar. Bu yüzden işlemcinin yanına küçük ve hızlı bir bellek konur: **önbellek**. Ana bellekten son gelen verinin kopyasını tutar, yer kalmayınca eskilerden birini atar. Neyin duracağına program değil, donanım karar verir.

Küçük bir kopyanın yetmesi programların bir huyuna dayanır: az önce kullanılan veri çoğu zaman yeniden istenir, komşusu da birazdan istenir. Buna **yerellik** denir. Donanım bu huya güvenerek veriyi tek tek değil, 64 baytlık önbellek satırları hâlinde getirir. Her program böyle davranmaz ve davranmayan kod bu kazancı alamaz.

1000 × 1000'lik bir matrisin 8 baytlık sayılarını toplayalım; bir satırın sayıları bellekte yan yana dursun. Satır satır gezersen gelen her 64 baytta sekiz sayı bulursun: ilkini beklersin, yedisi hazırdır. Sütun sütun gezersen her adım başka bir 64 baytlık parça getirir. Yandaki sayıya sıra gelene kadar araya bin parça, yani 64.000 bayt girer; 32 KB'lık bir önbellek ilk parçayı çoktan atmıştır. Toplama sayısı aynıdır, ama artık her adım belleğe iner.

Farkı koda bakarak hesaplayabilirsin. Her erişim önce önbelleğe bakar ve 3 çevrim öder; aradığını bulamayan 240 çevrim daha bekler. Ortalama erişim süresi, 3 ile bulamama oranının 240 katının toplamıdır. Satır satır gezerken sekizde bir bulunamaz: 3 + 240/8 = 33. Sütun sütun gezerken hiç bulunamaz: 3 + 240 = 243. Arada bu 64.000 baytı alabilen, biraz daha yavaş ikinci bir önbellek varsa 240'ın yerine onun kendi ortalamasını yazarsın ve fark küçülür. Ortalama, programın kaç kat yavaşlayacağını tek başına söylemez, çünkü işlemci beklerken başka komutlar yürütebilir. Aynı boyda iki matrisin çarpımında, ikinciyi satır satır gezilecek biçimde yeniden dizmek ölçümde 4,3 kat kazandırmıştır.

Önbellekte yer olması da her zaman yetmez. Aranan parça çabuk bulunsun diye her parça, adresine göre yalnız belli yerlere konabilir. Aynı tek yere düşen iki parça sırayla istenirse, geri kalan yerler boşken bile birbirini atar ve her dönüş yeniden belleğe iner.

Matris 50 × 50 olsaydı bütünü 20.000 bayt tutar, önbelleğe sığardı ve iki sıra eşitlenirdi; orada gezme sırasıyla uğraşmak boşunadır. Öteki uçta büyüme hızı ağır basar. Verisini hep önbellekte bulan n² işlemlik bir yöntem 3n², her işlemde belleğe inen 20n işlemlik bir yöntem ise 20n × 243 = 4.860n çevrim harcar. İlki n = 1.620'ye kadar öndedir; girdi bunu aşınca önbellek onu kurtaramaz.
