---
article_id: "article_b7dd6202-b513-4d55-9e96-33cb155445eb"
slug: "kuantizasyon-modeli-kucultme-sanati"
source_hash: sha256:fc1dff3a78c16545eadef7dd5331c05f4d5fdec3f002c402155beb6645adc947
approved_at: 2026-12-24
explains: ["kuantizasyon", "aykırı değer"]
relies_on: ["dil modeli", "model", "parametre", "katman", "token", "istem"]
---

Bir modelin sayılarını daha az bitle sakladığında ne kaybedeceğini, bit sayısı kadar, aynı ölçeği hangi sayıların paylaştığı belirler. **Kuantizasyon**, bir kümedeki sayıları ortak bir ızgaranın çizgilerine yuvarlamaktır. 4 bit, sıfırın iki yanında yedişer çizgi verir. Hiçbir sayı dışarıda kalmasın diye en uçtaki çizgi kümenin sıfıra en uzak sayısına konur. Böylece çizgilerin arasını o tek sayı belirler.

Bir modelin eğitimde ayarlanan sayılarından, yani ağırlıklarından sekizini al: 0,42; −0,17; 0,05; −0,63; 0,21; 0,08; −0,02; 0,31. Sıfıra en uzağı −0,63 olduğu için çizgiler 0,63 ÷ 7 = 0,09 aralıklıdır ve sayılar en çok 0,04 kayar. Şimdi yalnız −0,63'ü −6,3 yap. Aralık 0,9'a çıkar, öteki yedi sayının hepsi sıfıra yuvarlanır. Kümeyi iki dörtlüğe bölüp her birine kendi ölçeğini verirsen zarar −6,3'ün dörtlüsünde kalır; ötekinde hata 0,02'yi geçmez. Bedeli, bir yerine iki ölçek saklamaktır.

Büyük dil modellerinde böyle **aykırı değerler** en çok katmanlar arasında akan sayılarda, her token için taşınan listenin hep aynı birkaç sırasında çıkar. Kırpmak çare olmaz: sıfırlandıklarında modelin tahminleri ağır biçimde bozulur. Bu yüzden o sıralar 16 bitte bırakılır. Ağırlıklarda ise 4 bitte asıl sorun, her birindeki küçük hatadır. Korunması gereken, ağırlıkların birlikte ürettiği çıktıdır. Biri yukarı yuvarlandıysa, benzer girdilerle çarpılan komşusu, en yakın çizgisi yukarıda olsa bile aşağı yuvarlanabilir; toplam doğruya yaklaşır.

Kaç bite inmeli? 30 milyar parametreli bir modelin sınav başarısı 16 bitten 4 bite inince değişmedi. Kazanç, aynı yere artık dört kat parametreli bir modelin sığabilmesidir. 3 bite inmek ise yalnız üçte bir fazla parametre sığdırır ve basit yuvarlamayla modeli belirgin biçimde bozar. O yüzden 4 bitin üstündeysen önce biti düşür; hâlâ sığmıyorsa daha küçük bir modele geç. Bu sınır yönteme bağlıdır, daha iyi yuvarlama onu aşağı çeker.

Küçülen model her zaman daha hızlı cevap vermez. Model cevabı token token yazarken çip, ağırlıkların bellekten okunmasını bekler; ağırlık küçülünce bu bekleyiş kısalır. Çarpma sayısı ise azalmaz ve sayılar çarpılmadan önce yeniden açılır. Çip zaten hesapla meşgulse, örneğin uzun bir istemi işliyor ya da aynı anda çok sayıda kullanıcıya cevap üretiyorsa, yalnız ağırlığı küçültmek yer kazandırır, süre kazandırmaz.

Aynı sınav puanı da aynı model demek değildir. 70 milyar parametreli bir model 4 bite inince puanı yarım puandan az değişti, ama cevaplarının yüzde 4,3'ü doğrudan yanlışa ya da yanlıştan doğruya döndü. Model en çok kararsız kaldığı sorularda fikir değiştirdiği için bozulanlarla düzelenler birbirini büyük ölçüde örttü. Kayıp dile göre de değişir: çok dilli bir modelde 4 bit, bir okuma sınavında Türkçeden 8, İngilizceden 3 puan götürdü. Karar vermeden önce iki sürüme kendi işinden aynı soruları sor ve değişen cevapları oku.
