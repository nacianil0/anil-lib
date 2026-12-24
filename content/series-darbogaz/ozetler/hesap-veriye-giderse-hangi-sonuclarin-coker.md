---
article_id: "article_7a3177b1-fb80-448c-90db-cd30b8c337a2"
slug: "hesap-veriye-giderse-hangi-sonuclarin-coker"
source_hash: sha256:1dd6fc034ce490c79acb3ab24c970d67fc0b10daa8761e1e91a7ce173dc2f830
approved_at: 2026-12-24
explains: ["bellek içinde işlem", "değişen maliyet terimi", "yer değiştiren darboğaz"]
relies_on: []
---

Yeni bir donanımın ne kazandıracağını, süre hesabının hangi parçasını değiştirdiğini ve o parça küçülünce geriye neyin kaldığını bularak söylersin.

Bir satın alma notu düşün. Önerilen belleğin modüllerinde, yanlarındaki veriyi kendileri işleyebilen çipler var; buna bellek içinde işlem deniyor. Nota göre veritabanı taraması on kat hızlanacak. Bugün işlemci 100 GB'lık sipariş tablosunu saniyede 100 GB hızla okuyor ve tabloyu baştan sona okuyan her sorgu bir saniye sürüyor. Yeni bellekte bin çip birlikte saniyede 1.000 GB tarayacak, tarama bitince sonuç işlemciye saniyede 20 GB taşıyan bir yoldan gelecek. Satırların binde birini getiren sorgu ile %90'ını getiren sorgu ne kadar sürer?

İlki 0,105 saniyeye iner, ikincisi 4,6 saniyeye çıkar. Bugün elenecek satır da işlemciye kadar geldiği için sonucun boyu fark etmiyordu. Yeni bellekte elenen satır yola çıkmıyor, kalanlar ise eskisinden beş kat dar bir yoldan geçiyor. Tarama ikisinde de 0,1 saniye. Yol birinde 0,1 GB için 0,005, ötekinde 90 GB için 4,5 saniye tutuyor. Donanımın hesapta değiştirdiği satıra değişen maliyet terimi diyelim; burada o satır tarama ve notun "on kat"ı yalnız ona ait. İkinci sorguda darboğaz ortadan kalkmadı, taramadan yola geçti. Buna da yer değiştiren darboğaz deniyor. Bugün bütün tabloyu okuyan bir sorguda, bu hızlarla, taranan verinin %18'i yoldan geçince iki bellek eşitleniyor.

Küçük bir sonuç bunun altında kalmaya yetmez. Siparişleri ayrı bir tablodaki müşterilerle eşleştirip birkaç toplam döndüren sorgu bugün 110 GB okuyor, 1,1 saniye sürüyor. Çipler birbirinin verisini göremediği için rastgele dağıtılmış satırlar ancak işlemcide buluşur. Hepsi yollanırsa sorgu 5,61 saniyeye çıkar. O 110 GB 550 milyon satır eder; her satırın yalnız toplama yarayan 16 baytı yollanırsa 8,8 GB geçer ve taramasıyla birlikte süre 0,55'e iner. Her siparişi baştan müşterisinin çipine koyarsan yoldan yalnız toplamlar geçer, 0,11 saniye yeter.

Bu hesap, bugünkü sürenin yolda geçtiği taramalar için. Uygun bir indeks binde birlik sorguya 0,1 GB okutup onu 0,001 saniyede bitiriyorsa yeni bellek 105 kat geride kalır. Bu sorguda tabloyu her seferinde yeniden yüklemek de kazancı bitirir, çünkü yükleme tek başına 5 saniye. UPMEM'in gerçek belleğinde satırların %20'sini seçen 8 GB'lık iş, 16 çekirdekli bir işlemciye göre yalnız çiplerin süresiyle 4,5 kat hızlıydı, verinin gidişi ve dönüşü eklenince geride kaldı. Aynı donanım, işlemciye eşleştirme gibi daha ağır iş çıkaran dört veritabanı sorgusunda ise taşıma sayıldığı hâlde öne geçti. Süreyi satır başına yapılan iş dolduruyorsa yolun hızından kazanç çıkaramazsın, çiplerin o işi ne hızla yaptığını sorman gerekir.

Bugüne kadar yaptığın hesaplar okunan her baytın işlemciye giden yoldan geçtiğini varsayıyordu; çöken bu. Öteki kurallar yeni sayılarla geçerli kalıyor. Binde birlik sorgu 1,6 saniyelik bir raporun bir saniyesiyse rapor 0,6 + 0,105 saniyeye iner, 2,3 kat hızlanır; tarama sıfıra inse bile 2,7 katı geçemez. Çipler bir sorgu bitmeden ötekine başlamıyorsa o sorgudan saniyede en çok 9,5 tane biter, 12 tane gelirse sıra uzar.

Başka bir teklifte de önce değişen terimi ararsın. CXL bağlantısıyla eklenen bellek sunucuya daha çok veri sığdırır, ama daha geç yanıt verir. Belleğe zaten sığan bir tablonun taramasını hızlandırmaz.
