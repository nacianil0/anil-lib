---
article_id: article_26aa2b32-fed6-4268-b761-7bdb70a2349e
title: "Ses, Konuşma ve Gerçek Zamanlı Modeller"
slug: ses-konusma-ve-gercek-zamanli-modeller
category: multimodal-and-future
level: intermediate
reading_order: 82
summary: "Ses bir dil modeline hangi birimlerle girer, konuşan bir sistem cevabını nasıl zamanında yetiştirir? Sesin token'a çevrilmesini, tanımayı ve üretimi kurar, sonra insan sohbetinin hızının mimariyi nasıl zorladığını ölçümlerle izler."
tags:
  - ses
  - konusma-tanima
  - ses-tokenlari
  - gercek-zamanli
  - gecikme-butcesi
content_hash: sha256:67f4becab5c3f9c99138457ddd3d20c5fe39119e9606581a37a638f1527d7e92
classification_version: 1
classification_batch: 19
revised_at: "2026-12-24"
revision_note: "Gecikmeyi parça sayısının değil bekleyen adımın belirlediği gösterildi. Melez düzende koşulun yönü düzeltildi; %55,2'lik farkın nedeninin ayrıştırılmadığı eklendi."
---
## Konuşmanın bir bütçesi var

Birine "Yarın üçte gelebilir misin?" diye sor. "Olur" cevabı son hecenin hemen ardından gelir, bazen o hecenin üstüne biner. Tanya Stivers ve arkadaşları bu boşluğu 2009'da ölçtü: beş kıtadan on dilde, doğal sohbetlerin video kayıtlarında evet-hayır sorularıyla cevapları arasındaki süre. Dağılımın tepesi her dilde 0 ile 200 milisaniye arasında çıktı. On dilin ortak ortalaması **208 milisaniye**; dillerin ortalamaları Japoncada 7, Dancada 469.

208'i tuhaf yapan, cevabın hazırlığının bundan uzun sürmesidir. Bir resme bakıp adını söylemeye başlamak yaklaşık 600, basit bir cümleye başlamak yaklaşık 1.500 milisaniye alıyor (Levinson ve Torreira, 2015). Dinleyici hazırlığa ancak soru bitince başlasaydı tek sözcüklük cevap bile 600'den önce gelemezdi. Demek ki cevabını karşı taraf konuşurken hazırlıyor ve sözün nerede biteceğini önceden kestiriyor.

Bir sesli asistan için 208 hedef sayılmaz, yalnız bir karşılaştırma ölçüsüdür. Ölçülenler evet-hayır soruları, cevapların arasında baş sallamalar da var; aynı çalışmada "bilmiyorum" gibi soruyu cevaplamayan karşılıklar on dilin hepsinde daha geç geliyor. Kaçınılacak yer biraz ileride. Boşluk 600 milisaniyeyi bulunca dinleyen bunu isteksizlik diye okumaya başlıyor, 700 ve üstü ise çoğunlukla ret ve çekinceyle birlikte görülüyor.

Dil modelini böyle bir sohbete sokmak iki karar ister. Ses önce modelin işleyebileceği birimlere çevrilecek. Sonra bu birimler, cevap birkaç yüz milisaniyede başlayabilecek biçimde sıraya dizilecek.

## Sesin iki token ailesi

Ses bir **dalga biçimidir** (waveform): saniyede on binlerce kez ölçülmüş bir basınç değerleri dizisi. Saniyede 24.000 ölçümle, bir milyon token'lık bir pencere bile 42 saniyede dolar (1.000.000 ÷ 24.000). Diziyi kısaltmak gerekiyor, ama 81\. makaledeki görüntü yamaları gibi hazır bir parça yok; ses akar. Kısaltmanın iki yolu iki farklı şeyi korur.

Birinci aile **anlamsal token** (semantic token): sesin *ne söylediğini* taşıyan birimler. Dayandığı eğitimi Alexei Baevski ve arkadaşlarının 2020'deki wav2vec 2.0 çalışmasında görebilirsin. Ham ses bir evrişimli ağdan geçirilip kısa aralıkların temsillerine dönüştürülüyor, temsillerin bir kısmı gizleniyor ve model, gizlenen yerdeki doğru temsili bir dizi çeldirici arasından ayırt etmeyi öğreniyor. Kimse etiket yazmıyor; hedef, 8\. makaledeki gibi verinin kendisinden çıkıyor ve eğitim 53 bin saatlik etiketsiz sese kadar büyüyebiliyor. Çeldiriciler aynı kaydın başka yerlerinden seçiliyor. Konuşmacı ve oda hepsinde aynı olduğu için bunlar doğruyu ayırmaya yaramaz; model o anda hangi sesin geçtiğine bakmak zorunda kalır.

Buradan çıkan şey henüz token değil, sürekli sayılardan oluşan bir vektördür. Zalán Borsos ve arkadaşlarının AudioLM'i, benzer bir modelin vektörlerini 43\. makaledeki k-ortalamalarla 1.024 kümeye ayırıyor. Token, vektöre en yakın kümenin numarasıdır; saniyede 25 numara çıkar.

İkinci aile **akustik token** (acoustic token): sesin *nasıl duyulduğunu* taşıyan, yeniden sentezlenebilir kodlar. Kodek, sesi sıkıştırıp yeniden açan araçtır; Neil Zeghidour ve arkadaşlarının 2022'de yayımladığı SoundStream bunu sinir ağıyla yapan bir **sinir ses kodlayıcısı** (neural audio codec). Evrişimli bir kodlayıcı sesi kısa çerçevelere indiriyor, her çerçevenin vektörü **artık vektör kuantizasyonuyla** (önce bir kod defterine yuvarla, kalan hatayı ikinci kod defterine yuvarla, sonra üçüncüsüne) birkaç ayrık koda çevriliyor ve bir çözücü bunlardan sesi geri üretiyor.

Neden tek ve büyük bir defter değil? Saniyede 6.000 bit ve 75 çerçevede bir çerçeveye 80 bit düşer. Tek defterin bu 80 biti taşıması için 2⁸⁰, yani 1 trilyon kere 1 trilyondan çok satırı olması gerekirdi. Her biri 1.024 satırlık sekiz defter aynı 80 biti toplam 8.192 satırla taşır. Tek sayıyla izle: 0,70 birinci defterde 0,50'ye yuvarlanır; kalan 0,20 ikinci defterde 0,25'e. Toplam 0,75 olur, hata 0,20'den 0,05'e iner. 43\. makaledeki ürün kuantizasyonu vektörü parçalara bölüyordu, burada aynı vektörün kalanı yeniden yuvarlanıyor. SoundStream böylece saniyede 3 kilobitte, 12 kilobitlik klasik Opus kodeğinin kalitesini geçiyor ve bir telefon işlemcisinde gerçek zamanlı çalışıyor.

İki aileyi ayıran, ne kadar yer tuttukları değil, ne için eğitildikleridir. AudioLM'in yazarları ikisini aynı bütçede, saniyede 6.000 bitte karşılaştırdı. Geri kurulan sesin benzerlik puanı akustik token'da 3,9, anlamsalda 1,4 (yüksek iyi). Yalnız bir sesi farklı iki heceyi karıştırma oranında sıra döndü: akustik %17,8, anlamsal %5,6. Biri sesi, öteki sözü koruyor. AudioLM'in kullandığı anlamsal dizi bu denemedekinden çok daha kısa: 1.024 kümeden birinin numarası 10 bittir, saniyede 25 numara 250 bit eder. Orada bile karıştırma oranı %6,7'de kalıyor, benzerlik puanı 1,1'e iniyor. Akustik taraf ise 6.000 bitin tamamını kullanıyor ve dizilerin boyu bu yüzden çok farklı:

| Birim | Saniyede token |
| --- | --- |
| Aynı sözün İngilizce yazısı | 3-4 |
| Anlamsal token (AudioLM) | 25 |
| Moshi'nin kodeği (aşağıda) | 12,5 çerçeve × 8 kod = 100 |
| Akustik token (AudioLM) | 50 çerçeve × 12 kod = 600 |

On saniyelik bir cümle 250 anlamsal, 6.000 akustik token'dır. Cümlenin başıyla sonunu birbirine bağlamak 250 adımlık dizide kolay, 24 kat uzununda zordur. Yalnız akustik token'la eğitilen model bunu gösteriyor: konuşmacının sesini koruyor, ama söyledikleri çoğu kez anlamsız heceler. AudioLM'in **melez düzeni** bu yüzden bir sıra kurar. Önce bütün cümlenin anlamsal dizisi üretilir, sonra akustik token'lar bu diziye bakılarak üretilir, en sonda çözücü onları sese çevirir (Şekil 1). Üretimin kendisi 10\. makaledeki gibi token token ilerler, değişen yalnız sözlüktür.

![İki kutu ve altında üç adımlık bir akış. Anlamsal token: saniyede 25; eğitim hedefi gizlenen parçayı bulmak; söylenen sözü, uzun yapıyı ve çoğunlukla ritmi taşır; ondan kurulan sesin kalitesi 1,1, heceleri karıştırma oranı %6,7. Akustik token: saniyede 600; eğitim hedefi sesi geri kurmak; ses rengini, konuşmacıyı ve kayıt ortamını taşır; kalite 3,9, karıştırma oranı %17,8. Altta melez düzen: önce bütün cümlenin anlamsal dizisi üretilir, sonra akustik token'lar bu diziye bakılarak üretilir, en sonda çözücü sesi kurar.](assets/sesin-iki-token-ailesi.svg "Şekil 1 — İki token ailesi ve onları birleştiren melez düzen")

Sonuç, hiç yazı ya da etiket görmeden, üç saniyelik bir kaydın devamını aynı sesle ve tonlamayla getirebilen bir model. Aynı anlamsal diziden birkaç kez ses üretince hangi ailenin ne taşıdığı da görünüyor: ritim ve tonlama pek değişmiyor, konuşan kişi değişiyor.

## Tanımak: sesi yazıya çevirmek

Elinde bir kayıt ve onun yazısı var: "elli". Hangi harfin kaydın neresinde söylendiğini kimse işaretlemedi. Alex Graves ve arkadaşlarının 2006'daki yöntemi, CTC, modelden her kısa çerçeve için bir harf ya da "boş" simgesi ister ve sonucu iki kuralla okur: yan yana gelen aynı harfler tek harfe iner, sonra boşlar silinir. "eelli" böylece "eli" okunur, araya boş giren "el-li" ise "elli". Boş simgesi olmasa çift harf hiç yazılamazdı. Doğru hizalama bilinmediği için bir tanesi seçilmez. Aynı kelimeye okunan bütün yolların ("eli" için "eeli", "e-li", "elii"…) olasılıkları toplanır ve eğitim bu toplamı yükseltir.

CTC'nin açık bıraktığı yer yazımdır. Her çerçevenin tahmini ötekilerden bağımsızdır, model yazdığı harfi görmez. Bunun iki çaresi var. Ya çıktının yanına yazıyla eğitilmiş ayrı bir dil modeli konur ya da 6\. makaledeki dikkati kullanan bir kod çözücü, her harfi yazarken hem sesin ilgili yerine hem o ana kadar yazdığına bakar.

Bu parçanın ağırlığını görmek için bir ölçü gerekiyor. **Kelime hata oranı** (word error rate), değişen, atlanan ve fazladan eklenen kelimelerin toplamını doğru metnin kelime sayısına böler. "Yarın saat üçte gel" yerine "yarın üçte geldi" yazan sistem bir kelimeyi atlamış, birini değiştirmiştir: 2 ÷ 4 = %50.

Az önceki wav2vec 2.0, etiketsiz sesle eğitildikten sonra yalnız **on dakikalık** yazılı sesle ince ayar yapılınca, sesli kitaplardan kurulu LibriSpeech kümesinin iki test bölümünde %40,2 ve %38,7 hata yapıyor. Yanına yazıyla eğitilmiş bir dil modeli konunca hata %4,8 ve %8,2'ye iniyor. Dil modelsiz hâlin sık hataları payları ayırıyor: "all" yerine "al", "will" yerine "wil". Konuşma seslerini etiketsiz kayıtlar, hangi sesin hangi harf olduğunu on dakikalık etiket, kelimelerin yazılışını ise dil modeli öğretmiş.

Öteki yol **zayıf denetim**: çok miktarda, ama elle hazırlanmamış yazılı ses. Alec Radford ve arkadaşlarının 2023'te sunduğu Whisper, internetten toplanmış 680 bin saatlik ses-yazı eşleşmesiyle eğitiliyor. Yazılar olduğu gibi alınmıyor. Makine çıktısı olanlar, dili sesle tutmayanlar ve yinelenenler süzülüyor; kalan gürültüyü ölçek karşılıyor. Model hiç ince ayar yapılmadan (zero-shot) standart ölçütlerde çalışıyor.

Whisper'ın farkı kolay sınavda görünmüyor. En büyük modeli ile dil modelsiz büyük bir wav2vec 2.0, LibriSpeech'te 0,1 puan içinde eşit. Bu eşitlik karşılaştırmayı işe yarar kılıyor, çünkü 79\. makaledeki gibi daha iyi bir model her yerde daha iyidir; sağlamlık iddiası ancak referans puanı aynı olan modeller arasında kurulur. On iki başka kümede denetimli modelin hatası ortalama %29,3'e çıkıyor, Whisper'ınki %12,8'de kalıyor. Küme küme bakınca Whisper ortalama %55,2 daha az hata yapıyor.

Farkın büyüklüğü ölçüldü, nedeni ayrıştırılmadı. İki modelin eğitim verisi farklı, ama boyu da farklı (1.550 ve 317 milyon parametre), mimarisi de; Whisper'ın az önceki türden bir kod çözücüsü var. Tek açıklama boy olamaz: 39 milyon parametrelik en küçük Whisper, LibriSpeech'te çok geride kaldığı hâlde öteki kümelerde en iyi denetimli modelle başa baş gidiyor. Geniş veri güçlü bir aday, ama 81\. makalede görüntü modelleri için olası nedenler tek tek sınanmıştı, burada sınanmadı.

Az konuşulan dillerde böyle bir yığın yok ve Whisper'ın bir dildeki hatası büyük ölçüde o dilde kaç saat yazılı ses gördüğüne bağlı. Vineel Pratap ve arkadaşlarının 2024'teki çalışması iki yolu birleştiriyor: 1.406 dilde etiketsiz ön eğitim, 1.107 dilde tek bir tanıma modeli. Yanına bir dil modeli konunca, elli dört dilli bir ölçütte Whisper'ın %44,3'lük ortalama hatasına karşı %18,7'de kalıyor. Yazılı veri dinî metinlerin okunmuş kayıtlarından geliyor, yani kapsam genişken alan dar. Bu, 80\. makaledeki belgeye yazılması gereken türden bir koşul.

## Üretmek: yazıdan sese

Yazıdan sese giden hat uzun süre üç adımdan oluştu. Önce yazı okunuşa çevrilir: "Dr." "doktor", "15.30" "on beş otuz" olur. Sonra bir model bu okunuştan **mel spektrogram** çıkarır; bu, sesin kısa aralıklarda hangi frekansta ne kadar güçlü olduğunu gösteren bir çizelgedir. Çizelgede dalganın kendisi yoktur, onu geri kuran parçaya **vokoder** (vocoder) denir. Jonathan Shen ve arkadaşları 2018'de çizelgeyi doğrudan harflerden çıkardı, Jaehyeon Kim ve arkadaşları 2021'de son iki adımı tek modelde birleştirdi.

Akustik token'lar bu hattı da değiştirdi, çünkü metinden sese dönüşüm bir dil modelleme problemine indirgenebiliyor. Sanyuan Chen, Chengyi Wang ve arkadaşlarının VALL-E modeli, Alexandre Défossez ve arkadaşlarının kodeğinden çıkan token'larla ve 60 bin saatlik İngilizce sesle eğitildi. İsteme üç şey konur: daha önce hiç duyulmamış bir konuşmacının **üç saniyelik** kaydı, o kaydın yazısı ve okunacak yeni metin. Model yeni metnin akustik token'larını üretir, kodek onları o kişinin sesine çevirir. 23\. makaledeki örnekle öğrenmenin aynısıdır: ağırlıklara dokunulmaz, örneğin girdisi (yazı) ve çıktısı (ses) istemde durur.

Üç saniyelik kayıt, sesini kaybedecek birine kendi sesini saklayabilir. Aynı üç saniye, senin sesinle yakınını arayan bir dolandırıcıya da yeter. VALL-E'nin yazarları kişi taklidini ve sesle kimlik doğrulamanın aldatılmasını risk olarak kendileri yazıyor; 68\. makaledeki kötüye kullanım yollarına böylece bir yenisi ekleniyor.

## Ardışık hat ile uçtan uca

Klasik bir sesli asistan dört bileşenden oluşur: ses etkinliğini algılayıp konuşmanın bittiğine karar veren bir modül, konuşmayı yazıya çeviren bir tanıyıcı, yazıyla çalışan bir dil modeli ve cevabı sese çeviren bir sentezleyici. Böyle bir hat neden saniyelerce bekletebilir? İlk akla gelen cevap, dört parçanın çok olmasıdır.

Qingkai Fang ve arkadaşlarının ICLR 2025'te sunduğu ölçümler başka bir neden gösteriyor. İki parçalı bir hat, sesi doğrudan dinleyen bir dil modeli ile bir seslendirici, cevabın yazısı bitince seslendirmeye başlarsa ilk ses 5.324 milisaniyede çıkıyor: 4.274'ü yazı, 1.050'si seslendirme. Aynı iki parça her kelimeyi yazıldığı anda seslendirirse ilk ses 232 milisaniyede geliyor, yaklaşık 23 kat erken. Önce sorunun, sonra cevabın yazısını bitiren tek parçalı bir model ise en iyi hâlinde 4.930 milisaniye bekletiyor. İlk sesin gecikmesi, bitmesi beklenen işlerin toplamı ile ilk ses diliminin hesabından oluşuyor (Şekil 2).

![İki bölmeli çubuk grafik; birim milisaniye. Üst bölme ilk sesin ne zaman çıktığını gösterir. Yazı bitince seslendiren iki parça 5.324'te konuşur; bunun büyük bölümü dil modelinin, kalanı seslendirmenindir. Kelime kelime seslendiren aynı iki parça 232'de konuşur. Yazıyı önce bitiren tek model 4.930'da konuşur. Alt bölme sözün bittiği andan başlar. Sıralı tek model önce 500 sessizlik bekler, ilk sesi 236'da üretir, toplam 736 eder. İnsan evet-hayır sorusuna ortalama 208'de cevap verir. 600'deki kesik çizgi, boşluğun isteksizlik izlenimi vermeye başladığı yerdir.](assets/gecikme-butcesi.svg "Şekil 2 — İlk sesi geciktiren, parça sayısı değil beklemedir")

Beklememenin de bedeli var. Kelimeyi, cümlenin devamını görmeden seslendiren sistem duraklıyor ve yanılıyor: aynı ölçümde konuşma hızı saniyede 3,31 kelimeden 1,86'ya iniyor, seslendirme hatası %3,78'den %6,64'e çıkıyor.

Ardışık hattın akışla da çözülmeyen iki bedeli daha var. Birincisi bilgi kaybı: bir sonraki adıma yalnız yazı geçtiği için, anlamı değiştiren ama yazıya girmeyen her şey (duygu, vurgu, iç çekiş, gülme) tanıyıcıda siliniyor. Yazı sesin yerine geçmeyip yanında ilerleseydi bu kayıp olmazdı. İkincisi ve en az fark edileni yapısal: düzen konuşmayı konuşmacı sıralarına bölüyor, oysa gerçek sohbette söz kesilir, üst üste binilir, araya "hı hı" girer. Üst üste konuşma, konuşma süresinin %10-20'si dolayında; sıralara bölünmüş bir düzen bu payı hiç temsil edemez.

Fang ve arkadaşlarının kendi modeli LLaMA-Omni bilgi kaybını azaltıyor. Uçtan uca çalışıyor, yani ses arada yazıya çevrilmeden tek modele giriyor; model cevabın yazısını ve sesini birlikte üretiyor. İlk ses en iyi koşulda, tek kartta ve en küçük ses diliminde, 236 milisaniyede çıkıyor. Ama model hâlâ sırayla konuşuyor ve bu sayaç sözün bittiğine karar verildikten sonra işlemeye başlıyor. Kararın basit yolu sessizliği beklemektir; OpenAI'ın gerçek zamanlı arayüzünde Aralık 2026 itibarıyla varsayılan budur ve süresi 500 milisaniyedir. İkisini toplarsak (bizim hesabımız) 500 + 236 = 736 milisaniye eder. Modeli sonsuz hızlandırsan bile 500'ün altına inemezsin.

Bekleyişi kısaltmak da çare değil, çünkü insan cümlenin ortasında da susar. "Yarın… üçte gelebilir misin?" derken "yarın"dan sonra 400 milisaniye duraklarsan, 300 milisaniyelik eşik sözünü keser. 500'lük eşik kesmez, ama her cevabı yarım saniye geciktirir.

Bu ikilemden çıkmanın yolu beklemek yerine kestirmek. Erik Ekstedt ve Gabriel Skantze'nin 2022'deki çalışması sıra almayı bir tahmin problemi olarak kuruyor: model, önündeki kısa pencerede iki konuşmacının hangi anlarda ses çıkaracağını öngörmeyi öğreniyor. Bu hedef etiket gerektirmiyor, kayıttan kendiliğinden çıkıyor, yani 8\. makaledeki öz-denetim burada da işliyor. Öğrenilen model, sıranın değişeceğini ve araya girecek kısa onaylamaları ayrıca eğitilmeden kestirebiliyor, ama yanıldığı da oluyor. Sessizlik eşiğiyle çalışan bir sistem, cevaba ancak karşı taraf sustuktan sonra başlayabilir; kestiren bir sistem, insanın yaptığı gibi, karşı taraf konuşurken hazırlanabilir.

Alexandre Défossez ve arkadaşlarının 2024'te yayımladığı ve hakemli bir yerde çıktığını doğrulayamadığımız Moshi, sırayı baştan kaldırıyor. Model giren ve çıkan sesi **aynı anda**, iki ayrı token akışı olarak işliyor. Kendisi konuşurken de dinliyor, her an ya konuşma ya sessizlik üretiyor; araya girilince susabilmesi ve "hı hı" diyebilmesi buradan geliyor.

Böyle bir modelde AudioLM'in melez sırası iki yerde takılır. Bütün cümlenin anlamsal dizisi bitmeden ses çıkmaz. Üstelik o token'lar cümlenin devamı da görülerek hesaplanır, canlı sohbette devam ise henüz söylenmemiştir. Moshi ikinci engeli kodeğinde kaldırıyor: anlamsal kod yalnız o ana kadarki sesten çıkıyor. Birincisini de sırayı cümle boyunca değil, her çerçevenin içinde kurarak aşıyor. Kodek saniyede 12,5 çerçeve çıkarıyor ve her çerçevede bir anlamsal, yedi akustik kod var. Büyük model çerçeve başına bir kez çalışıyor, sekiz kodu küçük bir model sırayla yazıyor. Moshi söyleyeceği sözün yazısını da sesten hemen önce üretiyor; bu yazı kaldırılınca, sesle sorulan TriviaQA bilgi sorularında başarısı %22,8'den %7,3'e düşüyor.

Bildirdiği 160 milisaniyelik kuramsal gecikme bu kuruluştan çıkıyor. Bir çerçeve 1.000 ÷ 12,5 = 80 milisaniyedir ve model dinlemediği çerçeveyi işleyemez. Akustik kodlar anlamsal kodun bir çerçeve gerisinden gelince ses belirgin biçimde iyileşiyor; bu da ikinci 80. Demek ki uzun çerçeve, cevabın başlayabileceği en erken anı geciktirir. Karşılığında hesaba zaman kazandırır: gerçek zamanlı ses baştan sona adım adım üretimdir ve 26\. makaledeki gibi her adımda bütün ağırlıklar bellekten yeniden okunur. Saniyede 75 çerçevede bu okumaya 13 milisaniye kalırdı, 12,5 çerçevede 80 kalıyor. Bir çerçevenin hesabı süresini aşarsa ses kesilir.

160'ı insanın 208'iyle yan yana koyma. Biri tasarımın izin verdiği en kısa süre, öteki sözün bittiğine karar vermeyi de içeren gerçek bir boşluk. Yazarlar pratikte 200 milisaniye bildiriyor; sıra almayı ölçen Full-Duplex-Bench sınavının iki ayrı çalıştırmasında (sınavın kendi makalesi, 2025; D2 makalesi, 2026) Moshi'nin cevabı 265 ve 615 milisaniyede başlıyor. Tek modelin bilgi tarafında da bedeli var. Moshi'nin üzerine kurulduğu metin modeli, TriviaQA'yı yazıyla cevaplarken %56,4 alıyor; Moshi sesle %22,8. Parçalı hat istediği metin modelini olduğu gibi takabilir ve hâlâ seçilmesinin bir nedeni bu olabilir (bizim çıkarımımız).

## Ne ölçülüyor

Kelime hata oranı sıfıra inmiş bir sistem düşün. Yine de kötü bir sesli asistan olabilir: doğru yazdığı cümleyi yanlış anlar, gecikmeyle cevaplar ya da sen düşünmek için durduğunda söze girer. Bu oran yalnız tanıma halkasını ölçer. Duygu ve vurgu yazıya geçmediği için kusursuz bir transkript bile onları kaybetmiş olur. Öteki halkalar kendi ölçülerini ister (Şekil 3).

![Dört satırlı tablo; her satırda katman, ölçüsü ve tarihli bir örnek sonuç var. Tanıma: kelime hata oranı, yani değişen, atlanan ve eklenen kelimeler; Whisper, 2023, sesli kitapta %2,7, öteki kümelerde ortalama %12,8. Temsil: dondurulmuş temsil ve küçük başlıklarla on görev; SUPERB, 2021, bütün modellere aynı yordam ve tek sıralama. Anlama: konuşma, çevre sesi ve müzikte 27 beceri; MMAU, 2024, insan 82,23, en iyi model 54,90. Etkileşim: cevabın gecikmesi ve duraklarda söze girme; Full-Duplex-Bench, 2025, Moshi 265 ms ve durakların %98,5'i.](assets/ses-olcutlerinde-ne-olculuyor.svg "Şekil 3 — Dört ölçüm katmanı ve her birinden tarihli bir sonuç")

Temsil katmanında Shu-wen Yang ve arkadaşlarının 2021'de sunduğu SUPERB var. Öz-denetimle eğitilmiş modelin temsili dondurulur, üstüne göreve özgü küçük bir başlık takılır ve on ayrı görevde aynı yordamla ölçülür. Yordam aynı olduğu için karşılaştırma adil, ama 71\. makaledeki uyarı burada da geçerli: hangi on görevin seçildiği, ölçülen şeyi tanımlıyor.

Anlamayı S Sakshi ve arkadaşlarının MMAU'su ölçüyor: konuşma, çevresel ses ve müzikte 27 beceriye yayılan 10 bin ses klibi ve insan yazımı soru-cevap çiftleri. 2024'teki ilk sürümün bin soruluk küçük bölümünde insan 82,23, en güçlü model 54,90 aldı. Sorular Mayıs 2025'te yenilendi ve Aralık 2026 itibarıyla en yüksek sonuç yenilenmiş küçük bölümde 82,60. Buradan "model insanı geçti" sonucu çıkmaz, çünkü 82,23 eski sorulara ait, yenilenmiş bölüm için bildirilmiş bir insan puanı bulamadık. Çıkan sonuç, ölçütün 71\. makaledeki gibi dolmaya yaklaştığı. Daha zor sorularla kurulan MMAU-Pro'da 2025'te insan 77,9, Gemini 2.5 Flash 59,2 aldı.

Son katman etkileşim. Guan-Ting Lin ve arkadaşlarının 2025'teki Full-Duplex-Bench'i, sistemin sırayı zamanında alıp almadığına, araya girilince susup susmadığına ve karşı taraf duraklayınca bekleyip beklemediğine bakıyor. Bunların ayrı ölçülmesi gerektiğini Moshi'nin bu sınavdaki sonucu gösteriyor. Sırayı 265 milisaniyede alıyor, ama cümle ortasına konan yapay durakların %98,5'inde de söze giriyor. Yalnız gecikmesine baksaydın iyi bir sohbet ortağı sanırdın.

## Sesin disiplini

Sesli bir sistem yavaşsa parçalarını sayma, hangi adımın neyin bitmesini beklediğini yaz; ilk sesin ne zaman çıkacağını o liste söyler. Cevap doğru ama tonu yanlışsa, hangi adıma yalnız yazı geçtiğine bak.

Canlı sohbet yoksa bütçe de yoktur. Bir kaydı yazıya dökerken, altyazı ya da sesli kitap hazırlarken bütün cümleyi beklemek daha iyi sonuç verir; ardışık hat burada kusur olmaktan çıkar.

### Sırada ne var

Buraya kadar görüntüyü de sesi de token'a çevirip dil modeline anlattık. Görüntü üretirken de token token mi gitmek gerekir?

## Kaynakça

- Stivers, T., Enfield, N. J., Brown, P., Englert, C., Hayashi, M., Heinemann, T., Hoymann, G., Rossano, F., de Ruiter, J. P., Yoon, K.-E. & Levinson, S. C. (2009). *Universals and cultural variation in turn-taking in conversation*. PNAS 106(26), s. 10587–10592. [Bağlantı](https://doi.org/10.1073/pnas.0903616106)
- Levinson, S. C. & Torreira, F. (2015). *Turn-taking in human communication and its implications for language processing*. Frontiers in Psychology 6, 731. [Bağlantı](https://doi.org/10.3389/fpsyg.2015.00731)
- Baevski, A., Zhou, H., Mohamed, A. & Auli, M. (2020). *wav2vec 2.0: A Framework for Self-Supervised Learning of Speech Representations*. NeurIPS 2020. [Bağlantı](https://papers.nips.cc/paper_files/paper/2020/hash/92d1e1eb1cd6f9fba3227870bb6d7f07-Abstract.html)
- Borsos, Z., Marinier, R., Vincent, D., Kharitonov, E., Pietquin, O., Sharifi, M., Roblek, D., Teboul, O., Grangier, D., Tagliasacchi, M. & Zeghidour, N. (2023). *AudioLM: a Language Modeling Approach to Audio Generation*. IEEE/ACM Transactions on Audio, Speech, and Language Processing 31. [Bağlantı](https://doi.org/10.1109/TASLP.2023.3288409)
- Zeghidour, N., Luebs, A., Omran, A., Skoglund, J. & Tagliasacchi, M. (2022). *SoundStream: An End-to-End Neural Audio Codec*. IEEE/ACM Transactions on Audio, Speech, and Language Processing 30. [Bağlantı](https://doi.org/10.1109/TASLP.2021.3129994)
- Défossez, A., Mazaré, L., Orsini, M., Royer, A., Pérez, P., Jégou, H., Grave, E. & Zeghidour, N. (2024). *Moshi: a speech-text foundation model for real-time dialogue*. Hakemli bir yerde yayımlandığı doğrulanamadı; okunan sürüm arXiv:2410.00037. [Bağlantı](https://arxiv.org/abs/2410.00037)
- Graves, A., Fernández, S., Gomez, F. & Schmidhuber, J. (2006). *Connectionist Temporal Classification: Labelling Unsegmented Sequence Data with Recurrent Neural Networks*. ICML 2006. [Bağlantı](https://doi.org/10.1145/1143844.1143891)
- Radford, A., Kim, J. W., Xu, T., Brockman, G., McLeavey, C. & Sutskever, I. (2023). *Robust Speech Recognition via Large-Scale Weak Supervision*. ICML 2023. [Bağlantı](https://proceedings.mlr.press/v202/radford23a.html)
- Pratap, V., Tjandra, A., Shi, B., Tomasello, P., Babu, A., Kundu, S., Elkahky, A., Ni, Z., Vyas, A., Fazel-Zarandi, M., Baevski, A., Adi, Y., Zhang, X., Hsu, W.-N., Conneau, A. & Auli, M. (2024). *Scaling Speech Technology to 1,000+ Languages*. Journal of Machine Learning Research 25. [Bağlantı](https://www.jmlr.org/papers/v25/23-1318.html)
- Shen, J., Pang, R., Weiss, R. J., Schuster, M., Jaitly, N., Yang, Z., Chen, Z., Zhang, Y., Wang, Y., Skerry-Ryan, R., Saurous, R. A., Agiomyrgiannakis, Y. & Wu, Y. (2018). *Natural TTS Synthesis by Conditioning WaveNet on Mel Spectrogram Predictions*. IEEE ICASSP 2018. [Bağlantı](https://doi.org/10.1109/ICASSP.2018.8461368)
- Kim, J., Kong, J. & Son, J. (2021). *Conditional Variational Autoencoder with Adversarial Learning for End-to-End Text-to-Speech*. ICML 2021. [Bağlantı](https://proceedings.mlr.press/v139/kim21f.html)
- Chen, S., Wang, C., Wu, Y., Zhang, Z., Zhou, L., Liu, S., Chen, Z., Liu, Y., Wang, H., Li, J., He, L., Zhao, S. & Wei, F. (2025). *Neural Codec Language Models are Zero-Shot Text to Speech Synthesizers*. IEEE Transactions on Audio, Speech and Language Processing, 33, s. 705–718. [Bağlantı](https://doi.org/10.1109/TASLPRO.2025.3530270)
- Défossez, A., Copet, J., Synnaeve, G. & Adi, Y. (2023). *High Fidelity Neural Audio Compression*. Transactions on Machine Learning Research (2023). [Bağlantı](https://openreview.net/forum?id=ivCd8z8zR2)
- Fang, Q., Guo, S., Zhou, Y., Ma, Z., Zhang, S. & Feng, Y. (2025). *LLaMA-Omni: Seamless Speech Interaction with Large Language Models*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/90d1fc07f46e31387978b88e7e057a31-Abstract-Conference.html)
- OpenAI (2026). *Realtime API başvurusu: client secrets*; `server_vad` ayarının varsayılan sessizlik süresi, 23 Aralık 2026'da bakıldı. [Bağlantı](https://developers.openai.com/api/reference/cli/resources/realtime/subresources/client_secrets/index.md)
- Ekstedt, E. & Skantze, G. (2022). *Voice Activity Projection: Self-supervised Learning of Turn-taking Events*. Interspeech 2022. [Bağlantı](https://www.isca-archive.org/interspeech_2022/ekstedt22_interspeech.html)
- Lin, G.-T., Lian, J., Li, T., Wang, Q., Anumanchipalli, G., Liu, A. H. & Lee, H. (2025). *Full-Duplex-Bench: A Benchmark to Evaluate Full-duplex Spoken Dialogue Models on Turn-taking Capabilities*. ASRU 2025. [Bağlantı](https://arxiv.org/abs/2503.04721)
- Chang, C.-K., Liu, A. H., Kingsbury, B., Kuehne, H., Feris, R., Thomas, S., Glass, J. & Chang, K.-W. (2026). *D2: High-Capability Full-Duplex Spoken Language Models from Half-Duplex Backbones*. Hakemli bir yerde yayımlandığı doğrulanamadı; okunan sürüm arXiv:2610.17124. [Bağlantı](https://arxiv.org/abs/2610.17124)
- Yang, S., Chi, P.-H., Chuang, Y.-S., Lai, C.-I. J., Lakhotia, K., Lin, Y. Y., Liu, A. T., Shi, J., Chang, X., Lin, G.-T., Huang, T.-H., Tseng, W.-C., Lee, K., Liu, D.-R., Huang, Z., Dong, S., Li, S.-W., Watanabe, S., Mohamed, A. & Lee, H. (2021). *SUPERB: Speech Processing Universal PERformance Benchmark*. Interspeech 2021. [Bağlantı](https://www.isca-archive.org/interspeech_2021/yang21c_interspeech.html)
- Sakshi, S., Tyagi, U., Kumar, S., Seth, A., Selvakumar, R., Nieto, O., Duraiswami, R., Ghosh, S. & Manocha, D. (2025). *MMAU: A Massive Multi-Task Audio Understanding and Reasoning Benchmark*. ICLR 2025. [Bağlantı](https://proceedings.iclr.cc/paper_files/paper/2025/hash/d36f208919582785db965fe648b9fe59-Abstract-Conference.html)
- MMAU (2026). *Leaderboard, MMAU-v05.15.25*. 23 Aralık 2026'da bakıldı. [Bağlantı](https://sakshi113.github.io/mmau_homepage/)
- Kumar, S. ve ark. (2025). *MMAU-Pro: A Challenging and Comprehensive Benchmark for Holistic Evaluation of Audio General Intelligence*. Okunan sürüm arXiv:2508.13992. [Bağlantı](https://arxiv.org/abs/2508.13992)
