---
article_id: "article_78c42696-e072-43e7-8490-c871970576f2"
slug: "kampanya-bitti-yuk-dustu"
source_hash: sha256:0a9dfec1bf7e4500ced24dab1272b8a0ace3203be730f4e1e8d2d63b754a5b1d
approved_at: 2026-12-24
explains: ["faydalı iş hacmi", "büyütme çarpanı", "metastabil arıza"]
relies_on: []
---

Cevap alamayan istemciler yeniden deniyorsa kısa bir dalganın bıraktığı kuyruk kendi kendini besleyebilir; o zaman yük kapasitenin altına inse de servis kendine gelmez.

Saniyede 1.000 deneme işleyen bir sipariş servisine beş dakika boyunca 1.500 yeni istek geliyor, sonra sayı olağan 800'e iniyor. Sırası gelmeyenler sınırsız bir kuyrukta, geliş sırasıyla bekliyor. İstemci 1 saniyede cevap alamazsa denemeyi bırakıp yenisini gönderiyor, ilkinden sonra en çok üç kez; servis bunu bilmediği için bırakılan denemeyi de işliyor. Kampanyadan bir saat sonra saniyede kaç istek zamanında cevap alır? Her saniye 200'lük boş kapasite kaldığına göre 800 akla yakın görünüyor.

Hiçbiri alamaz. Kuyruk iki saniyede 1.000 denemeye çıkar, bu da yeni gelen için 1 saniyelik bekleyiş demektir. Ondan sonra hazır olan her cevabın istemcisi denemeyi bırakmıştır. İstek sıranın sonuna üç kez daha eklenir, o denemeler de geç kalır. Bir isteğin kapıya kaç iş olarak geldiğine büyütme çarpanı denir; burada 1'den 4'e çıkar. Kampanya bitince 800 × 4 = 3.200 deneme gelir, 1.000'i biter, kuyruk saniyede 2.200 uzar ve bir saat sonra 9,4 milyona varır. Servis bu sırada durmadan çalışır. İstemcisi hâlâ beklerken bitirilen işe faydalı iş hacmi denir, sıfır olan odur. Yeniden deneme olmasaydı birikim on iki buçuk dakikada erir, 800 diyen haklı çıkardı.

Aynı 800 isteğin 800 iş mi 3.200 iş mi olacağını kuyruğun boyu belirliyor. Kuyruk, servisin bir zaman aşımı boyunca bitirebildiği işten, burada 1.000 denemeden kısaysa istek bir kez gelir ve kuyruk kısalır; uzunsa dört kez gelir ve kuyruk daha da uzar. Kampanya kuyruğu bu sınırın öte yanına taşıdı. Üç saniyesi de buna yeterdi, kapasitenin bir süre düşmesi de aynı işi görürdü. Tetikleyen olay geçtiği hâlde başlattığı döngü yüzünden süren bu duruma metastabil arıza denir.

Önlem bu yüzden döngüye konur. Kuyruk 500 denemede kesilip fazlası bedelsiz geri çevrilirse bekleme yarım saniyeyi geçmez; servis kampanya boyunca saniyede 1.000 faydalı iş çıkarır, bitince 800'e döner. 2.000'de kesmek yetmez, çünkü bekleme 2 saniye olur. Kuyruk sınırı, kapasite ile zaman aşımının çarpımından küçük olmalı. Servis, kapasitesi 400'e düştüğünde de cevap versin istiyorsan 500 fazla gelir, sınırın 400'ün altına, örneğin 300'e inmesi gerekir. Geri çevirmek de ucuz olmalı. Bir ret bir işin onda dördüne mal oluyorsa 3.200 denemeyi yalnız geri çevirmek 1.280 işlik kapasite ister ve servis dönmez.

Yeniden denemeleri yeni isteklerin %10'uyla sınırlamak çarpanı 1,1'e indirir. Kampanya sırasında yine neredeyse kimse cevap alamaz ve 195.000 deneme birikir. Sonrasında gelen 880 deneme kapasitenin altında kaldığı için bu birikim saniyede 120 erir ve 27 dakikada biter. Olağan yük 950 olsaydı 1.045 deneme gelir, bu önlem tek başına yetmezdi. Kendi servisinde de önce dalga dışındaki yeni istek sayısını, bir isteğin bütün katmanlarda çıkabileceği en çok deneme sayısıyla çarparsın. Sonuç kapasitenin altındaysa birikimin kaç dakikada eriyeceğini hesaplarsın, üstündeyse kuyruğun nerede kesildiğine bakarsın.

Bu hesap, yükü yalnız yeniden denemelerin büyütmesine ve yeni isteklerin servisin hâline bakmadan gelmesine dayanıyor. Servisi, her biri aynı anda tek istek bekleten 900 ekran çağırsaydı kuyruğa en çok 900 deneme girerdi. Kapasite 1.000'de kaldıkça bekleme 1 saniyeyi bulmaz, yeniden deneme başlamaz ve kuyruğa sınır koymak gerekmezdi.
