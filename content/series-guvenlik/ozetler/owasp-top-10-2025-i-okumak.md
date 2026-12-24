---
article_id: "article_af54bdf5-9a87-4253-89ca-d74188933c89"
slug: "owasp-top-10-2025-i-okumak"
source_hash: sha256:a49db7db41b920e68f8fb2431d41f4c600f69934d171f5addd6cd5cd2e94740b
approved_at: 2026-12-24
explains: ["owasp top 10", "asvs", "kanıt dosyası", "negatif test"]
relies_on: []
---

Bir güvenlik taramasının "0 bulgu" sonucu yalnız o taramada aranan zayıflıklar hakkında konuşur; ürünün güvenli olduğunu ya da bir listeye uyduğunu göstermez.

Birden çok şirkete hizmet veren bir faturalama ürünü düşün. Tarayıcının kartında "OWASP Top 10: 0 bulgu" yazıyor. Aynı sürümde A şirketinin kullanıcısı, istekteki fatura kimliğini değiştirip B şirketinin faturasını okuyabiliyor. Açık, listenin birinci kategorisine, bozuk erişim denetimine giriyor. Ama o kategori kırk ayrı zayıflığın ortak adı; tarama bütün listeden yalnız beş zayıflık aramış ve fatura açığı bunların arasında yok. Arasaydı da göremezdi, çünkü tek şirketin tek kullanıcısıyla gezdi ve iki şirketi ayıran kuralı bilmiyordu. Kartın sıfırı üç ayrı durumda da aynı görünür: zayıflık yoktur, aranmamıştır ya da aranmış ama bulunamamıştır.

Listenin kendisi de bu boşluğu dolduramaz. **OWASP Top 10**, web uygulamalarında en kritik sayılan riskleri tanıtan bir farkındalık belgesidir ve sayıları başka kurumların test ettiği uygulamalardan gelir. Tablolarındaki bir %100 bile uygulamaların hepsinde açık bulunduğunu değil, hepsinin o zayıflık için test edildiğini söyler. Sıra da saf bir ölçüm değildir. Yazılım tedarik zinciri veride onuncuydu, 225 yanıtlık anketin ardından listeye üçüncü girdi. Böyle bir liste neyi öğreneceğini ve nereden başlayacağını seçmene yarar. Ürünün neyi sağlaması gerektiğini "geçti" ya da "kaldı" denecek biçimde yazmadığı için, ona uyduğunu kanıtlayacak bir ölçü de vermez.

O ölçü OWASP'ın başka bir belgesindedir. **ASVS**, her biri doğrulanabilir yazılmış, sürümlü ve numaralı güvenlik gereksinimlerinin standardıdır. Sürüm notundaki "Top 10 uyumlu" sözünün yerini, sürümle birlikte duran bir kanıt dosyası alır: hedeflenen her gereksinim için doğrulandı mı, bu sürümde geçen hangi testle, hangi uçlarda; tarayıcı hangi zayıflıkları hangi kimlikle aradı. Doğrulanmayanlar da yazılır, yoksa dosya kartın sessizliğini tekrarlar.

Fatura kuralının testi iki şirketin iki hesabıyla yapılır. Önce herkes kendi faturasını okuyabilmeli; bu, adresin doğru olduğunu ve kayıtların bulunduğunu gösterir. Sonra A, B'nin faturasını ister ve reddedilmelidir. İzin verilmemesi gereken isteğin reddedildiğini sınayan bu tür teste negatif test denir. İlk adım atlanırsa yanlış yazılmış bir adres de "bulunamadı" döndürür ve test boşuna geçer. Test geçtiğinde bile yalnız faturayı okuyan uç hakkında konuşur; aynı açık fatura listesinde ya da dışa aktarma ucunda duruyor olabilir. Bu yüzden veri düzeyinde yetki isteyen gereksinim, kayıt döndüren ya da değiştiren bütün uçlar sınanana kadar "doğrulanmadı" kalır.

Kanıt dosyası da kimsenin aklına gelmemiş bir riski gösteremez. Ürününe özgü bir kötüye kullanım yolu hiçbir gereksinimde yazmıyorsa, bütün satırlar doğrulanmışken o yol açık kalabilir. Ekibi eğitmek ya da neyin ters gidebileceğini tartışmaya başlamak içinse Top 10 yerinde bir araçtır; orada ürün hakkında bir iddia kurulmaz.
