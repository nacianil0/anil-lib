---
article_id: "article_3e9b7d21-5a4c-4f0e-b8d6-71c2a9e4f056"
slug: "ajan-bellegi-ve-durum-yonetimi"
source_hash: sha256:eca0002f400db9862febc602cf8b5fc78ea047f13f64c55316b913c987e66372
approved_at: 2026-12-24
explains: ["ajan belleği"]
relies_on: ["dil modeli", "bağlam penceresi", "token", "ajan"]
---

Bir dil modeli her çağrıda yalnız bağlam penceresine konan metni görür; bir ajan dünkü görevden bir şey hatırlıyorsa, o şey dışarıya yazılmış ve bugün yeniden önüne konmuştur. Pencerenin dışında saklanan bu kayıtlara **ajan belleği** denir. İşe yarayıp yaramayacağını üç karar belirler: ne yazılacak, ne atılacak, yazılan ne zaman geri gelecek. Güçlük, ilk ikisinin soru bilinmeden verilmesidir.

Diyelim bir kod ajanının ilk görevinde bir test zaman aşımına düşüyor. Ajan, testlerin A sunucusunda koştuğunu ve orada sınırın 10 dakika olduğunu öğreniyor. Bundan üç kayıt çıkar. "Salı günü bu test zaman aşımına düştü" bir olaydır. "Testler A'da koşuyor, A'da sınır 10 dakika" olaydan çıkan olgudur. "Önce veritabanını başlat, sonra testi çalıştır" ise işin nasıl yapıldığıdır. Ayrı tutulurlar, çünkü ayrı sorulara cevap verir ve ayrı eskirler: olay yaşanmış olarak kalır, olgu testler taşınınca yanlışlanır.

Görev sürerken de pencere dolar. En eskiyi kesmek seçmeden atar. Özetlemek seçer, ama seçmediğini yok eder. Beş kısa sohbetin yalnız özetini okuyan GPT-4, eski bir ayrıntıyı soran soruların yüzde 32,1'ini bildi; sohbetlerin kendisinde arama yapabildiğinde yüzde 92,5'ini. Özet, sonradan ne sorulacağını bilmeden yazılmıştı. Önemli olanı not edip ham kaydı dışarıda tutmak bu yüzden daha güvenlidir: not yanlış seçilse bile dönülecek bir yer kalır.

Bir ay sonra testler B sunucusuna taşınıyor ve ajana testlerin süre sınırı soruluyor. Soruya en çok benzeyen kayıt "A'da sınır 10 dakika"dır; onu getirip duran ajan 10 der. Doğru cevap için önce tarihlere bakıp taşınmanın geçerli olduğunu görmek, sonra soruda adı geçmeyen B'nin sınırını aramak gerekir. Benzeyeni bulmak yetmez, hangi kaydın hâlâ geçerli olduğuna ayrıca karar verilmelidir. Ajan ilk gün B'nin sınırını "bizi ilgilendirmiyor" diye yazmadıysa, hiçbir arama onu getiremez.

Kötü bir bellek bu yüzden hiç bellek olmamasından kötü sonuç verebilir. Eskimiş kaydı seçebilir, gerekeni hiç yazmamış olabilir ya da yazdığını, soru başka sözcüklerle geldiği için bulamaz. Geçmişin kendisini okuyan model, okuduğu kısımda son ikisine uğramaz. GPT-4o-mini ile yapılan bir ölçümde beş hazır bellek sisteminin en iyisi 100 üzerinden 28,3 aldı. Geçmişin yalnız son 128 bin token'ını okuyan belleksiz model 42,3'te, ham geçmişi saklayıp içinde sözcük arayan düzen 41,5'teydi. Yanlış cevap veren bir bellekte sırayla bak: cevap depoda duruyor mu, geri geldi mi, geldiyse geçerli kayıt mı seçildi?

Geçmiş pencereye sığıyorsa ve ona birkaç kez dönülecekse, bellek kurmak yerine hepsini okutmak çoğu zaman daha doğru cevap verir. Yine de sığan her şey pencerede kalmamalı: ajanın sonradan değiştirdiği bir dosyanın eski hâli onu yanıltabilir, yer olsa bile atılması gerekebilir. Bellek, geçmiş pencereyi aştığında ya da aynı geçmişe onlarca kez dönülüp hepsini okutmak pahalılaştığında karşılığını verir. Bir romanı özetlerken birkaç parça getirmek o zaman bile yetmez, çünkü neyin önemli olduğu ancak hepsi okununca belli olur.
