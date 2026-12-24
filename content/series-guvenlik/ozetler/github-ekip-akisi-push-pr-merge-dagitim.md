---
article_id: "article_062b627c-e52d-4b82-aa77-8ceca20616ae"
slug: "github-ekip-akisi-push-pr-merge-dagitim"
source_hash: sha256:4a515f845b4d36146267bb6df1706eeeabdfb36e13f822297f614ff813dc6229
approved_at: 2026-12-24
explains: ["deneme birleştirmesi", "gerekli kontrol", "birleştirme kuyruğu", "codeowners", "pr"]
relies_on: ["commit", "dal", "birleştirme çatışması"]
---

Yeşil bir kontrol, ancak sınadığı kod `main`'de oluşacak kodla aynıysa `main` hakkında bir şey söyler. Geliştirici PR (pull request) açarak "dalımı ana dala, `main`'e katın" diye önerir. Asıl soru dalın tek başına değil, `main`'e girince çalışıp çalışmayacağıdır. GitHub bu yüzden testleri varsayılan olarak dalın kendisinde koşturmaz. Dal ile o sıradaki `main`'i önceden birleştirir ve bu **deneme birleştirmesi** üzerinde koşturur. `main` sonradan ilerlerse sınanan birleşim eskir, ama yeşil işaret kalkmaz, çünkü sonuç dalın değişmeyen son commit'ine yazılıdır.

İki PR düşün. Biri fatura kodunda `kdv` adını `kdvGosterimi` yapıyor, öbürü `kdv`'yi okuyan yeni bir dosya ekliyor. İkisi de sabahki `main`'e karşı sınanıyor ve ikisi de yeşil: ilkinin yanında eski adı okuyan dosya henüz yok, ikincisinin sınandığı `main`'de `kdv` hâlâ var. Önce ilki, yarım saat sonra ikincisi birleşiyor ve `main` kırılıyor: yeni dosya artık olmayan bir adı arıyor. Git çatışma görmez, çünkü değişiklikler ayrı satırlarda. İnceleyen de görmez, çünkü ekranında yalnızca baktığı PR'ın farkı var. Kontrolü elle yeniden koşturmak da işe yaramaz; GitHub yeni birleşim kurmaz, ilk sınadığı commit'i bir daha sınar.

Çare, oluşacak birleşimi `main` ilerlemeden sınamaktır. Bir testi **gerekli kontrol** yaptığında PR o test geçmeden birleşmez, ama ayarın gevşek biçimi eski yeşili de kabul eder. Sıkı biçimi, birleşmeden önce dalın `main`'le güncellenmesini de şart koşar; güncelleme yeni bir sınama başlatır ve ikinci PR kırmızıya döner. Birleştirme kuyruğu aynı işi yazara bırakmaz: sıradaki PR'ları `main`'in son hâliyle geçici bir dalda birleştirip orada sınar.

Onay da bir anın kanıtıdır. İnceleyen, o an gördüğü farkı onaylar; sonra yeni kod eklenirse onay düşmeli ve son hâli ekleyenden başka biri onaylamalıdır. Hangi dosyaya hangi ekibin bakacağını CODEOWNERS dosyası yazar, fakat dosya yalnızca inceleme ister. Onayı şart yapan, `main`'i koruyan kurallardaki ayrı bir ayardır.

Testler ve onları koşturan iş akışı dosyası da depoda durur; PR ikisini de değiştirebilir. Kırık kodun testini silersen kontrol yeşile döner. İş akışına koyduğun bir koşul testi atlatırsa GitHub atlanan işi başarılı sayar. Bu yüzden iş akışının, testlerin ve CODEOWNERS'ın değişmesi de o dosyaların sahibinin onayını gerektirmelidir.

Birleştirmenin dağıtım olup olmadığı ise kurulan düzene bağlıdır. `main`'e giren her commit'i kendiliğinden yayına alan bir iş varsa birleştirme düğmesine basan kişi dağıtım kararını da vermiş olur. Araya onay isteyen bir adım koyarsan iki karar ayrılır.

Birleşimi önceden sınamak, yalnızca yazılmış testlerin sorduğunu kanıtlar; testi olmayan bir davranış yeşil bir kuyruktan da kırık geçer. GitHub'ın klasik dal koruması varsayılan olarak depo yöneticisini bağlamaz; o, kırmızı bir PR'ı da birleştirebilir. Kontrol ile birleştirme arasında `main` hiç kıpırdamadıysa eski yeşil zaten doğru birleşimi göstermiştir. Sıkı kural o durumda yeni bir kanıt eklemez, ama `main`'in kıpırdamamış olmasını şansa da bırakmaz.
