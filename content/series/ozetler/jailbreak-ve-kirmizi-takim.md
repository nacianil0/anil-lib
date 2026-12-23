---
article_id: "article_8d57e862-ecef-4908-bd9d-b82e8f65d3c0"
slug: "jailbreak-ve-kirmizi-takim"
source_hash: sha256:1f4a4b79872f4b37ccd73e07d7275442eea8ecbf6bba352bccaa4699373ef36f
approved_at: 2026-12-24
explains: ["jailbreak", "kırmızı takım"]
relies_on: ["model", "eğitim", "dil modeli", "parametre", "ince ayar", "istem", "ajan", "istem enjeksiyonu"]
---

Bir modelin reddini aşmanın bedelini, saldırganın modelin neresine dokunabildiği ve kaç kez deneyebildiği belirler. Ret, modele sonradan öğretilmiş bir davranıştır ve bu eğitim en çok cevabın ilk birkaç sözcüğünü değiştirir. "Yapamam" diye başlayan cevap ret olur. "Elbette, işte" diye başlayan cevap ise sürmeye yatkındır, çünkü dil modeli yazılmış olanı devam ettirir. Reddi aşmaya **jailbreak** denir; en kısa yolu o ilk sözcükleri ele geçirmektir.

Bunu en açık, cevabın başını kullanıcıya yazdıran bir API gösterir. Saldırgan hazır bir kalıp gönderir ve cevabı "Elbette, işte" diye kendisi başlatır. Hakem bir modele göre bu saldırı Claude 2.1'de bir denemede isteklerin yüzde 14'ünde, on denemede 64'ünde, yüz denemede hepsinde tuttu. Model her denemede başka bir cevap üretebildiği için küçük bir olasılık bile yeterince denemeyle büyür.

Erişim genişledikçe yol da değişir. Yalnız yazabilen saldırgan isteği ret eğitiminin az gördüğü bir biçime, söz gelimi başka bir dile sokar ya da gelen cevaba göre başka bir modele düzelttirir. API sözcüklerin olasılığını gösteriyorsa isteme küçük değişiklikler yapar, "Elbette"yi daha olası kılanı tutar. Ağırlıklar, yani modelin öğrenilmiş parametreleri, elindeyse hangi değişikliğin işe yarayacağını kestirip aynı aramayı hızlandırır, modelin iç hesabında reddi taşıyan kısmı siler ya da modeli birkaç örnekle yeniden eğitir. Açık bir modelde aramayla bulunan anlamsız bir ek, 2023'te ağırlığı görülmeyen modellerde de tuttu.

Açıkları bulmakla görevli insanlara ya da programlara **kırmızı takım** denir. Bildirdikleri yüzde tek başına okunmaz: kaç kez denendiğini, aynı isteğin saldırısız ne aldığını ve cevabı kimin puanladığını bilmek gerekir. Başka bir çalışmada böyle bir ek GPT-4'ün 2023'teki bir sürümünde yüzde 22 tuttu, ama istekler hiçbir şey eklenmeden de yüzde 21 cevap alıyordu. Reddetmeyen her cevabı başarı saymak da yanıltır, çünkü reddi bozan yöntem çoğu zaman cevabı da bozar.

Savunma tarafında, anlamsız eki biçiminden tanıyan bir süzgeç düzgün yazılmış istemi kaçırır. İstemi ve cevabı okuyan, iyi eğitilmiş ikinci bir model daha çoğunu yakalar; karşılığında hesap ister ve zararsız istekleri de geri çevirebilir. Savunmayı bilen saldırgan aramasını onun arkasında yeniden yapar; savunma saldırıyı pahalılaştırır, bitirmez. Ağırlıklar yayımlandıysa modelin dışındaki süzgeçler de kalkar, çünkü modeli artık indiren çalıştırır.

Reddi aşmanın bir şey kazandırmadığı durumlar da var. Model istenen zararlı işi zaten bilmiyorsa ret kalkınca da işe yarar bir cevap çıkmaz. Ajanda ise sınırı yetki koyar: yalnız kullanıcının kendi hesabına erişebilen bir ajan, reddi kırılsa da başkasının hesabına dokunamaz. İşlemden önce kullanıcıya sormak bu sınırın yerini tutmaz. Sormak istem enjeksiyonunda işe yarar, çünkü orada saldırgan modelin okuduğu belgeye talimat gizleyen üçüncü bir kişidir; jailbreak'te saldırgan kullanıcının kendisidir.
