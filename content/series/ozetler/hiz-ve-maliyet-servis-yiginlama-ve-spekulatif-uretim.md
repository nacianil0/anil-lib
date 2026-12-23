---
article_id: "article_a4244401-5d43-47ed-9e0a-ffe4b3634e36"
slug: "hiz-ve-maliyet-servis-yiginlama-ve-spekulatif-uretim"
source_hash: sha256:faccf7c2a4a99df0595dfade180863790208a09ee341d395823120c564ff341c
approved_at: 2026-12-24
explains: ["iş hacmi", "sürekli yığınlama", "spekülatif üretim"]
relies_on: ["dil modeli", "token", "parametre", "istem", "anahtar-değer önbelleği"]
---

Dil modeli cevap yazarken her token için bütün ağırlıklarını, yani eğitimde ayarlanmış sayılarını bellekten bir kez okur; hesabı da bu okuma sürerken yapar. Okuma hesaptan yüzlerce kat uzun sürdüğü için adımın süresini okuma belirler. Araya sıkıştırılan ek hesap, çip dolana kadar süreye bir şey eklemez; modeli hızlı ve ucuz çalıştırmanın yolu bu boşluğu doldurmaktır.

13 milyar parametreli bir model düşün. Çip ağırlıkları yaklaşık 22 milisaniyede okuyor ve o sürede 229 token'lık hesap yapabiliyor. Tek kullanıcı saniyede 46 token alır ve hesabın 229'da birini kullanır. On altı kişinin isteği bir yığında toplanıp aynı okumayı paylaşırsa her biri yine yaklaşık 46 token alır, ama çipten saniyede 738'e kadar token çıkar. Bir saniyede çıkan bu toplam işe iş hacmi denir. Kart saatle kiralandığı için token başına maliyet de on altıda bire yaklaşır. Tek kişinin akışı ise hızlanmaz, çünkü her yeni token'ı yine tam bir okuma bekler.

Paylaşmayı zorlaştıran, cevapların aynı anda bitmemesidir. Yığın sabit tutulursa erken biten de yeni gelen de en uzun cevabı bekler. Yığın büyüdükçe içine çok uzun bir cevabın düşme olasılığı artar, bu yüzden küçük tutulur. **Sürekli yığınlama** kimin çalışacağına her adımda karar verir: biten çıkar, yerine yeni gelen girer. Yığın böylece kimseyi bekletmeden büyür.

Yeni gelenin istemi okunurken binlerce token bir arada işlenir ve süreyi bu kez hesap belirler. 5.000 token'lık bir istem öne alınırsa hesabı 5.000 ÷ 229, yani 22 adım sürer ve on altı kişinin cevabı yarım saniye donar. Oysa on altı kişi 229'luk yerin 16'sını kullanır. İstem 213'lük parçalara bölünüp kalan yere konursa 24 adımda okunur ve kimse donmaz; bedeli, yeni gelenin ilk kelimesini biraz geç almasıdır.

Tek kullanıcı varken okumayı paylaşacak kimse yoktur. **Spekülatif üretim** boşluğa onun kendi cevabının devamını koyar: küçük bir taslak model sıradaki yedi token'ı tahmin eder, büyük model hepsini tek okumada denetler. Yazarken her token bir öncekini bekler; yedi tahmin hazır durunca büyük model hepsini istem okur gibi birden işler. Taslak bir token'ı yüz denemenin 70'inde öneriyor, büyük model 50'sinde seçecekse bu önerilerin yedide ikisi rastgele geri çevrilir, yerlerine taslağın az önerdikleri konur. Token'lar böylece büyük modelin kendi seçeceği sıklıkta çıkar. Kötü taslak cevabı bozmaz, yalnız daha az kazandırır, çünkü geri çevrilen tahminden sonrakiler atılır. Daha isabetli taslak da her zaman daha iyi değildir, çünkü büyük taslağın tahmini de uzun sürer: bir ölçümde 77 milyon parametreli taslak 2,6 kat, ondan isabetli 800 milyonluk taslak 1,4 kat hızlandırdı.

Bütün bunlar hesapta boş yer olmasına dayanır. Uzun istemler art arda okunurken ya da belleğe yüzlerce kısa sohbet sığabildiğinde hesap dolar ve eklenen her iş adımı uzatır. Belleğin dolması başkadır. Her sohbet, okunmuş token'lardan hesaplananları saklayan önbelleğiyle yer kaplar; bu örnekte dört uzun sohbet belleği doldurur, hesabın ise 229'da dördünü kullanır. Orada yığın büyüyemez, tahmine ise hâlâ yer vardır.
