---
article_id: "article_1f6a3c94-7d2e-4b18-9c05-6a4e2d8b31f7"
slug: "optimizasyonun-kurami-gradyanin-matematigi"
source_hash: sha256:b811366cc4e268a526a6ace9ab56b43a8cb7f63c0bb752b816f5a7096daca720
approved_at: 2026-12-24
explains: ["gradyan", "eğrilik", "eniyileyici", "öğrenme oranı", "koşul sayısı", "momentum", "adam"]
relies_on: ["parametre", "kayıp", "gradyan inişi", "sinir ağı"]
---

Gradyanın tersi, kaybı yalnız durduğun noktada en hızlı azaltan yöndür; o yönde ne kadar ileri gidebileceğini ve dibe varmanın ne kadar süreceğini yüzeyin eğriliği belirler.

Gradyan, her parametre için "bunu biraz oynatırsam kayıp ne kadar değişir" sorusunun cevabını, yani o parametrenin eğimini yan yana yazan listedir. Küçük bir adımda katkılar toplanır: her parametrenin oynaması çarpı kendi eğimi. Adımın uzunluğuna her oynama karesiyle girdiği için bütün payı en dik parametreye yığmak pahalıdır; sabit uzunlukta en iyisi, her parametreyi kendi eğimiyle orantılı olarak ters yöne oynatmaktır. Gradyan inişi bunu yapar; eğimlerin kaç katı kadar oynatacağını öğrenme oranı denen çarpan söyler.

Ama eğim yürüdükçe değişir. Bir yönde ne hızla değiştiğine eğrilik denir. Adım iki katına uzayınca eğimin vaat ettiği kazanç iki katına, eğriliğin geri aldığı bedel dört katına çıkar; bir yerde bedel kazanca yetişir. Eğriliği her yerinde aynı olan bir çanakta eğim, dibe kalan uzaklık çarpı eğriliktir; bu yüzden her adım uzaklığı (1 − öğrenme oranı × eğrilik) ile çarpar. Öğrenme oranı 2 bölü eğriliği aşarsa bu çarpan −1'in altına iner ve her adım seni karşı yamaçta daha uzağa bırakır.

Uzun, dar bir vadi düşün: bir yönde eğrilik 20, ötekinde 1. Öğrenme oranı tek olduğu için tavanı dik yön koyar: 2/20 = 0,1. Yatık yön bu küçük oranla her adımda kalan yolun en çok onda birini alır. Ters gradyan dibe değil daha çok karşı yamaca baktığından, iniş bir yamaçtan ötekine savrularak sürünür. En iyi sabit oranla bile uzaklığı yüzde birine indirmek 47 adım tutar. En büyük eğriliğin en küçüğe oranına koşul sayısı denir; o büyüdükçe yol uzar.

Adımın yönünü ve boyunu belirleyen yönteme eniyileyici denir. Momentum her adıma bir öncekinin bir bölümünü ekler. Vadi boyunca aynı yöne bakan adımlar birikir, yamaçtaki ters yönlü savrulmalar birbirini kısaltır; en iyi ayarıyla aynı iş 15 adıma iner. Adam bu birikimi korur ve her parametreninkini o parametrenin gradyanlarının tipik büyüklüğüne böler. Büyüklük böylece sadeleşir: eğimi küçük de olsa hep aynı yönü gösteren parametre tam adım atar. Sürekli yön değiştirenin birikimi sıfıra yakın kalır, o da neredeyse yerinden oynamaz.

Bölme, vadi parametre eksenlerine paralelse işe yarar. Vadi eğikse dik yön birkaç parametrenin karışımıdır ve onlara tek tek bakan yöntem bunu göremez.

Sinir ağının yüzeyi ise çanak değildir, eğrilik bulunduğun yere göre değişir. Tavanı aşan bir koşu patlayabilir ya da daha yatık bir yere kayıp inmeyi sürdürebilir. Gradyan her adımda birkaç örnekten kestiriliyorsa ve örnekler çelişiyorsa, tavanın çok altındaki sabit bir oran bile dibin çevresinde oynayıp durur; oran bu yüzden sona doğru küçültülür.
