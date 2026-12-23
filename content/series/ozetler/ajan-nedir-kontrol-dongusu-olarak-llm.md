---
article_id: "article_eca4e665-65f9-4be6-9eb3-2952acc0acb1"
slug: "ajan-nedir-kontrol-dongusu-olarak-llm"
source_hash: sha256:4d1c20c8386f6d34467c75470bb775ea25d642f871751f7b2a452b419d5bf738
approved_at: 2026-12-24
explains: ["ajan", "kontrol döngüsü"]
relies_on: ["dil modeli", "bağlam penceresi"]
---

Sıradaki adıma ve işin bittiğine önceden yazılmış kod yerine bir dil modelinin ürettiği metin karar veriyorsa, bu sisteme **ajan** denir. Böyle bir düzen, sıradaki adımın öncekinin sonucuna bağlı olduğu ve çıkabilecek sonuçların önceden sayılıp kurala dökülemediği işler için gerekir. Karşılığında model sıradaki adımı seçerken de "bitti" derken de yanılabilir.

Bir yazılımdaki hatayı düzelttirmek istiyorsun. Hatanın hangi dosyada olduğu bilinmediği için "şu dosyayı aç, şu satırı değiştir" diye bir liste yazamazsın. Karşına çıkabilecek her hata mesajı için bir kural da koyamazsın. Dil modeli ilk kez gördüğü bir mesajı okuyup ona uyan bir adım yazabilir, ama dosyayı kendisi açamaz. Araya küçük bir program girer: modelin yazdığını okur, içinde komut varsa çalıştırır, sonucu modelin göreceği metne ekler ve yeniden sorar. Model işin bittiğini yazarsa durur. Buna **kontrol döngüsü** denir. Programın koyduğu tek sınır, en çok kaç tur döneceğidir.

Model dünyanın tamamını görmez. Gördüğü, bağlam penceresine, yani o an önünde duran metne düşen kısımdır; açmadığı dosyada ne olduğunu bilemez. Doğru düzeltmeyi bulup programın kabul etmediği biçimde yazarsa da dosya değişmez.

Durmak da modelin seçtiği bir eylemdir, ama işin gerçekten bittiğini ona çoğu zaman kimse söylemez. Bu yüzden iki yönde yanılır: iş bitmeden "bitti" der ya da ilerlemediği hâlde sürdürür. 2024'te ölçülen bir kod ajanı 1.589 görevi bitmiş sayıp gönderdi; bunların yalnız 266'sı çözülmüştü.

Bir tur daha atmanın ne zaman değdiğini küçük sayılarla görebilirsin. İşin bitmiş olma olasılığı 0,7, bitmemiş olma olasılığı 0,3, bir turun bedeli 0,05 olsun; bitmiş iş 1, bitmemiş iş 0 kazandırsın. Şimdi durmak ortalama 0,7 getirir. Testleri çalıştırmak bitmiş işi bozmuyor, bitmemiş işi 0,5 olasılıkla düzelttiriyorsa sürdürmek 0,7 + 0,3 × 0,5 − 0,05 = 0,80 getirir. Bu şans 0,1 ise sonuç 0,68'dir, durmak daha iyidir. Yani işin bitmemiş olma olasılığıyla o turda düzeltme şansının çarpımı turun bedelini aşmalı. Düzeltme şansını yükselten, dışarıdan gelip neyin yanlış olduğunu söyleyen bir işarettir: geçmeyen bir test, bir hata mesajı, bir insan. Turlar yeni bir bilgi getirmiyorsa modelin önüne yalnız eskisine benzeyen satırlar eklenir, model de aynı komutu yeniden seçmeye yatkın olur ve fazladan tur yalnız masraftır. Döngüden çoğu zaman ya yeni bilgi ya da kodun koyduğu sınır çıkarır.

Adımlar baştan belliyse ya da seçimi birkaç kural yapabiliyorsa ajana gerek yoktur. "Belgeleri ara, ilk üçünü özetlet, özeti postala" işinde modele yalnız özeti yazdıran sabit bir program daha ucuz ve öngörülebilirdir; araya konan her karar noktası, modelin yanılabileceği yeni bir yerdir.
