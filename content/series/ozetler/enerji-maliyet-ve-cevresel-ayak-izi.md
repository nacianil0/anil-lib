---
article_id: "article_e00dee46-e208-4e02-b000-44af93c64f76"
slug: "enerji-maliyet-ve-cevresel-ayak-izi"
source_hash: sha256:280221e2f39d194e836d9afa9238173a8ff3129f6d6537c89f2581bd6a6097b3
approved_at: 2026-12-24
explains: ["vat-saat", "karbon yoğunluğu", "ölçüm sınırı"]
relies_on: ["model", "eğitim", "istem"]
---

Bir enerji ya da karbon sayısı, yapılan iş kadar hesabı yapanın seçtiği girdileri de taşır; bu yüzden aynı işi anlatan iki sayı, kimse çarpmada yanılmadan kat kat farklı çıkabilir.

GPT-3'ün eğitimine bak. Vat, elektriğin harcanma hızıdır; süreyle çarpılınca harcanan miktarı, yani vat-saati verir. Eğitimin tuttuğu işlem sayısını bir kartın saniyede yaptığı işleme bölersen kartların toplam çalışma süresi çıkar: yaklaşık 3,55 milyon saat. Süreyi kart başına çekilen 330 vatla, sonra soğutma gibi giderleri katmak için 1,10'la çarparsın ve yaklaşık 1,29 milyon kilovat-saat bulursun. Son çarpan şebekenin **karbon yoğunluğu**, yani bir kilovat-saat üretilirken salınan karbondioksit; 429 gramla sonuç 552 tondur.

Bu çarpanların her birini biri seçti. Kartlar çıkabilecekleri en yüksek hızın beşte birinde çalışmıştı; hesaba o hız konsaydı enerji de karbon da beş kat küçük görünürdü. Soğutma gibi giderler atlansa 502 ton çıkardı. 429 gram da eğitimin yapıldığı yerin değeri değil: yer bilinmediği için ABD ortalaması alındı. Aynı eğitim 57 gramlık bir şebekede yapılsa harcanan elektrik değişmez, karbon 73 tona inerdi. Enerji ile karbon bu yüzden ayrı okunur. Modeli verimli kılmanın kazancı her yere taşınır, temiz bir şebekeye gitmenin kazancı o şebekede kalır.

Tek istemde de durum aynıdır. Google, kendi asistanının ortanca, yani tipik metin istemi için iki yordamla 0,10 ve 0,24 vat-saat buldu. İlki yalnızca yapay zekâ çipinin çektiği elektriği sayıyor ve en verimli veri merkezlerine bakıyordu. İkincisi işlemciyi, belleği, yedekte bekleyen makineleri ve soğutma gibi giderleri ekliyor, bütün merkezlerin ortalamasını alıyordu. Bir sayıya önce iki şey sorulur: **ölçüm sınırının** içine neler alındı ve hangi makinelere bakıldı? Cevap yoksa iki şirketin sayısını yan yana koymak hangi modelin verimli olduğunu söylemez.

İki sayı aynı kalemleri sayıyor, benzer makinelere ve benzer istemlere bakıyor, ikisi de ortalama ya da ikisi de ortanca veriyor, gücü varsaymayıp ölçüyor ve karbonu aynı kurala göre hesaplıyorsa kuşku kalkar. Fark o zaman modelden, çipten ya da şebekeden gelir.

İstem başına enerjinin düşmesi de toplamın düştüğünü göstermez, çünkü toplam, bir işin enerjisi ile iş sayısının çarpımıdır. 2010'dan 2018'e dünyadaki veri merkezlerinin işi 6,5 katına çıktı, iş başına enerji altıda bire indi ve toplam neredeyse yerinde saydı. Sonra denge bozuldu: ABD'de veri merkezlerinin elektriği 2018'den 2023'e 2,3 katına çıktı. Donanım verimlileşmeyi sürdürüyordu, iş daha hızlı büyüdü.
