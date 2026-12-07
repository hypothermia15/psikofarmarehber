> [!TIP]
> **Canlı Uygulama (GitHub Pages):** [**Rehberi Doğrudan Aç →**](https://hypothermia15.github.io/psikofarmarehber/) · **Tüm 27 Rehber:** [GitHub Ana Sayfa](https://github.com/hypothermia15#rehberler) *(12 Aralık 2026 itibarıyla [miracbarisusta.com](https://miracbarisusta.com/rehberler/)'da da yayında)*

> **Uyarlama:** Bu depo, **lipsumation** tarafından geliştirilen [Psikofarmakoloji Rehberi](https://github.com/lipsumation/psikofarmarehber)'nin Doç. Dr. Miraç Barış Usta tarafından yapılan uyarlamasıdır ve özgün çalışma gibi [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.tr) lisansıyla paylaşılır. Özgün yazar bu uyarlamayı onaylamış ya da desteklemiş değildir. Bu uyarlamanın canlı sürümü: https://hypothermia15.github.io/psikofarmarehber/ *(12 Aralık 2026 itibarıyla https://miracbarisusta.com/psikofarmakoloji-rehberi/)* · Kaynak bilgisi ve tüm değişikliklerin tam dökümü: [UYARLAMA.md](UYARLAMA.md).

[![Psikofarmakoloji Rehberi Önizleme](og-image.png)](https://hypothermia15.github.io/psikofarmarehber/)

## Bu Uyarlamada Eklenen Klinik Karar Destek ve Asistan Eğitimi Modülleri (`v47`)

| Modül / Sayfa | Klinik ve Eğitsel İşlev | Doğrudan Giriş |
| :--- | :--- | :---: |
| **🧭 Klinik İlaç Seçici** | 8 hazır poliklinik senaryosu, 10 yan etki kaçınma filtresi (`QTc`, kilo, sedasyon, uyku, antikolinerjik…), sıvı/damla/ODT kolay yutma süzgeci ve `0–18` yaş onayı filtresi | [Aç →](https://hypothermia15.github.io/psikofarmarehber/#/secici) |
| **⚖️ Pediatrik `mg/kg` & Sıvı/Damla Ölçek + `5×t½` PK** | 27 pediatrik ilaçta tartıya göre günlük `mg/kg` tavan kontrolü, 20 oral solüsyon/damlada TİTCK KÜB konsantrasyonuna göre `mL`/damla çevirici ve 71 ilaçta birinci derece `5×t½` kararlı durum / arınma SVG eğrisi | [Örnek İlaç →](https://hypothermia15.github.io/psikofarmarehber/#/ilac/fluoksetin) |
| **🧬 CYP450 + Polifarmasi Kümülatif Yük** | Çoklu ilaç rejimlerinde CYP/UGT inhibisyon-indüksiyon matrisine ek olarak kümülatif farmakodinamik risk (`QTc`, sedasyon, antikolinerjik, serotonerjik yük) uyarısı | [Aç →](https://hypothermia15.github.io/psikofarmarehber/#/cyp) |
| **🔄 Tarihli Hasta/Aile İlaç Geçiş Takvimi** | İki ilaç arasındaki çapraz titrasyon / yıkama adımlarını başlangıç tarihine göre gün gün `mg` ve `%` tabloya döken, tek sayfa yazdırılabilir hasta/aile takvimi + yazdırılabilir Hasta Bilgi Kartı | [Aç →](https://hypothermia15.github.io/psikofarmarehber/#/degisim) |
| **💓 Poliklinik Güvenlik Hesaplayıcıları** | Taşikardi/bradikardi ayrımı yapan **EKG `QTcB` & `QTcF` + `ΔQTc`**, **Klozapin `MNS (ANC)` trafik ışığı** ve başlangıca göre **`%Kilo Değişimi` (`≥%7` metabolik uyarı)** hesaplayıcıları | [Aç →](https://hypothermia15.github.io/psikofarmarehber/#/izlem) |
| **📚 Asistan Köşe Taşı Çalışmalar (35 RKÇ)** | Çocuk-ergen psikofarmakolojisini şekillendiren **35 PubMed/DOI doğrulamalı temel çalışma (1992–2023)**: **3 kademeli asistan rotası** ([🌱 1. Yıl İlk 10](https://hypothermia15.github.io/psikofarmarehber/#/calismalar/ilk10)), **10 sn Vizit Özeti**, **PICO makale saati şablonu**, [**🔀 Karıştırılan 6 Kısaltma Üçlüsü**](https://hypothermia15.github.io/psikofarmarehber/#/calismalar/karistirilanlar), [**🃏 Çevirmeli Ezber Kartları**](https://hypothermia15.github.io/psikofarmarehber/#/calismalar/ezber), **12 poliklinik sorusu** ve [**🎯 İpuçlu 15 Vaka Sınavı**](https://hypothermia15.github.io/psikofarmarehber/#/calismalar/sinav) | [Aç →](https://hypothermia15.github.io/psikofarmarehber/#/calismalar) |

> *Aşağıdaki bölüm özgün deponun temel README açıklamasını korur.*

# Psikofarmakoloji Rehberi

Psikiyatrik ilaçların başlanması, titrasyonu, sürdürümü, kesilmesi ve başka ilaca geçişi için hazırlanmış, hekimlere yönelik bir karar destek ve eğitim uygulaması. Çocuk-ergen ve erişkin psikiyatrisi için iki ayrı görünümü vardır.

**Canlı sürüm:** https://lipsumation.github.io/psikofarmarehber/

> **Önemli uyarı:** Bu uygulama klinik değerlendirmenin, güncel Kısa Ürün Bilgisi'nin (KÜB) ve kılavuzların yerini tutmaz. İçerikteki dozlar genel literatür aralıklarıdır ve güncel KÜB ile tek tek karşılaştırılarak doğrulanmamıştır. Pediatrik ve erişkin onay bilgileri ağırlıklı olarak FDA etiketlerine (belirtilenlerde Avrupa onayına) dayanır; Türkiye'deki ruhsat ve endikasyon dışı kullanım koşulları ayrıca kontrol edilmelidir. Hastalar için tıbbi tavsiye niteliği taşımaz.

## İçerik

| Sayfa | Ne gösterir |
|---|---|
| **İlaçlar** | 71 ilaç (antidepresanlar, DEHB ilaçları, antipsikotikler, duygudurum düzenleyiciler, anksiyolitik/uyku ilaçları ve "Diğer ilaçlar": bağımlılık tedavisinde naltrekson, nalmefen, buprenorfin/nalokson ve nalokson; antipsikotik yan etkilerinde biperiden, triheksifenidil, bornaprin, propranolol ve metformin; travma sonrası kâbuslarda prazosin). Benzodiazepin sayfalarında alkol yoksunluğunda, klonidin sayfasında opioid yoksunluğunda kullanım şekli ayrıca verilir. Her ilaç için onay durumu (çocuk-ergende onay yaşları, erişkinde onaylı endikasyonlar), başlama ve titrasyon grafiği (çocuk-ergen ve erişkin ayrı), sürdürüm, kesme şeması, tetkik/izlem çizelgesi, yan etki profili, uyarılar, metabolizma ve eliminasyon (yıkım enzimleri, aktif metabolit, atılım yolu, organ yetmezliğinde doz). |
| **Metabolizma (CYP)** | Tüm ilaçların CYP ve UGT enzimleriyle ilişkisini gösteren harita (substrat, inhibitör, indükleyici). Enzim seçildiğinde o enzimin substratları, inhibitörleri, indükleyicileri ve rehber dışı etkenler (sigara, greyfurt suyu, antibiyotikler vb.) listelenir. Böbrekle değişmeden atılan ilaçlar ve organ yetmezliğinde doz çizelgesi. |
| **İlaç Değişimi** | İki ilaç seçildiğinde geçiş stratejisini (doğrudan, çapraz, yıkama aralıklı, örtüşmeli), haftalık zaman çizelgesini ve etkileşim uyarılarını (CYP inhibisyonu dahil) gösterir. "Diğer ilaçlar" sınıfı bu araca dahil değildir; bu ilaçların sayfalarında geçişe ilişkin kısa not bulunur. |
| **Uzun Etkili (Depo)** | 8 uzun etkili enjektabl antipsikotik: başlama şeması, oral örtüşme süresi, oral dozdan dönüşüm tabloları, kaçırılan doz kuralları. |
| **Tetkik ve İzlem** | İlaç gruplarına göre başlangıç ve takip tetkikleri, ölçümler ve eşik değerler. |
| **Genel İlkeler** | Başlama akış şeması, pediatrik ilkeler, antidepresan tedavi evreleri, kesilme belirtileri, yarı ömür karşılaştırması, acil durumlar. |

Açık ve koyu tema desteklenir; sayfalar telefon ekranında da kullanılabilir.

## Çocuk-ergen ve erişkin görünümü

İlk açılışta hasta grubu (çocuk-ergen ya da erişkin) ve tasarım seçilir. Hasta grubu sonradan marka adının altındaki seçiciden değiştirilebilir; seçim tarayıcıda saklanır. Bağlantıya `?kitle=eri` ya da `?kitle=ped` eklenerek belirli görünüm paylaşılabilir (ör. `?kitle=eri&tasarim=bauhaus`).

| | Çocuk-ergen | Erişkin |
|---|---|---|
| **İlaç kartı ve sayfası** | Çocuk/ergen başlangıç dozu, FDA onay yaşları | Erişkin başlangıç dozu, onaylı endikasyonlar (çocuk-ergen onayı kısa satır olarak) |
| **Doz sekmesi** | Önce çocuk/ergen şeması | Önce erişkin şeması (diğeri her zaman bir tık uzakta) |
| **Tetkik ve izlem** | Boy, büyüme eğrisi, aile/öğretmen ölçekleri | Kilo/BKİ, metabolik izlem aralıkları, cinsel işlev, düşme riski, erişkin ölçekleri |
| **Uyarılar** | Pediatrik kara kutu ve çocuklara özgü riskler | Erişkin kara kutu uyarıları (ör. demansta antipsikotik), ileri yaş notları |
| **Genel İlkeler** | Pediatrik başlama akışı ve ilkeler | Erişkin başlama akışı; ileri yaş, gebelik/emzirme, eş hastalık ve çoklu ilaç ilkeleri |

Veri dosyalarında bir metin `{ ped: '…', eri: '…' }` biçiminde iki sürüm taşıyabilir; `eri: null` o öğeyi erişkin görünümünde gizler. Sürümü yazılmamış metinler iki görünümde de aynıdır.

## Tasarımlar

Üst bardaki tasarım düğmesinden (tema düğmesinin solunda) dört görünüm arasında geçilebilir. Seçim tarayıcıda saklanır; her tasarımın açık ve koyu teması vardır. Bağlantıya `?tasarim=` eklenerek belirli bir tasarım paylaşılabilir (ör. `?tasarim=bauhaus`).

| Tasarım | Özellik |
|---|---|
| **Klasik** | Varsayılan görünüm: sade, yumuşak kartlar. |
| **Bauhaus** | Neobrütalist: kırmızı, sarı, mavi ana renkler, kalın siyah kontur, sert gölge, keskin köşe, geometrik yazı (Jost). İlaç sınıfları renk ve biçimle ayrılır: ● antidepresan · ▲ DEHB · ■ antipsikotik · ◗ duygudurum · ◆ anksiyolitik · ◜ diğer ilaçlar (turuncu çeyrek daire). |
| **İsviçre** | Uluslararası tipografik stil: beyaz zemin, ızgara, ince çizgiler, tek kırmızı vurgu, büyük rakamlar (Inter). |
| **Farmakope** | Editoryal: basılı başvuru kitabı hissi, serif yazı (Source Serif 4), kâğıt zemin, bordo vurgu, kitap tipi tablolar. |

## Çalıştırma

Kurulum ya da derleme adımı yoktur. `index.html` dosyasını tarayıcıda açmak yeterlidir.

Yerel sunucu ile çalıştırmak için:

```bash
python -m http.server 5173
```

Ardından tarayıcıda `http://localhost:5173` adresini açın.

## Dosya yapısı

```
index.html              Sayfa iskeleti
css/stil.css            Temel stiller (açık/koyu tema, klasik tasarım)
css/tasarim-*.css       Alternatif tasarımlar (bauhaus, isvicre, farmakope)
fonts/                  Tasarımların yerel yazı tipleri ve OFL lisansları
js/veri-temel.js        Sınıflar ve izlem şablonları
js/veri-antidepresan.js Antidepresanlar
js/veri-dehb.js         DEHB ilaçları
js/veri-antipsikotik.js Antipsikotikler
js/veri-diger.js        Duygudurum düzenleyiciler, anksiyolitikler, uyku ilaçları
js/veri-yardimci.js     Diğer ilaçlar (bağımlılık tedavisi, antipsikotik yan etkileri, prazosin)
js/veri-metabolizma.js  Metabolizma, CYP rolleri ve eliminasyon
js/veri-depo.js         Uzun etkili enjektabl antipsikotikler
js/veri-turkiye.js      Türkiye ruhsatı (KÜB özetleri)
js/grafik.js            SVG grafikler (titrasyon, kesme, geçiş, depo)
js/degisim.js           İlaç değişimi kural motoru
js/app.js               Sayfalar ve yönlendirme
```

Uygulama dış kütüphane kullanmaz; yalnızca HTML, CSS ve JavaScript'ten oluşur. Alternatif tasarımların yazı tipleri (Jost, Inter, Source Serif 4 — SIL Open Font License 1.1) `fonts/` klasöründen yüklenir ve yalnızca o tasarım seçildiğinde indirilir.

## Yayın

Site `gh-pages` dalından GitHub Pages ile yayınlanır. `main` dalındaki bir değişikliğin siteye yansıması için iki dalın birlikte gönderilmesi gerekir:

```bash
git push origin main main:gh-pages
```

## Türkiye KÜB karşılaştırması

Rehberin onay bilgileri FDA etiketine dayanır; Türkiye ruhsatı ise her ilaç sayfasında ayrıca gösterilir ("Türkiye ruhsatı · KÜB" kutusu): Türkiye'deki endikasyonlar ve yaş sınırları, KÜB'deki doz ve organ yetmezliği bilgisi, FDA'dan önemli farklar ve KÜB bağlantısı. Türkiye'de ruhsatlı ürünü olmayan 10 ilaç listede "TR'de ruhsatsız" olarak işaretlidir. Bu bilgiler `js/veri-turkiye.js` dosyasındadır.

Rehberdeki endikasyon ve doz bilgileri, her ilaç için Türkiye'de ruhsatlı bir ürünün güncel KÜB'ü (TİTCK KÜB/KT veritabanı) ile karşılaştırılmıştır. İlaç bazında farklar, KÜB bağlantıları ve alıntılar [docs/kub-karsilastirma.md](docs/kub-karsilastirma.md) dosyasında; ham veri [docs/kub-karsilastirma.json](docs/kub-karsilastirma.json) dosyasındadır.

## Katkı ve düzeltme

Doz, izlem ya da geçiş bilgilerinde hata görürseniz kaynak belirterek bir [issue](https://github.com/lipsumation/psikofarmarehber/issues) açabilirsiniz.

## Lisans

Bu çalışma [Creative Commons Atıf-GayriTicari-AynıLisanslaPaylaş 4.0 Uluslararası (CC BY-NC-SA 4.0)](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.tr) lisansı ile sunulmaktadır. Tam metin [LICENSE](LICENSE) dosyasındadır.

- **Atıf:** Kaynak gösterilmeli, lisansa bağlantı verilmeli ve değişiklik yapıldıysa belirtilmelidir.
- **Gayriticari:** Ticari amaçla kullanılamaz.
- **Aynı lisansla paylaş:** Türetilen çalışmalar aynı lisansla paylaşılmalıdır.

© 2026 lipsumation

---

## About (English)

**Psikofarmakoloji Rehberi** is a Turkish decision-support and teaching tool for physicians on starting, titrating, maintaining, stopping and switching psychiatric medicines, with separate child-adolescent and adult views. It covers 71 medicines and 8 long-acting injectable antipsychotics, with a CYP/UGT interaction map, switching timelines, monitoring tables and FDA and Turkish product-information (KÜB) approval ages. This repository is Assoc. Prof. Miraç Barış Usta's (Ondokuz Mayıs University) adaptation of [lipsumation's original](https://github.com/lipsumation/psikofarmarehber), shared under CC BY-NC-SA 4.0 ([UYARLAMA.md](UYARLAMA.md)); the adaptation adds an interactive Clinical Drug Selector, pediatric `mg/kg` and oral liquid (`mL`/drop) calculators, a `5×t½` steady-state/washout pharmacokinetic simulator, dated printable patient switch calendars, QTcB/QTcF and clozapine ANC safety calculators, and a 35-trial Child & Adolescent Psychopharmacology Resident Cornerstone Companion (with flashcards, PICO journal-club templates, confused-acronym comparisons, and 15 board vignettes), plus offline PWA support. The original author has not endorsed the adaptation. It does not replace clinical judgement, current product information or guidelines. Live site: [hypothermia15.github.io/psikofarmarehber](https://hypothermia15.github.io/psikofarmarehber/).
