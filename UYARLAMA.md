# Uyarlama notu

Bu depo, **lipsumation** tarafından geliştirilen *Psikofarmakoloji Rehberi*'nin uyarlamasıdır.

**Bu uyarlamanın canlı sürümü:** https://hypothermia15.github.io/psikofarmarehber/

| | |
|---|---|
| **Özgün çalışma** | Psikofarmakoloji Rehberi, © 2026 lipsumation |
| **Özgün depo** | https://github.com/lipsumation/psikofarmarehber |
| **Özgün canlı sürüm** | https://lipsumation.github.io/psikofarmarehber/ |
| **Temel alınan özgün sürüm** | `ee60e63` (12 Kasım 2026) |
| **Uyarlayan** | Doç. Dr. Miraç Barış Usta, https://miracbarisusta.com |
| **Lisans** | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.tr); özgün çalışmayla aynı lisans. Tam metin: [LICENSE](LICENSE) |

Özgün yazar bu uyarlamayı onaylamış ya da desteklemiş değildir. Uyarlamada yapılan değişikliklerin sorumluluğu uyarlayana aittir.

## Yapılan değişiklikler

**5 Aralık 2026 (`v35`): Klinik etkileşim, üç tema, görsel levha ve mobil ergonomi**

- **Üç okuma teması:** Mevcut açık/koyu temaya ek olarak göz yormayan **Sepya** teması (`Açık → Sepya → Karanlık`) ve beyaz kâğıt yazdırma uyumu eklendi (`js/onyukleme.js`, `js/ek-klinik.js`, `css/ek-klinik.css`).
- **Global hızlı arama (`Ctrl+K` / `/`):** 71 ilaç, Türkiye KÜB ticari adları/endikasyonları, 8 depo form, CYP450 enzimleri ve bölümler arasında anlık klavye ve dokunmatik arama modalı eklendi.
- **Poliklinik Sık Kullanılanlar (`★`):** İlaç kartlarında ve ilaç detay sayfalarında `localStorage` tabanlı yıldızlama ve ana sayfada `★ Sık kullanılanlar` süzgeci eklendi.
- **Çoklu ilaç CYP450 etkileşim kontrolörü (`#/cyp`):** Rehberin mevcut 71 ilaçlık `METAB` matrisinden türetilen 2–6 ilaçlık etkileşimli polifarmasi kontrolörü ve 4 hazır ÇRS kombinasyon örneği eklendi (yeni farmakolojik veri uydurulmadan, yalnızca doğrulanmış `METAB` verisi kullanılır).
- **Görsel ve mobil iyileştirmeler:** Ana kahraman kartına telifsiz özgün sinaptik/CYP450 bilim levhası (`assets/img/psikofarma-plate.jpg`) ve yenilenmiş `og-image.png` eklendi; masaüstü (`1280px`) tek satır üst bar düzeltildi; `390×844` mobil görünümde `40×40px` dokunma hedefleri, kaydırma geçiş maskesi, tablo kaydırma ipucu ve yukarı çık düğmesi eklendi.

**13 Kasım 2026**

- Uygulamanın alt bilgisine kaynak, lisans ve uyarlayan bildirimi eklendi.
- Üst barda, marka adının ve hasta grubu seçicisinin altına uyarlayan satırı eklendi.
- İlk açılış: hasta grubu daha önce seçilmemişse rehber çocuk-ergen görünümüyle açılır ve karşılama penceresi gösterilmez. Erişkin görünümü üst bardaki seçiciden ya da bağlantıya `?kitle=eri` eklenerek açılır; tasarım, üst bardaki tasarım düğmesinden seçilir.
- Telefon görünümü: ana sayfadaki dört adımlı süreç şeridi 520 pikselin altında iki sütuna iner (taşma giderildi); klinik içerik değişmedi. Önbellek için dosya sürümü `v=15` yapıldı.
- README'nin başına uyarlama bildirimi eklendi; bu dosya oluşturuldu.
- Yayın: Site GitHub Pages ile `main` dalının kökünden yayınlanır. Özgün README'deki "Yayın" bölümü (`gh-pages` dalı) özgün depoya aittir; bu depoda `main` dalına gönderilen her değişiklik siteye yansır.

**21 Kasım 2026: DEHB ilaçlarında klinik içerik değişiklikleri**

Metilfenidat, lisdeksamfetamin ve viloksazin kayıtları güncel FDA etiketleriyle karşılaştırıldı (Concerta 4/2026, Vyvanse 9/2025, Qelbree 1/2025) ve aşağıdaki değişiklikler yapıldı. Değişiklikler uyarlayanın sorumluluğundadır.

| İlaç | Değişiklik | Dayanak |
|---|---|---|
| Lisdeksamfetamin | Çocukta başlangıç dozu "20–30 mg" yerine "30 mg" | Vyvanse etiketi, Bölüm 2.3 |
| Lisdeksamfetamin | Kapsül güçlerine 10 mg eklendi | Bölüm 3 |
| Lisdeksamfetamin | Böbrek yetmezliğinde üst sınır notu eklendi (ağır: 50 mg; son dönem: 30 mg) | Bölüm 2.5 |
| Metilfenidat | Uyarılara göz içi basıncı artışı/glokom ve OROS tablette gastrointestinal tıkanma riski eklendi | Concerta etiketi, Bölüm 5.8–5.10 |
| Metilfenidat | Etkileşimlere antihipertansifler, halojenli anestezikler ve risperidon eklendi | Bölüm 7 |
| Metilfenidat | "TCA, SSRI, antiepileptik ve varfarin düzeylerini artırabilir" cümlesi korundu; güncel ABD OROS etiketinde yer almadığı notu eklendi | Bölüm 7'de yok. AB ürün bilgilerinde yer aldığı bir arama sonucuna dayanır; AB metni ve Türkiye RİTALİN KÜB'ü okunamadı, **doğrulanmalıdır** |
| Metilfenidat | Ergende OROS üst sınırına "2 mg/kg/günü aşmadan" eklendi | Bölüm 2.3 |
| Viloksazin | Böbrek yetmezliği notu (eGFR < 30: başlangıç 100 mg, en çok 200 mg) ve pudinge serpme seçeneği eklendi | Qelbree etiketi, Bölüm 2.3–2.4 |

**21 Kasım 2026, ikinci tur:** Kalan altı DEHB ilacı da FDA etiketleriyle karşılaştırıldı (Strattera 6/2026, Intuniv 12/2019, Kapvay 2/2020, Focalin XR 10/2023, Adderall XR 9/2025, Provigil 1/2015). Doz, onay yaşı ve üst sınırlarda etiketle çelişen bir kayıt bulunmadı; hiçbir doz değiştirilmedi. Yalnızca ekleme ve açıklama yapıldı:

| İlaç | Ekleme | Dayanak |
|---|---|---|
| Atomoksetin | Uyarılara saldırgan davranış/düşmanlık ve aşırı duyarlılık; etkileşimlere antihipertansifler; forma "ABD'de 100 mg da var" | Strattera, Bölüm 3, 5.7, 5.8, Highlights |
| Guanfasin | Kalp iletim bozuklukları uyarısı; ek tedavide 4 mg üzeri çalışılmadığı notu; CYP3A4 için "güçlü ve orta düzey" ve "iki katına kadar" ifadeleri | Intuniv, Bölüm 2.2, 2.7, 5.3 |
| Guanfasin | "Valproat düzeyini artırabilir" cümlesi korundu; ABD etiketinde yer almadığı notu eklendi | Intuniv Bölüm 7'de yok; Türkiye KÜB'üyle **doğrulanmalıdır** |
| Klonidin | Onaylı uzatılmış salımlı formun etiket şeması not olarak eklendi; kalp iletim bozuklukları ve alerjik reaksiyon uyarıları | Kapvay, Bölüm 2.2, 5.4, 5.5 |
| Deksmetilfenidat | Priapizm, periferik vaskülopati ve glokom uyarıları; antihipertansif, halojenli anestezik ve risperidon etkileşimleri | Focalin XR, Bölüm 5.5–5.9, 7.1 |
| Amfetamin | Böbrek yetmezliği dozu; periferik vaskülopati ve nöbet uyarıları; trisiklik antidepresan ve proton pompa inhibitörü etkileşimleri | Adderall XR, Bölüm 2.6, 5.6, 5.7, 7.1 |

Bu turda denetlenemeyenler: yarılanma ömürleri (etiketlerin farmakokinetik bölümleri okunamadı); atomoksetinde CYP2D6 inhibitörleriyle "6–8 kat" artış; klonidinde "önce beta blokeri kesin" notu (uzatılmış salımlı form etiketinde yok, kısa etkili form etiketi okunmadı); kısa etkili amfetamin etiketi (≥ 3 yaş onayı, 40 mg üst sınır); modafinilde ketiapin ve aripiprazol örnekleri (etiket midazolam, triazolam ve siklosporini adlandırır). Intuniv, Kapvay ve Provigil için okunan etiketler en güncel sürüm olmayabilir. Klonidin ve modafinilin pediatrik dozları etiket dışı kullanıma dayanır ve etiketle karşılaştırılamaz.

Halojenli anestezik maddesindeki "ameliyat günü vermeyin" ifadesi etiketin tam cümlesiyle karşılaştırılmadı.

**22 Kasım 2026: antidepresanlar ve antipsikotikler**

On altı antidepresan ve on iki antipsikotik güncel FDA etiketleriyle karşılaştırıldı. Etiketlerin her birinin yalnızca ilk bölümü (endikasyon, doz, kontrendikasyon, uyarı başlıkları) okunabildi; etkileşim ve özel popülasyon bölümlerinin çoğu okunamadı.

Yapılan tek düzeltme: **risperidon**, otizmde irritabilite onay yaşı "5–16" yerine "5–17" (Risperdal etiketi 2/2021).

Bunun dışında hiçbir doz ya da onay bilgisi değiştirilmedi. Her ilaca etiket dayanaklı eklemeler yapıldı: eksik uyarı başlıkları (ör. QT uzaması, nöbet, dar açılı glokom, ortostatik hipotansiyon, lökopeni), böbrek ve karaciğer yetmezliğinde doz, MAOİ ile ara süreleri, enzim inhibitörü ve indükleyicileriyle doz ayarı. Eklenen her satır `git log -p` ile görülebilir.

Etiketle rehber arasında fark görülüp **değiştirilmeyen, yalnızca not düşülen** noktalar:

| İlaç | Rehber | FDA etiketi | Yapılan |
|---|---|---|---|
| Essitalopram | Çocukta başlangıç 2,5–5 mg, ergende 5–10 mg | Her iki pediatrik endikasyonda başlangıç 10 mg | Not eklendi; rehberin daha düşük başlangıcı korundu |
| Bupropion XL | Erişkin üst sınır 450 mg | Nöbet bölümünde 300 mg, özet bölümünde 450 mg (etiket içi tutarsızlık) | Not eklendi; **Türkiye KÜB'üyle doğrulanmalı** |
| Amitriptilin | Onay: depresyon ≥ 12 yaş | Kutulu uyarı pediatrik onay bulunmadığını söyler; 12 yaş altında önerilmez, ergen dozu verilir | Onay satırına açıklama eklendi |
| Ketiapin | Erişkin üst sınır 800 mg | Şizofrenide 750 mg, bipolar depresyonda 300 mg | Not eklendi |
| Klozapin | Başlama eşiği nötrofil ≥ 2000/mm³ | Mutlak nötrofil ≥ 1500/µL; ara verme kuralı 2025'te değişmiş | ABD eşiği ve yeni ara verme kuralı not olarak eklendi |
| Pimozid | Onay ≥ 12 yaş | Açık yaş alt sınırı yok; 12 yaş altında doz-yanıt verisi yok | Not eklendi |

Karşılaştırılamayanlar: **haloperidol** ve **klorpromazin** (etiket metni alınamadı); **agomelatin, tianeptin, amisulpirid, zuklopentiksol** (ABD'de ruhsatsız, FDA etiketi yok; Türkiye KÜB'leri bu ortamdan açılamadı). Bu altı ilacın kaydı değiştirilmedi.

**22 Kasım 2026: duygudurum düzenleyiciler, anksiyolitikler, yardımcı ilaçlar ve uzun etkili enjektabl antipsikotikler**

Yirmi üç kayıt daha FDA etiketleriyle karşılaştırıldı: lityum, valproat, lamotrijin, karbamazepin, okskarbazepin, pregabalin, klonazepam, lorazepam, alprazolam, diazepam, buspiron, hidroksizin; naltrekson, buprenorfin/nalokson, nalokson, propranolol, metformin, prazosin; risperidon mikroküre, aylık ve 3 aylık paliperidon palmitat, aylık aripiprazol, olanzapin pamoat, haloperidol dekanoat.

Bu turda hiçbir doz değiştirilmedi. Tek metin düzeltmesi **okskarbazepin** onay notundadır: "epilepside ≥ 4 yaş onaylı" yerine "monoterapi ≥ 4 yaş, ek tedavi ≥ 2 yaş" (Trileptal etiketi 9/2025). Geri kalan her şey etiket dayanaklı eklemedir: kontrendikasyon listeleri, eksik uyarı başlıkları, böbrek ve karaciğer yetmezliğinde doz, etkileşimlerde sayısal doz ayarı, başlangıç tetkikleri. Nalokson kaydı etiketle uyumlu bulundu, eklenmedi.

Etiketle rehber arasında fark görülüp **değiştirilmeyen, yalnızca not düşülen** noktalar:

| İlaç | Rehber | FDA etiketi | Yapılan |
|---|---|---|---|
| Lityum | Çocukta sürdürüm hedefi 0,6–1,0 mEq/L | 0,8–1,0 mEq/L (10/2022) | Not eklendi |
| Lamotrijin | "5 günden uzun ara verildiyse baştan titre edin" | Kural 5 yarı ömre bağlanır (10/2025) | Not eklendi |
| Hidroksizin | Erişkin üst sınır 100 mg/gün; çocukta 2 mg/kg/gün | Erişkin 50–100 mg ×4; çocukta 50–100 mg/gün; üst sınır yok (11/2016) | Not eklendi; rehber Avrupa QT kısıtlamasını izliyor |
| Buprenorfin/nalokson | 1. gün 4 mg, ek dozlarla (Türkiye KÜB'ü) | 1. gün 8 mg'a, 2. gün 16 mg'a kadar (5/2025) | Not eklendi |
| Metformin | Çocukta başlangıç 500 mg ×1 | 500 mg ×2 (5/2018) | Not eklendi |
| Metformin | Erişkin üst sınır 2000 mg (kilo artışı) | Diyabette 2550 mg/gün | Not eklendi |
| Prazosin | 1 mg yatarken (endikasyon dışı kullanım) | Hipertansiyonda 1 mg ×2–3; üst sınır 20, bazı hastada 40 mg/gün | Not eklendi |

**Doğrulanamayan ve kullanıcıya bırakılan noktalar**

- **Haloperidol dekanoat:** rehber başlangıcı günlük oral dozun 10–15 katı, üst sınırı 300 mg/4 hafta verir. Etiketin doz bölümü okunamadı; otomatik özet "başlangıç 10–20 kat, ilk doz en fazla 100 mg" diyor. Özet güvenilir sayılmadığı için rehber değiştirilmedi.
- **Buspiron:** rehber MAOİ ile "kontrendike" der. Okunan 2010 tarihli BuSpar etiketi "birlikte kullanım önerilmez" diyor ve kontrendikasyon listesinde yalnızca aşırı duyarlılık var. Güncel jenerik etiket okunamadı; ifade değiştirilmedi.
- **Buprenorfin/nalokson:** rehberdeki "FDA: 16 yaş altında güvenlilik belirlenmemiş" notu doğrulanamadı; 2025 etiketinin pediatrik bölümü okunamadı.
- **Karbamazepin, klonazepam, diazepam:** etiketlerin doz bölümleri okunamadı; bu üç ilacın doz satırları karşılaştırılmadı.
- **Klonopin** için 2023 sürümü açılamadı; 2/2021 sürümü kullanıldı. Eski sürümler: BuSpar 2010, Inderal 2010, Revia 2013, Minipress 2015, Vistaril 2016, Glucophage 2018, Narcan 2020.
- Etiketlerin çoğunda metnin yalnızca ilk %40–50'si okunabildi (endikasyon, doz, kontrendikasyon, uyarılar). Etkileşim, özel popülasyon ve farmakokinetik bölümleri çoğunlukla okunamadı.

Bu turda karşılaştırılamayan on üç kayıt için aşağıdaki "kalan kayıtlar" bölümüne bakın.

**22 Kasım 2026: kalan kayıtlar (FDA dışı kaynaklarla)**

Önceki turlarda FDA etiketi bulunamayan on üç kayıttan onu başka resmî ürün bilgileriyle karşılaştırıldı. Hiçbir doz değiştirilmedi; etiket dayanaklı eklemeler yapıldı.

| Kayıt | Kaynak | Okunan kısım |
|---|---|---|
| Haloperidol (oral) | DailyMed, Mylan, 1/2025 | İlk yarı; doz bölümü okunamadı |
| Klorpromazin | DailyMed, Novadoz, 1/2022 | İlk yarı; doz bölümü okunamadı |
| Triheksifenidil | DailyMed, Natco, 9/2010 | Tamamı |
| Agomelatin | EMA, Valdoxan ürün bilgisi | Tamamı |
| Melatonin | EMA, Slenyto ve Circadin ürün bilgileri | Tamamı |
| Nalmefen (oral) | EMA, Selincro halk özeti (2013) | Yalnızca özet; ürün bilgisi değil |
| Tianeptin | ANSM (Fransa), Stablon, 1/2018 | Tamamı |
| Amisülpirid | emc (İngiltere), 6/2026 | Tamamı |
| Zuklopentiksol dekanoat | emc, Clopixol, 4/2026 | Tamamı |
| Flupentiksol dekanoat | emc, Depixol, 1/2021 | Tamamı |

Tek içerik eklemesi **melatonin** onayındadır: uzatılmış salımlı pediatrik formun Avrupa'daki ikinci endikasyonu (DEHB'de uykusuzluk, 6–17 yaş) onay listesine eklendi.

Kaynakla rehber arasında fark görülüp **değiştirilmeyen, yalnızca not düşülen** noktalar:

| İlaç | Rehber | Kaynak | Yapılan |
|---|---|---|---|
| Tianeptin | ≥ 15 yaşa doz verir; "15 yaş altında önerilmez" | Fransa: 15 yaş altında kontrendike, 15–18 yaşta kullanılmamalı | Not eklendi; **doz satırını kaldırıp kaldırmamak kullanıcı kararı** |
| Tianeptin | MAOİ ile "kontrendike (14 gün ara)" | Tianeptinden MAOİ'ye 2 hafta, MAOİ'den tianeptine 24 saat; "önerilmez" | Not eklendi |
| Haloperidol | Onay ≥ 3 yaş | Etiket endikasyonda çocukları anar, pediatrik bölümde "belirlenmemiş" der; 3 yaş sınırı okunan metinde yok | Not eklendi |

**Biperiden (kullanıcının eklediği Türkiye KÜB'üyle):** Akineton 2 mg tablet KÜB'ü (taranmış PDF; ilk ruhsat 16.06.2011, KÜB yenileme tarihi boş) sayfa görüntülerinden okundu. Bir düzeltme yapıldı: erişkinde ilaca bağlı ekstrapiramidal belirtilerde doz "1–2 mg ×1–4/gün" yerine KÜB'deki gibi "1–4 mg ×1–4/gün (½–2 tablet; 1–16 mg/gün)". Pediatrik doz (3–15 yaş, günde 1–3 kez ½–1 tablet), erişkin başlangıcı, üst sınır ve kontrendikasyonlar KÜB'le uyumlu bulundu. Kademeli kesme, dikkat gerektiren durumlar, göz içi basıncı ve laboratuvar izlemi eklendi. Ampul KÜB'ü görülmedi; ampul dozları doğrulanmadı.

**Bornaprin ve oral zuklopentiksol:** bornaprin Almanya ürün bilgisiyle (Sormodren Fachinformation, 4/2019), oral zuklopentiksol İngiltere ürün bilgisiyle (Clopixol tablet, emc, 4/2026) karşılaştırıldı; ikisi de tam metin okundu. Bornaprin dozları, endikasyonları ve kontrendikasyonları uyumlu bulundu. Zuklopentiksolde bir fark not edildi, değiştirilmedi: rehber başlangıcı 10–20 mg/gün (Türkiye KÜB'ü), İngiltere 20–30 mg/gün verir. Her iki kayda kontrendikasyon, uyarı, etkileşim ve özel popülasyon notları eklendi.

Bu turla birlikte rehberdeki 66 ilaç ve 8 depo kaydının tamamı en az bir resmî ürün bilgisiyle karşılaştırılmış oldu. Doğrulanmadan kalanlar: oral haloperidol, klorpromazin, karbamazepin, klonazepam ve diazepamın doz satırları; haloperidol dekanoat dozu; biperiden ampul dozları; nalmefen (yalnızca halk özeti okundu).

İlaç kayıtları dışındaki klinik içerik (titrasyon ve kesme şemaları, tetkik ve izlem, ilaç geçiş kuralları, metabolizma bilgileri ve Türkiye KÜB özetleri) özgün sürümle aynıdır; bu uyarlamada değiştirilmemiş ve ayrıca doğrulanmamıştır. Özgün uyarı metni korunmuştur.

**22 Kasım 2026: okunurluk**

Klinik içerik değişmedi; yalnızca gösterim değişti (`js/app.js` içindeki `liste` işlevi, `css/stil.css` sonu).

- "Kontrendikasyon" ile başlayan satırlar listenin başına alınır ve kırmızı yazılır.
- Ruhsat etiketiyle karşılaştırma notları (FDA ya da ABD etiketi, Türkiye KÜB'ü anılan satırlar) listenin sonuna alınır ve "Etiket" rozetiyle işaretlenir. Böylece gündelik uygulama notları önce okunur.
- Dar ekranda yana kayan tabloların altında "Tablo yana kayar" ipucu görünür.

**22 Kasım 2026: kullanıcı kararları ve onay yaşı çizelgesi**

Kullanıcı kararıyla olduğu gibi bırakılanlar: tianeptinin 15–18 yaş doz satırı; buspiron ve tianeptinde MAOİ için "kontrendike" ifadesi.

Yeni sayfa: **Onay Yaşları** (`#/onay`; `js/app.js` içinde `sayfaOnay`, `css/stil.css` sonu). Sayfa yeni veri içermez: ilaç kayıtlarındaki `onay` alanından ve `TR_KUB` içindeki `pediatrik` listesinden türetilir. İlaç sınıfına ve hasta yaşına göre süzülür; "FDA / Avrupa" ve "Türkiye" sekmeleri ayrı ayrı açılıp kapatılabilir; yaş ifadesi sayıya çevrilemeyen satırlar (ör. "yaş sınırı belirtilmemiş") çubuksuz gösterilir ve her yaşta listelenir. "Ergen" ifadesi çubukta yaklaşık 12–18 yaş olarak çizilir. Türkiye sütunu özgün yazarın KÜB özetlerine dayanır ve bu uyarlamada ayrıca doğrulanmamıştır.

**22 Kasım 2026: QT özeti**

"Tetkik ve İzlem" sayfasının sonuna **QT uzaması: hangi ilaçlarda dikkat** bölümü eklendi (`js/app.js` içinde `qtBolumu`). Yeni veri içermez: ilaç kayıtlarındaki göreli QT puanı (`profil.qt`), QT geçen uyarı satırları ve EKG geçen notlardan derlenir. Puanlar özgün rehberindir; bu uyarlamada yeniden derecelendirilmedi. Lityum puansızdır, Brugada uyarısı nedeniyle listede yer alır.

Önerilen "organ yetmezliğinde doz tablosu" ayrıca yapılmadı: özgün rehberde "Metabolizma (CYP)" sayfasında 66 ilacın tamamı için zaten vardır. Yirmi satırı bu denetimde okunan kaynaklarla karşılaştırıldı; çelişki görülmedi.

**22 Kasım 2026: beş yeni ilaç**

Özgün rehberde bulunmayan beş ilaç eklendi: **topiramat, gabapentin, mianserin, sülpirid, tetrabenazin**. Kayıtlar ayrı bir dosyadadır (`js/veri-ek.js`), böylece özgün depodan güncelleme alırken çakışmaz. Dört yeni izlem şablonu da aynı dosyadadır.

| İlaç | Kaynak | Okunan kısım |
|---|---|---|
| Topiramat | ABD etiketi (Topamax, 3/2025); İngiltere ürün bilgisi (emc, 6/2024) | İkisinde de ilk yarı; gebelik ve farmakokinetik bölümleri okunamadı |
| Gabapentin | ABD etiketi (Neurontin, 4/2025); İngiltere ürün bilgisi (emc, 2/2026) | İkisinde de ilk yarı; farmakokinetik yalnızca özetten |
| Mianserin | İngiltere ürün bilgisi (emc, 6/2026) | Tamamı |
| Sülpirid | İngiltere ürün bilgisi (emc, 10/2019) | Tamamı; metin 2019 tarihli |
| Tetrabenazin | İngiltere ürün bilgisi (emc, 12/2022); ABD etiketi (Xenazine, 9/2017) | İngiltere tamamı, ABD ilk yarı |

Kaynaktan alınanlar: onay yaşları, dozlar, böbrek ve karaciğer yetmezliği, kontrendikasyonlar, uyarılar, etkileşimler, izlem önerileri.

**Kaynaktan okunmayan, uyarlayanın yazdığı alanlar** (klinik gözden geçirme ister):
- Etki düzeneği özetleri (`mek`) ve "etki başlangıcı" satırları.
- Göreli yan etki puanları (`profil`, 0–3). Özgün rehberdeki puanlarla aynı ölçekte ama yeniden ölçünlenmemiş tahminlerdir.
- Mianserin ve sülpiridde titrasyon grafiği örnek şemadır; ürün bilgileri artış aralığı vermez. Mianserin ve sülpiridde kesme süresi genel ilkeye göre yazıldı.
- Topiramatta "yaklaşık %70 değişmeden idrarla" ve yarı ömür, ABD etiketinin otomatik özetinden alındı; tam metinden doğrulanmadı. Gabapentinde "tamamına yakını değişmeden" ifadesi, ürün bilgisindeki "metabolize olmaz" bilgisinden çıkarıldı. Sülpiridde idrar payı kaynakta ayrılmadığı için böbrekle atılım çubuğunda gösterilmedi.
- Beş ilacın Türkiye KÜB özeti yoktur; "Onay Yaşları" sayfasının Türkiye sütununda görünmezler.
- Psikiyatrik endikasyon dışı kullanımlar (ör. topiramatın kilo artışında, gabapentinin anksiyetede kullanımı) için doz ya da etkinlik bilgisi yazılmadı: ürün bilgilerinde yoktur.

**N-asetilsistein eklenmedi.** Psikiyatrik endikasyonda ürün bilgisi yoktur; doz yalnızca klinik çalışmalardan gelir ve bu rehberin "ürün bilgisi dayanaklı" ölçütüne uymaz.

**22 Kasım 2026: gebelik, emzirme ve kontrasepsiyon bölümü**

"Genel İlkeler" sayfasının sonuna eklendi (`js/app.js` içinde `GEBELIK` listesi ve `gebelikBolumu`). On dört satır içerir ve yalnızca bu uyarlamada okunan ürün bilgilerindeki ifadelere dayanır; her satırın altında kaynağı yazılıdır. **Liste bilerek eksiktir:** SSRI'lar, DEHB ilaçları ve antipsikotiklerin çoğu için gebelik bölümleri okunmadı. Valproatta oranlar (%11 malformasyon, %30–40'a kadar nörogelişimsel bozukluk) İngiltere ürün bilgisinin 4.4 bölümündeki kutudan alındı; 4.6 bölümü ve erkek hastalara ilişkin ayrıntı okunamadı. Karbamazepin ve lityum satırlarında özgün rehber kaydındaki ifade kullanıldı ve bu açıkça belirtildi.

**Türkiye'ye özgü reçete bilgisi yazılmadı.** Kırmızı ve yeşil reçete listeleri ile SUT rapor koşullarının resmî metinleri TİTCK ve SGK sayfalarındadır; TİTCK bu ortamdan açılamıyor, ikincil kaynaklardan (eczacı odası kopyaları, haber siteleri) aktarım yapılmadı. Güncel liste ve SUT eki eklendiğinde yazılabilir.

**22 Kasım 2026: TİTCK ek izleme listesi**

Kullanıcının eklediği "Ek izlemeye tabi ilaçlar" listesi (ruhsatlı ilaçlar, 22.07.2026; 466 satır) rehberdeki 71 etkin maddeyle eşleştirildi. Sekiz ilaçta eşleşme var: brekspiprazol, guanfasin, kariprazin, lurasidon, melatonin, valproat, topiramat ve (yalnız Hemangiol ürünüyle) propranolol. Bu ilaçların sayfasında "▼ Ek izlemeye tabi" satırı gösterilir (`js/veri-ek.js` içinde `EK_IZLEM`). Liste güncellendiğinde bu sekiz satır elle yenilenmelidir. Armodafinil (Nuvigil) ve metformin içeren sabit bileşimler listede vardır ama rehberdeki kayıtlarla aynı ürün olmadığı için işaretlenmedi.

Bu liste reçete türünü (kırmızı, yeşil, normal) göstermez.

**22 Kasım 2026: yeşil reçete**

Kullanıcının eklediği "Yeşil Reçeteye Tabi İlaçlar" listesi (güncelleme tarihi **29.11.2019**; 4 sayfa, taranmış PDF, sayfa görüntülerinden okundu) rehberle eşleştirildi. Yedi ilaç listede yer alıyor: alprazolam, lorazepam, diazepam, klonazepam, pregabalin, biperiden, tianeptin. Bu ilaçların sayfasında "Yeşil reçete" satırı, listedeki iki kutu kuralı ve pregabaline özgü notla birlikte gösterilir (`js/veri-ek.js` içinde `RECETE`).

Sınırlar: liste 2019 tarihlidir ve o tarihten sonra değişmiş olabilir; satırda bu uyarı yazılıdır. Rehberdeki gabapentin, buspiron, hidroksizin, modafinil ve melatonin bu listede yoktur; bu, normal reçeteyle verildikleri anlamına gelebilir ama listeden çıkarım yapılmadı ve işaretlenmedi. 

**Kırmızı reçete:** kullanıcının eklediği "Kırmızı Reçeteye Tabi İlaçlar" listesi (güncellenme tarihi **07.08.2024**; 6 sayfa, taranmış PDF) okundu. Rehberdeki iki ilaç listede yer alıyor: metilfenidat (Concerta, Konsenidat, Medikinet, Medikinet Retard, Ritalin) ve buprenorfin/nalokson (Suboxone). Listedeki kutu sınırları, rapor koşulları ve birlikte reçete edilemeyen formlar ilaç sayfasına aynen işlendi. Esketamin (Spravato) ve sodyum oksibat (Xyrem) da listededir ama rehberde kayıtları yoktur. Lisdeksamfetamin, deksmetilfenidat, amfetamin ve modafinil listede yer almaz.

**22 Kasım 2026: gebelik bölümüne ekler ve reçete rozeti**

Gebelik bölümüne üç satır eklendi: sertralin, fluoksetin (emc, 6/2026) ve aripiprazol (emc Abilify, 4/2026); üçünde de ürün bilgisinin 4.6 bölümü okundu, fluoksetinde bölümün sonu (emzirme) okunamadı. Metilfenidat (Concerta XL) ve risperidon ürün bilgilerinde metin 4.6 bölümüne gelmeden kesildi; bu ikisi eklenmedi. "Onay Yaşları" sayfasında ilaç adının yanında reçete türü rozeti gösterilir.

**22 Kasım 2026: satır içi betik ayrı dosyaya alındı**

`index.html` içindeki açılış betiği (tema, tasarım ve hasta grubu ilk boyamadan önce uygulanır) `js/onyukleme.js` dosyasına taşındı; içeriği değişmedi. Neden: rehberi barındıran sitenin güvenlik kuralı (`script-src 'self'`) satır içi betiği engelliyor; bu durumda hasta grubu atanmıyor ve karşılama penceresi açılıyordu. Özgün depodan güncelleme alınırken `index.html` bu satırda çakışabilir.

**6 Aralık 2026: klinik karar destek ve eğitim katmanları (`js/ek-klinik.js`, `js/ek-klinik-araclar.js`, `css/ek-klinik.css`, `sw.js`)**

Özgün ilaç kayıtlarındaki hiçbir doz, endikasyon veya göreli yan etki puanı (`profil`, 0–3) değiştirilmeden; mevcut doğrulanmış veri kümesini (`ILACLAR`, `TR_KUB`, `METAB`, `RECETE`, `EK_IZLEM`, `IZLEM`, `DEPOLAR`, `Degisim`) ve standart matematiksel/farmakokinetik formülleri kullanan ek arayüz araçları ayrı modül dosyaları olarak eklendi:

- **Görsel karşılaştırma, okuma ergonomisi ve hızlı arama (`js/ek-klinik.js`):**
  - 9 eksenli yan etki SVG radarı ve en fazla 3 ilacın yan yana karşılaştırma penceresi (`#karsilastirModal`).
  - `Ctrl+K` / `/` genel hızlı arama penceresi (`#hizliAraModal`), 3 okuma teması (`Açık`, `Sepya`, `Karanlık`) ve 3 yazı boyutu (`Normal`, `Büyük`, `Kompakt`).
  - `#/cyp` sayfasında çoklu ilaç (2–6 ilaç) canlı SVG CYP450 etkileşim ağı ve kümülatif farmakodinamik yük matrisi (toplam QT, sedasyon, antikolinerjik, EPS/akatizi, metabolik/kilo, ortostatik/KV yükü ve serotonerjik eşzamanlılık uyarısı).
  - İlaç sayfalarında sadeleştirilmiş, yazdırılabilir/kopyalanabilir **Hasta ve Aile Bilgilendirme Kartı** (`#hastaBilgiModal`).
- **Klinik İlaç Seçici ve Yan Etkiden Kaçınma Matrisi (`#/secici`, `js/ek-klinik-araclar.js`):**
  - 8 tek tık klinik senaryo kısayolu (kilo dostu, QTc güvenli, sedasyonsuz, prolaktin koruyucu antipsikotik, sıvı/damla/ODT kolay yutma formları, düşük CYP etkileşimi, Türkiye pediatrik KÜB endikasyonlu, düşük kesilme riski) ile çok ölçütlü yan etkiden kaçınma, form, ruhsat ve 0–18 yaş pediatrik onay süzgeci. Yeni klinik veri içermez; mevcut kayıt alanlarını süzer.
- **Pediatrik Kilo Bazlı Doz (`mg/kg`) ve Oral Sıvı Ölçek (`mL` / damla) Hesaplayıcı (`#/ilac/:id`):**
  - Kilo bazlı veya kilo bantlı pediatrik doz kuralı bulunan 27 ilaçta hasta ağırlığına (`kg`) göre kayıttaki başlangıç, hedef ve üst sınır aralıklarını otomatik hesaplar; 20 ilaçta `form` ve `TR_KUB.kaynaklar` alanlarındaki doğrulanmış oral sıvı/damla konsantrasyonlarıyla `mg → mL / damla` dönüşümü yapar.
- **Farmakokinetik Kararlı Durum (`5×t½`) ve Kesme Sonrası Arınma (Washout) SVG Simülatörü (`#/ilac/:id`):**
  - Her ilacın kayıtlı `t12s` yarı ömür değerinden tek kompartmanlı birinci derece kinetik denklemleriyle ($1 - 0{,}5^{t/t_{1/2}}$ ve $0{,}5^{t/t_{1/2}}$) kararlı duruma ulaşma ve kesme sonrası arınma eğrisini çizer (fluoksetin/norfluoksetin, atomoksetin CYP2D6, karbamazepin otoindüksiyon ve lamotrijin eş-ilaç yarı ömür varyantları dahil).
- **Tarihli Geçiş Takvimi (`#/degisim`), Poliklinik Güvenlik Hesaplayıcıları (`#/izlem`) ve Ruhsat Süzgeçleri (`#/onay`):**
  - `#/degisim` sayfasında seçilen başlangıç tarihine göre yazdırılabilir/kopyalanabilir gün/basamak çizelgesi; `#/izlem` sayfasında EKG QTc (`Bazett` ve `Fridericia` + `ΔQTc`), klozapin mutlak nötrofil sayısı (`MNS = Lökosit × %Nötrofil ÷ 100`) ve antipsikotik `%kilo değişimi` hesaplayıcıları; `#/onay` sayfasında kırmızı/yeşil reçete, TİTCK ek izlem ve FDA–Türkiye KÜB fark süzgeçleri.
- **Çocuk ve Ergen Psikofarmakolojisinde Köşe Taşı Çalışmalar Atlası (`#/calismalar`, `js/veri-calismalar.js`):**
  - Üst gezintinin son sekmesi olarak; 1992–2023 arasında pediatrik psikofarmakoloji pratiğini şekillendiren **35 doğrulanmış RKÇ, prospektif kohort, RIAT yeniden analizi ve Lancet ağ meta-analizini** (`MTA`, `PATS`, `Michelson Atomoksetin`, `Biederman Lisdeksamfetamin`, `Biederman Guanfasin XR`, `RUPP Otizm-MPH`, `Cortese 2018 DEHB NMA`, `Nasser Viloksazin ER`, `Emslie 1997`, `TADS`, `ADAPT`, `TORDIA`, `Emslie Essitalopram`, `Study 329 RIAT`, `FDA/Bridge Suisidalite Meta-Analizi`, `Cipriani 2016 Antidepresan NMA`, `DeVeaugh-Geiss Klomipramin`, `RUPP Anksiyete`, `POTS I–II`, `CAMS + CAMELS`, `Strawn 2023 Essitalopram YAB`, `RUPP Otizm-Risperidon`, `STAART Negatif Sitalopram`, `RUPP İlaç+Ebeveyn Eğitimi`, `Aripiprazol OSB RKÇ'leri`, `Gringras PedPRM Melatonin OSB`, `Shaw Klozapin vs Olanzapin`, `TEOSS`, `SATIETY`, `TEAM`, `CoLT Pediatrik Lityum`, `DelBello Lurasidon Bipolar Depresyon`, `Scahill Guanfasin Tik+DEHB`, `TOSCA`, `Sallee Aripiprazol Tourette`) PubMed/DOI bağlantıları, yanıt çubukları, uzun dönem izlem ve metodolojik kritik kutularıyla sunar.
  - Ayrıca asistan hekimlerin öğrenme ve günlük vizit iş akışına uygun **3 kademeli öğrenme rotası** (`🌱 1. Yıl İlk 10`, `🩺 2–3. Yıl Klinik`, `🎖️ Kıdemli & Sınav`), **⚡ Vizit Özeti (10 sn) / 📖 Tam Kart** okuma anahtarı, her çalışmada **"Vizitte 1 cümlede söyle" & "Akılda tut"** spotları, kopyalanabilir **🎤 Makale Saati (PICO) Sunum Şablonu**, **🔀 Karıştırılan 6 Kısaltma Üçlüsü Rehberi**, klavye/dokunmatik **🃏 Çevirmeli Ezber Kartları (Flashcard)**, **Görsel Kanıt Sentezi SVG Panosu**, **12 poliklinik soruluk Klinik Soru → Kanıt Rehberi**, **4 dönemli Kronolojik Evrim (1992→2023)**, **Karşılaştırma Tablosu**, ipuçlu **15 vaka soruluk Asistan Vaka Sınavı** ve ilgili ilaç monografilerine (`#/ilac/:id` → `#kanit`) çift yönlü bağlantı içerir. Özgün ilaç kayıtlarındaki doz ve KÜB verilerini değiştirmez.
- **Kullanıcı Deneyimi İyileştirmeleri (`js/ek-klinik-araclar.js`):**
  - Ana sayfada son incelenen ilaçlar şeridi (`localStorage`), tek tık hızlı özellik filtreleri + canlı ilaç sayacı, arama temizleme düğmesi; ilaç sayfalarında aktif bölüm takipçisi (`IntersectionObserver`) ve aynı sınıftaki önceki/sonraki ilaca hızlı geçiş çubuğu.
- **Çevrimdışı PWA Desteği (`sw.js`, `manifest.webmanifest`):** Tüm varlıkları önbellekleyen hizmet çalışanı (`psikofarmarehber-v52`).

**7 Aralık 2026 (`v48`–`v52`): Varsayılan Sepya açılış, sade Apple tarzı Giriş Ekranı (`#/`) ve İlaç Katalogu (`#/ilaclar`) ayrımı**

- **Varsayılan Sepya okuma teması (`js/onyukleme.js`, `js/ek-klinik.js`, `css/ek-klinik.css`, `index.html`):** Rehber ilk açılışta göz yormayan **Sepya** temasıyla başlar; kullanıcı üst bardaki tema ve tasarım düğmeleriyle okuma modları (`Sepya → Karanlık → Açık`) ve 4 tasarım sistemi arasında geçiş yaptığında tercihi saklanır.
- **Yalın Apple tarzı iki aşamalı akış (`js/app.js`, `index.html`, `css/ek-klinik.css`):** Giriş ekranındaki (`#/`) arama kutusu, arama butonu ve uzun açıklama paragrafları kaldırılarak başlık + özgün sinaptik/moleküler illüstrasyon levhası (`assets/img/psikofarma-plate.jpg`), `Sınıf Adı + İlaç Sayısı` gösteren `3×2` sade farmakolojik sınıf kartları (`Antidepresanlar · 19 ilaç` vb.) ve 4 kısa klinik araç kartı bırakıldı; ilaç listesi ve filtreleme **`#/ilaclar`** (`#/ilaclar/<sınıf>`) rotasında doğrudan açılacak biçimde sadeleştirildi. Klinik ilaç verilerinde değişiklik yapılmadı.
- **35 Köşe Taşı Çalışmada Tam DOI Doğrulaması (`js/veri-calismalar.js`, `v52`):** 35 çalışmanın tamamına PubMed/Crossref üzerinden doğrulanmış doğrudan `DOI` alanları ve kart içi `DOI ↗` bağlantıları eklendi; 4 çalışmadaki (`Biederman Guanfasin XR 2008`, `Study 329 RIAT 2015`, `Owen Aripiprazol OSB 2009`, `Sallee Aripiprazol Tourette 2017`) hatalı PMID numaraları resmi PubMed kayıtlarıyla düzeltildi.

**26 Aralık 2026 (`v57`): kariprazin kaydı ve beş çalışma kartı düzeltmesi**

Kariprazin kaydı Vraylar'ın Aralık 2025 tarihli [FDA etiketine](https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/204370s014s015s016s017lbl.pdf) göre güncellendi; pediatrik onay 22 Kasım karşılaştırmasında gözden kaçmıştı. Erişkin dozu değişmedi. Özgün depodaki kayıt eski hâliyle durduğu için güncelleme alınırken bu satırlar çakışabilir.

| Alan | Önce | Sonra | Dayanak |
|---|---|---|---|
| Pediatrik onay | Yok | Şizofreni ≥ 13 yaş; bipolar mani / karma dönem ≥ 10 yaş | Etiket, Bölüm 1 |
| Çocuk-ergen dozu | Başlangıç 1,5 mg, üst sınır 6 mg/gün | Başlangıç 0,5 mg; 3. gün 1,5 mg, 5. gün 3 mg, 8. gün 4,5 mg; üst sınır 4,5 mg/gün | Bölüm 2.2 ve 2.3 |
| CYP3A4 etkileşimi | Güçlü inhibitörde "dozu yarıya indirin", indükleyicide "önerilmez" | İkisi de Türkiye KÜB'ünde kontrendike; etiketin doz azaltımı not olarak eklendi | KAPRAZDİ KÜB'ü 4.3 ve 4.5; etiket, Bölüm 2.6 |
| Türkiye farkı | Boş | Pediatrik endikasyon yok | KAPRAZDİ KÜB'ü 4.2 |

Köşe taşı çalışma kartları (`js/veri-calismalar.js`):

| Kart | Önce | Sonra | Dayanak |
|---|---|---|---|
| Klozapin ve olanzapin | %66 ve %33 yanıt ile "yüksek doz olanzapin" Shaw 2006'ya bağlanmıştı | Bu bulgular Kumra 2008'indir. Kart iki çalışmayı ayrı ayrı gösterir | PMID 16818861, 17651705, 18759640; dozlar PMC2632383 |
| Aripiprazol, otizm (Marcus 2009, Owen 2009) | Marcus 15 mg kolu %49; Marcus plasebosu yok; kilo artışı 1,3–1,9 kg | 5, 10 ve 15 mg: %55,8, %49,2 ve %52,8; plasebo %34,7; kilo artışı 1,3–2,0 kg | PMC3338180 (derleme tablosu); PMID 19797985, 19948625 |
| Aripiprazol, Tourette (Sallee 2017) | −13,4 ve −15,0; plasebo −9,6 | −13,4 ve −16,9; plasebo −7,1 | PMC5689110, Tablo 2 |
| ADAPT (Goodyer 2007) | SSRI + BDT %57 | %53 (52/98); %57 bütün örneklemin oranıdır | PMC1925185 |
| Viloksazin (Nasser 2020) | 200 mg −17,6; plasebo −11,7 (başka çalışmanın değerleri) | −17,7; plasebo −10,9 | Qelbree etiketi 1/2025, Bölüm 14, Tablo 4 |

**28 Aralık 2026 (`v58`) · ÇRS Makale Kulübü bağlantıları**

İlgili ilaç sayfalarında klinik sorudan araştırma bulgusuna, yorum sınırına, PubMed kaydına ve Makale Kulübü okumasına geçiş eklendi. Her okumanın ilaç sayfasında doğrudan açılabilen bir adresi var. Önbellek temizliği rehberin kendi sürümleriyle sınırlandı.

**28 Aralık 2026 (`v59`) · Tüm ilaçlarda araştırma kartları**

71 ilacın tamamı için araştırma sorusu, çalışma grubu, bulgu, yorum sınırı ve kaynak bağlantıları eklendi. ÇRS Makale Kulübü’ndeki 6 puanlı dosyaya ek olarak 63 kısa okuma hazırlandı. Her kart yalnızca üzerinde yazan soruyu kapsar. Kaynakların PubMed kayıtları ve özetleri esas alındı. Kartlar klinik editör incelemesine açıktır.

Ortak dosya `js/ilac-okumalari.js` güncellendiğinde aynı dosyayı Makale Kulübü deposunun köküne kopyalayın. İki uygulamada da önbellek sürümlerini güncelleyin. `node tools/dogrula.mjs` kaynak kapsamını ve ilaç adlarını denetler.

**28 Aralık 2026 (`v60`): Tüm köşe taşı çalışmaların PubMed/ClinicalTrials.gov denetimi, 7 yeni pediatrik RKÇ (35 → 42) ve otomatik doğrulayıcı genişletmesi**

Mevcut 35 köşe taşı çalışmanın tamamı birincil PubMed özetleri, PMC açık erişim tabloları ve resmi ClinicalTrials.gov sonuç kayıtlarıyla yeniden denetlendi; özgün ilaç doz/KÜB kayıtlarına dokunulmadan çalışma kartlarındaki yedi sayısal/atıf sapması düzeltildi:

| Kart | Önce | Sonra | Dayanak |
|---|---|---|---|
| Essitalopram, pediatrik YAB (Strawn 2023) | PARS-YAB düşüşü 7,0 vs 5,1 (fark −1,9); "anlamlı işlevsel iyileşme" | LS ortalama düşüş −7,81 vs −6,38 (fark −1,42; *p* = 0,028); CGAS farkı sayısal (*p* = 0,286) | PMID 37074330; ClinicalTrials.gov NCT03924323 |
| Guanfasin XR Faz III (Biederman 2008) | 4 / 3 / 2 mg ve plasebo: 19 / 16 / 15 / 9 puan (2 mg kolu hatalı) | LS ortalama düşüş: −18,87 (18,9), −16,43 (16,4), −16,18 (16,2), plasebo −8,48 (8,5) | PMID 18166547 |
| STAART sitalopram, OSB (King 2009) | *p* = 0,94 (`s2` sınav açıklaması dahil); plasebo aktivasyon %19 | CGI-I %32,9 vs %34,2 (RR = 0,96, *p* > 0,99); Tablo 3 enerji artışı %38,4 vs %19,7 (*p* = 0,02) | PMID 19487623; PMC Tablo 3 |
| Study 329 RIAT (Le Noury 2015) | Paroksetin suisidal/kendine zarar verme olgusu 11 "vs Plasebo: 1" | RIAT akut + azaltma dönemi CSR yeniden kodlaması: Paroksetin 11 vs Plasebo 2 (1 kesin, 1 olası); 1 sayısı Keller 2001 satırına (5 vs 3 vs 1) aittir | PMID 26376805; BMJ 2015 Tablo 6 |
| TEAM akut mani (Geller 2012) | Çubuk başlığı "KMRS akut antimanik yanıt oranı"; yalnız tavan düzeyler | Birincil ölçek `CGI-BP-İyileşme (Mani)` (%68,5 vs %35,6 vs %24,0); ulaşılan ortalama doz/düzeyler (risperidon 2,57 mg, lityum 1,09 mEq/L, VPA 113,6 µg/mL) eklendi | PMID 22213771 |
| RUPP ilaç + RUBI ebeveyn eğitimi (Aman 2009) | Etki büyüklüğü aralığı `d = 0,34–0,50` | Birincil HSQ `d = 0,34` (*p* = 0,006); ABC-İrritabilite `d = 0,48`; ABC-Hiperaktivite/Uyumsuzluk `d = 0,55` | PMID 19858761 |
| Guanfasin Tik+DEHB (Scahill 2001) & PATS (Greenhill/Wigal 2006) | Scahill `PubMed ↗` bağlantısında `doi.org` URL'si; PATS `%11` bırakma birincil kaynağı eksik | Scahill URL'si `https://pubmed.ncbi.nlm.nih.gov/11431228/` yapıldı; PATS kartına Wigal 2006 (PMID 17028508) ve paralel faz MTA remisyon oranları (%21 vs %13) eklendi | PMID 11431228, 17023867, 17028508 |

Yeni eklenen 7 doğrulanmış pediatrik köşe taşı çalışma (toplam **35 → 42 çalışma**, **12 → 16 poliklinik sorusu**, **15 → 20 vaka sınavı**, **6 → 7 karıştırılan kısaltma üçlüsü**):

1. **TACT — Tik Eşlikli DEHB'de Klonidin ve Metilfenidat 2×2 Faktöriyel RKÇ'si** (*Tourette's Syndrome Study Group, Neurology* 2002; PMID 11865128, DOI `10.1212/wnl.58.4.527`).
2. **CBIT — Pediatrik Tourette Bozukluğunda Kapsamlı Davranışsal Tik Müdahalesi RKÇ'si** (Piacentini ve ark., *JAMA* 2010; PMID 20483969, DOI `10.1001/jama.2010.607`).
3. **Pediatrik MDB'de Fluoksetin Sürdürüm ve Nüks Önleme RKÇ'leri** (Emslie ve ark., *Am J Psychiatry* 2008; PMID 18281410, DOI `10.1176/appi.ajp.2007.07091453` ve öncül *JAACAP* 2004; PMID 15502599).
4. **Pediatrik Yaygın Anksiyete Bozukluğunda Duloksetin RKÇ'si** (Strawn ve ark., *JAACAP* 2015; PMID 25791145, DOI `10.1016/j.jaac.2015.01.008`).
5. **RUPP Otizm Ağı — OSB Hiperaktivitesinde Uzatılmış Salımlı Guanfasin RKÇ'si** (Scahill ve ark., *Am J Psychiatry* 2015; PMID 26315981, DOI `10.1176/appi.ajp.2015.15010055`).
6. **Pediatrik İKA Kaynaklı Kilo Artışında Metformin Çift Kör RKÇ'leri** (Anagnostou ve ark., *JAMA Psychiatry* 2016; PMID 27556593, DOI `10.1001/jamapsychiatry.2016.1232` ve Klein ve ark., *Am J Psychiatry* 2006; PMID 17151157).
7. **Ergen Şizofrenisinde Lurasidon Sabit Doz (40 vs 80 mg) Faz III RKÇ'si** (Goldman ve ark., *J Child Adolesc Psychopharmacol* 2017; PMID 28475373, DOI `10.1089/cap.2016.0189`).

Teknik ve erişilebilirlik iyileştirmeleri: `js/app.js` ve `js/ek-klinik-araclar.js` içindeki sabit çalışma/soru sayaçları dinamikleştirildi; sekme düğmelerine `role="tab"` ve eşzamanlı `aria-selected` öznitelikleri ile 2 ondalıklı kol biçimlendirmesi eklendi; `#/calismalar` üst başlığına *ÇRS Makale Kulübü* eleştirel okuma köprüsü bağlandı; `tools/dogrula.mjs` doğrulayıcısına `veri-calismalar.js` şema, PMID/URL/DOI ve çapraz ilaç/çalışma referans kontrolü eklendi (`psikofarmarehber-v60`).

## Özgün depodan güncelleme alma

Özgün depo düzenli olarak güncellenmektedir (doz ve KÜB düzeltmeleri dahil). Güncellemeler GitHub'da bu deponun sayfasındaki **Sync fork** düğmesiyle alınabilir. Komut satırından:

```bash
git remote add upstream https://github.com/lipsumation/psikofarmarehber.git   # yalnızca ilk seferde
git fetch upstream
git merge upstream/main
git push origin main
```

Uyarlamaya ait değişiklikler `index.html` (üst bardaki satır ve stilleri, ilk açılış ayarı, alt bilgi), README'nin ilk paragrafı ve bu dosyayla sınırlı tutulmuştur; özgün depodaki düzeltmeler bu sayede büyük olasılıkla çakışmadan alınabilir. Yeni değişiklikler yukarıdaki listeye tarihiyle eklenmelidir.

## Lisans koşulları (özet)

- **Atıf:** Özgün yazar, özgün depo ve lisans bağlantısı korunmalı; yapılan değişiklikler belirtilmelidir.
- **Gayriticari:** Uyarlama ticari amaçla kullanılamaz.
- **Aynı lisansla paylaş:** Bu uyarlamadan türetilen çalışmalar da CC BY-NC-SA 4.0 ile paylaşılmalıdır.

Bağlayıcı olan, [LICENSE](LICENSE) dosyasındaki lisans metnidir.
