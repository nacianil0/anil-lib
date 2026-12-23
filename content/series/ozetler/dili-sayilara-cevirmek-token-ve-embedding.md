---
article_id: "article_e0871ce4-0b1a-4b5c-9d72-b713ba8c6cf1"
slug: "dili-sayilara-cevirmek-token-ve-embedding"
source_hash: sha256:860d814f0400169296a3dc45ddc65a08992588753d66efabe0d2fb23dcb23c28
approved_at: 2026-12-23
explains: ["token", "sözlük", "vektör", "embedding"]
relies_on: ["sinir ağı", "model", "eğitim"]
---

Sinir ağı metni okuyamaz, yalnız sayıları çarpıp toplar; bu yüzden metnin her parçası ağa, eğitim sırasında öğrenilmiş bir sayı listesi olarak girer. Kelimelere sıra numarası verip geçmek yetmez, çünkü ağ numarayı bir miktar sanır. 2911 numaralı kelime ona 873 numaralıdan üç kat güçlü gelir, 1042 ile 1043 neredeyse aynı kelime olur. Oysa numara kelimenin yalnız listedeki yerini söyler.

Önce metni bölmek gerekir. Kelime kelime bölersen "kitap", "kitaplar", "kitaplarımdan" ayrı ayrı yer ister ve listede olmayan kelime açıkta kalır. Harf harf bölersen metin çok uzar, tek bir harf de bir şey anlatmaz. Orta yol, sık geçen parçalardır; her birine **token** denir. Parçaların listesi olan sözlük sayarak kurulur: örnek bir metin yığını önce harflerine ayrılır, sonra yan yana en sık gelen iki parça birleştirilir ve bu, liste seçtiğin büyüklüğe ulaşana kadar yinelenir. Yığında "okullar", "kitaplar", "okulda", "masada" varsa "okul", "lar" ve "da" birer parça olabilir, çünkü birden çok kelimede geçerler. Yöntem dilbilgisi bilmez; aynı sözlük "okuldan"ı okul–da–n diye böler. Yığında Türkçe azsa Türkçe kelimeler kırpıntılara ayrılır. İnsan Hakları Bildirgesi'nin aynı maddesi GPT-4'ün sözlüğüyle İngilizcede 33, Türkçede 60 token tutar.

Her token'ın bir tabloda kendi satırı vardır. Satırda sıralı bir sayı listesi, yani bir vektör durur ve bu öğrenilmiş vektöre **embedding** denir. Numara yalnız hangi satırın açılacağını söyler, ağa satırdaki sayılar girer. Satırlar rastgele başlar; model sıradaki parçayı tahmin ederken yanıldıkça, önündeki token'ın satırı hatayı azaltacak yönde biraz düzeltilir.

Anlam satırlara bu düzeltmelerle girer. Basitleştirelim, her satırda yalnız iki sayı olsun: kelimenin ardından "içtim" gelmesine ve "sürdüm" gelmesine modelin verdiği puanlar. Böylece her kelime kâğıtta bir noktadır. Başta "çay" arabaya 0,28, kahveye 0,89 uzaklıkta. Metinde çayın da kahvenin de ardından "içtim" geliyor, yani ikisinin de varması gereken nokta aynı: ilk puan 1, ikincisi 0. Her yanılmada kalan yolun yarısını giderlerse aralarındaki uzaklık da yarıya iner, üç düzeltmeden sonra 0,11 olur. Ardından "sürdüm" gelen araba ise öbür noktaya çekilip çaydan uzaklaşır. Çay ile kahve hiç aynı cümlede geçmedi; ardından aynı kelimenin gelmesi yetti. Bu yakınlık işe yarar: yakın sayılar çarpılıp toplanınca yakın sonuçlar verir, böylece modelin kahve hakkında öğrendiği çay için de geçerli olur.

Satırı düzelten şey token'ın metinde geçmesi olduğundan, eğitimde neredeyse hiç görülmeyen bir token'ın satırı işe yarar bir şey taşımaz. Yakınlık eş anlam da demek değildir. "Sıcak" ile "soğuk" aynı kelimelerin yanında dolaştığı için yakın düşer. Bir token'ın tek satırı olması da bir sınırdır: "yüz lira" ile "havuzda yüz" ağa aynı sayıları sokar, çünkü satır, kelimenin cümleye girmeden önceki hâlidir.
