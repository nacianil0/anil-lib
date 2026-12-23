---
article_id: "article_d60eb4f3-2f3a-4962-b53a-485ee29c1599"
slug: "bilgi-tazeligi-guncellik-kaynak-guveni-ve-atif"
source_hash: sha256:8f8eb9655dad82993b799d9925fd46a0286ab455e7dd6a2f9fb37dff765c8ba0
approved_at: 2026-12-24
explains: ["bilgi kesim tarihi"]
relies_on: ["eğitim", "dil modeli", "getirme"]
---

Bir dil modeli bir konuyu, eğitim metinlerinde en çok karşılaştığı hâliyle bilir. Bu hâl çoğu zaman modelin ilan edilen **bilgi kesim tarihinden**, yani eğitim verisinin toplandığı son günden eskidir. Çünkü web taraması aynı sayfayı yıllar boyunca defalarca toplar; sayfanın yeni hâli eğitime bir kez, eski hâlleri defalarca girer. İspanya erkekler futbolda Dünya Kupası'nı 2010'da ve 19 Temmuz 2026'da kazandı. Aradaki on altı yılda yazılmış sayfaların hepsi "bir kez" diyor. Verisi 2026 Ağustos'unda biten bir model de bu yüzden "bir" diyebilir. Modeli büyütmek bunu düzeltmez, çünkü büyük model de aynı metinleri aynı oranlarda okur.

Güncel bir sayfayı modelin önüne koymak ise çoğu zaman düzeltir. Bir ölçümde, cevabı birkaç yılda bir değişen soruların doğru cevaplanma payı, arama sonuçları ve birkaç çözülmüş örnek verilince yüzde 4,0'dan 77,6'ya çıktı. Sayfanın sorulan olaydan yeni olması gerekir; 2025'te yazılmış kusursuz bir sayfa 2026 finalini bilemez.

Belge gelince güven modelden belgeye taşınır. Model hangi sayfanın doğru olduğunu göremez, yalnız sayfaların ne dediğini görür. Bu yüzden hepsi aynı şeyi söylüyorsa, yanlış olsa bile çoğu zaman ona uyar. Sayfalar çelişince çoğunluğa yaklaşır, eşitlikte de sık sık kendi bildiğine kayar. Üç eski sayfanın yanına bir yeni sayfa koyarsan çoğunluk da modelin belleği de "bir" der ve doğru sayfa kaybedebilir. Önünde tek sayfa varsa ve o da yanlışlıkla "İspanya üç kez kazandı" diyorsa, bunu da yineleyebilir.

Sayfaları bulup getiren arama bunu engellemez, çünkü bir sayfanın soruyla ilgisini ölçer, doğruluğunu ölçmez. Belli bir soruya cevap olsun diye uydurulmuş metin de o soruyla çok ilgilidir. 21 milyon metin parçasının arasına, sorulacak 1.500 soru için yazılmış 3.000 kadar yanlış parça karıştırılınca bir sistemin doğru cevapları yüzde 28'den 4'ün altına indi. Eski ve şüpheli sayfaları ayırmak için her birinin tarihi ve nereden geldiği gerekir; ikisi de cevaptan önce modele gösterilebilir. Bunlar birer ipucudur: sayfanın doğru olduğunu kanıtlamaz ve her model onlardan yararlanamaz.

Cevaptan sonra bakılacak yer atıftır. Atıf bir adrestir; bağlantı açılıyorsa belge vardır, ama o cümleyi söylediği bundan çıkmaz. Model "üç kez" deyip altına gerçek bir turnuva sayfasının bağlantısını koyabilir. Böyle bir hata, uydurulmuş bir kaynaktan daha zor fark edilir, çünkü sayfa gerçektir. Yakalamak için sayfada cümlenin kendisini aramak gerekir. Bir yasa maddesini ya da bir ilacın dozunu sorarken de sıra aynıdır: cevap değişmiş olabilir mi, sayfa son değişiklikten yeni mi, kimden geliyor, gösterilen yerde o cümle var mı? Böyle bir sayfa yoksa "bulamadım" da bir sonuçtur.

Cevap zamanla değişmiyorsa ve model onu sağlam biliyorsa denge tersine döner. 2010 finalinin nerede oynandığını soran birine belge getirmek az şey katar; gelen belge yanlışsa model doğru bildiğini bırakabilir. Eldeki sayfaların çoğu aynı yanlışı yineliyorsa ve onu ayıracak bir tarih ya da köken bilgisi yoksa, sayfa saymak da atfı açıp bakmak da yanlışı onaylar.
