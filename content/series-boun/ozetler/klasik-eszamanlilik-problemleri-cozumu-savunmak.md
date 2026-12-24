---
article_id: "article_52ac6ec5-db5f-4042-831a-5cbad0b4901e"
slug: "klasik-eszamanlilik-problemleri-cozumu-savunmak"
source_hash: sha256:d7fd1251148eb721957b35176bc8fc025006473746ebc01bf4e4a393b079ade3
approved_at: 2026-12-24
explains: ["güvenlik özelliği", "canlılık özelliği"]
relies_on: ["iş parçacığı", "kilit"]
---

Eşzamanlı bir programı savunmak iki ayrı söz vermektir. **Güvenlik özelliği** kötü bir şeyin hiç olmayacağını, **canlılık özelliği** iyi bir şeyin eninde sonunda olacağını söyler. Her biri tek başına bedavadır: kimseyi içeri almayan program veriyi bozmaz, bütün kilitleri ve beklemeleri silen program kimseyi bekletmez. Biri ötekini getirmediği için ikisi ayrı ayrı gösterilir.

Tek öğelik bir tampon düşün: bir üretici koyuyor, iki tüketici alıyor, her erişim kilit altında. Tamponu boş bulan tüketici uyur; uyurken kilidi bırakır, uyanınca geri alır. Üretici bir öğe koyup birinciyi uyandırır, ama o çalışamadan ikinci tüketici öğeyi alır. Birinci, koşulu yalnız uyumadan önce `if` ile denetlediyse boş tampondan almaya kalkar: kötü şey oldu. Uyandırılmak, koşulun sağlanmış olabileceğini haber verir, hâlâ sağlandığını göstermez. `while` ile uyanan yeniden bakar. Artık her adımın koruduğu bir gerçek var: beklemeden çıkan kilidi tutuyor ve koşulu o anda doğru buldu, araya kimse giremez. İlk söz böyle, hiçbir adımın kötü duruma götüremeyeceği gösterilerek tutulur.

İkinci söz yine de bozulabilir. Herkes aynı kuyrukta uyusun. İki tüketici boş tamponu görüp uyur. Üretici bir öğe koyar, birini uyandırır, ikinci öğeye yer olmadığı için kendisi de uyur. Uyanan tüketici öğeyi alır ve üretici yerine öteki tüketiciyi uyandırır. İkisi de tamponu boş bulup uyur. Veri sağlam, ama üçü de uykuda. Üreticilerle tüketiciler ayrı kuyruklarda beklerse bildirim hep işi yapabilecek tarafa gider. İlerlemeyi, bekleyenin önündeki işin azaldığını göstererek ispatlarsın. Boş tampona öğe koyan, uyuyan varsa bir tüketici uyandırır; öğe varken tüketicilerin hepsi uyuyor olamaz. Uyanık olan gecikse bile her koyuşta boş yer azalır, yer bitince yalnız tüketici ilerleyebilir.

Donmanın bir yolu da beklerken, seni uyandıracak olanın ihtiyaç duyduğu şeyi tutmaktır. Kilidi bırakmadan öğe bekleyen tüketici, öğeyi koyacak üreticiyi o kilidin önünde bekletir. Yuvarlak masadaki beş filozof da böyle donar. Aralarında birer çatal vardır, yemek için iki yandaki çatal da gerekir; hepsi önce solundakini alırsa herkes tek çatalla komşusunu bekler. Biri önce sağındakini alırsa iki komşu ilk olarak aynı çatala uzanır ve beşi birden çatal tutamaz. Dördü birer çatal tutsa bile biri boştadır; çatal tutan komşusu onu da alıp yer ve masa çözülür.

Donmamak, herkese sıra gelmesini sağlamaz. Aynı anda çok okuyucuyu ama tek yazarı içeri alan kilitte, arkası kesilmeyen okuyucular yazarı sonsuza kadar bekletebilir. Yazar gelince yeni okuyucular kapıda tutulursa içeridekilerin sayısı yalnız azalır; her okuma bitiyor ve sıra hep başkasına verilmiyorsa yazar girer.

İki ilerleme ispatı da işletim sisteminin, hazır olan iş parçacığını eninde sonunda çalıştıracağını varsayar. Öncelikli işler yüzünden hiç çalıştırılmayan bir iş parçacığına, kod doğru olsa da ilerleme sözü verilemez. İlk söz bu varsayımı istemez. Denemek ise ikisinin de yerini tutmaz: sorunsuz biten bir koşuda donduran sıra denk gelmemiş olabilir.
