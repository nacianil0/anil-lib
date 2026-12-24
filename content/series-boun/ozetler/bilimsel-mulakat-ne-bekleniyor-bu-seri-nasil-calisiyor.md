---
article_id: article_ddc8070c-beee-43dd-b171-295a82e2266d
slug: bilimsel-mulakat-ne-bekleniyor-bu-seri-nasil-calisiyor
source_hash: sha256:6c9d590a0cf2691ebc37413dd7ee59dcc45d548ff79cfd90360a9568579631bd
approved_at: 2026-12-23
explains: ["ikili arama", "yazılı bilim sınavı"]
relies_on: []
---

Bir konuyu bildiğini, metni kapatıp cevabı boş kâğıda gerekçesiyle yazabildiğinde anlarsın. Okurken cevap önünde durur; onu sen kurmazsın, yalnız tanırsın ve bu tanıdıklık kolayca bilmek sanılır. Adımları bakmadan yazabilmen de yetmez, çünkü adımlar hangi koşulda işe yaradıklarını söylemez.

3, 7, 12, 18, 25, 31, 44 dizisinde 31'i aradığını düşün. **İkili arama (binary search)** her adımda kalanların ortasındaki sayıya bakar ve aradığının bulunamayacağı yarıyı atar. Önce 18'i görür; 31 daha büyük olduğu için soldaki üç sayıyı eler ve kalan üçünün ortasında 31'i bulur. Adımları anlatmak kolay; zor olan, 31'in soldakilerle birlikte elenmediğini nereden bildiğini yazmak. Dizi küçükten büyüğe sıralı, bu yüzden 18'in solunda ondan büyük bir sayı duramaz. 18 yine ortadayken öteki sayıları karıştırıp 31'i sola koyarsan aynı adımlar 31'i ilk bakışta eler ve arama, dizide duran bir sayı için "yok" der.

Bu örnek dört soruya cevap verdi: ikili arama nedir, küçük bir dizide nasıl çalışır, neden doğru, hangi koşulda bozulur. Beşincisi, neden başka bir yöntem yerine bunu seçtiğin. Sıralı bir milyon elemanda ikili arama en çok yirmi elemana bakar; baştan sona taramak bir milyon bakışa kadar çıkabilir. Dizi karışıksa ve yalnız bir kez arayacaksan tararsın, çünkü sıralamak için de bütün elemanlara en az bir kez bakman gerekir. Çalıştığın her yöntemi bu beş soruyla ayrı ayrı yokla; takıldığın soru, nereden başlayacağını söyler. Konu bir kavramsa son üçünün yerine tanımdaki koşulun neden gerektiğini, yakın bir kavramdan farkını ve tanımın hemen dışında kalan bir örneği sor.

Cevabın uzunluğunu sınavın biçimi belirler. Aralık 2026 itibarıyla Boğaziçi Bilgisayar Mühendisliği'nde yüksek lisansa başvurup ön değerlendirmeyi geçenler, üç saatlik bir **yazılı bilim sınavına (written scientific examination)** giriyor. On iki sorudan altısı çözülüyor. Bilgisayar ve programlamaya girişten gelen üç soru zorunlu; öteki üçünü lineer cebir, veri yapıları ve işletim sistemleri gibi konulardan gelen dokuz soru arasından adayın kendisi seçiyor. Seçmeye ve denetlemeye yarım saat ayırırsan soru başına yirmi beş dakika kalır. Bu süreye yukarıdaki beş sorunun kısa cevapları ve küçük bir problemin gerekçeli çözümü sığar; çalışırken bakmadan bitirmeye uğraştığın parça da bu boyda olmalı. Bölüm soruların biçimini yayımlamadı; hesabı, soruların açık uçlu ve yakın uzunlukta olduğunu varsayarak yaptım.

Hazırlanırken yazıyı bir kez okuyup kapatır, cevabı bellekten yazar, sonra metne dönüp eksiğini işaretlersin. Bir hafta sonra yazıdaki bir problemi, sayılarını değiştirip bakmadan yeniden çözersin. Gerekçeyi ezberlediğinden kuşkulanıyorsan koşulu değiştir: yukarıdaki sayıları büyükten küçüğe dizersen dizi yine sıralıdır, ama 31 sola geçer ve sağdakiler atılır; ezberlenen gerekçe yine soldakileri attırır. Bu düzen kendini sınamayı ve tekrarları zamana yaymayı birleştiriyor. On çalışma tekniğini karşılaştıran bir incelemede en yüksek yarar derecesini yalnız bu ikisi aldı; yeniden okumak düşük derecede kaldı.

Beş soru yalnız çalışma listendeki konuları yoklar, orada olmayanı göstermez. Listeni bu seriyle sınırlarsan eksik kalır: kırk bir yazıda lineer cebir de zorunlu üç sorunun geldiği programlamaya giriş de yok. Serinin tamamını bakmadan yazabilen biri bile altı sorunun en çok üçüne hazırlanmış olur. Sınavın biçimi yeniden değişirse cevabın boyunu da konu planını da baştan kurarsın; serinin adındaki "mülakat", 15 Aralık 2026'ya kadar yapılan yüz yüze görüşmelerden kaldı. Bakmadan üretmeye alışman yine işine yarar, çünkü yazılıda da görüşmede de cevabı o anda sen kurarsın.
