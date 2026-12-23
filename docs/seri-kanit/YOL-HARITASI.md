# "Kanıt Yükü: Bir Teknoloji İddiasını Sınamak ve Seçmek" — Yol Haritası

> **Bu dosya yazıların cevaplarını içerir. Serinin okuruysan açma.** Cevap commit mesajına, PR'a ve sohbete
> yazılmaz.

Planın ve yazı başına tasarım kaydının sahibi bu dosyadır. Sitedeki yol haritasını
[roadmap.json](../../content/series-kanit/roadmap.json) gösterir; başlıklar ikisinde birebir aynı tutulur. Başlık ancak
iddiası doğrulanmıyorsa değişir, gerekçesi en alttaki değişiklik kaydına yazılır. Yayımlanmış yazının kimliği,
slug'ı, sırası ve başlığı değişmez.

Serinin sözleşmesi, Darboğaz serisinin beş yazılık pilotundan sonra yazılır. Yazım ve onay kuralları için:
[ortak standart](../seri-ortak/STANDART.md).

Plan: **30 yazı, 6 faz**; 30. yazı sınavdır.

## Serinin tanımı

Bir iddiayı neyin taşıdığını (ispat, varsayım, ölçüm, bahis) ayırıp alternatifler arasında başkasının denetleyebileceği bir karar yazmayı öğreten seri.

- **Tez:** Her iddianın yükünü bir şey taşır. Matematik taşıyorsa denemeye gerek yoktur, varsayım taşıyorsa çöküş planı, ölçüm taşıyorsa koşulu, bahis taşıyorsa geri dönüş yolu sorulur.
- **İşten bir örnek:** "Yirmi kat hızlı, bedava, herkes geçiyor" denen bir aracı, haftalarca denemeden dört soruyla elemek ya da kapsamı daraltılmış bir evetle kabul etmek.
- **30. yazıdan sonra okur şunu diyebilir:** Hiç duymadığım bir teknolojinin iddiasını, onu bir ispatın mı, bir varsayımın mı, bir ölçümün mü, yoksa bir bahsin mi taşıdığına göre ayırabilirim. En güçlü alternatifiyle karşılaştırıp "evet", "hayır" ya da "şu koşul gerçekleşirse" diyen, başkasının denetleyebileceği bir karar yazabilirim.
- **Vermediği:** Kriptografi uzmanı, istatistikçi ya da kuantum fizikçisi yetiştirmez. O alanların iddialarını mühendis olarak tartmayı öğretir.

## Fazlar

| Faz | Başlık | Yazılar | Faz sonunda okurun yapabildiği |
|---|---|---|---|
| 1 | İspatın Taşıdığı İddialar | 1-6 | Bir iddianın denemeden reddedilip reddedilemeyeceğini söyler, sınırın bilgiden mi, hesaplanabilirlikten mi, büyümeden mi geldiğini ayırırsın. |
| 2 | Varsayımın Taşıdığı İddialar | 7-13 | Bir garantinin hangi varsayıma yaslandığını bulur, varsayım çökünce neyin çökeceğini ve geçişin ne zaman başlaması gerektiğini hesaplarsın. |
| 3 | Ölçümün Taşıdığı İddialar | 14-20 | Bir sayının hangi koşulda ölçüldüğünü sorar, kendi kararına taşınıp taşınmayacağını söylersin. |
| 4 | Bahsin Taşıdığı İddialar | 21-27 | Belirsizlik altında gerekçeli bir seçim yazar, hangi varsayım değişince kararın döneceğini önceden söylersin. |
| 5 | Bütün Sorular Bir Arada | 28-29 | Bir iddiayı ucuz sorudan pahalı soruya doğru eler, bugünün imkânsızını türüne göre ayırırsın. |
| 6 | Sınav | 30 | İlk kez duyduğun bir teknoloji hakkında, ipucu olmadan denetlenebilir bir karar yazarsın. |

## Kayıtlar nasıl okunur

- **KY-01** gibi kodlar yalnız bu belgelerde kullanılır; okura yazı konu adıyla anılır.
- **Köprü:** bir önceki yazının son sorusu. Okur bu yazıya onunla gelir.
- **Açılış:** durum ve soru. Yazıda tahmin için gereken veriler genişletilir.
- **Cevap, Sezgi nerede yanılır, Karar ne zaman değişir:** tasarım notudur, yazı metni değildir. İçindeki iddia
  yazılmadan önce kaynağından doğrulanır.
- **Geri çağırır:** aynı serinin bu yazıda yeniden kullanılacak yazıları, sıra numarasıyla.
- **Kendin dene:** okurun yarım saatte yapabileceği deney ya da hesap.
- **Kaynak:** ✓ künyesi (yazar, başlık, yıl, yayın yeri) eşleşti; ○ aday, künyesi de doğrulanmadı. İki durumda da
  yazıya giren iddia kaynağın metninden okunur.
- Kayıtta sözü geçen durum tablosu: [Durum tablosu](#durum-tablosu).

## Faz 1. İspatın Taşıdığı İddialar

### KY-01. Her Dosyayı Küçülten Program: Denemeye Değer mi?

- **Açılış:** Satıcı diyor ki: "Hangi dosyayı verirseniz verin, kayıpsız en az yüzde 10 küçültürüz." Deneme kurmak bir gününü alacak. Deneyecek misin?
- **Cevap:** Hayır; iddia denemeden çürür. n bitlik 2ⁿ dosya vardır, daha kısa dosyaların sayısı bundan azdır; iki farklı dosya aynı çıktıya düşer ve biri geri açılamaz. "Hangi dosya olursa olsun" sözü yükü matematiğe verir ve matematik "hayır" der.
- **Sezgi nerede yanılır:** "Denemeden bilemeyiz"; "belki yeni bir yöntem bulmuşlardır".
- **Karar ne zaman değişir:** İddia "senin günlük kayıtlarını küçültürüz" ya da "kayıplı küçültürüz" olsaydı reddedilemezdi; ölçmek gerekirdi.
- **Kavramlar:** iddianın kapsamı (her, bazı); sayma kanıtı; kanıt yükünü ne taşıyor
- **Kendin dene:** Dört satıcı cümlesini ayırmak: denemeden reddedilir, ölçülür, anlamsız, kapsamı eksik.
- **Kaynak:** ✓ Shannon1948
  - ✓ **Shannon1948:** Shannon, C. (1948). A Mathematical Theory of Communication. BSTJ 27. doi:10.1002/j.1538-7305.1948.tb01338.x

### KY-02. Bir Dosya Ne Kadar Küçülebilir?

- **Köprü:** Senin dosyaların küçülüyor ama. Ne kadar küçüleceklerini denemeden söyleyebilir misin?
- **Açılış:** Aynı boyda üç dosyan var: uygulama günlüğü, şifreli yedek, JPEG arşivi. Sıkıştırınca hangisi ne kadar küçülür? Bir arşivi ikinci kez sıkıştırırsan?
- **Cevap:** Denemede üretilmiş 4 MB'lık günlük %18'ine indi, şifreliye benzeyen rastgele veri küçülmedi, arşivin arşivi büyüdü. Dosyadaki bilgi, sıradaki parçanın ne kadar tahmin edilemez olduğudur (entropi). İyi sıkıştırılmış veri rastgele görünür.
- **Sezgi nerede yanılır:** Boyutu bilgi sanmak; önce şifreleyip sonra sıkıştırmak.
- **Karar ne zaman değişir:** Alıcıda önceki sürüm varsa yalnız fark gider. Saldırgan içeriğe bir parça ekleyip boyu görebiliyorsa sıkıştırmak sır sızdırır; o zaman sıkıştırmamak doğru karardır.
- **Kavramlar:** entropi; fazlalık; kayıpsız sınır · **Geri çağırır:** 1
- **Kendin dene:** Kendi üç dosyasının oranını tahmin edip ölçmek; sonra sıkıştırma ile şifrelemenin sırasını değiştirmek.
- **Kaynak:** ✓ Shannon1948; ○ CoverThomas; ○ RFC7457
  - ✓ **Shannon1948:** Shannon, C. (1948). A Mathematical Theory of Communication. BSTJ 27. doi:10.1002/j.1538-7305.1948.tb01338.x
  - ○ **CoverThomas:** Cover, T., Thomas, J. Elements of Information Theory.
  - ○ **RFC7457:** RFC 7457. Summarizing Known Attacks on TLS and DTLS (sıkıştırma saldırıları).

### KY-03. Üç Kopya mı, On Artı Dört Parça mı Daha Güvenli?

- **Köprü:** Fazlalığı attın; sonra tek bit bozuldu ve arşiv açılmadı. Demek fazlalık boşuna değilmiş. Ne kadarı gerekli?
- **Açılış:** Veriyi kaybetmemek için iki öneri var: üç kopya tutmak ya da on parçaya bölüp dört ek parça üretmek. Hangisi daha çok disk kaybına dayanır, hangisi daha çok yer tutar?
- **Cevap:** On artı dört, 1,4 kat yerle dört kayba dayanır; üç kopya 3 kat yerle iki kayba. Kod, her parçaya bütünün bilgisini dağıtır; herhangi on parça yeter. Gürültülü kanalda da keskin bir sınır vardır: altında hata istendiği kadar küçültülür, üstünde hiçbir kod yetmez.
- **Sezgi nerede yanılır:** Güvenliği kopya sayısıyla ölçmek.
- **Karar ne zaman değişir:** Tek parça kaybolunca onarmak on parçayı okutur; küçük ve sık okunan veride kopya kazanır. Bütün parçalar aynı raftaysa hesap ikisi için de çöker.
- **Kavramlar:** hata düzelten kod; kanal sığası; onarım bedeli · **Geri çağırır:** 2
- **Kendin dene:** Birkaç bitlik eşlik kodunu elle kurup bir biti bozmak ve geri getirmek.
- **Kaynak:** ✓ Hamming1950; ✓ ReedSolomon1960; ✓ Shannon1948; ✓ Muralidhar2014
  - ✓ **Hamming1950:** Hamming, R. (1950). Error Detecting and Error Correcting Codes. BSTJ 29. doi:10.1002/j.1538-7305.1950.tb00463.x
  - ✓ **ReedSolomon1960:** Reed, I., Solomon, G. (1960). Polynomial Codes Over Certain Finite Fields. J. SIAM 8. doi:10.1137/0108018
  - ✓ **Shannon1948:** Shannon, C. (1948). A Mathematical Theory of Communication. BSTJ 27. doi:10.1002/j.1538-7305.1948.tb01338.x
  - ✓ **Muralidhar2014:** Muralidhar, S. ve ark. (2014). f4: Facebook's Warm BLOB Storage System. OSDI. (10+4 kodunun üretimdeki örneği; sayı metinden okunacak.)

### KY-04. Bütün Hataları Bulan Araç Yapılabilir mi?

- **Köprü:** İki sınır da bilgiyle ilgiliydi. Zamanı ve belleği sınırsız bir programın yapamayacağı iş var mı?
- **Açılış:** Satıcı, her programdaki bütün hataları yanlış alarm vermeden bulan bir araç gösteriyor. Bugünkü yapamıyorsa daha akıllı bir yapay zekâ yapabilir mi?
- **Cevap:** Hayır. Programların davranışına ilişkin önemsiz olmayan hiçbir soru, bütün programlar için karar verilebilir değildir (durma problemi, Rice teoremi). Araç üçünden birini bırakır: bazı hataları kaçırır, bazen boşuna alarm verir ya da bazı programlarda bitmez. Zekâ bu seçimi kaldırmaz.
- **Sezgi nerede yanılır:** Sınırı bugünkü araçların zayıflığı sanmak.
- **Karar ne zaman değişir:** Dilin gücü kısılırsa soru karar verilebilir olur: tipler, düzenli ifadeler, sonlu modeller. Tasarımda gücü azaltmak denetlenebilirlik kazandırır. Programın durumu ve girdisi sınırlıysa hepsi taranabilir; engel ilkeden zamana döner.
- **Kavramlar:** karar verilemezlik; kaçırma ile yanlış alarm; gücü kısıtlanmış dil · **Geri çağırır:** 1
- **Kendin dene:** Kullandığı bir çözümleme aracının üçünden hangisini bıraktığını belgesinden bulmak.
- **Kaynak:** ✓ Turing1937; ✓ Rice1953
  - ✓ **Turing1937:** Turing, A. (1937). On Computable Numbers, with an Application to the Entscheidungsproblem. Proc. LMS 2, 230-265.
  - ✓ **Rice1953:** Rice, H. G. (1953). Classes of Recursively Enumerable Sets and Their Decision Problems. Trans. AMS 74, 358-366.

### KY-05. Bin Kat Hızlı Bilgisayar Nöbet Çizelgesini Kaç Kişi Büyütür?

- **Köprü:** Karar verilebilir bir soru bir gün mutlaka cevaplanır. Sabaha yetişir mi?
- **Açılış:** Bütün seçenekleri deneyerek bir gecede 40 kişilik nöbet çizelgesi çıkarabiliyorsun; her yeni kişi seçenekleri ikiye katlıyor. Bin kat hızlı makineyle bir gecede kaç kişilik çizelge çıkarırsın?
- **Cevap:** Yaklaşık 50. Üstel büyüme donanımı yutar: bin kat hız yalnız on kişi ekler. Böyle problemlerin bir bölümü ortak bir zorluk taşır: çözümü denetlemek kolaydır, bulmak için bilinen her genel yol üsteldir (NP-tamlık). Daha iyi bir yolun olmadığı kanıtlanmış değildir.
- **Sezgi nerede yanılır:** "Donanım yetişir"; "bulutta makine açarız".
- **Karar ne zaman değişir:** Kişi sayısı küçük ve sabitse denemek yeter. Kuralın küçük bir değişikliği problemi kolay sınıfa geçirebilir; problemi tanımak, algoritma aramaktan önce gelir.
- **Kavramlar:** üstel büyüme; denetlemek ile bulmak; zorluğu tanımak · **Geri çağırır:** 4
- **Kendin dene:** Üç iş problemini "kolay sınıfa benziyor" ve "zor sınıfa benziyor" diye ayırıp gerekçesini yazmak.
- **Kaynak:** ○ Cook1971; ○ Karp1972; ✓ Johnson2012
  - ○ **Cook1971:** Cook, S. (1971). The Complexity of Theorem-Proving Procedures. STOC.
  - ○ **Karp1972:** Karp, R. (1972). Reducibility Among Combinatorial Problems.
  - ✓ **Johnson2012:** Johnson, D. (2012). A Brief History of NP-Completeness, 1954-2012. Documenta Mathematica, 359-376.

### KY-06. Zor Denen Problem Her Sabah Çözülüyor: Teori mi Yanlış?

- **Köprü:** Teori "zor" dedi. Öyleyse her sabah çözülüp yola çıkan o rotalar ne?
- **Açılış:** Kargo şirketi her sabah binlerce duraklı rota çiziyor; oysa en iyi rotayı bulmak bilinen zor problemlerden biri. 85.900 duraklı bir örneğin en iyi rotası bulunup en iyi olduğu kanıtlanmış olabilir mi?
- **Cevap:** Evet; 2009'da yayımlandı. Zorluk en kötü durum hakkındadır; gerçek örneklerin yapısı seçeneklerin çoğunu elemeye izin verir. Pratik yol, iyi bir çözüm ile "bundan en çok şu kadar iyisi olabilir" diyen bir alt sınırdır.
- **Sezgi nerede yanılır:** "Zorsa vazgeç" ve tersi, "çözücü çözdü, demek kolay".
- **Karar ne zaman değişir:** Örneği bir rakip seçiyorsa en kötü durum gerçektir; şifreleme buna yaslanır. Süre garantisi şartsa kesin çözücüye değil yaklaşık yönteme gidilir.
- **Kavramlar:** en kötü durum ile senin durumun; alt sınır ve açık; yaklaşık çözüm · **Geri çağırır:** 5
- **Kendin dene:** Yirmi duraklı bir rotada açgözlü çözümü basit bir alt sınırla karşılaştırmak.
- **Kaynak:** ✓ Applegate2009; ○ Cheeseman1991
  - ✓ **Applegate2009:** Applegate, D. ve ark. (2009). Certification of an optimal TSP tour through 85,900 cities. Operations Research Letters 37(1), 11-15. doi:10.1016/j.orl.2008.09.006
  - ○ **Cheeseman1991:** Cheeseman, P. ve ark. (1991). Where the Really Hard Problems Are. IJCAI.

## Faz 2. Varsayımın Taşıdığı İddialar

### KY-07. Bir Milyar Kişi Birkaç Kilobaytla Sayılabilir mi?

- **Köprü:** Kesin en iyiden vazgeçip "yeterince iyi"ye razı oldun. Kesinlikten vazgeçmek başka neyi ucuzlatır?
- **Açılış:** Bir milyar farklı ziyaretçiyi saymak istiyorsun. Kesin saymak için ne kadar bellek gerekir? Yüzde 2 hataya razı olsan?
- **Cevap:** Kimlikleri tutarak yaklaşık 8 GB; yüzde 2 dolayında hatayla 1,5 KB (HyperLogLog). Denemede 200 milyon farklı değer bu boyda bir yapıyla beş koşuda %0,8 ile %2,7 arası hatayla sayıldı. Yapı, rastgele özetlerde ne kadar uzun sıfır dizisi görüldüğüne bakar; hata sınırı kanıtlıdır.
- **Sezgi nerede yanılır:** "Yaklaşık, özensiz demektir."
- **Karar ne zaman değişir:** Faturada kesin sayı gerekir. Küme küçükse kesin saymak zaten ucuzdur. İki kümenin kesişimi isteniyorsa hata büyür.
- **Kavramlar:** olasılıksal yapı; hata ile bellek takası; tek yönlü hata (Bloom süzgeci) · **Geri çağırır:** 6
- **Kendin dene:** Kısa bir sayaç yazıp hatayı yazmaç sayısına karşı çizmek.
- **Kaynak:** ✓ Flajolet2007; ✓ Bloom1970
  - ✓ **Flajolet2007:** Flajolet, P. ve ark. (2007). HyperLogLog: The Analysis of a Near-Optimal Cardinality Estimation Algorithm. AofA.
  - ✓ **Bloom1970:** Bloom, B. (1970). Space/Time Trade-offs in Hash Coding with Allowable Errors. CACM 13(7). doi:10.1145/362686.362692

### KY-08. Girdiyi Kötü Niyetli Biri Seçerse Garanti Kalır mı?

- **Köprü:** O hata sınırı, özetlerin rastgele dağıldığını varsayıyordu. Birisi girdileri bilerek seçerse?
- **Açılış:** Sözlükte arama ortalama sabit süre alıyor. Dışarıdan gelen bir istekte 100 bin anahtar var ve hepsi aynı kutuya düşecek biçimde seçilmiş. Ne olur?
- **Cevap:** Ortalama çöker, iş kareyle büyür. Python sözlüğünde 8.000 çakışan anahtar 288 ms, olağan 8.000 anahtar 0,2 ms sürdü; anahtar iki katına çıkınca süre dört katına çıktı. Çare, rastgeleliği girdiden beklemeyip gizli bir tohumla kendin katmaktır. Aynı saldırı yaklaşık sayacı da bozar.
- **Sezgi nerede yanılır:** "Ortalama durum, gerçek durumdur."
- **Karar ne zaman değişir:** Girdi yalnız kendi sisteminden geliyorsa basit özet yeter ve daha hızlıdır. En kötü durum sınırlı kalmak zorundaysa sıralı bir yapı (dengeli ağaç) seçilir; her aramada biraz daha çok iş yapar.
- **Kavramlar:** ortalama ile rakipli durum; gizli tohum; rastgeleliği sahiplenmek · **Geri çağırır:** 6, 7
- **Kendin dene:** Kendi dilinde çakışan anahtar üretmeyi denemek; .NET'in dize özetini neden her süreçte değiştirdiğini açıklamak.
- **Kaynak:** ✓ CrosbyWallach2003; ✓ SipHash2012; ✓ PatersonRaynal2022
  - ✓ **CrosbyWallach2003:** Crosby, S., Wallach, D. (2003). Denial of Service via Algorithmic Complexity Attacks. USENIX Security.
  - ✓ **SipHash2012:** Aumasson, J.-P., Bernstein, D. J. (2012). SipHash: A Fast Short-Input PRF. INDOCRYPT. doi:10.1007/978-3-642-34931-7_28
  - ✓ **PatersonRaynal2022:** Paterson, K., Raynal, M. (2022). HyperLogLog: Exponentially Bad in Adversarial Settings. IEEE EuroS&P. doi:10.1109/EuroSP53844.2022.00018

### KY-09. "Kırılamaz" Diyorlar: Bu Sözü Ne Taşıyor?

- **Köprü:** Gizli bir sayı işi kurtardı, çünkü bilmeyen için tahmin etmek çok zor. "Çok zor" ne kadar zor?
- **Açılış:** 56 bitlik anahtarların hepsini bir günde deneyen makine, 128 bitlik anahtarların hepsini ne kadar sürede dener? Daha kısa bir yol olmadığını kim söylüyor?
- **Cevap:** 2⁷² gün, yaklaşık 1,3 × 10¹⁹ yıl. Her bit işi ikiye katlar. Ama bu yalnız tek tek denemenin süresidir; kestirme bir yol olmadığı kanıtlanmış değildir, uzun süre aranıp bulunamamış bir varsayımdır.
- **Sezgi nerede yanılır:** "Matematikle kanıtlandı"; "algoritma gizliyse daha güvenli".
- **Karar ne zaman değişir:** Varsayım çökünce uzunluk kurtarmaz (SHA-1 çakışması). Uygulama süresiyle ya da hatasıyla sır sızdırıyorsa matematik devrede değildir. Kanıtlı gizlilik de vardır, ama mesaj kadar uzun ve tek kullanımlık anahtar ister.
- **Kavramlar:** tek yönlü işlev; varsayım olarak zorluk; gizliliğin anahtarda durması · **Geri çağırır:** 5, 8
- **Kendin dene:** Anahtar uzunluğuna karşı deneme süresi tablosu; tek bir bitin neyi değiştirdiğini görmek.
- **Kaynak:** ✓ Shannon1949; ✓ Kocher1996; ✓ Stevens2017
  - ✓ **Shannon1949:** Shannon, C. (1949). Communication Theory of Secrecy Systems. BSTJ 28.
  - ✓ **Kocher1996:** Kocher, P. (1996). Timing Attacks on Implementations of Diffie-Hellman, RSA, DSS, and Other Systems. CRYPTO. doi:10.1007/3-540-68697-5_9
  - ✓ **Stevens2017:** Stevens, M. ve ark. (2017). The First Collision for Full SHA-1. CRYPTO. doi:10.1007/978-3-319-63688-7_19

### KY-10. Herkesin Dinlediği Odada Sır Paylaşılabilir mi?

- **Köprü:** Anahtar iki tarafta da olmalı. Oraya nasıl gidiyor?
- **Açılış:** Hiç tanışmadığın bir siteyle, herkesin dinlediği bir hatta konuşuyorsun; söylediğin her şey duyuluyor. Yalnız ikinizin bildiği bir sayıda anlaşabilir misiniz?
- **Cevap:** Evet. Her taraf gizli bir sayıyı, kolay yapılan ama zor geri alınan bir işlemle karıştırır; karışımlar açıkça gider, ortak sır hiç gitmez (Diffie-Hellman). Kiminle anlaştığın ayrı bir sorudur; onu sertifika cevaplar.
- **Sezgi nerede yanılır:** "Dinlenen hatta sır kurulamaz"; "kilit simgesi, sitenin güvenilir olduğunu gösterir".
- **Karar ne zaman değişir:** Dinleyen araya girip mesajları değiştirebiliyorsa bu yöntem tek başına çöker, kimlik gerekir. Taraflar önceden tanışıyorsa paylaşılmış anahtar daha basittir.
- **Kavramlar:** anahtar anlaşması; gizlilik ile kimlik; araya giren saldırgan · **Geri çağırır:** 9
- **Kendin dene:** Küçük sayılarla anlaşmayı elle yapmak, sonra araya giren kişiyi oynamak.
- **Kaynak:** ✓ DiffieHellman1976; ✓ RSA1978
  - ✓ **DiffieHellman1976:** Diffie, W., Hellman, M. (1976). New Directions in Cryptography. IEEE TIT 22. doi:10.1109/TIT.1976.1055638
  - ✓ **RSA1978:** Rivest, R., Shamir, A., Adleman, L. (1978). A Method for Obtaining Digital Signatures and Public-Key Cryptosystems. CACM 21. doi:10.1145/359340.359342

### KY-11. Göstermeden Kanıtlamak, Görmeden Hesaplamak Mümkün mü?

- **Köprü:** Sırrı göndermeden anlaşabildin. Göstermeden kanıtlayabilir misin?
- **Açılış:** On sekizinden büyük olduğunu, doğum tarihini vermeden kanıtlayabilir misin? Bulut, içeriğini hiç görmediği maaş listesini toplayabilir mi?
- **Cevap:** İkisi de mümkün. Sıfır bilgi ispatında hile her turda yarı olasılıkla yakalanır; yirmi turda gözden kaçma olasılığı milyonda bire iner. Homomorfik şifrelemede işlem şifreli veri üzerinde yapılır. Satın aldığın şey güven ihtiyacının azalması, ödediğin şey hesap.
- **Sezgi nerede yanılır:** "Bu imkânsız" ve tersi, "öyleyse her gizlilik derdini çözer".
- **Karar ne zaman değişir:** İki tarafın da kabul ettiği bir aracı (kimlik sağlayıcı, sözleşme, güvenli donanım) varsa o çok daha ucuzdur. Hesap yükü düştükçe eşik kayar; yük, tarihiyle yazılır.
- **Kavramlar:** sıfır bilgi ispatı; homomorfik şifreleme; güveni hesapla değiştirmek · **Geri çağırır:** 9, 10
- **Kendin dene:** İki renkli top oyunuyla ispatı oynamak; gözden kaçma olasılığını tur sayısına karşı yazmak.
- **Kaynak:** ✓ GMR1985; ✓ Gentry2009; ✓ Yao1986
  - ✓ **GMR1985:** Goldwasser, S., Micali, S., Rackoff, C. (1985). The Knowledge Complexity of Interactive Proof-Systems. STOC. doi:10.1145/22145.22178
  - ✓ **Gentry2009:** Gentry, C. (2009). Fully Homomorphic Encryption Using Ideal Lattices. STOC. doi:10.1145/1536414.1536440
  - ✓ **Yao1986:** Yao, A. (1986). How to Generate and Exchange Secrets. FOCS. doi:10.1109/SFCS.1986.25

### KY-12. Kuantum Bilgisayar Bütün Olasılıkları Aynı Anda mı Dener?

- **Köprü:** Bu yapıların çoğu bir problemin zor kalmasına yaslanıyor. Yeni bir makine türü bunu değiştirir mi?
- **Açılış:** Gazete "kuantum bilgisayar bütün olasılıkları aynı anda dener" yazıyor. Öyleyse 2⁴⁰ seçenekli nöbet çizelgesini kaç adımda çözer?
- **Cevap:** Yapısı bilinmeyen aramada yaklaşık 800 bin adımda (2²⁰ mertebesi), bir adımda değil. Ölçüm tek sonuç verir. Hız, yanlış cevapların birbirini söndürmesinden gelir ve bunun için problemde kullanılacak bir yapı gerekir. Çarpanlara ayırmada o yapı vardır ve kazanç, bilinen klasik yöntemlere göre çok büyüktür.
- **Sezgi nerede yanılır:** Hızı paralel deneme sanmak; her zor problemin çözüldüğünü düşünmek.
- **Karar ne zaman değişir:** Kazanç yalnız karekökse hata düzeltme yükü onu yutabilir. Yapı varsa (dönem bulma, kuantum sistemlerin benzetimi) karar tersine döner. Kuantum bilgisayarın NP-tam problemleri verimli çözemeyeceği kanıtlanmış değildir, yaygın kanıdır.
- **Kavramlar:** genlik ve girişim; yapılı ve yapısız problem; kanıtlanmış ile sanılan · **Geri çağırır:** 5, 6, 9
- **Kendin dene:** Dört seçenekli aramayı genlik tablosuyla elle yürütmek.
- **Kaynak:** ✓ Shor1994; ✓ Grover1996; ○ BBBV1997; ✓ Aaronson2005
  - ✓ **Shor1994:** Shor, P. (1994). Algorithms for Quantum Computation: Discrete Logarithms and Factoring. FOCS. doi:10.1109/SFCS.1994.365700
  - ✓ **Grover1996:** Grover, L. (1996). A Fast Quantum Mechanical Algorithm for Database Search. STOC. doi:10.1145/237814.237866
  - ○ **BBBV1997:** Bennett, C. ve ark. (1997). Strengths and Weaknesses of Quantum Computing. SIAM J. Computing.
  - ✓ **Aaronson2005:** Aaronson, S. (2005). NP-complete Problems and Physical Reality. ACM SIGACT News 36, 30-52.

### KY-13. Ortada Olmayan Makine İçin Bugün Bir Şey Değiştirmeli misin?

- **Köprü:** Kâğıt üstünde RSA'yı kırıyor; o makine ortada yok. Gelene kadar beklesen olmaz mı?
- **Açılış:** Bugünkü şifrelemeyi kıracak kuantum bilgisayar henüz yok. Sözleşmelerin 10 yıl gizli kalmalı, şifrelemeyi değiştirmek 5 yıl sürüyor. Makine 12 yıl sonra gelirse geç mi kalmış olursun? İmzalar için de aynı telaş gerekir mi?
- **Cevap:** Gizlilik için üç yıl geç kalırsın: 10 + 5 > 12. Bugün kaydedilen trafik o gün çözülür. İmzada hesap farklıdır: imzanın doğrulandığı anda geçerli olması yeter, kaydedip sonra çözmek ona işlemez.
- **Sezgi nerede yanılır:** "Makine gelince geçeriz."
- **Karar ne zaman değişir:** Verinin ömrü kısaysa (tek kullanımlık kod) beklenebilir. Yıllarca sahada kalacak cihazın güncelleme imzası ve uzun ömürlü imzalı belge istisnadır, erken geçer. Makinenin tarihi öngörüdür (durum tablosuna bak).
- **Kavramlar:** kaydet, sonra çöz; hata düzeltme bedeli; süre eşitsizliği · **Geri çağırır:** 9, 12
- **Kendin dene:** Kendi üç veri türü için gizlilik ömrünü ve geçiş süresini yazıp hangisinin bugünden başlaması gerektiğini bulmak.
- **Kaynak:** ✓ FIPS203; ✓ NISTIR8547; ✓ Mosca; ✓ Gidney2025; ✓ Webster2026
  - ✓ **FIPS203:** NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA), 13 Ağustos 2024.
  - ✓ **NISTIR8547:** NIST IR 8547 (kesin, 27 Ekim 2026). Transition to Post-Quantum Cryptography Standards. csrc.nist.gov/pubs/ir/8547/final
  - ✓ **Mosca:** Mosca, M. Cybersecurity in an Era with Quantum Computers: Will We Be Ready? ePrint 2015; IEEE Security & Privacy 16(5), 2018. doi:10.1109/MSP.2018.3761723
  - ✓ **Gidney2025:** Gidney, C. (2025). How to factor 2048 bit RSA integers with less than a million noisy qubits. arXiv:2505.15917 (ön baskı). Önceki tahmin: Gidney, C., Ekerå, M. (2021), 20 milyon kübit, Quantum 5, 433.
  - ✓ **Webster2026:** Webster, P. ve ark. (2026). The Pinnacle Architecture: Reducing the cost of breaking RSA-2048 to 100 000 physical qubits using quantum LDPC codes. arXiv:2602.11457 (ön baskı).

## Faz 3. Ölçümün Taşıdığı İddialar

### KY-14. İki Veritabanı da Ötekinden Hızlı: Biri Yalan mı Söylüyor?

- **Köprü:** "Makine ne zaman gelir?" sorusunda satıcı, makale ve gazete üç ayrı şey söylüyor. Bir sayıya ne zaman inanmalı? Ölçülebilen bir iddiayla başlayalım.
- **Açılış:** A firması B'den on kat, B firması A'dan beş kat hızlı olduğunu yayımladı. İkisi de doğru söylüyor olabilir mi?
- **Cevap:** Evet. Hız bir ürünün değil; ürünün, iş yükünün, ayarın ve veri boyunun ortak özelliğidir. Her firma kendi güçlü olduğu işi seçip ötekini varsayılan ayarla koşmuş olabilir. "On kat" bir orandır ve paydası saklanabilir.
- **Sezgi nerede yanılır:** Birinin yalan söylediğini düşünmek ya da iki sayının ortasını almak.
- **Karar ne zaman değişir:** Betik açık, rakibin ayarını kendi uzmanı yapmış ve iş yükü seninkine benziyorsa sonuç taşınabilir. İki aday da ihtiyacının on katını karşılıyorsa hız artık ölçüt değildir.
- **Kavramlar:** taban çizgisi; temsil eden iş yükü; seçilmiş sonuç · **Geri çağırır:** 1
- **Kendin dene:** Bir satıcı grafiğinde söylenmeyen beş koşulu bulmak; sonra iki aracı, sıralama ters dönene dek iş yükünü değiştirerek denemek.
- **Kaynak:** ✓ Bailey1991; ○ Raasveldt2018; ○ FlemingWallace1986
  - ✓ **Bailey1991:** Bailey, D. (1991). Twelve Ways to Fool the Masses When Giving Performance Results on Parallel Computers.
  - ○ **Raasveldt2018:** Raasveldt, M. ve ark. (2018). Fair Benchmarking Considered Difficult. DBTest.
  - ○ **FlemingWallace1986:** Fleming, P., Wallace, J. (1986). How Not to Lie with Statistics: The Correct Way to Summarize Benchmark Results. CACM.

### KY-15. %10'dan %10,6'ya Çıktı: Gerçek mi, Şans mı?

- **Köprü:** Başkasının ölçümünü bıraktın, kendi iş yükünle ölçtün. Küçük bir fark çıktı; ona güvenebilir misin?
- **Açılış:** Her ekranı 1.000 kişi gördü; eskisinde 100, yenisinde 106 kişi satın aldı. Bu fark gerçek mi, şans mı? Emin olmak için ekran başına kaç kişi gerekirdi?
- **Cevap:** Bu veride şanstan ayırt edilemez: farkın güven aralığı eksi 2,1 ile artı 3,3 puan arası. %10'dan %10,6'ya bir farkı güvenilir biçimde yakalamak ekran başına yaklaşık 40 bin kişi ister. Dalgalanma kişi sayısının kareköküyle küçülür; yarı büyüklükte etki dört kat örneklem ister.
- **Sezgi nerede yanılır:** "Arttı, demek iyi"; her gün bakıp anlamlı çıktığı gün durmak.
- **Karar ne zaman değişir:** Karar ucuza geri alınabiliyorsa güçlü kanıt beklemek gereksizdir. Etki büyükse az kişi yeter.
- **Kavramlar:** örneklem büyüklüğü; güven aralığı; erken bakma · **Geri çağırır:** 14
- **Kendin dene:** Aralarında hiç fark olmayan iki ekranı 1.000 kez benzetip, her gün bakmanın kaç sahte zafer ürettiğini saymak.
- **Kaynak:** ✓ Kohavi2020; ✓ Johari2017
  - ✓ **Kohavi2020:** Kohavi, R., Tang, D., Xu, Y. (2020). Trustworthy Online Controlled Experiments. Cambridge. doi:10.1017/9781108653985
  - ✓ **Johari2017:** Johari, R. ve ark. (2017). Peeking at A/B Tests. KDD. doi:10.1145/3097983.3097992

### KY-16. Aracı Kullanan Ekip Daha Hızlı: Araç mı Hızlandırıyor?

- **Köprü:** İstatistik temiz olsa bile bir soru kalır: farkı yaratan, sandığın şey mi?
- **Açılış:** Yapay zekâ aracı kullanan ekipler işleri daha erken bitiriyor. Araç mı hızlandırıyor, hızlı ekipler mi aracı seçiyor? 2025'te 16 deneyimli geliştiricinin 246 işi kurayla "araçla" ve "araçsız" diye ayrıldı. Sonuç sence ne çıktı?
- **Cevap:** Araçla işler %19 daha uzun sürdü; aynı kişiler önce %24 hızlanacaklarını, sonra %20 hızlandıklarını söylemişti. Kura, aracı kimin seçtiği sorusunu ortadan kaldırır; kişinin kendi beyanı kaldırmaz.
- **Sezgi nerede yanılır:** Birlikte görülmeyi neden sanmak; hissedilen hıza güvenmek.
- **Karar ne zaman değişir:** Sonuç o koşula aittir. Aynı kurum Şubat 2026'da, daha yeni araçlarla hızlanmaya işaret eden ama güven aralığı sıfırı içeren ve kendisinin de güvenilmez dediği bir güncelleme yayımladı. Kanıtın kapsamı ve tarihi vardır. Kararı geri almak ucuzsa kurayı beklemeden denenir.
- **Kavramlar:** karıştırıcı etken; kurayla atama; sonucun taşınabildiği koşul · **Geri çağırır:** 15
- **Kendin dene:** Kendi ekibi için iki haftalık küçük bir kura deneyi tasarlamak.
- **Kaynak:** ✓ Becker2025; ✓ METR2026; ○ Bickel1975
  - ✓ **Becker2025:** Becker, J. ve ark. (2025). Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity. arXiv:2507.09089
  - ✓ **METR2026:** METR (24 Şubat 2026). We are Changing our Developer Productivity Experiment Design. metr.org/blog/2026-02-24-uplift-update/ (Yeni katılanlarda süre değişimi -%4, aralık -%15 ile +%9; kurum veriyi güvenilmez sayıyor.)
  - ○ **Bickel1975:** Bickel, P. ve ark. (1975). Sex Bias in Graduate Admissions: Data from Berkeley. Science.

### KY-17. Listenin Birincisi Sende Ortalama Çıktı: Ölçüt Neyi Ölçtü?

- **Köprü:** Kendi deneyini kuramıyorsan herkesin kullandığı ölçüte bakarsın. Herkesin baktığı bir ölçüt neyi ölçer?
- **Açılış:** Listenin birincisini seçtin; sende ortalama çıktı. Üstelik liste yayımlandıktan bir yıl sonra ilk on ürünün puanları birbirine yaklaştı. Ürünler mi iyileşti, ölçüt mü bozuldu?
- **Cevap:** Yalnız puandan ayırt edemezsin; sorun da budur. Ölçü hedefe dönüşünce puanı yükseltmenin en ucuz yolu aranır ve o yol amaçtan ayrılabilir (Goodhart yasası). Bağ en çok listenin tepesinde zayıflar.
- **Sezgi nerede yanılır:** Sıralamayı yetenek sıralaması sanmak; puan farkını yarar farkı saymak.
- **Karar ne zaman değişir:** Puana ödül bağlı değilse, sorular yenileniyorsa ya da birbirini denetleyen iki ölçü varsa sıralama bilgi taşır.
- **Kavramlar:** vekil ölçü; ölçüt aşınması; denetim örneklemi · **Geri çağırır:** 14
- **Kendin dene:** Kendi ekibinin bir hedef sayısını en ucuza nasıl şişireceğini yazmak, sonra onu yakalayan ikinci ölçüyü bulmak.
- **Kaynak:** ✓ Strathern1997; ✓ Manheim2018
  - ✓ **Strathern1997:** Strathern, M. (1997). "Improving Ratings": Audit in the British University System. European Review 5.
  - ✓ **Manheim2018:** Manheim, D., Garrabrant, S. (2018). Categorizing Variants of Goodhart's Law. arXiv:1803.04585 (ön baskı).

### KY-18. %99 Doğru Alarm Çaldı: Ne Kadar İnanmalısın?

- **Köprü:** Listeyi bıraktın, aracı kendi verinle ölçtün. Sayı çok iyi, alarmlar neden boş?
- **Açılış:** Araç dolandırıcılığın %99'unu yakalıyor, temiz işlemlerin %99'unda susuyor. Dolandırıcılık on binde bir. Alarm çaldı. İşlemin gerçekten dolandırıcılık olma olasılığı kaç?
- **Cevap:** Yaklaşık %1. Bir milyon işlemde 99 gerçek, 9.999 boş alarm çıkar. Nadir olayda küçük hata oranı, büyük temiz kümeyle çarpılır (taban oranı).
- **Sezgi nerede yanılır:** "%99 doğruysa alarmların %99'u doğrudur."
- **Karar ne zaman değişir:** Olay onda birse aynı araçta alarmların %92'si doğrudur. İkinci, bağımsız bir denetim taban oranını yükseltir. Kaçırmanın bedeli boş alarmdan bin kat büyükse %1 bile iyi olabilir.
- **Kavramlar:** taban oranı; kesinlik ve yakalama; hataların eşit olmayan bedeli · **Geri çağırır:** 15
- **Kendin dene:** Kendi uyarı sisteminin taban oranını bulup beklenen boş alarmı hesaplamak.
- **Kaynak:** ✓ Axelsson1999
  - ✓ **Axelsson1999:** Axelsson, S. (1999). The Base-Rate Fallacy and Its Implications for the Difficulty of Intrusion Detection. ACM CCS. doi:10.1145/319709.319710

### KY-19. Geçen Yıl Doğruydu: Öğrenen Sistem Neye Söz Verir?

- **Köprü:** Eşiği bedele göre ayarladın, çalıştı. Bir yıl sonra neden çalışmıyor?
- **Açılış:** Dolandırıcılık modelin geçen yıl iyiydi. Bu yıl aynı model, aynı kod, yarı başarı. Sistemde hiçbir şey değişmediyse ne değişti? Aynı işi elle yazılmış bir kuralla yapsaydın aynı şey olur muydu?
- **Cevap:** Dünya değişti. Öğrenen sistem "gelecek, eğitim verisine benzer" varsayımına yaslanır; varsayımsız öğrenme yoktur. Kuralın sözü belirtime, modelin sözü dağılıma aittir. Arama sorgularından grip tahmini de ilk yıllardaki başarısını kısmen bu yüzden sürdüremedi.
- **Sezgi nerede yanılır:** Modeli bir kez doğrulanınca biten bir iş sanmak.
- **Karar ne zaman değişir:** Kural yazılabiliyor ve yavaş değişiyorsa kural seçilir. Örüntü yazılamıyor, veri bol ve geri bildirim hızlıysa öğrenme kazanır; izleme bütçesiyle birlikte.
- **Kavramlar:** dağılım varsayımı; kayma; kural ile öğrenme arasında seçim · **Geri çağırır:** 8, 18
- **Kendin dene:** Bir iş kararını kural, model ve ikisinin birleşimi olarak yazıp hangi sözün neye dayandığını işaretlemek.
- **Kaynak:** ✓ Lazer2014; ✓ Valiant1984; ✓ WolpertMacready1997; ✓ Sculley2015
  - ✓ **Lazer2014:** Lazer, D. ve ark. (2014). The Parable of Google Flu: Traps in Big Data Analysis. Science 343. doi:10.1126/science.1248506
  - ✓ **Valiant1984:** Valiant, L. (1984). A Theory of the Learnable. CACM 27. doi:10.1145/1968.1972
  - ✓ **WolpertMacready1997:** Wolpert, D., Macready, W. (1997). No Free Lunch Theorems for Optimization. IEEE TEC 1. doi:10.1109/4235.585893
  - ✓ **Sculley2015:** Sculley, D. ve ark. (2015). Hidden Technical Debt in Machine Learning Systems. NeurIPS.

### KY-20. Her Adım %95 Doğru: On Adımlı İş Ne Kadar Doğru?

- **Köprü:** Modeli izlemeye aldın, tek adımda yine %95 tutuyor. Ona uzun bir iş verirsen ne kadarı ayakta kalır?
- **Açılış:** Her adımı %95 doğru yapan bir ajana on adımlı bir iş verdin. Sonuçların kaçta kaçı bozuk çıkar? İki seçeneğin var: adım başarısını %97'ye çıkaran daha iyi model ya da hataların %80'ini yakalayıp adımı bir kez yineleten denetim. Hangisi daha çok kazandırır?
- **Cevap:** %40'ı bozuk çıkar. Daha iyi model bütünü %60'tan %74'e, denetim %89'a çıkarır. Yakalanan hata geri alınabilir, yakalanmayan çarpılır. Güvenilmez parçalardan güvenilir bütün kurmanın yolu, parçayı kusursuz yapmak değil hatayı görünür yapmaktır.
- **Sezgi nerede yanılır:** "Daha iyi model alalım"; adımların başarısını toplamak ya da ortalamak.
- **Karar ne zaman değişir:** Hatalar bağımsız değilse (aynı yanlış anlama her denemede yinelenir) yinelemek işe yaramaz. Geri alınamayan adımda denetim, adımdan önce durmalıdır.
- **Kavramlar:** biriken hata; denetim ve yineleme; bağımsızlık varsayımı · **Geri çağırır:** 3, 19
- **Kendin dene:** Kendi ajan akışında hangi adımın denetlenebilir, hangisinin geri alınamaz olduğunu işaretlemek.
- **Kaynak:** ✓ vonNeumann1956
  - ✓ **vonNeumann1956:** von Neumann, J. (1956). Probabilistic Logics and the Synthesis of Reliable Organisms from Unreliable Components. Automata Studies. doi:10.1515/9781400882618-003

## Faz 4. Bahsin Taşıdığı İddialar

### KY-21. Bedava Olan Beş Yılda Kaça Mal Olur?

- **Köprü:** İddia mümkün, varsayımı makul, kanıtı sağlam; üstelik bedava. Almamak için neden var mı?
- **Açılış:** Açık kaynak bir bileşen bedava; rakibi yılda 200 bin lira lisans istiyor. Ücretsiz olanı işletmek, yükseltmek ve yamalamak ayda üç mühendis günü alıyor. Beş yılda hangisi ucuz?
- **Cevap:** Beş yılda 180 mühendis günü, bir milyon lira lisansa karşı. Mühendis gününün toplam maliyeti 5.556 liranın üstündeyse "bedava" olan pahalıdır (ücretlinin kendi işletme yükü de hesaba katılır). Yazılımın bedeli alımda değil, sahip olunan yıllarda ödenir.
- **Sezgi nerede yanılır:** Bedeli satın alma fiyatı sanmak; "bir haftada yazarız" derken yıllarca sürecek sahipliği unutmak.
- **Karar ne zaman değişir:** Bileşen seni farklı kılan işin kendisiyse sahip olmak yatırımdır. Ölçek büyüyünce kira, sahiplikten pahalıya gelebilir. Kod üretimi ucuzladıkça yazma payı düşer, sahiplik payı kalır (öngörü).
- **Kavramlar:** toplam sahip olma maliyeti; fırsat maliyeti; ayrılma maliyeti · **Geri çağırır:** 14
- **Kendin dene:** Kullandığı bir kütüphanenin son iki yıldaki gerçek bakım zamanını değişiklik geçmişinden çıkarmak.
- **Kaynak:** ○ Lehman1980; ○ McKinley2015
  - ○ **Lehman1980:** Lehman, M. (1980). Programs, Life Cycles, and Laws of Software Evolution. Proc. IEEE.
  - ○ **McKinley2015:** McKinley, D. (2015). Choose Boring Technology. (Deneme.)

### KY-22. Daha İyi Olan mı, Daha Çok Kullanılan mı?

- **Köprü:** Hesap başa baş çıktı. Kararı şimdi ne verecek?
- **Açılış:** Adaylardan biri teknik olarak daha iyi; ötekini on kat çok kişi kullanıyor. Hangisini seçersin? Beş yıl sonra hangisinin ayakta olmasını beklersin?
- **Cevap:** Çok kullanılan, kullanıldıkça iyileşir: eklenti, belge, işe alım, hata düzeltmesi, yapay zekâ araçlarının eğitim verisi. Erken ve küçük bir fark kendini büyütebilir; sonuç teknik üstünlükten değil birikimden doğar.
- **Sezgi nerede yanılır:** "En iyi teknoloji kazanır" ve tersi, "popülerse en iyisidir".
- **Karar ne zaman değişir:** Verin ve arayüzün standart biçimdeyse geçiş ucuzdur; o zaman iyi olanı seç. İhtiyacını yalnız küçük olan karşılıyorsa topluluk büyüklüğü ikinci sıraya düşer.
- **Kavramlar:** ağ etkisi; geçiş maliyeti; yol bağımlılığı · **Geri çağırır:** 21
- **Kendin dene:** Bir bağımlılığı bugün bıraksa kaç gün süreceğini yazmak; bu sayıyı düşüren tek adımı bulmak.
- **Kaynak:** ○ Arthur1989; ○ David1985; ○ LiebowitzMargolis1990
  - ○ **Arthur1989:** Arthur, W. B. (1989). Competing Technologies, Increasing Returns, and Lock-In by Historical Events. Economic Journal.
  - ○ **David1985:** David, P. (1985). Clio and the Economics of QWERTY. American Economic Review.
  - ○ **LiebowitzMargolis1990:** Liebowitz, S., Margolis, S. (1990). The Fable of the Keys. J. Law and Economics. (Karşı görüş.)

### KY-23. Araya Koyduğun Katman Neyi Korudu?

- **Köprü:** Bağımlı kalmaktan korktun ve araya bir katman koydun. O gün gelirse katman işe yarayacak mı?
- **Açılış:** Değiştirebilmek için veritabanının önüne bir soyutlama katmanı yazdın. Beş yılda veritabanını hiç değiştirmedin. Değiştirseydin katman neyi garanti ederdi: söz dizimini mi, davranışı mı?
- **Cevap:** Yalnız söz dizimini. Yalıtım, sıralama, boş değer ve hız davranışı katmanın altından sızar. Katman bir seçenektir ve primi vardır: kullanamadığın özellikler, fazladan kod, öğrenme. Bazı garantiler de yalnız iki uçta verilebilir; ara katman onları üstlenemez.
- **Sezgi nerede yanılır:** Arayüz aynıysa parçanın değiştirilebilir olduğunu sanmak.
- **Karar ne zaman değişir:** Bugün iki gerçek uygulama varsa (farklı müşteri, test ortamı) katman karşılığını verir. Tek uygulama varken, değişim olasılığı ile kurtaracağı işin çarpımı primden büyük olmalıdır.
- **Kavramlar:** sızan soyutlama; uçtan uca ilkesi; seçenek primi · **Geri çağırır:** 22
- **Kendin dene:** Kendi veri erişim katmanından sızan üç davranışı bulup örneklemek.
- **Kaynak:** ✓ Saltzer1984; ✓ Lampson1983; ○ Spolsky2002
  - ✓ **Saltzer1984:** Saltzer, J., Reed, D., Clark, D. (1984). End-to-End Arguments in System Design. ACM TOCS 2(4). doi:10.1145/357401.357402
  - ✓ **Lampson1983:** Lampson, B. (1983). Hints for Computer System Design. SOSP. doi:10.1145/800217.806614
  - ○ **Spolsky2002:** Spolsky, J. (2002). The Law of Leaky Abstractions. (Deneme.)

### KY-24. Beklemek Ne Zaman Karardır, Ne Zaman Kaçış?

- **Köprü:** Katman bir seçenekti, primini ödedin. Karar vermeden beklemek de bir seçenek mi?
- **Açılış:** Yeni platforma geçersen yarı olasılıkla 100 kazanıyor, yarı olasılıkla 80 kaybediyorsun; geri dönüş yok. İki haftalık deneme 5'e mal oluyor ve sonucu gösteriyor. Şimdi geçmek mi, denemek mi?
- **Cevap:** Denemek. Şimdi geçmenin beklenen değeri 10; deneyip yalnız iyi çıkarsa geçmenin 45. Bilgi, kararı değiştirebildiği için değerlidir. Geri dönülmezlik ve belirsizlik büyüdükçe beklemenin değeri artar.
- **Sezgi nerede yanılır:** Beklemeyi kararsızlık, hızlı kararı cesaret saymak.
- **Karar ne zaman değişir:** Karar ucuza geri alınabiliyorsa beklemeden ver. Deneme ne gösterirse göstersin aynı kararı verecektiysen deneme israftır. Beklerken kaçan kazanç da hesaba girer.
- **Kavramlar:** seçenek değeri; bilginin değeri; geri dönülebilirlik · **Geri çağırır:** 15, 23
- **Kendin dene:** Bekleyen bir kararı için "hangi bilgi beni döndürür" cümlesini yazmak; yazamıyorsa bugün karar vermek.
- **Kaynak:** ○ DixitPindyck1994; ○ Howard1966
  - ○ **DixitPindyck1994:** Dixit, A., Pindyck, R. (1994). Investment under Uncertainty. Princeton.
  - ○ **Howard1966:** Howard, R. (1966). Information Value Theory. IEEE Trans. SSC.

### KY-25. Yükselen Eğri Nerede Durur?

- **Köprü:** Beklersen teknoloji olgunlaşır mı, söner mi? Eğriye bakarak söylenebilir mi?
- **Açılış:** İki eğrinin ilk dört ölçümü neredeyse aynı: 1; 2; 4; 8 ve 1; 2; 3,9; 7,5. Aynı hızla yedi ölçüm daha alınca aralarında kaç kat fark olur?
- **Cevap:** 11 kat: biri 1.024, öteki 91. İlki üstel, ikincisi 100'de doyuyor. Başlangıç verisi ikisini ayırt etmez; ayıran, büyümeyi sınırlayan kaynağın ne olduğudur. Maliyetin birikimli üretimle düşmesi sık görülen bir düzenliliktir, doğa yasası değildir.
- **Sezgi nerede yanılır:** Eğriyi cetvelle uzatmak; adında "yasa" geçen gözlemi yasa sanmak.
- **Karar ne zaman değişir:** Sınır uzaksa eğri sürebilir; sınır yakınsa ya da talep doyduysa kırılır. Sınırı göremiyorsan eğri uzatılmaz, senaryo yazılır.
- **Kavramlar:** öğrenme eğrisi; doyma; bağlayıcı sınır · **Geri çağırır:** 24
- **Kendin dene:** Bir teknolojinin son on yıllık verisine iki eğriyi oturtup verinin hangisini neden seçemediğini göstermek.
- **Kaynak:** ✓ Moore1965; ○ Nagy2013; ○ Wright1936
  - ✓ **Moore1965:** Moore, G. (1965). Cramming More Components onto Integrated Circuits. Yeniden basım: Proc. IEEE 86 (1998). doi:10.1109/JPROC.1998.658762
  - ○ **Nagy2013:** Nagy, B. ve ark. (2013). Statistical Basis for Predicting Technological Progress. PLoS ONE.
  - ○ **Wright1936:** Wright, T. P. (1936). Factors Affecting the Cost of Airplanes. J. Aeronautical Sciences.

### KY-26. Eskisinden Pahalı ve Küçük: Bunu İlk Kim Alır?

- **Köprü:** Eğri umut veriyor ama ürün bugün eskisinden kötü. Böyle bir şeyi ilk kim satın alır?
- **Açılış:** Yeni bir depolama türü eskisinden on kat pahalı, beş kat küçük. Bunu kim, neden alır? Oyuncak mı, haberci mi?
- **Cevap:** Eskisinin ölçmediği bir özelliğe ihtiyacı olan alır: darbeye dayanıklılık, boyut, sessizlik, enerji. Soru "daha iyi mi" değil, "hangi ölçüde yarışıyor ve neyi ucuzlatıyor" sorusudur. Ucuzlayan şeyin tamamlayıcısı kıymetlenir: kod ucuzlarsa belirtim ve denetim.
- **Sezgi nerede yanılır:** Yeniyi eskinin ölçüsüyle elemek; tersi, her oyuncağı devrim sanmak.
- **Karar ne zaman değişir:** Yeni ölçüyü önemseyen yeterince alıcı yoksa oyuncak kalır. Yerleşik teknoloji de durmaz; yenisi onun bugününü değil, varacağı yeri yakalamak zorundadır.
- **Kavramlar:** yarışın ölçüsü; tamamlayıcı; yerleşik teknolojinin ilerlemesi · **Geri çağırır:** 25
- **Kendin dene:** Bugün "oyuncak" denen üç teknolojinin iyi olduğu ölçüyü ve o ölçüyü önemseyen alıcıyı yazmak.
- **Kaynak:** ○ Christensen1997; ○ KingBaatartogtokh2015; ○ Jevons1865
  - ○ **Christensen1997:** Christensen, C. (1997). The Innovator's Dilemma.
  - ○ **KingBaatartogtokh2015:** King, A., Baatartogtokh, B. (2015). How Useful Is the Theory of Disruptive Innovation? MIT Sloan Management Review. (Eleştiri.)
  - ○ **Jevons1865:** Jevons, W. S. (1865). The Coal Question.

### KY-27. Kötü Sonuç, Kötü Karar mı?

- **Köprü:** İki aday kaldı ve toplantıda herkes sevdiğini savunuyor. Doğru seçtiğini altı ay sonra nasıl anlayacaksın?
- **Açılış:** İki araçtan birini seçtiniz; altı ay sonra işler ters gitti. Karar kötü müydü? O gün kendini kandırmadan cevap verebilmek için bugün ne yazmış olman gerekir?
- **Cevap:** Sonuca bakarak bilemezsin; sonuç, karar ile şansın birleşimidir. Bugün yazılması gereken: seçenekler, varsayımlar, olasılıklar, kararı döndürecek tek varsayım ve yeniden bakma tetiği. O varsayımı bulmanın yolu, her birini değiştirip sıralamanın dönüp dönmediğine bakmaktır.
- **Sezgi nerede yanılır:** Sonuca bakıp kararı yargılamak; gerekçeyi sonradan yazmak.
- **Karar ne zaman değişir:** Ucuz ve geri alınabilir kararda kayıt yükü gereksizdir. Karar başkalarını bağlıyorsa ya da geri dönüşü pahalıysa kayıt şarttır.
- **Kavramlar:** karar ile sonucun ayrımı; duyarlılık; yeniden bakma tetiği · **Geri çağırır:** 18, 24
- **Kendin dene:** Geçmiş bir kararını bu kalıpla yazmak; o gün bilineni sonradan öğrenilenden ayırmak.
- **Kaynak:** ○ BaronHershey1988; ○ Nygard2011; ○ Klein2007
  - ○ **BaronHershey1988:** Baron, J., Hershey, J. (1988). Outcome Bias in Decision Evaluation. J. Personality and Social Psychology.
  - ○ **Nygard2011:** Nygard, M. (2011). Documenting Architecture Decisions. (Deneme.)
  - ○ **Klein2007:** Klein, G. (2007). Performing a Project Premortem. Harvard Business Review.

## Faz 5. Bütün Sorular Bir Arada

### KY-28. Bir Gram DNA'ya Petabaytlar Sığıyor: Arşivini Taşır mısın?

- **Köprü:** Bütün parçalar elinde. Önüne gerçek bir iddia gelirse hangi sorudan başlarsın?
- **Açılış:** DNA'da veri saklamak: bir grama yüzlerce petabayt. Haftalarca uğraşmadan elemek ya da kabul etmek için ilk hangi soruyu sorarsın?
- **Cevap:** En ucuz ve en çok eleyenden başlanır: sınır, varsayım, kanıt, bedel, zaman. Yoğunluk ve hata düzeltme sınavı geçer; yazma bedeli ve saatler süren okuma geçemez. Sonuç "hayır" değil, kapsamı daralmış bir "evet": bir kez yazılan, yüzyıl saklanan, neredeyse hiç okunmayan veri. Yeniden bakma tetiği, yazma bedelidir (durum tablosuna bak).
- **Sezgi nerede yanılır:** En etkileyici sayıya bakıp karar vermek; en pahalı denemeyle başlamak.
- **Karar ne zaman değişir:** Okuma sıklığı, saklama süresi ve yazma bedeli için birer eşik yazılır; eşik geçilince karar döner.
- **Kavramlar:** eleme sırası; kapsamı daraltılmış evet; yeniden bakma tetiği · **Geri çağırır:** 2, 3, 21, 25
- **Kendin dene:** Aynı beş soruyu kendi gündemindeki bir araca on dakikada sormak.
- **Kaynak:** ✓ SNIA2025; ✓ Blocks2026; ✓ DNAEcon2026; ○ Erlich2017
  - ✓ **SNIA2025:** SNIA (30 Haziran 2025). DNA Data Storage Technology Review v1.0. (Yazma hızı günde yaklaşık 100 MB.)
  - ✓ **Blocks2026:** Blocks and Files (16 Ocak 2026). DNA Data Storage: When the physics work but the economics don't. (Sektör değerlendirmesi: MB başına maliyet SSD'nin milyon katından fazla, okuma saatler ile günler arası.)
  - ✓ **DNAEcon2026:** An Economic Analysis of DNA-based Data Storage Systems. arXiv:2608.26342 (ön baskı).
  - ○ **Erlich2017:** Erlich, Y., Zielinski, D. (2017). DNA Fountain Enables a Robust and Efficient Storage Architecture. Science.

### KY-29. Bugünün İmkânsızı: Fizik mi, Henüz Bulunmamış Mühendislik mi?

- **Köprü:** Bir iddiayı daraltarak kabul ettin. "Olmaz" dediklerinden hangisine bir gün yeniden bakman gerekir?
- **Açılış:** Şu dört "olmaz"dan hangisi elli yıl sonra da doğru kalır? Bütün programların bütün hatalarını bulan araç; ışıktan hızlı ağ; RSA-2048'i bir günde kırmak; bir toplama işlemini bugünkünün binde biri enerjiyle yapmak.
- **Cevap:** İlk ikisi kalır: biri mantığa, öteki bilinen fiziğe dayanır. Üçüncüsü varsayıma dayanır ve çökebilir. Dördüncüsü mühendisliktir: bugünkü toplama, bit silmenin bilinen alt sınırından (Landauer) kabaca bir milyon kat ve daha fazla enerji harcar; güncel süreç için sayı üretimde hesaplanır. "Olmaz"ın türünü bilmek, ne zaman yeniden bakacağını söyler.
- **Sezgi nerede yanılır:** Bütün "olmaz"ları aynı kefeye koymak.
- **Karar ne zaman değişir:** P = NP olduğu yapıcı ve pratik bir yolla kanıtlanırsa varsayımın taşıdığı iddialar çöker, ispatın taşıdıkları kalır. Fizikteki sınır ancak bilinen fizik değişirse oynar.
- **Kavramlar:** mantıksal, fiziksel, varsayımsal ve ekonomik sınır · **Geri çağırır:** 1, 4, 9, 25, 28
- **Kendin dene:** Kendi işindeki beş "olmaz"ı dört türe ayırıp her birine yeniden bakma tetiği yazmak.
- **Kaynak:** ✓ Landauer1961; ✓ Aaronson2005; ○ Berut2012
  - ✓ **Landauer1961:** Landauer, R. (1961). Irreversibility and Heat Generation in the Computing Process. IBM J. R&D 5. doi:10.1147/rd.53.0183
  - ✓ **Aaronson2005:** Aaronson, S. (2005). NP-complete Problems and Physical Reality. ACM SIGACT News 36, 30-52.
  - ○ **Berut2012:** Bérut, A. ve ark. (2012). Experimental Verification of Landauer's Principle. Nature.

## Faz 6. Sınav

### KY-30. Sınav: Hiç Duymadığın Bir Teknoloji Hakkında Karar

**Sınav problemi, yazı yayımlanana kadar hiçbir kayda yazılmaz.** Burada yalnız şartname durur.

- **Köprü:** Karar föyün hazır. Adını ilk kez duyduğun bir şeye uygulayabilir misin?
- **Okurdan istenen:** İddianın kapsamı, yükünü taşıyan şey, en güçlü alternatif, karar, kararı döndüren varsayım, yeniden bakma tetiği.

Şartname:

- Problem, seriye yeni bilgi eklemez; yalnız önceki 29 yazının araçlarıyla çözülür.
- Problemde geçen teknoloji ya da senaryo, serinin önceki yazılarında ve bu belgede adıyla geçmez. Bunu metin aramasıyla denetle.
- Problem ya gerçek ve belgelenmiş ama az bilinen bir sistemdir ya da açıkça kurgusaldır. Kurgusalsa sayıları kendi içinde tutarlıdır ve hesapla denetlenir.
- Dosyada çözüm için yeterli veri, en az bir gereksiz ve en az bir yanıltıcı bilgi bulunur.
- Akış: dosya, görevler, "Burada dur ve yaz" çizgisi, çözüm yolu, kabul edilebilir en az iki cevap, puan cetveli, hangi yanlışın hangi konuya geri götürdüğü (konu adıyla).
- Problem; yol haritasında, HANDOFF'ta, kısa tanıtımda, öğretici özette, sohbette ve commit mesajında açıklanmaz. Kayıtlara "sınav problemi seçildi, şartnameye uygun" yazılır.

## Denemeler

Ortam (23 Aralık 2026): iki sanal çekirdekli bulut makinesi (Intel Xeon, 2,3 GHz), Linux; gcc 13.3, OpenJDK 21, SQLite 3.55, PostgreSQL 16.16, Python 3. Bu sayılar açılış iddialarının yönünü doğrular. Yazıya girecek ölçümü kendi ortamında yeniden yap; aynı çıkması beklenmez.

| Yazı | Deneme | Sonuç |
|---|---|---|
| KY-02 | zlib, 4 MB üretilmiş günlük | Günlük %18'e indi, rastgele veri %100,03, arşivin arşivi 231 bayt büyüdü |
| KY-07 | 2.048 yazmaçlı sayaç, 200 milyon farklı değer, 5 koşu | Hata: +2,62, -2,17, +0,77, -1,13, +2,65 (yüzde) |
| KY-08 | Python sözlüğü, çakışan tamsayı anahtarlar | 2.000: 18 ms, 4.000: 73 ms, 8.000: 288 ms; olağan 8.000: 0,2 ms |

Yalnız hesapla denetlenenler: KY-03, KY-05, KY-07, KY-09, KY-12, KY-13, KY-15, KY-18, KY-20, KY-21, KY-24, KY-25, KY-29.

## Durum tablosu

Geleceğe uzanan teknolojiler. Yazı üretilirken satır yeniden doğrulanır ve tarih değişir. "Aranmadı" yazan
satırdan iddia kurulmaz.

| Teknoloji | Yazı | Değişen varsayım | Yerinde kalan ilke | Yeni bedel | Durum, 23 Aralık 2026 | Tür |
|---|---|---|---|---|---|---|
| Kendi adına işlem yapan ajan | DG-29, KY-20 | İstemci aynı niyeti aynı istekle yineler | Niyet kimliği, geri dönülmez adım, denetim | Denetim, kota, yetki sınırı | Aranmadı | Öngörü |
| Şifreli veri üzerinde hesap | KY-11 | İşleyen, veriyi görür | Güven bir yere konur | Hesap yükü | Güncel yük oranları aranmadı | Doğrulanacak |
| Kuantum hesap | KY-12, KY-13 | Çarpanlara ayırmak zordur | Yapısız aramada kazanç karekökle sınırlı; sayma ve durma sınırları | Hata düzeltme | RSA-2048 için fiziksel kübit tahmini: 20 milyon (2021), bir milyonun altı (Gidney2025), yüz binin altı (Webster2026; başka mimari varsayımı). Hepsi kâğıt üzerinde | Model hesabı |
| Kuantum sonrası şifreleme | KY-13 | Bugünkü açık anahtar yeter | Gizlilik ömrü ile geçiş süresinin toplamı | Geçiş işi, büyüyen anahtar ve imza | FIPS 203, 204 ve 205 Ağustos 2024'ten, NIST IR 8547 27 Ekim 2026'dan beri kesin | Standart |
| DNA'da saklama | KY-28 | Arşiv manyetik ortamdadır | Yer kirası ile erişim ücretinin ayrımı | Yazma bedeli, uzun okuma süresi | MB başına maliyet SSD'nin milyon katından fazla, okuma saatler ile günler arası (Blocks2026); yazma günde yaklaşık 100 MB (SNIA2025) | Sektör değerlendirmesi |
| Hesaplamanın son sınırları | KY-29 | Bugün olmayan, hiç olmaz | Mantığın ve bilinen fiziğin sınırları | Sınıra yaklaştıkça hız ya da hata oranı | Bit silmenin enerji alt sınırı 1961'den beri biliniyor (Landauer1961); deneyle sınandığını söyleyen kaynak aday (Berut2012). Güncel bir toplamanın enerjisi aranmadı | Kuram |
| Yapay zekâ ile yazılım hızı | KY-16 | Araç hızlandırır | Kura olmadan neden bilinmez | İnceleme ve düzeltme süresi | 2025 deneyinde işler %19 uzadı (Becker2025). Şubat 2026 güncellemesinde yeni katılanlarda süre değişimi -%4, aralık -%15 ile +%9; kurum veriyi güvenilmez sayıyor (METR2026) | Ölçülmüş, kapsamı dar |

## Kavram sahipliği

Aynı olgu iki seride geçerse her seri kendi kararını işler ve kavramı en çok üç cümlede yeniden kurar. Hücredeki sayı, o serideki yazının sırasıdır.

| Olgu | Darboğaz | Değişmez | Kanıt Yükü |
|---|---|---|---|
| Yeniden deneme | 19: yükü nasıl büyütür | 10: etkiyi ne zaman ikiye katlar | 20: hatayı ne zaman azaltır |
| Olasılığın birikmesi | 3: gecikme | 24: kullanılabilirlik | 20: adım başarısı |
| Kopya ve önbellek | 8, 9: maliyet | 14: hangisi haklı | 3: fazlalığın miktarı |
| Yakınlık ve ışık hızı | 25 | 29 | 29 |
| Soyutlama ve uçtan uca |  | 11: yineleme | 23: katmanın primi |
| Üretilen kod |  | 27, 28: neye göre güvenilir | 16: gerçekten hızlandırıyor mu |

Komşu yayımlanmış konular: AI serisinde GPU, çatı çizgisi, istatistiksel test ve bilgi kuramı; Boğaziçi serisinde bellek hiyerarşisi, kilitler, yalıtım düzeyleri ve NP-tamlık; Güven Sınırı'nda hata yolları ve kriptografik kararlar. Yazmadan önce ilgili yazının kapsamına bak: metin ve örnek yinelenmez, gönderme de yapılmaz.

## Değişiklik kaydı

Henüz yok.
