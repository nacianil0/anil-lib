---
article_id: "article_d744e106-9960-42fc-9d48-922c4a35e94c"
slug: "ayrisan-gecmisi-birlestirmek-merge-rebase-squash"
source_hash: sha256:eba05e45e7d164f30ab1149d21fadb0d42f84be5c5155d37788867a9b455fb68
approved_at: 2026-12-24
explains: ["birleştirme tabanı", "birleştirme çatışması", "birleştirme commit'i", "rebase", "squash"]
relies_on: ["commit", "ebeveyn", "commit kimliği", "dal", "ata", "imaj"]
---

İki dalı bir araya getirirken seçtiğin yöntem, dosyalar aynı çıksa bile Git'in geçmişe ne kaydettiğini değiştirir; bir sonraki birleştirme de "bu yama içeride mi?" sorusu da o kayda bakar.

Kayıt önemli, çünkü Git iki ucu yalnız birbirine bakarak birleştiremez. Bir uçta ayar 1, öbüründe 2 ise hangisi kalmalı? Biri 1'i 2 yapmış da olabilir, öbürü 2'yi 1 yapmış da. Git bu yüzden iki ucun ortak atasına, **birleştirme tabanına** bakar. Tabanda 1 yazıyorsa değişikliği 2 yazan taraf yapmıştır ve sonuca 2 girer. İki taraf aynı yeri tabana göre farklı değiştirdiyse Git seçim yapmaz, kararı sana bırakır; buna birleştirme çatışması denir.

Üç yöntem bu ortak atayı farklı etkiler. Birleştirme commit'i iki ucu da ebeveyn yapar. Dalın commit'leri kendi kimlikleriyle geçmişe girer, sonucun atası olur ve bir sonraki birleştirmenin tabanı dalın son birleşen ucuna ilerler. Squash, dalın bütün değişikliğini tek bir yeni commit'e yazar ve dala hiçbir bağ kurmaz. Rebase, dalın commit'lerini sırayla hedefin üstüne yeniden uygular. Getirdikleri değişiklik aynı kalır, ama bir commit'in kimliği ebeveyninden de hesaplandığı için hepsi yeni kimlik alır; eskileri yeni geçmişin dışında kalır.

Bir fatura dalı düşün. KDV'yi "toplam" olarak gösteren yeni bir dosya ekliyor ve squash ile `main`'e giriyor. Geliştirici aynı dalda devam edip o satırı "oran" yapıyor ve yeni birleştirmede çatışma çıkıyor; oysa iki satırı da kendisi yazdı. Git'in kaydında dal `main`'e hiç girmedi. Taban, squash'tan önceki `main`'de duruyor ve o commit'te dosya yok. Git bu yüzden iki tarafın aynı dosyayı ayrı ayrı eklediğini görüyor, "toplam"ın dalın eski hâli olduğunu bilemiyor. Dal birleştirme commit'iyle girseydi taban "toplam" yazan uca ilerlerdi, satırı tek tarafın değiştirdiği görülür ve çatışma çıkmazdı. Squash ile giren dal bu yüzden kapatılır, yeni iş güncel `main`'den açılan yeni bir dalda yapılır. Devam eden iş o dosyaya dokunmasaydı çatışma da çıkmazdı, ama eski commit'ler yeni işmiş gibi yine listelenirdi.

Yeni kimliğin bedelini, eskisine dayananlar öder. Arkadaşın commit'lerinin üstüne iş kurduysa, sen rebase yapınca onun işi artık dalda olmayan bir geçmişe bağlı kalır. İncelemeler ve imajların kaynak kaydı da eski kimliği gösterir. Başkasının dayandığı bir dala `main`'deki yenilikler bu yüzden birleştirme commit'iyle alınır. Commit yalnız sendeyse bu bedel yoktur, rebase geçmişi tek çizgide tutar. Squash da yeni kimlik yazar: yama kendi dalından böyle girdiyse dalın ucunu sorduğunda Git "hayır" der; `main`'de aldığı kimliği sormalısın.

Ata bağı, commit'in geçmişte olduğunu gösterir; değişikliğin dosyada durduğunu göstermez. `main` bir satırdaki güvenlik açığını kapatmış, senin dalın aynı satıra bir seçenek eklemiş olsun. Çatışmada "benimki daha yeni" diyerek kendi satırını seçersen yama dosyadan silinir, Git ise yama commit'i için yine "evet, ata" der. Tabana baksaydın iki ayrı değişiklik görür, ikisini birden korurdun. Üstelik yama çatışma çıkmadan da düşebilir. Dalın yamayı bir commit'le almış, başka bir commit'le kaldırmış olsun. Rebase ilkini, aynı değişiklik `main`'de var diye atlar, ikincisini uygular. Birleştirme commit'i ve squash dalın yalnız son hâline bakar; yamanın dosyası tabandakiyle aynı olduğu için yama kalır. Hangi yöntemi seçersen seç, yamanın hâlâ iş gördüğünü birleşmiş sonuca karşı koşan bir test gösterir.
