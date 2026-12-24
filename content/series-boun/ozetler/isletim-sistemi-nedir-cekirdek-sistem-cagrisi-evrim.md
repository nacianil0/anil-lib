---
article_id: "article_71e9e26c-46c7-4b5d-a23c-49c74dd0323c"
slug: "isletim-sistemi-nedir-cekirdek-sistem-cagrisi-evrim"
source_hash: sha256:8497833f55ea55db7360690520a11a36c3facf7e74d68008d587b66942e1e1ea
approved_at: 2026-12-24
explains: ["çekirdek", "kullanıcı kipi", "sistem çağrısı", "zamanlayıcı kesmesi"]
relies_on: []
---

Bir program işlemcide doğrudan koşarken işletim sistemi o işlemcide koşmuyordur; makineyi yine de elinde tutar, çünkü donanım yetkiyi yalnız onun önceden seçtiği adreste yükseltir ve program hiçbir şey istemese de işlemciyi belirli aralıklarla o adrese götürür. Doğrudan koşmak hızlıdır, ama her komuttan önce araya girip bakacak bir yazılım bırakmaz. Yasakları bu yüzden komutu yürüten donanım uygular.

İşlemcinin iki kipi vardır. Programlar **kullanıcı kipinde** koşar. Başkalarına karşı kurulan korumayı kaldırabilecek komutlar, örneğin aygıta doğrudan yazmak ya da bellek izinlerini değiştirmek, yalnız çekirdek kipinde çalışır. O kipte koşan yazılıma **çekirdek** denir. Bellek ayrıca denetlenir: donanım her erişimde adresi çekirdeğin kurduğu izinlerle karşılaştırır, kip de bu izinleri programların değiştirmesini önler.

Makineyi bırakmak istemeyen bir program düşün. Önce diske doğrudan yazmayı denesin. Donanım komutu yürütmez, denetimi çekirdeğe verir; çekirdek de çoğunlukla programı sonlandırır. Diske yazmanın izinli yolu sistem çağrısıdır: program istediği hizmetin numarasını ve verisinin adresini bilinen yerlere koyar, sonra tuzak denen özel komutu yürütür. Tuzak tek adımda hem kipi yükseltir hem çekirdeğin açılışta bildirdiği adrese gider. İki iş ayrılsaydı koruma çökerdi. Yalnız kip yükselseydi, sıradaki komut hâlâ programın komutu olur ve çekirdek yetkisiyle çalışırdı. Adresi program seçseydi, izin denetiminin hemen sonrasına atlardı.

Program bu kez dosyasına yazmak istesin, ama çağrıya çekirdeğin belleğinden bir adres versin. Baytları dosyaya çekirdek kendi yetkisiyle kopyalar; adrese bakmazsa gizli veriyi programa kendi eliyle verir. Donanım girişin yerini korur, gelen isteği denetlemek çekirdeğe kalır.

Program sonunda hiçbir şey istemeden sonsuz döngüye girsin. Ne tuzak ne yasak komut vardır, denetimin döneceğinin güvencesi yoktur. Bu yüzden çekirdek açılışta bir saat kurar. Saat belirli aralıklarla işlemciyi elindeki işten alır ve yine çekirdeğin bildirdiği adrese götürür; buna zamanlayıcı kesmesi denir. Aralık 10 ms ise çekirdek en geç 10 ms sonra yeniden işlemcidedir ve sırayı başkasına verebilir. Güvence üç yasağa birden dayanır: program saati durduramaz, işlemcinin kesmelere kulak vermesini engelleyemez, girişin adresini değiştiremez. Bu yollardan biri açık kalırsa program önce onu kullanır, sonra döngüye girer; onu ancak makineyi yeniden başlatarak durdurursun.

Bedeli, çekirdeğin her kesmede harcadığı sürenin aralığa oranıdır. Kesme başına 1 mikrosaniye, 10 ms aralıkta işlemcinin on binde birini alır. Aralığı 10 mikrosaniyeye indirirsen onda birini alır; bu yüzden aralık, kesmenin süresinden çok uzun tutulur.

İki kip, denetlenmemiş kod işlemcide doğrudan koştuğu için gerekir. Kodu bir yorumlayıcı yürütüyorsa ya da çekirdek onu yüklemeden önce bütün yollarını izleyip doğruluyorsa, yalıtımı yazılım da kurabilir. Kip çekirdeği kendi hatasından korumaz: kesmeleri kapatmışken takılan bir çekirdeği saat de geri alamaz, makine çoğunlukla donar.
