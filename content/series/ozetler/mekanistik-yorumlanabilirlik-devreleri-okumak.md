---
article_id: "article_12592572-a4cf-41d1-af7c-23aa380652c6"
slug: "mekanistik-yorumlanabilirlik-devreleri-okumak"
source_hash: sha256:36b094a7231d95585e1c27f4313e21fbefd7a8dc192a483a270439d0c5b954e0
approved_at: 2026-12-24
explains: ["mekanistik yorumlanabilirlik", "devre", "artık akış"]
relies_on: ["dil modeli", "model", "katman", "vektör", "dikkat başı"]
---

Bir dil modelinin içinde bir bilgiyi okuyabilmek, modelin o bilgiyi kullandığını göstermez, çünkü modeller işlerine yaramayan bilgileri de ara hesaplarında taşıyabilir. Kullanımı görmek için bir parçaya dokunup cevaba ne olduğuna bakmak gerekir. Modelin parçaları katmanlar ve dikkat başlarıdır; bir dikkat başı, metnin başka yerlerine bakıp oradan bilgi taşıyan küçük bir hesaptır. Bir davranışı üretenleri böyle dokunarak arayan alana **mekanistik yorumlanabilirlik** denir.

GPT-2'nin küçük sürümüne İngilizce olarak "Mary ile John dükkâna gitti, John bir içecek verdi; kime?" anlamında bir cümle verildiğinde model "Mary" der. Bunu tek bir parça yapmaz. Her kelimenin konumunda, ilk katmandan sonuncuya taşınan ortak bir vektör vardır. Parçalar bu vektörden okur ve sonuçlarını silmeden üstüne ekler; buna artık akış denir. Erken bir baş, ikinci John'un konumuna "bu ad daha önce geçti" notunu yazar. Orta katmandaki başlar notu okuyup cümlenin sonuna "John'a bakma" yazar. Geç başlar aynı konumdan geriye, adlara bakar; John bastırıldığı için Mary'ye yönelir ve onu çıktıya kopyalar. Bir davranışı taşıyan böyle bir yazma ve okuma zincirine **devre** denir.

Zincir sondan geriye doğru bulunur. Yalnız bir ayrıntısı farklı iki cümle hazırlanır: birinde cevap Mary'dir, ikinci John'un yerine Mary yazılan ötekinde John. Sonra ara değerler bir koşudan ötekine taşınır. Cevabı Mary olan koşudan alınan tek bir değer ötekinin cevabını Mary'ye döndürüyorsa o değer yetiyordur. Ters yönde taşınan bir değer Mary'yi kaybettiriyorsa yerini aldığı parça gereklidir. Önce cevabı doğrudan oynatan başlar, sonra onların nereye baktığını belirleyenler aranır.

İki soru da sorulmalıdır, çünkü cevapları ayrılabilir. İki parça ancak birlikte iş görüyorsa birini geri koymak bir şey getirmez, birini bozmak cevabı düşürür. Biri ötekinin yedeğiyse birini geri koymak yeter, birini bozmak cevabı yerinde bırakır. Mary'yi kopyalayan üç ana baş birlikte silindiğinde Mary ile John'un puanları arasındaki fark yalnız %5 azaldı, çünkü normalde bu işi yapmayan başka başlar devreye girdi. Cevabın yerinde kalması, silinen parçanın kullanılmadığını göstermez.

Yedekler devreyi sınamayı da zorlaştırır. Devrenin dışındaki başlar susturulduğunda cevap korunuyorsa sonuç iyi görünür, ama iki yedekten yalnız birini içeren bir devre de bu sınavı geçer. Eksik, bulunan parça hem devreden hem modelden çıkarılınca ortaya çıkar: model öteki yedekle sürdürür, devre çöker.

Cevabın oynaması da tek başına yetmez. Birkaç parçanın değeri tek bir karışım hâlinde taşınırsa, birinin iki koşu arasındaki farkı, olağan çalışmada hep sıfırda duran bir başkasına da yazılabilir. O parça çıktıya bağlıysa cevap değişir, oysa model o yolu hiç kullanmıyordu. Müdahale modeli kendi başına girmeyeceği bir duruma soktuysa sonuç olağan çalışmayı anlatmaz.

Bulunan devre, sınandığı model, cümle kalıbı, ölçü ve parçaları susturma biçimi için geçerlidir. İki cümleyi karşılaştırmak yalnız aralarında değişeni gösterir; boşluğa bir ad gelmesi gerektiğini bilen parçalar ikisinde de aynı çalıştığı için görünmez kalır. Başka bir modele de kendiliğinden taşınmaz: aynı toplama işini öğrenen küçük ağlarda farklı algoritmalar bulundu.
