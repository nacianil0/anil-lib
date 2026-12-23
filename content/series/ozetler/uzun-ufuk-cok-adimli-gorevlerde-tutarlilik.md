---
article_id: "article_d123c019-045a-4053-b5c1-c49c59d03304"
slug: "uzun-ufuk-cok-adimli-gorevlerde-tutarlilik"
source_hash: sha256:0d5f3b41be9d060984f30a88c88499ac94467712d715c4cd831e9be396260612
approved_at: 2026-12-24
explains: ["görev ufku"]
relies_on: ["model"]
---

Her adımı bir öncekinin sonucuna yaslanan uzun bir iş, adımlarının çoğu doğru yapılsa da yanlış bitebilir, çünkü işin tutması için hepsinin birden doğru çıkması gerekir. Uzun bir hesabın başlarında 12 yerine 13 yazarsan sonraki satırları kusursuz işlemen sonucu kurtarmaz; hepsi yanlış sayının üstüne kurulur.

Bir modelin her adımı yüzde 95 olasılıkla doğru yaptığını varsayalım. İşlerin yüzde 95'i ilk adımı sağlam geçer, onların da yüzde 95'i ikinciyi. Böyle çarpa çarpa elli adımın sonunda işlerin yüzde 8'i sağlam kalır. Adım başına doğruluk yüzde 99 olsaydı yaklaşık yüzde 60'ı kalırdı. Aradaki 4 puan her adımda yeniden çarpıma girer. Bu yüzden iyi modelin ötekinin kaç katı iş bitirdiği, iş uzadıkça artar.

Bu hesap, bozulan işin bozuk kaldığını varsayıyor. Kendiliğinden düzelme mümkündür: bir satır "en yakın onluğa yuvarla" diyorsa 12 de 13 de 10 olur ve hata silinir. "7 ekle" gibi, farklı sayıyı farklı sonuca götüren satırlarda ise doğruya dönmek rastlantıya kalır. O yüzden uzun işi kurtaran, hatayı oluştuğu yerde fark ettiren bir denetim ile dönülecek sağlam bir ara sonuçtur. Biri olmadan öteki yetmez.

Yüzde 95'lik model yüz adımlık bir işi denetimsiz yapar ve bozulan iş hiç düzelmezse, işi yüzde 1'den az olasılıkla doğru bitirir. Bozulan iş her adımda beşte bir olasılıkla yakalanıp düzeltiliyorsa bu olasılık yüzde 80 olur ve iş daha da uzasa düşmez. Nedenini yüz işle görebilirsin. Başta hepsi sağlamdır, bu yüzden bozulan çok, düzelen azdır. Bozuklar biriktikçe düzelenler de artar. 80 sağlam, 20 bozuk işe gelindiğinde her adımda 4 iş bozulur, 4 iş düzelir ve sayılar yerinde kalır.

Bu denetimi test ya da derleyici gibi, modelin yargısına bağlı olmayan bir araç yaptığında en güvenilir sonucu alırsın. Model yaptığını kendisi de gözden geçirebilir, ama bir adımı yanlış anladığı için bozduysa kontrol ederken de çoğu zaman aynı yanlış anlamayla bakar.

İşi parçalara bölmek de ancak denetimle birlikte kazandırır. Her biri yüzde 80 olasılıkla tutan dört parça art arda gelince olasılıklar yine çarpılır ve işin tamamı yüzde 41 olasılıkla tutar. Her parçanın sonunda sonucu denetleyip bozulanı bir kez yeniden yaparsan ve yeni deneme öncekinden bağımsızsa, parça yüzde 96, işin tamamı yüzde 85 olasılıkla tutar.

Gerçek işleri adım sayarak karşılaştıramazsın, çünkü bir işin adımı tek bir çarpmayken ötekininki koca bir dosyayı düzenlemek olabilir. Bunun yerine uzman birinin işi bitirme süresine bakılır. Modelin **görev ufku**, belirli bir oranda, örneğin yarı yarıya başardığı işlerin bu cetveldeki uzunluğudur; modelin kaç saat çalıştığını söylemez. Oranı yükseltirsen ufuk kısalır. Nisan 2025'te çıkan o3 adlı model, yazılım ağırlıklı görevlerde 110 dakikalık işlerin yarısını başarıyordu. Beşte dördünü başardığı işler yaklaşık 30 dakikalıktı.

Çarpım, adımların hata oranını aynı, hataları birbirinden bağımsız sayar. Gerçekte aynı uzunluktaki işlerin bir kısmını model her denemede çözer, bir kısmını hiçbirinde çözemez. Bu yüzden yüzde 50, elindeki tek iş için yazı tura demek değildir. Modelin her seferinde aynı yerde takıldığı bir işi ona on kez daha yaptırmak ya da takıldığı parçayı baştan yaptırmak sonucu değiştirmez. Orada modelin yapamadığı adımı başka bir yolla, başka bir araçla ya da bir insanla geçmek gerekir.
