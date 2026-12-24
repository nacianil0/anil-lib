---
article_id: "article_8d22c85c-1e96-488e-844e-e5a38c854583"
slug: "uzak-depoyla-esitlenmek-fetch-pull-push"
source_hash: sha256:e46c1d8806345e15caa9ec0a3bff36e2511e80fd3e156c26845435c47e757ed1
approved_at: 2026-12-24
explains: ["uzak depo", "uzak izleme dalı", "yukarı akış dalı", "ileri sarma"]
relies_on: ["commit", "commit kimliği", "dal", "karar alınamadı"]
---

`git status` "dalın güncel" dediğinde uzak depoya bakmaz, diskindeki iki kaydı birbiriyle karşılaştırır. Uzak depo, ekibin commit'lerini paylaştığı ortak depodur; sen onun kendi makinendeki kopyasında, klonunda çalışırsın. Git klonladığın depoya `origin` adını verir ve oradaki `main` için klonunda `origin/main` adlı bir kayıt tutar. Buna **uzak izleme dalı** denir ve uzaktaki `main`'in en son öğrenilen commit'ini gösterir. Böylece üç `main` olur: senin dalın, kaydın ve uzak depodaki gerçek dal. `main`'deyken `git status` ilk ikisini karşılaştırır. Üçüncüsü arada ilerlemiş olabilir, çünkü kayıt kendiliğinden yenilenmez; ancak o dalı uzaktan getirdiğinde ya da ona gönderdiğin commit kabul edildiğinde tazelenir.

Güvenlik ekibinin dün bir açığın yamasını uzaktaki `main`'e gönderdiğini düşün. Bu sabah fatura geliştiricisi kendi `main`'inde "güncel" cevabını görüyor ve yeni sürüm adayını oradan yapmaya hazırlanıyor. Oysa dalı da kaydı da yamadan önceki commit'te. İkisi eşit olduğu için cevap doğru, ama yapacağı aday yamasız olur. `git fetch` uzaktaki yeni commit'leri indirip `origin/main`'i oraya taşır; aynı `git status` bu kez "bir commit geridesin" der. `fetch` geliştiricinin kendi dallarına dokunmaz. Bu sayede gelen değişikliği, dalına katmadan önce okuyabilir.

`git pull` önce aynı getirmeyi yapar, sonra yalnızca üzerinde bulunduğun dalı günceller. O dala neyin katılacağını **yukarı akış dalı**, yani dalın eşleştirildiği uzak dal belirler. Fatura dalı uzak depoya gönderilirken oradaki kopyasıyla eşleştirilmişse yukarı akışı o kopyadır. Geliştirici bu dalda `pull` yaptığında "zaten güncel" cevabını alır. Cevap yine doğrudur ama yama dalda yoktur; `main`'in geçmişinde durur. "Güncel" sözünün bir anlamı olması için neye göre güncel olduğunu bilmen gerekir.

Eskimiş bir kayıtla göndermek de başkasının işini silebilirdi. Geliştirici kendi `main`'ine bir commit koyarken güvenlik ekibi uzaktakine başka bir commit göndermiş olsun. Uzaktaki `main` geliştiricinin commit'ine taşınsaydı ekibin commit'i dalın geçmişinden düşerdi. Bu yüzden gönderenin Git'i önce uzak dalın o anki commit'ini sorar ve dalı kendiliğinden yalnızca ileri sarar: o commit yenisinin geçmişinde yoksa göndermeyi reddeder. Zorla göndereni ise ancak uzak depoya konmuş bir kural durdurur.

Sürüm adayını yapan betik bu yüzden "güncel miyim" diye sormaz. Karar verdiği uzak dalı adıyla getirir. Getirme başarısızsa sonuç "karar alınamadı"dır; eski kayıtla devam etmek yamasız adaya geri dönmek olur. Getirme başarılıysa `origin/main`'in o anda gösterdiği commit'in tam kimliğini alır, geçmişinde yamanın bulunduğunu denetler ve adayı o kimlikten yapar. Geliştiricinin kendi `main`'i bu karara girmez, çünkü üzerinde henüz gönderilmemiş, kimsenin incelemediği bir commit olabilir. Dal adı da yetmez; ad bir dakika sonra başka bir commit'i gösterebilir, kimlik ise denetlenen kodu sabitler.

Taze bir getirme yalnızca sorduğun depo ve sorduğun an için konuşur. Klonunu asıl depodan değil, sunucudaki kişisel kopyandan aldıysan `origin` o kopyadır. Getirme başarılı olur, `status` "güncel" der, asıl depoya giren yamayı ise hiç görmezsin. Uzaktaki `main` zorla eski bir commit'e çekilmişse kayıt da onunla geri gider ve elindeki kimlik taze ama yamasız olur. Yamayı ayrıca aramanın nedeni budur.
