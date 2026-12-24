---
article_id: "article_af8ce546-7282-45b8-bba1-6fcc3aa02614"
slug: "kod-kaybetmeden-geri-almak"
source_hash: sha256:91f067d7a8830c659c6c5259fb4e729eee7433f84b0cce43478f02af4ffbdd24
approved_at: 2026-12-24
explains: ["geri döndürme", "reflog"]
relies_on: ["commit", "commit kimliği", "dal", "uzak izleme dalı"]
---

Git'te bir kazayı geri almanın güvenli olup olmadığını, kullandığın komutun neyi değiştirdiği belirler. Commit edilmemiş dosyalarını, yalnız sende duran bir dalı ya da başkalarının da kopyasını taşıdığı geçmişi değiştirmek üç ayrı sonuç verir.

Commit edilmiş iş kolay kaybolmaz. Dal, bir commit'in kimliğini gösteren bir işaretçidir; dalı geriye taşımak ya da silmek commit'i silmez, ona giden yolu kaldırır. Git, dallarının ve üzerinde çalıştığın noktanın hangi commit'lerden geçtiğini klonundaki bir günlüğe yazar. Bu günlüğe **reflog** denir. Kaybolan commit'in kimliğini orada bulup ona yeni bir dal açarsan iş geri gelir. Commit edilmemiş değişikliğin böyle bir kaydı yoktur. `git reset --hard` dalı geriye taşırken dosyalarını da o eski hâle çevirir. Daldan düşen commit günlükten döner, commit etmediğin taslak satır dönmez.

Başkalarının da çektiği bir dalı geriye taşımak ise kalıcı olmaz. Bir arkadaşın incelenmemiş bir dalı `main`'e birleştirip gönderdi, on beş dakika sonra fark ettiniz. `main`'i geriye taşıyıp zorla gönderirsen birleştirme uzak depodan kalkar, ama o arada `main`'i çekmiş birinin klonunda durur. O kişi kendi commit'ini gönderdiğinde uzak depo bunu `main`'in üstüne eklenmiş sıradan bir ilerleme sayar ve kaldırdığın kod uyarısız geri gelir. **Geri döndürme** (`git revert`) bu yüzden geçmişten bir şey çıkarmaz, değişikliği tersine çeviren yeni bir commit ekler. Herkes onu sıradan bir `git pull` ile alır. Uzak `main` ilerlediği için eski klonla çalışanın gönderimi, bu commit'i alana kadar reddedilir.

Bunun bir yan etkisi var. Birleşen commit'ler `main`'in geçmişinde kaldığı için Git o dalı hâlâ birleşmiş sayar. İnceleme bitince aynı dalı yeniden birleştirirsen "Already up to date" der ve hiçbir şey getirmez. Aynı commit'leri istiyorsan geri döndüren commit'i de geri döndürürsün. Dalın bütün commit'leri baştan yazıldıysa kimlikleri yenidir ve sıradan bir birleştirme yeter.

Yalnız senin kullandığın dalda geçmişi yeniden yazabilirsin, ama dalı daha önce gönderdiysen sonucu zorla göndermen gerekir. Tehlike, dalın sandığın kadar senin olmamasıdır. Bir geliştirici KDV dalındaki son commit'inin mesajını düzeltiyor; Git eskisinin yerine yeni kimlikli bir commit yazıyor. Arkadaşının az önce aynı dala bir test commit'i gönderdiğinden haberi yok. `git push --force-with-lease`, uzak dalı klondaki uzak izleme dalıyla, yani son görüldüğü yerle karşılaştırıyor ve ikisi tutmadığı için reddediyor. O sırada editör arka planda `git fetch` çalıştırıp bu kaydı tazeliyor. Yinelenen komut geçiyor ve arkadaşının commit'i uzak daldan düşüyor. Geliştirici o commit'e hâlâ bakmamıştı. `--force-if-includes` da eklenirse Git, uzak dalın ucundaki commit'in yerel dala hiç girip girmediğine dalın günlüğünden bakar ve girmediği için bu gönderimi durdurur. Dala başkası commit gönderdiyse dal artık paylaşılmıştır; düzeltmeni yeni bir commit olarak eklersin.

Kurtarma, commit'in bir yerde hâlâ durmasına bağlıdır. Günlük yalnız kendi klonunda tutulur ve süresi vardır: hiçbir dalda kalmayan bir commit'in kaydı varsayılan olarak 30 günde silinir, sonra commit'in kendisi de temizlenir. Hiç göndermediğin commit'ler silinmiş bir klondaysa geri gelmez. Sızan bir anahtarda ise geri döndürme yetmez. Dosya son hâlden kalkar, ama anahtar geçmişteki commit'te okunur kalır; olayı kapatan adım anahtarı iptal etmektir.
