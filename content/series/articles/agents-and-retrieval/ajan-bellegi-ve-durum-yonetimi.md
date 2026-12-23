---
article_id: article_3e9b7d21-5a4c-4f0e-b8d6-71c2a9e4f056
title: "Ajan Belleği ve Durum Yönetimi"
slug: ajan-bellegi-ve-durum-yonetimi
category: agents-and-retrieval
level: intermediate
reading_order: 56
summary: "Aynı depoda yüzüncü görevine başlayan bir ajan, ilk günkü kadar bilgisizdir. Neyi yazmalı, neyi atmalı, yazdığını ne zaman geri okumalı ve bütün geçmişi okutmak varken bellek kurmak ne zaman işe yarar?"
tags:
  - ajan-bellegi
  - durum-yonetimi
  - olaysal-anlamsal-yordamsal
  - baglam-penceresi
  - secici-unutma
content_hash: sha256:eca0002f400db9862febc602cf8b5fc78ea047f13f64c55316b913c987e66372
classification_version: 1
classification_batch: 13
revised_at: "2026-12-24"
revision_note: "Şekil 3'teki belleksiz model geçmişin yalnız son 128 bin token'ını görüyordu; bütün geçmiş pencereye sığınca okutmak çoğu zaman daha doğru. Özetin kaybı ve bellek evriminin payı da düzeltildi."
---
## Her görevi sıfırdan başlatmak

55\. makaledeki kod ajanı her sorun kaydına sıfırdan başladı. Diyelim ilk görevinde bir test zaman aşımına düştü; ajan epey uğraşıp testlerin A sunucusunda koştuğunu ve orada sürenin 10 dakikayla sınırlı olduğunu öğrendi. Yüzüncü görevde aynı test yine zaman aşımına düşüyor ve ajan aynı araştırmayı baştan yapıyor. Çünkü 21'de gördüğümüz gibi model her çağrıda yalnız önüne konanı görür. Görev bitip pencere kapanınca öğrendiği de gider.

Çare, öğrenileni pencerenin dışına yazıp gerektiğinde geri getirmek. Dışarıda saklanan bu kayıtlar **ajan belleğidir** (agent memory). Neyin pencerede kalacağına, neyin dışarıya hangi biçimde yazılacağına ve yazılanın ne zaman geri geleceğine verilen kararlara da **durum yönetimi** (state management) denir. Bu kararları kimi düzende program, kimi düzende modelin kendisi verir; aynı kayıtları tutan iki ajan bu yüzden çok farklı çalışabilir. Zor yanı, kararların soru bilinmeden verilmesi: ajan ilk gün, yüzüncü görevde neyi arayacağını bilmez. Kötü kurulmuş bir belleğin hiç bellek olmamasından kötü sonuç verebilmesi buradan gelir.

## Bölümün içinde: pencere dolunca

Bir bölüm, yani ajanın bir göreve başlayıp onu bitirdiği turların bütünü, pencereyi her turda büyütür: komutlar, dosya içerikleri, test çıktıları birikir. Bunlardan bir kısmını atmak için iki ayrı neden var. Birincisi yer. 39'da geçmiş bütçeye sığmıyordu ve özet, kesilmiş ham geçmişten iyi çıkmıştı, çünkü kesme yalnız eskiliğe bakar, özet ise neyin tutulacağını seçer.

İkincisi eskime. 48'deki kod ajanı bütün geçmişini taşıyınca görevlerin yüzde 15,0'ını, yalnız son beş gözlemi tam tutup öncekileri kısaltınca 18,0'ını çözüyordu. Orada sorun pencerenin dolması değildi. Yazarların kısaltmaya gösterdiği nedenlerden biri şu: ajan bir dosyayı okuyup değiştirdiğinde ilk okuduğu hâl artık yanlıştır, ama pencerede durdukça model onu da görür. Pencere bir bütçe, atma bir karardır; yer varken bile verilmesi gerekebilir.

Kesmenin attığı geri gelmez, özetin yazmadığı ayrıntı da yok olur. 2023 tarihli, hakemli olmayan MemGPT çalışması üçüncü bir yol kuruyor ve fikri işletim sistemlerinden alıyor. Bilgisayarın ana belleği dolunca işletim sistemi bir sayfayı diske taşır, gerekince geri okur; buna **sayfalama** (paging) denir. Burada ana belleğin yerinde pencere, diskin yerinde pencerenin dışı var.

![İki büyük kutu. Soldaki ana bağlam yani pencere kutusunda üst üste üç blok: salt okunur sistem talimatları; modelin işlev çağrısıyla yazdığı sabit boyutlu çalışma bağlamı; mesajların sırayla durduğu ve en başında atılanların özetinin bulunduğu kuyruk. Kuyruğun altında yüzde 70'te uyarı, yüzde 100'de boşaltma işaretleri ve pencerenin yarısı açılır notu. Sağdaki dış bağlam kutusunda iki blok: uzun metinlerin ve modelin notlarının durduğu arşiv; atılanlar dahil bütün mesajların tarihli durduğu mesaj deposu. Kuyruktan mesaj deposuna düz ok, depodan ve arşivden kuyruğa kesik oklar gider. Altta çalışma bağlamı ile arşive modelin yazdığı, kuyruk ile depoyu programın yürüttüğü; düz okun her mesajı geldiği anda depoya yazdığı, kesik okun arama sonucunu kuyruğun sonuna eklediği yazılıdır.](assets/pencere-bir-isletim-sistemi-gibi.svg "Şekil 1 — Pencere bir işletim sistemi belleği gibi: ana bağlam ve dış bağlam")

Şekil 1'in solu pencerenin üç bölmesi. Sistem talimatları değişmez. **Çalışma bağlamı** (working context), pencerenin içinde sabit boyutlu küçük bir not köşesidir; model oraya bir işlev çağrısıyla yazar: "kullanıcının doğum günü 7 Şubat". Kuyrukta mesajlar sırayla durur. Sağda, pencerenin dışında, uzun metinlerle modelin notlarının durduğu arşiv ve bütün mesajların tarihiyle saklandığı mesaj deposu var. Model ikisinde de 47'deki gibi işlev çağrısıyla arama yapar.

Taşımayı iki eşik başlatır. Pencere, diyelim yüzde 70 dolduğunda program kuyruğa bir uyarı düşürür; yazarlar buna **bellek baskısı** (memory pressure) diyor. Model, gidecek mesajlardaki önemli şeyi çalışma bağlamına ya da arşive yazma fırsatı bulur. Yüzde 100'de program, diyelim pencerenin yarısı boşalana kadar en eski mesajları atar ve kuyruğun başındaki özeti yeniler. Yeni özet, eski özet ile yeni atılanlardan yazılır, bu yüzden en eski ayrıntılar her seferinde biraz daha silinir. Eşiklerin ayrı olması, modele not almak için yer ve zaman bırakır.

Üç yolun farkı kaybın türünde. Kesme seçmeden ve geri dönüşsüz atar. Özet seçer, ama seçmediğini yok eder. Sayfalamada kayıp geri alınabilir, çünkü ham mesajı saklamak modele bırakılmamıştır: program her mesajı geldiği anda depoya yazar, not almayı unutan model ayrıntıyı sonradan arayabilir. Bedeli, neyin not edileceğini yine modelin seçmesi. Çalışma bağlamına yanlış şeyi yazan model, onu her turda görür.

Özetin ne kaybettirdiği ölçüldü. Beş kısa sohbetin yalnız özetini okuyan GPT-4, önceki bir sohbetteki ayrıntıyı soran soruların yüzde 32,1'ini biliyor; aynı model sohbetlerin kendisinde arama yapabildiğinde 92,5'ini. Özet, sonradan ne sorulacağını bilmeden yazılmıştı. Bu sınav düzenin asıl vaadini, pencereye sığmayan geçmişi ölçmüyor: sohbetlerin tamamı yaklaşık altmış mesajdı ve hepsi pencereye sığardı.

Dördüncü yol, seçmeyi modele eğitimle öğretmek. MEM1 adlı düzende model her turda bir **iç durum** (internal state) yazar. Adı yanıltmasın, modelin içinde saklanan bir şey değildir; bulduklarını topladığı ve sonraki istemde geri okuduğu düz bir metindir. Her turda eski iç durum ile yeni gözlem birleştirilip yeniden yazılır. Pencerede görev, son iç durum, son arama sorgusu ve onun getirdiği gözlem kalır, gerisi silinir. Modele kalan tek yer iç durum olduğu için, işine yarayacak şeyi oraya yazmazsa sonunda cevabı bilemez ve ödül alamaz. 37'deki pekiştirmeli öğrenme, neyin yazılmaya değer olduğunu bu baskıyla öğretir.

Sınavda tek istemde on altı bağımsız soru veriliyor. Bulduğu her şeyi biriktiren düzende **tepe token sayısı**, yani pencerenin en dolu olduğu andaki token sayısı 3.840; iç durumla 1.040, 3,7 kat daha az. Doğruluk da artıyor ama düşük bir yerden: her şeyi biriktiren 14 milyar parametreli model on altı sorudan ortalama 0,6 soruyu, iç durumlu 7 milyarlık model 2 soruyu doğru cevaplıyor. İki soruluk görevde ise fark yok.

## Bölümler arasında: üç kalıcı bellek

Bölüm bitince kalıcı olacak her şeyin dışarıda bir yeri olmalı. 51'deki çerçeve pencerenin kendisini çalışma belleği sayıyor, dışarıdakini de üçe ayırıyordu. Üçü ayrı sorulara cevap verir. **Olaysal bellek** (episodic memory) ne olduğunu, **anlamsal bellek** (semantic memory) bundan ne bilindiğini, **yordamsal bellek** (procedural memory) işin nasıl yapıldığını tutar.

Girişteki görevden üçü de çıkar. "Salı günü X testi zaman aşımına düştü" bir olay. "Testler A sunucusunda koşuyor, orada sınır 10 dakika" o olaydan çıkan bir olgu. "Önce veritabanını başlat, sonra testi çalıştır" bir yordam. Ayırmak işe yarar, çünkü üçü ayrı eskir: olay salı günü yaşanmış olarak kalır, olgu testler taşınınca yanlışlanır, yordam proje değişince bozulur. Şekil 2 üçünü, pencerenin kendisiyle birlikte yan yana koyuyor.

![Dört satırlı tablo; sütunlar bellek, ne saklar, nasıl yazılır ve aranır, seride ve üründe. Vurgulu çalışma belleği satırı: pencere yani istem, geçmiş ve son gözlem; dolunca kes, özetle ya da dışarı sayfala; 48'deki son beş gözlem, MemGPT'nin uyarısı. Olaysal bellek: ne oldu, geçmiş bölümlerin kaydı; bölüm bitince yaz, benzerini arayıp getir; 39'daki üçlü puan, ExpeL'in benzer bölümleri. Anlamsal bellek: ne biliyoruz, olgular, dersler ve bağları; olaydan ya da belgeden süz, tarihle ve bağla; 52'deki son üç ders, Mem0, A-Mem ve HippoRAG. Yordamsal bellek: nasıl yapılır, program, iş akışı, ağırlık; başarılı izden çıkar, metin, kod ya da ağırlık olarak sakla; 52'deki beceri kütüphanesi ve 55'teki izlerle ince ayar. Altta dışarıdaki kaydın azsa topluca, çoksa aranarak pencereye girdiği, ağırlıkların girmediği yazılıdır.](assets/dort-bellek-nerede-durur.svg "Şekil 2 — Dört bellek: ne saklar, nasıl yazılır, nerede durur")

Dışarıdaki kayıt pencereye iki yoldan girer. Azsa hepsi istemin başına konur, 52'deki son üç ders gibi. Çoksa soruya yakın olanlar aranıp getirilir.

52'deki ajan başarısız denemeden bir ders çıkarıp aynı görevi yeniden deniyordu. ExpeL bunu görevler arasına taşıyor. Ajan önce eğitim görevlerinde başarılı ve başarısız bölümler biriktirir. Bir model bu havuzu okuyup **içgörüler** (insights) yazar; yeni kanıt geldikçe listeye madde ekler, düzeltir ya da siler. Ev işlerinden bir örnek: bir şeyi ararken nerede kullanıldığını düşün; tava ocakta ya da tezgâhta durur, çekmecede değil. Bu, tek bir bölümün hatası olmaktan çıkmış, birçok bölümden süzülmüş bir genellemedir. Yeni görevde isteme bu liste ile göreve en çok benzeyen başarılı bölümler birlikte konur.

Ev işlerinde bu ajan görevlerin yüzde 59'unu tek denemede bitiriyor; aynı göreve üçüncü kez dönen dersli düzen 54'te. Soru cevaplamada ise üstünlüğü yok (39'a karşı 40), alışveriş sitesinde geride (41'e karşı 48). İçgörü ile örnek bölüm birlikte, üç ortamda da tek başlarına olduğundan iyi; hangisinin daha çok kazandırdığı ortama göre değişiyor.

Sohbet asistanları da olaydan olguya geçer. Mem0 konuşmayı değil, konuşmadan süzdüğü olguları saklar. Önce her mesaj çiftinden, sohbetin özeti ve son mesajlar eşliğinde, saklanmaya değer olgular çıkarılır. Sonra her aday için depodaki en benzer kayıtlar getirilir ve model dört işlemden birini seçer: ekle, güncelle, sil, dokunma. 39'da "İstanbul'da oturuyorum" ile "Ankara'ya taşındım" depoda iki kayıt bırakıyordu; sil işlemi bunun için var.

Bu, 2025 tarihli makaledeki düzen. Aynı ürün Nisan 2026'da güncellemeyi ve silmeyi bıraktı. Aralık 2026 itibarıyla iki kaydı da tutuyor ve hangisinin geçerli olduğunu soru geldiğinde, arama sırasında seçiyor. Silmek depoyu temiz tutar, ama yanlış silme geri alınamaz ve "daha önce nerede oturuyordu?" sorusu cevapsız kalır. İkisini de tutmak geçmişi korur, buna karşılık seçimi her soruda yeniden yaptırır.

A-Mem ise emeği yazma anına koyuyor. Her kayıt bir **not** olur: içerik, zaman, modelin yazdığı anahtar sözcükler ve betimleme, bir embedding, öbür notlara bağlantılar. Yeni not gelince en benzer notlar getirilir, model hangileriyle bağ kurulacağına karar verir ve eski notların betimlemesini yeni bilginin ışığında yeniden yazar. Yazarlar buna **bellek evrimi** (memory evolution) diyor. Diyelim marttaki not "Deniz iş arıyor" diyor. Haziranda "Deniz işe başladı" gelince marttaki notun betimlemesi "iş arayışı haziranda bitti" olur.

Otuz beş oturuma varan sohbetlerde, GPT-4o-mini ile ve zaman gerektiren sorularda, bütün sohbeti okuyan model 18,41, notlardan okuyan 45,85 alıyor; soru başına okunan metin de 16.910 token'dan 2.520'ye iniyor. Puan doğru cevap yüzdesi değil, cevabın beklenen metinle sözcük örtüşmesidir: beklenen "İsveç" iken "taşındığı ülke İsveç" diyen doğru bir cevap yarım puan alır.

> **Kendini yokla:** Bütün sohbeti okuyan model 18, aynı model notlardan okuyunca 46 alıyor. Her şeyi gören, az göreni neden geçemiyor?

Bütün sohbette bilgi vardır ama dağınıktır; marttaki cümle ile hazirandaki cümleyi modelin okurken birleştirmesi gerekir. Notlarda bu iş önceden yapılmıştır. Parçalar tek tek eklenince kazancın nereden geldiği görülüyor: tarihi olan ama bağlantısız not 24,55; bağlantıyla 31,24; eski notlar da yeniden yazılınca 45,85. En büyük pay, eski kaydı yeni bilgiyle güncellemenin. Not, bulmayı okuma anından yazma anına taşıyor. Kazanç her soruda yok: cevabı sohbette bulunmayan, doğru karşılığı "bunu bilmiyorum" olan sorularda notlar geride (69,23'e karşı 50,03).

Anlamsal bellek belgelerden de kurulabilir. HippoRAG'de bir model her belgeden özne–ilişki–nesne üçlüleri çıkarır; kavramlar düğüm, ilişkiler kenar olur, benzer kavramlar 29'daki embedding yakınlığıyla birbirine bağlanır. Ortaya çıkan yapı bir **bilgi çizgesidir** (knowledge graph). 39'daki ayrımla söylersek çizge anahtar, belge değerdir: soru çizge üzerinden doğru belgeyi bulur, modelin okuduğu yine belgenin kendisidir. Yeni belge gelince model yeniden eğitilmez; ağırlıklara dokunmadan çizgeye birkaç düğüm eklenir.

Soru, Stanford'da hangi profesörün Alzheimer çalıştığı olsun. Bir belge Thomas'ın Stanford'da olduğunu, başka bir belge Alzheimer araştırdığını yazıyor; iki bilgi hiçbir belgede yan yana geçmiyor. Sorudaki iki kavramın üstüne birer yürüyüşçü koy. Her adımda rastgele bir komşuya geçsinler, arada bir başladıkları yere dönsünler. İkisine birden bağlı kişiye iki yönden gelindiği için en çok ona uğranır. Stanford'a dört, Alzheimer'a üç kişinin bağlı olduğu, yalnız Thomas'ın ikisine de bağlandığı küçük bir çizgede, her adımda yarı olasılıkla başa dönerek hesapladık: yürüyüşçüler zamanlarının yaklaşık yüzde 10'unu Thomas'ta, öbür kişilerin her birinde 4 ile 6'sını geçiriyor.

46'daki yinelemeli getirme böyle bir köprüyü bulmak için birkaç kez arıyordu. Burada köprü çizgede kurulu olduğundan tek arama yetiyor ve soru başına bedel onda birle otuzda bir arasına iniyor. Buna karşılık çizgeyi kurmak baştan ödeniyor; bu masrafın geri dönmesi binlerce soru istiyor. Kişi ve yer adlarıyla örülü bir kümede doğru belgeyi ilk beşte bulma oranı 68,2'den 89,1'e çıkıyor, öbür iki çok adımlı kümede kazanç küçük ya da hiç yok (49,2'den 51,9'a, 79,3'ten 77,7'ye). Nedenlerinden biri, metin kavramlara bölününce cümlenin geri kalan bağlamının kaybolması. Devam çalışması HippoRAG-v2 belgeleri de düğüm olarak ekleyip bu bağlamı geri getiriyor.

Yordamsal bellekte 52'nin oyun ajanı çalışan programlarını bir beceri kütüphanesinde biriktiriyordu. Web ajanı için aynı fikrin düz metin hâli **iş akışı** (workflow): bir model başarılı bölümlerden ortak alt yordamları çıkarır ("bir yeri adıyla bul: ara, ilk sonuca tıkla, adresi oku") ve bunlar ajanın istemine konur. 54'teki web ortamında, sayfayı aynı biçimde gören GPT-4 ajanının başarısı yüzde 15,0'dan 35,5'e çıkıyor, görev başına adım 7,9'dan 5,9'a iniyor. Zayıf halka, neyin başarı sayılacağı. Ajan kendi bölümlerinden öğrenirken buna da bir model karar veriyor; o yanılırsa yanlış yordam belleğe yazılır ve sonraki görevlere taşınır. 55'te başarılı onarım izleriyle yapılan ince ayar da aynı belleğin ağırlıklara yazılmış hâliydi.

## Neyle aranacak, ne zaman unutulacak

Olaydan çıkarılan her şey eskiyebilir: bir dersin süresi dolar, bir iş akışı sitenin tasarımı değişince bozulur, bir olgu yanlış çıkar. Eskiyen kaydı silmeyi ve yeni bilgiyle yeniden yazmayı gördük. Üçüncü yol, kullanılmayan kaydın kendiliğinden sönmesi. MemoryBank bunu psikolojideki unutma eğrisiyle yapıyor. Bir kaydın hatırda kalma payı `R = e^(−t/S)`; `t` son getirilmesinden beri geçen gün, `S` kaydın gücü. Pay ne kadar düşükse kaydın unutulma olasılığı o kadar yüksektir. Güç 1'den başlar, her getirmede 1 artar ve `t` sıfırlanır. Hiç getirilmemiş kaydın payı iki günde e⁻² ≈ 0,14'e iner. Üç kez getirilmiş olanda güç 4'tür, pay aynı sürede e^(−0,5) ≈ 0,61'de kalır. 39'daki tazelikte her kayıt aynı hızla sönüyordu; burada kullanılan kayıt daha yavaş sönüyor. Çalışma, bu sönümün cevapları iyileştirip iyileştirmediğini ayrıca ölçmüyor. Sınırı da belli: sık sorulan ile önemli olan aynı şey değil. Yılda bir gereken bir kayıt bu kuralla neredeyse kesin unutulur.

Bir bellekten birbirinden farklı işler beklendiği için tek puan yanıltır. 2026'da yayımlanan bir ölçüt dört yetenek ayırıyor:

- **Doğru getirme** (accurate retrieval): geçmişteki doğru parçayı bulmak.
- **Sınama anında öğrenme** (test-time learning): geçmişteki örneklerden, ağırlıklar değişmeden yeni bir iş öğrenmek; örneğin binlerce etiketli cümleyi gördükten sonra yeni bir cümleyi sınıflandırmak.
- **Uzun erim kavrayışı** (long-range understanding): çok uzun bir metne yayılmış bilgiyi birleştirmek; örneğin bir romanı özetlemek.
- **Seçici unutma** (selective forgetting): çelişen yeni bilgi geldiğinde eskisini geçersiz saymak.

Ölçütte 2.071 soru var; geçmişlerin ortalama boyu kümeden kümeye 103 bin ile 1,44 milyon token. Geçmiş, gerçek bir ajanda olduğu gibi parça parça veriliyor, sorular en sonda geliyor. Şekil 3'teki beş düzenin hepsi GPT-4o-mini kullanıyor. Belleksiz düzen geçmişi penceresinde tutuyor ve 128 bin token'lık pencere dolunca en eski parçaları atıyor. Öbür dördü geçmişi dışarıda tutup soru gelince arıyor: 42'deki sözcük eşleşmesi (BM25), olgu çizgesi (HippoRAG-v2), sayfalama (MemGPT), olgu çıkarma (Mem0).

![Dört yetenek grubu, her grupta beş yatay çubuk: belleksiz yani geçmişin yalnız son 128 bin token'ı, BM25 getirme, HippoRAG-v2, MemGPT ve Mem0; belleksiz çubuk vurgulu, getirme çubukları koyu, bellek düzenleri çerçeveli. Doğru getirmede 49,2; 60,5; 65,1; 34,3; 32,6. Sınama anında öğrenmede 48,6; 44,5; 35,8; 40,8; 21,2. Uzun erim kavrayışında 46,2; 35,6; 36,2; 22,4; 20,7. Seçici unutmada 25,0; 25,5; 29,5; 15,5; 10,0. Altta modelin GPT-4o-mini, puanın her yetenekteki kümelerin ortalaması olduğu ve Mem0'ın daha iri parçalarla çalıştırıldığı yazılıdır.](assets/dort-yetenek-bes-duzen.svg "Şekil 3 — Dört yetenek, beş düzen: MemGPT ve Mem0 her yetenekte belleksiz modelin gerisinde")

Doğru getirmede dizinler önde: sözcük eşleşmesi 60,5, çizge 65,1, belleksiz model 49,2. Bu kümelerde geçmişler ortalama 197 bin ile 534 bin token arasında, yani belleksiz model geçmişin bir kısmını hiç görmüyor. Sığmayan geçmişte bir şey dışarıda kalacaktır. Kesme neyin kalacağına eskiliğe bakarak karar verir, getirme soruya bakarak; aradaki fark buradan geliyor. Tablo, uzun pencerenin getirmeden kötü olduğunu göstermez. Penceresi bir milyon token olan GPT-4.1-mini, 534 bin token'lık kitapların hepsini okuyunca 82,6, sözcük eşleşmesiyle 76,4 alıyor. Penceresi yetmeyen GPT-4o-mini'de sıra tersti: 59,0'a karşı 74,6. Yine bir milyonluk penceresi olan Gemini 2.0 Flash'ta ise getirme az farkla önde (67,2'ye karşı 70,8); pencere yettiğinde sıra modele göre değişiyor.

Öğrenmede ve bütünü kavramada belleksiz model öne geçiyor, ama iki iş birbirinden farklı. Etiketli örneklerden öğrenirken yer darsa soruya benzeyen birkaç örneği seçmek iyi iş görür: GPT-4.1-mini'ye iki yöntemle de yalnız 4 bin token verildiğinde getirme 83, geçmişin sonunu okumak 74 alıyor. Yer açıldıkça bu üstünlük eriyor. 40 bin token'da ikisi eşitleniyor (89 ve 90), 104 binde bütün örnekleri okuyan model öne geçiyor (88'e karşı 93). Romanı özetlerken seçmek yetmez, çünkü neyin önemli olduğu ancak hepsi okununca belli olur. Aynı ölçümde iki yöntem de 40 bin token'a kadar 20'nin altında kalıyor, 113 bin token'da 39 dolayına çıkıyor. Bir işe bellek kurmadan önce sorulacak soru bu: cevap birkaç parçada mı duruyor, bütünde mi?

MemGPT ve Mem0 ise dört yeteneğin dördünde de belleksiz modelin gerisinde. Aynı sınava MIRIX, Zep ve Cognee adlı üç bellek sistemi daha girdi; beşinin genel ortalaması 20,6 ile 28,3 arasında. Belleksiz modelinki 42,3, geçmişi dizine koyup arayan BM25 ile HippoRAG-v2'ninki 41,5 dolayında. Belleğin iki yerde kaybettirmesi bunu açıklamaya yardım eder. Birincisi yazarken: "testler geçti" diye not alan bellek hangi komutla geçtiğini yazmadıysa, bir hafta sonra komut sorulduğunda hiçbir arama onu geri getiremez. İkincisi okurken: kayıt depodadır, ama soru başka sözcüklerle gelir ya da arama eksik bir parça döndürür. Geçmişi olduğu gibi okuyan model, okuyabildiği kısımda iki kayba da uğramaz. Ham metinde arayan BM25 yalnız ikincisine açıktır.

2026 tarihli başka bir karşılaştırma iki kaybı ayrı ayrı yakaladı. 60 soruluk bir örneklemde bakılmış. HippoRAG-v2'nin çizgesi, ajanın adım numaralarını ve eylem adlarını olgu saymadığı için bir sınavda soruların yalnız yüzde 10'unun cevabını saklıyordu. Ham izi de tutan başka bir düzen cevapların yüzde 98'ini saklıyor, ama her soruda tek bir kısa not getirdiği için bütün geçmişi okuyan modelin yine gerisinde kalıyordu. Şekil 3'teki farkın ne kadarının bu iki kayıptan geldiği ise bilinmiyor: Mem0 maliyet yüzünden daha iri parçalarla çalıştırıldı ve parça boyu puanı çok oynatıyor.

Seçici unutma herkes için zor. Bu modelle çalışan düzenlerin en iyisi 29,5'te; doğru getirmede 65,1 alan çizge, iki adımlı güncelleme sorularında 5,0 alıyor. Unutmak, getirmenin tersi değil, getirmenin üstüne bir karardır. Testler B sunucusuna taşınmış olsun. "Testler nerede koşuyor?" sorusuna eski kayıt da yeni kayıt da yakındır; getirme ikisini de döndürür, seçmek için tarihlerine bakmak gerekir. "Testlerin süre sınırı kaç dakika?" sorusu daha zor. Önce taşınma kaydının geçerli olduğu görülecek, sonra B'nin sınırı aranacak, oysa soruda B'nin adı geçmiyor. "A'da sınır 10 dakika" kaydı ise soruya çok benziyor ve kendi başına hâlâ doğru. Onunla yetinen ajan 10 der; doğrusu B'nin sınırı, diyelim 30 dakika.

Bulmayı karar vermekten ayırmak işe yarıyor. 262 bin token'lık geçmişte GPT-4o-mini, getirilen on parçadan doğrudan cevap verince tek adımlı soruların yüzde 61'ini biliyor. Aynı model aynı parçalardan önce eşleşen bütün adayları çıkarıp sonra en yenisini seçince 82'sini. İki adımlıda bu yolla da 27'de kalıyor. Kayıtlarda tarih ya da sıra numarası yoksa bu seçim zaten yapılamaz.

## Belleğin disiplini

Önce bütün geçmişi okutmayı dene. Geçmiş pencereye sığıyorsa ve ona birkaç kez dönülecekse bu, bellek kurmaktan çoğu zaman daha doğru cevap verir. A-Mem'in notları bütün sohbeti geçmişti, ama orada okuyan GPT-4o-mini'ydi ve büyük fark zaman sorularındaydı. 2026 tarihli bir ön baskıda aynı sohbet kümesini GPT-5-mini okuyor: önüne bütün sohbet konunca soruların yüzde 92,9'unu, yalnız Mem0'ın süzdüğü olgular konunca 57,7'sini doğru cevaplıyor. Bütün geçmişi okutmanın doğruluk yönünden zayıf yanı, artık doğru olmayan gözlemlerin birikmesi. 48'deki ajanın eski gözlemlerini kısaltınca daha çok görev çözmesinin nedenlerinden biri bu olabilir.

Geçmiş pencereyi aşıyorsa ya da aynı geçmişe onlarca kez dönülecekse bellek kur. Bütün geçmişi okutmak bedelini her turda yeniden ister; bellek yazarken bir kez öder, sonra soru başına az token okutur. Aynı ön baskının hesabında, 100 bin token'lık bir geçmişte bellek onuncu tur dolayında ucuzluyor; hesapta o günün fiyatları ve önbellek indirimi var. Karşılığı doğruluktan ödeniyor: bu boydaki sohbetlerde GPT-5-mini bütün geçmişi okuyunca yüzde 82,4, Mem0'ın olgularını okuyunca 49,0 doğru cevap veriyor.

Kurduğun bellek yanlış cevap verdiğinde 39'daki sırayla bak. Cevap depoda duruyor mu? Durmuyorsa aramayı iyileştirmek boşunadır; yazma kuralını genişlet ya da ham kaydı da sakla. Duruyorsa geri geldi mi? Gelmediyse sorun aramada. Geldiyse eksik olan karardır: hangi kaydın geçerli olduğunu söyleyecek tarih yazılmış mı, model ona bakıyor mu?

### Sırada ne var

Buradaki her puan bir sınavın kararıydı: hangi sorular, hangi model, geçmişin ne kadarı. Bir belleğin ajanı iyileştirdiğini söyleyebilmek için önce ajanın işini başardığını ölçebilmek gerekir. Aynı görevi her seferinde başka yoldan yapan bir ajanda bunun nasıl ölçüleceği sıradaki makalenin konusu.

## Kaynakça

- Packer, C., Wooders, S., Lin, K., Fang, V., Patil, S. G., Stoica, I. & Gonzalez, J. E. (2023). *MemGPT: Towards LLMs as Operating Systems*. Hakemli olmayan ön çalışma (arXiv:2310.08560). [Bağlantı](https://arxiv.org/abs/2310.08560)
- Zhou, Z., Qu, A., Wu, Z., Kim, S., Prakash, A., Rus, D., Low, B. K. H. & Liang, P. P. (2026). *MEM1: Learning to Synergize Memory and Reasoning for Efficient Long-Horizon Agents*. ICLR 2026. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2026/hash/5fc8b3bdfbb9167b5144df5d3fae4616-Abstract-Conference.html)
- Zhao, A., Huang, D., Xu, Q., Lin, M., Liu, Y.-J. & Huang, G. (2024). *ExpeL: LLM Agents Are Experiential Learners*. AAAI 2024, 38(17), s. 19632–19642. [Bağlantı](https://doi.org/10.1609/aaai.v38i17.29936)
- Chhikara, P., Khant, D., Aryan, S., Singh, T. & Yadav, D. (2025). *Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory*. ECAI 2025. [Bağlantı](https://doi.org/10.3233/FAIA251160)
- Mem0 (2026). *mem0 deposu, README: Nisan 2026 bellek algoritması*. Erişim: 23 Aralık 2026. [Bağlantı](https://github.com/mem0ai/mem0)
- Xu, W., Liang, Z., Mei, K., Gao, H., Tan, J. & Zhang, Y. (2025). *A-Mem: Agentic Memory for LLM Agents*. NeurIPS 2025. [Bağlantı](https://papers.nips.cc/paper_files/paper/2025/hash/19909c36f51abc4856b4560aff3d36d6-Abstract-Conference.html)
- Gutiérrez, B. J., Shu, Y., Gu, Y., Yasunaga, M. & Su, Y. (2024). *HippoRAG: Neurobiologically Inspired Long-Term Memory for Large Language Models*. NeurIPS 2024. [Bağlantı](https://papers.nips.cc/paper_files/paper/2024/hash/6ddc001d07ca4f319af96a3024f6dbd1-Abstract-Conference.html)
- Gutiérrez, B. J., Shu, Y., Qi, W., Zhou, S. & Su, Y. (2025). *From RAG to Memory: Non-Parametric Continual Learning for Large Language Models*. ICML 2025, PMLR 267. [Bağlantı](https://proceedings.mlr.press/v267/gutierrez25a.html)
- Wang, Z. Z., Mao, J., Fried, D. & Neubig, G. (2025). *Agent Workflow Memory*. ICML 2025, PMLR 267. [Bağlantı](https://proceedings.mlr.press/v267/wang25bx.html)
- Zhong, W., Guo, L., Gao, Q., Ye, H. & Wang, Y. (2024). *MemoryBank: Enhancing Large Language Models with Long-Term Memory*. AAAI 2024, 38(17), s. 19724–19731. [Bağlantı](https://doi.org/10.1609/aaai.v38i17.29946)
- Hu, Y., Wang, Y. & McAuley, J. (2026). *Evaluating Memory in LLM Agents via Incremental Multi-Turn Interactions*. ICLR 2026. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2026/hash/fd1eff9dd295df50a41f2521942fa31d-Abstract-Conference.html)
- Chen, Z., Gu, J., Yin, J., Long, X., Zeng, S., Liu, X., Guo, K., Zhou, K. & Tang, J. (2026). *Exploring Cross-Scenario Generality of Agentic Memory Systems: Diagnostics and a Strong Baseline*. AACL 2026. [Bağlantı](https://aclanthology.org/2026.aacl-long.211/)
- Reddy, V. & Challaram, S. R. (2026). *Reliable Post-Retrieval Assembly for Agent Memory: Separating Evidence Extraction from Policy Execution*. Ön baskı (arXiv:2606.01435). [Bağlantı](https://arxiv.org/abs/2606.01435)
- Pollertlam, N. & Kornsuwannawit, W. (2026). *Beyond the Context Window: A Cost-Performance Analysis of Fact-Based Memory vs. Long-Context LLMs for Persistent Agents*. Ön baskı (arXiv:2603.04814). [Bağlantı](https://arxiv.org/abs/2603.04814)
