---
article_id: "article_bf8cb75d-4f94-439d-8d0e-7d700f759400"
slug: "indeks-var-veritabani-neden-tabloyu-bastan-sona-okuyor"
source_hash: sha256:3897929292013ee77a869f466f76ec651e4299926e22c475e902d2a0141251e0
approved_at: 2026-12-24
explains: ["seçicilik", "satır araması", "kapsayan indeks", "geçiş noktası"]
relies_on: []
---

Veritabanı bir indeksi, eşleşen satırları tabloda tek tek bulmak bütün tabloyu okumaktan ucuza geldiği sürece kullanır.

Bir milyon sipariş 25.000 sayfada duruyor, her sayfada 40 tane. Tabloda kampanya koduna göre bir indeks var, ama bir kampanyanın siparişleri bütün tabloya dağılmış. Rapor o siparişlerin tutarını topluyor ve tutar indekste yazmıyor. Kampanya büyüdükçe bir yerde SQL Server indeksi bırakıp tabloyu baştan sona okuyacak. Bu, tablonun kaçta kaçında olur? Satırların neredeyse hepsi eleniyorsa indeksin hâlâ kazanması beklenir.

Denememizde %0,7'de, 7.000 sipariş dolayında bıraktı. İndekste satırın yalnız yeri yazdığı için tutarı almak üzere her siparişte bir de tabloya gidilir; buna satır araması denir. Siparişler dağınık olduğundan her gidiş çoğunlukla başka bir sayfayı bütünüyle okutur, içindeki 40 siparişten biri işe yarar. Tarama ise kampanya ne kadar büyürse büyüsün 25.000 sayfayı birer kez okur. Her siparişe ayrı bir sayfa sayarsan ve sayfalar aynı fiyataysa iki yol 25.000 siparişte, yani %2,5'te eşitlenir. Yan yana duran sayfalar diskten toplu gelir, dağınık olanlar böyle toplanamaz; SQL Server planda dağınık sayfaya 4,2 kat maliyet yazmıştı. 25.000'i 4,2'ye bölünce 5.950 çıkar. Aynı sayfaya düşen siparişler bir kez sayılınca nokta 7.000'e yaklaşır.

İki maliyetin eşitlendiği satır sayısı planın geçiş noktasıdır. Koşulun satırların ne kadarını bıraktığı, yani seçicilik, onu tek başına söylemez; tablonun kaç sayfa tuttuğunu da bilmen gerekir. SQL Server'da geçiş, sayfa sayısının dörtte biri ile üçte biri arasında aranır. Aynı 25.000 sayfada 100.000 geniş sipariş dursa geçiş 6.300 siparişte gelir; 7.000'e yakın bir sayı, ama bu kez tablonun %6'sı. Satırların %2'si eşleştiğinde ilk tabloda tarama, ikincisinde indeks beklersin. Sayfaya yüzlerce dar satır sığıyorsa taramanın satırlara bakmak için harcadığı işlemci de ağırlaşır; kural bozulur, indeks daha uzun dayanır. Seçim, sorgu çalışmadan önce, kestirilen satır sayısına göre yapılır.

SQL Server maliyeti yazarken sayfaların o anda bellekte olup olmadığına bakmadı. Dizüstümüzde önbellek boşken iki yolun süresi de %0,7 dolayında eşitlendi. Tablo bütünüyle bellekteyken indeks %2,5'te hâlâ öndeydi, %5'te geride kaldı; geçiş noktasının hemen üstündeki raporlar bu durumda yavaş yoldan gidiyor. İndeksi zorlarsan kampanya büyüdüğünde kaybedersin, %20'de 111 yerine 533 ms sürdü.

Tabloya yalnız tutar için gidildiğine göre tutarı da indekse koyabilirsin. Sorgunun istediği bütün kolonları taşıyan indekse kapsayan indeks denir ve onunla geçiş noktası kalkar: %5'lik kampanyada 25.000 yerine 115 sayfa okundu, süre bellekte 89 ms'den 8 ms'ye indi. Karşılığında yeni siparişte indekse daha geniş bir kayıt, tutar değişince de yeni değer yazılır. Rapora indekste olmayan bir kolon eklenirse satır araması geri gelir. Dağınık siparişlerin bütün kolonlarını isteyen ve tablonun %20'siyle eşleşen bir raporda ise tarama doğru seçimdir.

Aranan satırlar tabloda zaten yan yana duruyorsa sipariş başına bir sayfa sayamazsın. Geliş sırasıyla yazılmış bir tabloda 25.000 siparişlik bir tarih aralığı 625 sayfaya sığar. SQL Server bu sırayı da maliyete katmadı ve taramayı seçti; önbellek boşken tarama 235, zorlanan indeks 130 ms sürdü. Raporlar hep böyle aralıklar istiyorsa tabloyu tarihe göre kümeleyebilirsin.
