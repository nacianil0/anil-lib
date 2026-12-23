---
article_id: "article_dd953c36-6ef2-45d1-993e-0b9c1022a17d"
slug: "ucta-yapay-zeka-telefonda-ve-cihazda-llm"
source_hash: sha256:2d5dc6e0a8e1f91f928b3f493cb2b133f2fd6114b6bbb8f1d6b7133a5a44b7f7
approved_at: 2026-12-24
explains: ["yazma hızının tavanı", "bellek payı", "ısı sınırı"]
relies_on: ["dil modeli", "token", "parametre", "bellek bant genişliği", "kuantizasyon", "spekülatif üretim", "uzmanlar karışımı"]
---

Telefonda çalışan bir dil modelinin ne kadar hızlı yazacağını, yonganın hesap gücünden önce bellekten ne kadar hızlı okuyabildiği belirler. Model her yeni token için bütün ağırlıklarını, yani eğitimde öğrendiği sayıları, bellekten okur. Veri merkezinde tek okuma aynı anda onlarca kişinin isteğine yarar. Telefonda tek kişi vardır ve bedelin hepsini o öder; hesap birimleri zamanın çoğunda ağırlıkların gelmesini bekler.

Bu yüzden yazma hızının tavanı bir bölmedir: bellekten saniyede okunan bayt, bölü token başına okunan bayt. 7 milyar ağırlıklı bir model, ağırlık başına 4 bitle 3,5 gigabayt eder. Ölçülen bir telefonda işlemci bellekten saniyede 43,9 gigabayt okuyabildi; tavan 12–13 token çıkar, ölçülen hız da oradaydı. Telefonun yapay zekâ birimi hesapta yaklaşık yüz kat hızlı, ama ağırlıklar ona da aynı bellekten gelir; devreye girince okuma ancak 59,6 gigabayta, tavan 17 token'a çıkıyor. Tavanı asıl modelin baytı oynatır. Ağırlıkları 4 bitten 2 bite indirmek modeli 1,75 gigabayta düşürür ve tavanı iki katına çıkarır.

Boş bekleyen hesap gücünün bir bölümü kullanılabilir. Küçük bir taslak model sonraki birkaç token'ı tahmin eder. Tahminler hazır olduğu için büyük model hepsini tek okumada denetler; tutanlar kadar token birden çıkar.

Hız yetmez, model üç sınıra daha sığmalıdır. Bir uygulamaya telefon belleğinin onda biri, yani bir gigabayt kadar yer düşer. 3 milyar ağırlık 4 bitte 1,5 gigabayt eder, sığmaz; 2 bitte 0,75 gigabayt eder, sığar. Bunun bedeli kalitedir: böyle bir model 16 bitten 2 bite indirilince bilgi sınavındaki puanı 67,8'den 64,4'e düştü. Kalan iki sınır pil ve ısıdır. Aralıksız çalışmada önce ısı bağlar, çünkü telefonda fan yoktur ve ısınan yonga kendini yavaşlatır. Ölçülen bir telefonda hız bir dakika dolmadan üçte bir düştü; pil aynı tempoda saatlerce giderdi.

Bir işi telefona mı sunucuya mı vereceğine de bu sınırlar karar verir. Kısa bir notu özetlemek telefona uyar: gereken bilgi girdidedir, veri cihazda kalabilir. Çok olgu bilmeyi ya da uzun akıl yürütmeyi isteyen iş az bitli küçük modele sığmaz, sunucuya gider.

Tavanı modelin boyundan bulmak, her token'da modelin tamamı okunuyorsa doğrudur. Uzmanlara bölünmüş bir model her token'da parçalarından yalnız birkaçını çalıştırır. 47 milyarlık böyle bir model, seçilen parçalarda da nöronların çoğu sustuğu için token başına 3 milyar kadar ağırlık kullandı ve 24 gigabayt bellekli telefonda saniyede 11 token'ı aştı. Uzun bir belge verdiğinde de sınır hesap gücüne döner, çünkü belgenin token'ları birlikte işlenir ve tek okumayı paylaşır.
