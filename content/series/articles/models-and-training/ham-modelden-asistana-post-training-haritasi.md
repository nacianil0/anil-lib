---
article_id: article_8ac0c0b8-aa30-49d8-b838-0850d9059cc1
title: "Ham Modelden Asistana: Post-Training Haritası"
slug: ham-modelden-asistana-post-training-haritasi
category: models-and-training
level: intermediate
reading_order: 11
summary: "Ham dil modeli bir soruyu cevapla da başka sorularla da sürdürebilir. İnsanların yazdığı ve sıraladığı cevaplarla yapılan ek eğitim onu nasıl asistana çevirir, neyi değiştirmeden bırakır ve neye mal olur?"
tags:
  - post-training
  - temel-model
  - talimat-takibi
  - hizalama-vergisi
  - instructgpt
content_hash: sha256:3513867dd49ec84b58386f58387d75faac8468ebd4df0006bb9e284f2b0bce56
classification_version: 1
classification_batch: 2
revised_at: "2026-12-23"
revision_note: "Ham model soruyu cevaplayabilir de; post-training cevabı ilk seçenek yapar. 'Hedef değişmez' ve 'veri ucuz hesabı dengeler' iddiaları düzeltildi, hizalama vergisi sayılarla anlatıldı."
---
## Elimizdeki şey ne işe yarar?

Ön eğitimden yeni çıkmış bir modele "Türkiye'de kaç il var?" diye sor. "81" de yazabilir, "Türkiye'nin başkenti neresidir?" de. Model, verilen metni olası biçimde sürdürür. Bu soru ise hem bir bilgi sayfasının hem de bir test kâğıdının başında durabilir: birincisinde ardından cevap gelir, ikincisinde yeni bir soru. Çıplak soru modele bunlardan hangisinin içinde olduğunu söylemez. Model ikisine de pay ayırır ve çekilişte hangisi çıkarsa onu yazar.

8\. makalede bu modele temel model demiştik. Soruya soruyla karşılık vermesi bir arıza sayılmaz, 81'i bilmediğini de göstermez; okuduğu metinlerde iki tür devam da vardı.

Karşındaki asistan ise soruyu cevaplar. Farkı, ön eğitimden sonra gelen ve toplu adı post-training olan eğitim aşamaları yaratır. Bu aşamalar modelde neyi değiştirir, neye dokunmaz ve neye mal olur?

## Hedefle niyet arasındaki açı

Sorunun kaynağı modelin kalitesi değil, hedefin kendisi. OpenAI'dan Long Ouyang ve arkadaşları bunu 2022'de tek cümleyle koydu: internetten alınmış bir sayfada sonraki token'ı tahmin etmek, "kullanıcının talimatını yardımsever ve güvenli biçimde yerine getir" hedefinden farklıdır. Çalışma bu yüzden dil modelleme hedefini hizalanmamış (misaligned) sayar. Hizalama (alignment), modelin davranışını insanın niyetiyle örtüştürmektir. 6\. makaledeki hizalama modeliyle ortak yanı yalnız adıdır; orada hizalanan, çeviride birbirine denk düşen kelimelerdi.

Açıyı kapatmanın ucuz bir yolu var ve önce onu denemek gerekir. Soruyu tek başına vermek yerine başına çözülmüş iki soru koy: "Fransa'nın başkenti neresidir? Paris. İtalya'nın başkenti neresidir? Roma. Türkiye'de kaç il var?" Artık metnin türü belli. Bu metinde her sorunun ardından cevabı geliyor, düzeni sürdüren devam da bir cevap. "81"in payı bu yüzden büyür. Hiçbir parametre değişmedi, değişen yalnız bağlam. 5\. makalede bu düzenin adını few-shot koymuştuk; hiç örnek vermeden sormaya zero-shot denir.

Bu yolun bedeli, örnekleri her istemin başına yeniden yazmaktır. Post-training aynı alışkanlığı ağırlıklara yazar. Eğitimden sonra soru tek başına gelse de modelin ilk seçeneği cevap olur. Şekil 1'de son iki satırın çıktısı aynı, 81'i öne çıkaran şeyin durduğu yer farklı.

![Üç satır. Birincide ham modele yalnız Türkiye'de kaç il var? sorusu verilir; iki ok 81 cevabına ve Türkiye'nin başkenti neresidir? sorusuna gider. İkincide aynı modelin önünde çözülmüş iki başkent sorusu durur, ağırlıklar aynıdır ve tek ok 81'e gider. Üçüncüde post-training'den geçmiş, ağırlıkları değişmiş modele soru tek başına verilir ve ok yine 81'e gider. Altta örneğin temsilî olduğu yazar.](assets/ayni-istem-uc-davranis.svg "Şekil 1 — Cevabı ilk seçenek yapmanın iki yolu: bağlamı değiştirmek, ağırlıkları değiştirmek")

İki yol aynı yere varıyor mu? Ouyang ve arkadaşları GPT-3'ü post-training'den geçirip ortaya çıkan modellere InstructGPT adını verdi. Sonra 175 milyar parametreli iki modele aynı istekleri yolladılar ve cevapları bu iş için tutulmuş insanlara karşılaştırttılar. GPT-3'e few-shot istem verildiğinde bile karşılaştırmaların yüzde 71 ± 4'ünde InstructGPT'nin cevabı seçildi. İki model eşit olsaydı oran yüzde 50 çıkardı; ± 4 ölçümün belirsizlik payıdır, yani oran kabaca 67 ile 75 arasındadır.

Bu sonuç 2022'nin o modeline ve o istemine ait. Bill Yuchen Lin ve arkadaşları 2023'te, özenle yazılmış üç örnek ve bir giriş metniyle bazı temel modellerin kendi sohbet sürümlerine yetiştiğini bildirdi. Orada cevapları insan değil GPT-4 puanladı ve örnekler yine her istemde yer kapladı.

## Haritanın üç durağı

Post-training tek bir işlem değil, sıralı bir hattır. InstructGPT bu hattı üç adımda kurdu.

**Birinci durak: gösterip öğretmek.** İnsanlar talimatlara verilmesi gereken cevapları yazar, model bu çiftlerle eğitilir. Eğitilmiş bir modeli daha küçük ve amaca dönük bir veriyle bir kez daha eğitmenin genel adı ince ayardır (fine-tuning). Doğru cevabı elde olan örneklerle yapılanına denetimli ince ayar (supervised fine-tuning, SFT) denir. Döngü 2\. makaledekidir: model tahmin eder, kayıp hesaplanır, gradyan inişi parametreleri oynatır. SFT bu yüzden yeni bir öğrenme türü değil, 1\. makaledeki denetimli öğrenmedir. Ön eğitimde metnin kendisinden gelen doğru cevabı bu kez bir insan yazar.

8\. makalede etiket metinden bedavaya kesiliyordu. Burada bedeli var. OpenAI bu iş için Upwork ve Scale AI aracılığıyla yaklaşık kırk kişi tuttu. SFT kümesi 12.725 istemden oluşuyordu; 11.295'ini bu ekip yazdı, 1.430'u gerçek kullanıcılardan geldi. İstemlerin ortalaması 408 token, cevapların ortalaması 100 token'ın altındaydı. Bu ortalamalarla yaptığım kaba hesapta bütün küme 5,7 milyon token eder; GPT-3'ün ön eğitimde gördüğü 300 milyar token'ın yaklaşık elli iki binde biri.

**İkinci durak: yargıyı modellemek.** Birinci duraktan geçen model artık talimata cevap veriyor, sıra cevapların iyisini kötüsünden ayırmakta. Etiketleyiciler, modelin aynı isteme verdiği dört ile dokuz cevabı en iyiden en kötüye sıralar. Onlara yeniden cevap yazdırmamanın bir nedeni var: iyi cevabı kendisi yazamayan biri bile iki cevaptan iyisini seçebilir. Llama 2'yi geliştiren ekip de insanların cevap yazarken birbirinden çok ayrıldığını, cevap karşılaştırırken daha az ayrıldığını savunuyor.

Bu sıralamalardan, bir cevabın ne kadar iyi olduğunu tek bir sayıya çeviren ayrı bir model eğitilir. Adı ödül modeli (reward model). Ayrı bir model gerekir, çünkü bir sonraki durakta on binlerce yeni cevap puanlanacak ve her birini insana okutmak çok yavaş kalır. InstructGPT'nin ödül modeli 33.207 istem üzerinde toplanmış sıralamalarla eğitildi.

**Üçüncü durak: ödüle göre ayarlamak.** Model kendi cevaplarını üretir, ödül modeli onları puanlar, parametreler yüksek puan alan davranışa doğru oynatılır. InstructGPT bunu 31.144 istem üzerinde, hiç insan etiketi kullanmadan yaptı. Deneyip aldığı puana göre davranışını değiştirmeye pekiştirmeli öğrenme denir. İkinci ve üçüncü durağın birlikte klasik adı da buradan gelir: insan geri bildiriminden pekiştirmeli öğrenme (reinforcement learning from human feedback, RLHF). İki durak birkaç tur dönebilir; ayarlanan modelin yeni cevapları yeniden sıralanır, ödül modeli yenilenir. Ödül modeli kurmadan doğrudan sıralamalardan öğrenen daha kısa yollar da var. Modeli tercihlere göre ayarlamanın toplu adı tercih optimizasyonudur ve mekanizması 13\. makalenin konusu.

![Yukarıdan aşağıya dört kutu: ön eğitim, 1. gösterip öğretmek, 2. yargıyı modellemek, 3. ödüle göre ayarlamak. Yanlarında üç sütun var. Etiketi veren: kimse, cevabı yazan insan, cevapları sıralayan insan, cevabı puanlayan ödül modeli. Veri: 300 milyar token, 12.725 istem, 33.207 istem, 31.144 istem. Hesap: 3.640 PF-gün, 4,9 PF-gün, bildirilmemiş, 60 PF-gün. Soldaki bir ok üçüncü duraktan ikinciye döner: ayarlanan modelin yeni cevapları yeniden sıralanabilir.](assets/post-training-haritasi.svg "Şekil 2 — Post-training haritası")

Şekil 2'yi tek soruyla oku: etiketi kim veriyor? Ön eğitimde kimse, çünkü doğru cevap metnin sıradaki token'ıdır. Birinci durakta insan cevabı baştan yazar, ikincide hazır cevapların yalnız sırasını verir, üçüncüde ortada yoktur; puanı, onun yargısını taklit eden model verir.

Hiçbir durak asistan olacak modelin mimarisine ya da parametre sayısına dokunmaz. Model metni en başta da en sonda da token token üretir. Değişen, ağırlıkları neyin ayarladığıdır. Ön eğitimde ve birinci durakta bu, sıradaki doğru token'dır; üçüncü durakta cevabın bütününün aldığı puan.

## "Talimat" tek bir şey değil

Birinci durakta doğru cevabı zaten insan yazıyor. Öyleyse sıralamaya ve ödül modeline neden gerek duyuldu? Cevap, insanların modelden ne istediğinde. InstructGPT çalışması, modelin yalnız birinci duraktan geçmiş erken bir sürümünü OpenAI'ın deneme ekranında (Playground) kullananların isteklerini sınıflandırıp yayımladı.

| Kullanım türü | Pay |
|---|---|
| Üretim (metin yazma) | %45,6 |
| Soru-cevap (metin verilmeden) | %12,4 |
| Fikir üretme | %11,2 |
| Sohbet | %8,4 |
| Yeniden yazma | %6,6 |
| Özetleme | %4,2 |
| Sınıflandırma | %3,5 |
| Diğer | %3,5 |
| Soru-cevap (verilen metinden) | %2,6 |
| Bilgi çıkarma | %1,9 |

Metin yazdırmak ve fikir istemek tek başına yüzde 57 ediyor. Tek bir doğru cevabı olabilecek işler, yani sınıflandırma ile iki soru-cevap satırı, birlikte yüzde 18,5. Oranlar o erken sürümü deneyenlere ait, ama gösterdikleri zorluk onlara özgü değil: istenen davranışın büyük kısmı bir cevap anahtarıyla puanlanamaz.

"Kariyerime yeniden heves duymak için beş fikir say" isteğinin doğru cevabı yoktur; iyi ve kötü cevabı vardır. Birinci durak modele bu iyi cevaplardan birini gösterir, ötekilerin de iyi olduğunu söyleyemez. Modelin kendi yazdığı cevabın iyi olup olmadığını söylemek için bir yargı gerekir. InstructGPT'de bu yargı insandan geldi. O da kusursuz bir ölçü değildi. Etiketleyiciler karşılaştırmaların yüzde 72,6 ± 1,5'inde birbirleriyle aynı cevabı seçti; yazı tura atsalar yarı yarıya anlaşırlardı. Ortak bir yargı var, ama dört karşılaştırmanın birinden fazlasında ayrılıyorlar.

### İleri okuma notu: adlandırma kargaşası

Kaynaklarda bu adlar birbirinin yerine geçebiliyor. **İnce ayar** post-training'in dışında da kullanılır: hazır bir modeli kendi verinle kendi işine uyarlamak da ince ayardır ve LoRA, bunu az sayıda parametre eğiterek yapan yöntemdir. **Talimat ince ayarı** (instruction tuning), örnekleri talimat ve cevap çiftleri olan SFT'dir; birçok metin iki adı eşanlamlı kullanır. **RLHF** ise post-training'in tamamı değil, son iki durağın klasik biçimidir.

## Faturayı yan yana koy

9\. makalede hesabın birimini kurmuştuk: PF-gün, yani bir petaFLOP/s hızındaki makinenin bir günlük iş miktarı. GPT-3'ün ön eğitimi 3.640 PF-gün tuttu. Aynı boydaki modelin SFT eğitimi 4,9 PF-gün, ödüle göre ayarlanması 60 PF-gün.

Bölelim. 60 ÷ 3.640 = 0,01648, yani üçüncü durak ön eğitimin yaklaşık yüzde 1,6'sı kadar hesap harcıyor. SFT için 4,9 ÷ 3.640 = 0,00135, yani binde 1,3. İkisi toplandığında 64,9 ÷ 3.640 = 0,0178: bildirilen iki koşu, ön eğitim bütçesinin yüzde 1,8'i. Ödül modelinin ve deneme koşularının hesabı ayrıca verilmediği için bu toplamda yok. Şekil 3 bu payı, eğitimden geçen modelin cevaplarının ne sıklıkla tercih edildiğiyle yan yana koyuyor.

![İki panel. Solda aynı ölçekte iki hesap çubuğu: ön eğitim 3.640 PF-gün ile uzun, SFT ve ödüle göre ayar 64,9 PF-gün ile incecik, yanında yüzde 1,8 yazıyor. Sağda InstructGPT'nin tercih edilme oranı: ham GPT-3'e karşı yüzde 85, few-shot istemli GPT-3'e karşı yüzde 71; kesik çizgi yüzde 50'deki eşitliği gösteriyor.](assets/hesap-ve-davranis.svg "Şekil 3 — Küçük hesap, büyük davranış farkı")

İnsan emeğini katınca tablo değişir mi? Örnek başına, evet. Ön eğitimde emek metni **süzmeye** gider, tek tek etiket yazmaya değil; burada ise ilk iki durağın her isteminin başında oturup cevap yazan ya da cevap sıralayan biri vardır. Ama on binlerce istem, ön eğitimin yanında yine küçük kalır. Çalışma, veri toplamayı ve deneme koşularını da katınca toplam maliyetin GPT-3'e harcananın küçük bir bölümü olduğunu yazıyor.

Yüzde 1,8'i genel kural sanma, 2022'deki bu modelin oranıdır. DeepSeek, Aralık 2025'te yayımladığı V3.2 raporunda post-training'e ön eğitim maliyetinin yüzde 10'undan fazlasını ayırdığını bildirdi.

Bu kadar az örnek modeli nasıl bu kadar değiştirebiliyor? Çünkü gerekenin çoğu zaten ağırlıklarda duruyor. Lin ve arkadaşları, 7 milyar parametreli Llama 2'nin sohbet sürümünün yazdığı cevapları temel modele token token okuttu. Token'ların yüzde 77,7'si, aynı noktada temel modelin de ilk tercihiydi; ayrılanların çoğu üsluba ait sözcüklerdi. Geniş çizgileriyle şu söylenebilir: **modelin bildikleri ön eğitimden, davranışı post-training'den gelir.**

## Ölçülen fark

Peki bu ek eğitim neyi değiştirdi? Etiketleyiciler, 175 milyar parametreli InstructGPT'nin cevabını aynı boydaki ham GPT-3'ünkine karşı karşılaştırmaların yüzde 85 ± 3'ünde tercih etti. İkinci karşılaştırma daha öğretici: 1,3 milyar parametreli InstructGPT'nin cevapları da 175 milyar parametreli GPT-3'ünkilere tercih edildi.

Yüz kattan fazla küçük bir model nasıl kazanır? Ölçülen şey ne kadar bildiği değil, isteneni yapıp yapmadığıydı. Ham GPT-3 talimatı bütünüyle kaçırmaya ya da "en çok iki paragraf yaz" gibi bir kısıtı atlamaya daha yatkındı. İstenmeyen bir metin, arkasında ne kadar bilgi olursa olsun tercih edilmez.

Bu sonuç ölçek yasalarını yanlışlamaz, çünkü iki iddia aynı şeyi ölçmüyor. 9\. makaledeki yasalar ön eğitim kaybının parametre ve veriyle nasıl düştüğünü anlatır; burada ölçülen, insan tercihi. Ölçüyü değiştirince sıra da değişir. Verilen bir metinden soru cevaplama sınavı SQuADv2'de büyük ham model 69,8 puan alırken 1,3 milyar parametreli InstructGPT 58,3'te kalır. Tercih oranları da o etiketleyicilerin ve InstructGPT'ye yazılan türden isteklerin ölçüsüdür.

Girdide olmayan bilgiyi uydurma davranışı, özetleme ve verilen metinden soru cevaplama gibi görevlerde GPT-3'te yüzde 41 iken InstructGPT'de yüzde 21'e, yani kabaca yarıya indi. İnsanların sık yanıldığı 817 sorudan oluşan TruthfulQA'da ise kazanç çalışmanın kendi sözüyle küçük ama anlamlıydı; en küçük model aynı boydaki GPT-3'ün biraz gerisinde bile kaldı. Bu sayıları "halüsinasyon çözüldü" diye okuma. Yüzde 21, beş cevaptan birinden fazlası demektir ve bu ölçüm yalnız cevabın verilen metinde olup olmadığına bakar.

## Bedava değil: hizalama vergisi

Çeviri yapmayı da kibar cevap vermeyi de aynı parametreler taşır. Üçüncü durakta bu parametreler cevabın puanını yükseltmek için oynar. O sırada çeviri bozulursa bunu doğrudan ölçen bir terim kayıpta yoktur. InstructGPT'de dolaylı bir fren vardı; modelin birinci duraktan çıktığı hâlden uzaklaşması cezalandırılıyordu. Ama bu ceza yalnız eğitimdeki isteklere yazılan cevaplara bakar ve onu artırmak bozulmayı gidermeye yetmedi. Yeni bir iş öğrenilirken eskisinin böyle bozulmasına unutma denir.

InstructGPT çalışması bozulmayı ölçtü. İsteme birkaç çözülmüş örnek konarak yapılan SQuADv2 sınavında ham GPT-3 69,8 alıyordu; ödüle göre ayarlanan sürüm 52,0'a düştü. Hizalama eğitiminin başka görevlerde yol açtığı bu kayba hizalama vergisi (alignment tax) deniyor.

Çare nedenden çıkar: eski hedefi kayba geri koymak. Üçüncü durağın güncellemelerine ön eğitim metninden gelen güncellemeler karıştırıldı; model yeni davranışı öğrenirken sıradaki token'ı tahmin etmeyi de sürdürdü. Etiketleyicilerin tercihi düşmedi, SQuADv2 puanı 69,9'a döndü. Bu karışım eğitim süresini yaklaşık iki katına çıkarıyor. Faturadaki 60 PF-gün de yukarıda InstructGPT için verilen tercih oranları da karışımlı sürüme ait.

Kaybın hepsi geri gelmedi. Metinden okuyup hesap da yapmayı isteyen DROP sınavında puan, yine örnekli sorulduğunda, 27,8'den 33,3'e çıktı ama ham modelin 35,3'üne yetişemedi; çeviride de ham model önde kaldı. DROP örnek verilmeden sorulduğunda ise ham model 27,5, karışımlı sürüm 15,2 aldı. Bu düzende kaybın çoğu daha birinci durakta oluşmuştu, SFT'den çıkan model 15,8'deydi.

Vergi sabit de değil. Yuntao Bai ve arkadaşlarının Anthropic'te yürüttüğü, hakem sürecinden geçmemiş 2022 tarihli çalışmada küçük modeller ağır bir vergi ödedi. 13 ve 52 milyar parametreli modeller ise zero-shot sınavlarda iyileşti, few-shot sınavlarda yerinde kaldı. Buna bakıp "büyük model vergi ödemez" deme: yukarıda 52,0'a gerileyen karışımsız sürüm 175 milyar parametreliydi. Sonucu modelin boyu kadar, hangi işin nasıl sorulduğu da değiştiriyor.

Aynı rapor vergiden ayrı bir gerilimi de gösteriyor: yardımseverlik ile zararsızlık çoğu zaman birbirine ters çeker. İlacının dozunu soran birine yalnız "doktoruna danış" demek güvenlidir, ama sorusuna dokunmaz. Zarardan kaçınmaya aşırı odaklanan bir eğitim böyle cevaplar üretir. Post-training bu yüzden birbiriyle çelişen birkaç ölçütü aynı anda gözetmek zorundadır.

## Fikir yeni değil, ölçek yeni

8\. makaledeki GPT-1'in eğitimi de iki yarımdı: önce etiketsiz metinle ön eğitim, sonra göreve özgü ikinci bir aşama. O ikinci yarım modeli tek bir göreve, örneğin duygu sınıflandırmasına uyduruyordu ve o görevin cevap anahtarı vardı. Post-training'de hedef genişledi. "Kullanıcının ne istediğini anla ve yardımcı ol" için cevap anahtarı yazılamaz; sıralamalar ve ödül modeli o anahtarın yerini tutar.

Kibarlık, reddetme, madde madde cevap verme gibi alışkanlıkların örnekleri ön eğitim metninde de vardı. Onları modelin ilk seçeneği yapan bu ikinci eğitimdir. Sohbet ürünlerinde karşına çıkan, ikinci eğitimden geçmiş sürümdür; Llama 2 gibi ağırlıkları yayımlanan ailelerde temel sürümü de indirip aradaki farkı kendin görebilirsin.

## Harita neyi göstermiyor

Bu üç durak bir iskelettir, sabit bir reçete değil. Tarifi açıkça yayımlanan Tülu 3 (2024) ve Olmo 3 (2025) de SFT ile başlayıp tercih eğitimine geçiyor, ama o adımda ödül modeli kurmadan doğrudan tercihlerden öğreniyor. Haritanın kenarına iki ek daha düşmek gerekir. Doğru cevabın otomatik olarak kontrol edilebildiği matematik ve kod gibi alanlarda, insan yargısı yerine doğrulanabilir bir ölçütle puan veren bir aşama eklendi; bu iki tarif de onunla bitiyor. Tercihi insan yerine başka bir modelin verdiği düzenler de var.

Haritanın bir de sınırı var: post-training esas olarak yeni bilgi öğretmez. Yaptığı, ön eğitimde biriken devasa dağılımın hangi bölgesinin kullanıcıya döneceğini seçmektir. Türkiye'nin il sayısı modelin okuduğu metinlerde vardı, bu yüzden "81" öne alınabildi. Geçen ay kurulmuş bir şirketin telefon numarası orada yoksa öne alınacak bir şey de yoktur. Böyle bir olguyu ince ayarla yazmaya çalışmak mümkün, ama pahalıdır. Zorik Gekhman ve arkadaşlarının 2024'teki ölçümünde modelin bilmediği olgular belirgin biçimde yavaş öğrenildi, öğrenildikçe de modelin uydurma eğilimi arttı. Olası nedeni, bilmediği şeyi söylemeye alıştırılan modelin bunu başka sorulara da taşıması.

### Sırada ne var

Bir talimat-cevap çifti kayba nasıl dönüşüyor, cümlenin hangi token'ları kayba giriyor, hangileri girmiyor? On iki bin örnek yetiyorsa bin örnek de yeter mi?

## Kaynakça

- Ouyang, L., Wu, J., Jiang, X., Almeida, D., Wainwright, C., Mishkin, P., Zhang, C., Agarwal, S., Slama, K., Ray, A., Schulman, J., Hilton, J., Kelton, F., Miller, L., Simens, M., Askell, A., Welinder, P., Christiano, P., Leike, J. & Lowe, R. (2022). *Training language models to follow instructions with human feedback*. Advances in Neural Information Processing Systems 35 (NeurIPS 2022). [Bağlantı](https://proceedings.neurips.cc/paper_files/paper/2022/hash/b1efde53be364a73914f58805a001731-Abstract-Conference.html). İstem sayıları, kullanım tablosu ve SQuADv2, DROP puanları ekleri içeren arXiv sürümünden: [Bağlantı](https://arxiv.org/abs/2203.02155)
- Lin, B. Y. ve ark. (2023). *The Unlocking Spell on Base LLMs: Rethinking Alignment via In-Context Learning*. arXiv ön baskısı. [Bağlantı](https://arxiv.org/abs/2312.01552)
- Brown, T. B. ve ark. (2020). *Language Models are Few-Shot Learners*. NeurIPS 2020. [Bağlantı](https://papers.nips.cc/paper_files/paper/2020/hash/1457c0d6bfcb4967418bfb8ac142f64a-Abstract.html)
- Touvron, H. ve ark. (2023). *Llama 2: Open Foundation and Fine-Tuned Chat Models*. Meta teknik raporu, arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2307.09288)
- DeepSeek-AI (2025). *DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models*. Teknik rapor, arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2512.02556)
- Lin, S., Hilton, J. & Evans, O. (2022). *TruthfulQA: Measuring How Models Mimic Human Falsehoods*. Proceedings of the 60th Annual Meeting of the Association for Computational Linguistics (ACL 2022), s. 3214–3252. [Bağlantı](https://aclanthology.org/2022.acl-long.229/)
- Bai, Y. ve ark. (2022). *Training a Helpful and Harmless Assistant with Reinforcement Learning from Human Feedback*. Anthropic teknik raporu, arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2204.05862)
- Radford, A., Narasimhan, K., Salimans, T. & Sutskever, I. (2018). *Improving Language Understanding by Generative Pre-Training*. OpenAI teknik raporu (hakemli değildir). [Bağlantı](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf)
- Lambert, N. ve ark. (2024). *Tülu 3: Pushing Frontiers in Open Language Model Post-Training*. arXiv ön baskısı. [Bağlantı](https://arxiv.org/abs/2411.15124)
- Olmo Team (2025). *Olmo 3*. Teknik rapor, arXiv ön baskısı (hakemli değildir). [Bağlantı](https://arxiv.org/abs/2512.13961)
- Gekhman, Z. ve ark. (2024). *Does Fine-Tuning LLMs on New Knowledge Encourage Hallucinations?* arXiv ön baskısı. [Bağlantı](https://arxiv.org/abs/2405.05904)
