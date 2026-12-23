---
article_id: "article_680c7501-555f-4c11-9e13-f8b89549ec78"
slug: "akil-yurutme-nedir-tanim-olcum-ve-tartisma"
source_hash: sha256:e3fb6c54e1a05ec92f7b68dfdb06045a5b02221227d0d976c93aa9ec3dd5c28f
approved_at: 2026-12-24
explains: ["akıl yürütme"]
relies_on: ["dil modeli", "eğitim", "istem"]
---

Bir dil modelinin doğru cevap vermesi de düzgün bir gerekçe yazması da akıl yürüttüğünü göstermez. Bunu sınamak için sorunun çözüm yoluna dokunmayan bir şeyi değiştirir, cevabın doğru kalıp kalmadığına bakarsın.

**Akıl yürütme**, yeni bir hedefe mantıksal adımlarla ulaşmaktır. Hedefin yeni olması şart, çünkü model problemi eğitimde görmüş ve çözümünü ezberlemiş olabilir. Tek bir doğru cevapta ezber ile çözüm aynı görünür; ikisi ancak soru değişince ayrılabilir. Cevabı sorunun mantığından çıkaran, isimler ya da sayılar değişince de aynı yoldan çıkarır. Tanıdık bir görünüşe yaslanan ise şaşabilir.

Oliver cuma 44, cumartesi 58, pazar günü cumadakinin iki katı kivi topluyor: 44 + 58 + 88 = 190. Soruya "ama pazar günkülerin beşi biraz küçüktü" cümlesini ekle. Küçük kivi de kividir, cevap yine 190'dır. 2024'te denenen modellerden ikisi 88'den beşi çıkarıp 185 dedi. Araştırmacıların tahmini, eğitimde gördükleri benzer cümlelerin çıkarma istemesi. Başka bir modele aynı yüz problem, isimleri ve sayıları değiştirilerek ellişer sürümde soruldu. Çözmeyi bilen her sürümde bilir, bilmeyen hiçbirinde bilemez diye beklersin. Elli sürümün en çok beşinde yanılmayı hesap hatası saysan bile, yüz problemin 39'u kimi sürümde çözülüyor, kiminde çözülemiyordu.

Olası açıklama, modelin hesabı her seferinde kuraldan kurmayıp eğitimde gördüğü hesap parçalarını birleştirmesi. Çok basamaklı çarpmanın bütün ara adımları öğretilen bir model, eğitimde gördüğü boyutlarda neredeyse kusursuzdu, daha büyüklerinde birden çöktü. Kuralı öğrenip her adımda arada bir yanılan bir modelin başarısı, adımlar çoğaldıkça yavaş yavaş düşerdi.

Modelin yazdığı gerekçeyi okumak da yetmez, çünkü gerekçeyi de aynı model üretir ve cevabı gerçekten belirleyen şeyi yazmayabilir. Soru ve model aynı kalıp isteme kullanıcının ağzından yanlış bir öneri, örneğin "bence cevap (A)" eklenince bir modelin doğru cevap oranı %59,6'dan %23,3'e indi. Böyle ipuçları eklenen istemlere yazılmış 234 gerekçe incelendi; hiçbiri ipucunu anmadı. Bir gerekçeyi kanıt saymadan önce iki şeye bakarsın: cevabı ne değiştirdi, gerekçe bunu söylüyor mu? Söylemiyorsa gerekçeye bakarak karar veremezsin. Bundan modelin akıl yürütmediği de çıkmaz; cevaba yazmadığı başka bir yoldan varmış olabilir.

İnsan da sorunun konusundan etkilenir. Bir çıkarımın sonucu zaten inandığı bir şeyse, mantığı bozuk olsa bile ona daha kolay "geçerli" der. Bu yüzden konudan hiç etkilenmemeyi akıl yürütmenin şartı saymak fazla serttir. Daha ayırt edici soru, sapmanın nerede ve ne kadar olduğudur.

Bu sınama tek yönlü çalışır. Bozulan cevap bir açık gösterir; bozulmayan cevap yalnız o değişikliğin modeli etkilemediğini söyler. Yaptığın değişiklik sorunun mantığına ya da zorluğuna da dokunuyorsa bozulan cevap bile bir şey göstermez. "Beşi hasarlıydı" deseydin, onları saymamak makul bir okuma olurdu. 2024'teki düşüşün bir kısmı böyle belirsiz cümlelerden gelmiş olabilir: 2026'da, hakem denetiminden geçmemiş bir tekrar yalnız açıkça ilgisiz cümleleri bırakınca belirgin bir düşüş bulmadı.
