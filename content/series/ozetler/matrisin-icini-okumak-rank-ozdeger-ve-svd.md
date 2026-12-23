---
article_id: "article_213d3970-cd5e-4300-9c48-576d86ef732b"
slug: "matrisin-icini-okumak-rank-ozdeger-ve-svd"
source_hash: sha256:4f560e15b3820f07f10eebc31ec9cc4d60a7e64571972e18415d0b6e1f33b3a7
approved_at: 2026-12-24
explains: ["özdeğer", "tekil değer", "tekil değer ayrışımı"]
relies_on: ["matris", "vektör", "rank", "perplexity", "lora"]
---

Bir matrisin ne iş yaptığını, içindeki sayıların çokluğundan çok hangi yönü ne kadar gerdiği anlatır. En çok gerdiği yönleri tutup gerisini atınca matrise en yakın sade kopya kalır; ama o kopya, matrisin modelde gördüğü işi bozabilir.

Satırları (1; 0; 1), (0; 1; 1) ve (1; 1; 2) olan matriste dokuz sayı var, ama üçüncü satır ilk ikisinin toplamı. Matris iki bağımsız yönde çalışıyor; bu sayıya rank denir. Rank yalnız sayar: sondaki 2'yi 2,01 yaparsan 3'e çıkar, oysa matris neredeyse aynıdır. Bu yüzden her yönün ne kadar gerildiğini de bilmek gerekir.

Satırları (3; 1) ve (1; 3) olan A matrisini al. (1; 1)'i (4; 4)'e, (1; −1)'i (2; −2)'ye götürür: bir yönü 4, ona dik yönü 2 kat gerer. Uzunluğu 1 olan bütün vektörleri A'dan geçirirsen uçları, yarı eksenleri 4 ve 2 olan bir elips çizer. Bunlar A'nın **tekil değerleridir**; sıfırdan farklı olanların sayısı ranktır.

Özdeğer başka bir şey sorar: kendi doğrultusundan çıkmayan bir vektör (özvektör) kaç katına çıkıyor? A'da cevap yine 4 ve 2'dir, çünkü (1; 1) ve (1; −1) kendi doğrultusunda kalır. Satırları (0; 2) ve (0; 0) olan matriste ise cevaplar ayrılır. Doğrultusunu koruduğu tek yönü sıfıra götürür, özdeğerleri sıfırdır; yine de (0; 1)'i (2; 0)'a uzatır. Bu işi yalnız tekil değeri, yani 2 gösterir.

**Tekil değer ayrışımı** bir matrisi parçaların toplamı olarak yazar. Her parça girdide tek bir yöne bakar, orada bulduğunu tekil değeri kadar gerer ve tek bir yönde verir. A'nın 4'lük parçası, dört sayısı da 2 olan matristir; 2'lik parçasının satırları (1; −1) ve (−1; 1). Küçüğünü atarsan uzunluğu 1 olan bir girdinin çıktısı en çok 2 şaşar. Tek yönlü hiçbir matris daha iyisini yapamaz, çünkü öyle bir matris bir girdi yönünü sıfıra götürür, A ise hiçbir yönü 2 katından az germez; o yönde aradaki fark en az 2'dir. Büyük matrislerde de en büyük tekil değerleri tutup gerisini atmak en yakın kopyayı verir.

Ama matris girdilerle iş yapar. A'ya (10; −10) ver, (20; −20) çıkar. Kopya aynı girdiye (0; 0) der: attığın küçük parça cevabın tamamını taşıyordu. Demek ki bir yönü atmanın çıktıdaki bedelini, tekil değeriyle birlikte oradan ne kadar girdi geldiği belirler. LLaMA 2-7B yüzde 20 küçültülürken yalnız tekil değere bakan kesme, perplexity'yi (modelin her adımda kaç eşit seçenek arasında kalmış gibi kararsız olduğunu) 5,47'den 18.192'ye çıkarıyor. Girdilerin yönlere nasıl dağıldığı da hesaba katılınca sayı 8,50'de kalıyor.

Girdiler her yöne eşit geliyorsa matrise en yakın kopya çıktıya da en yakındır. Tekil değerler birbirine yakınsa atılacak zayıf yön yoktur. Yer kazancı da kare bir matriste ancak yönlerin yarısından azı tutulunca doğar, çünkü tutulan her yön için hem girdi hem çıktı yönü saklanır. Büyük modellerde bu zor: Llama-2-7B'nin bir matrisinde, sayıların kareleri toplamının yüzde 90'ını korumak 4.096 yönün yaklaşık 2.000'ini istiyor. LoRA'nın birkaç yönle yetinmesi bununla çelişmez: matrisin kendisi az yöne sığmasa da, bir görevin istediği düzeltme çoğu kez az yönle yapılabilir.
