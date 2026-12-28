/* Psikofarmakoloji Rehberi — Çocuk ve Ergen Psikofarmakolojisi Köşe Taşı (Cornerstone) Çalışmalar Atlası
   Uyarlama eki (Doç. Dr. Miraç Barış Usta · CC BY-NC-SA 4.0):
   Bu modül özgün ilaç doz kayıtlarını değiştirmez; çocuk ve ergen psikiyatrisi pratiğini, kılavuzlarını ve uzmanlık
   eğitimini şekillendiren 42 doğrulanmış RKÇ, prospektif kohort, RIAT yeniden analizi ve ağ meta-analizini;
   uzun dönem izlem dersleri, metodolojik kritik, 16 klinik karar sorusu ve 20 vaka sorusuyla birlikte sunar. */
(function () {
  'use strict';

  window.CALISMA_ALANLAR = {
    dehb: { ad: 'DEHB Farmakoterapisi', kisa: 'DEHB', renk: 'var(--s-dehb)' },
    depresyon: { ad: 'Depresyon ve Suisidalite', kisa: 'Depresyon', renk: 'var(--s-ad)' },
    anksiyete: { ad: 'Anksiyete ve OKB', kisa: 'Anksiyete / OKB', renk: 'var(--s-anks)' },
    osb: { ad: 'Otizm, İrritabilite ve Uyku', kisa: 'OSB', renk: 'var(--s-ap)' },
    psikoz_bp: { ad: 'Erken Psikoz, Bipolar ve Metabolik Risk', kisa: 'Psikoz / Bipolar', renk: 'var(--s-dd)' },
    tik_agresyon: { ad: 'Tik Bozuklukları ve Şiddetli Agresyon', kisa: 'Tik / Agresyon', renk: 'var(--s-diger)' }
  };

  window.CALISMA_DONEMLER = [
    { min: 1990, max: 2000, baslik: '1. Dönem (1992–2000): İlk Pediatrik Kanıtlar ve NIMH Ağlarının Kuruluşu', aciklama: 'Erişkin çalışmalarından yapılan çıkarımların yerini ilk çok merkezli çocuk-ergen RKÇ\'lerinin (Klomipramin OKB, Emslie Fluoksetin, MTA) aldığı kurucu dönem.' },
    { min: 2001, max: 2008, baslik: '2. Dönem (2001–2008): Büyük Çok Merkezli Kombine Çalışmalar ve Kara Kutu Dönüm Noktası', aciklama: 'RUPP, TADS, POTS, PATS, ADAPT, TORDIA, CAMS ve TEOSS ile ilaç + psikoterapi sinerjisinin ve FDA suisidalite yarar/risk dengesinin tanımlandığı altın çağ.' },
    { min: 2009, max: 2015, baslik: '3. Dönem (2009–2015): Kardiyometabolik Güvenlik, Negatif Çalışmalar ve Şeffaflık (RIAT)', aciklama: 'SATIETY metabolik kohortu, TEAM, TOSCA, CoLT Lityum, STAART negatif sitalopram dersi ve Study 329 RIAT yeniden analiziyle "önce zarar verme ve veriyi doğrula" ilkelerinin yerleşmesi.' },
    { min: 2016, max: 2024, baslik: '4. Dönem (2016–2023): Dev Ağ Meta-Analizleri ve Yeni Nesil Pediatrik Onaylar', aciklama: 'Lancet ağ meta-analizleri (Cipriani 2016, Cortese 2018) ile yaş grubuna özgü birinci basamak hiyerarşisinin netleşmesi; pediatrik bipolar depresyon (lurasidon), OSB uykusuzluğu (PedPRM melatonin), yeni non-stimülan (viloksazin) ve YAB (essitalopram) onayları.' }
  ];

  // Kimlikler ÇRS Makale Kulübü'ndeki kalıcı okuma bağlantılarıyla aynıdır.
  // Her kaynak yalnızca kendi sorusuyla ilişkilidir. Sınıf verisi tek ilaca mal edilmez.
  window.MAKALE_KULUBU = [
    {
      id: 'dehb-doz-plato',
      kitle: 'Çocuk ve ergen alt analizi',
      ilaclar: ['metilfenidat', 'amfetamin', 'guanfasin'],
      soru: 'DEHB’de doz arttıkça belirtiler aynı ölçüde azalır mı?',
      tur: 'Doz-etki ağ meta-analizi',
      kaynak: 'Nourredine ve ark. · The Lancet Psychiatry · 2026',
      pmid: '42134365',
      doi: '10.1016/S2215-0366(26)00091-X',
      duzeltme: '10.1016/S2215-0366(26)00175-6',
      bulgu: 'Çocuk ve ergenlerde 68 randomize çalışmanın verileri incelendi. Metilfenidat, amfetaminler ve guanfasin için ortalama yarar bir noktadan sonra belirgin artmadı.',
      sinir: 'Yüksek dozlarda tahminler daha belirsizdi. Grup ortalamalarından bir çocuğun hedef dozu çıkarılamaz.'
    },
    {
      id: 'dehb-tedavi-suresi',
      kitle: 'Başlangıçta 7–12 yaş',
      ilaclar: ['metilfenidat', 'atomoksetin', 'guanfasin', 'amfetamin', 'lisdeksamfetamin'],
      soru: 'DEHB’de ilaç kullanım süresiyle klinik gidiş nasıl ilişkili?',
      tur: 'Doğal izlem · DEHB tedavisi',
      kaynak: 'Ercan ve ark. · Psychiatry Research · 2025',
      pmid: '40526991',
      doi: '10.1016/j.psychres.2025.116588',
      bulgu: 'Türkiye’de 16 klinikten 576 gencin izleminde daha uzun süre ilaç kullanımı daha iyi genel klinik değerlendirmeyle ilişkiliydi.',
      sinir: 'Psikoterapi ve sosyoekonomik koşullar da gidişle ilişkiliydi. Bu gözlem tek bir ilaç için ideal kullanım süresini belirlemiyor.'
    },
    {
      id: 'cds-farmakoterapi',
      kitle: 'Çocuk, ergen ve erişkinler',
      ilaclar: ['metilfenidat', 'atomoksetin', 'lisdeksamfetamin'],
      soru: 'Dalgınlık ve zihinsel yavaşlama belirtilerinde ne kadar kanıt var?',
      tur: 'Sistematik derleme ve meta-analiz',
      kaynak: 'Kılınçel ve ark. · Frontiers in Psychiatry · 2026',
      pmid: '41908134',
      doi: '10.3389/fpsyt.2026.1787612',
      bulgu: 'Bilişsel kopukluk belirtilerini inceleyen yedi çalışmanın üçü birlikte analiz edilebildi. Ortalama belirti puanlarında iyileşme görüldü.',
      sinir: 'Lisdeksamfetamin verisi 38 erişkinden geldi. Çocuklar için bu ilaçla ilgili çıkarım yapılamaz. Yeni bir çalışmada hiç fark bulunmaması da tahmin aralığıyla uyumlu.'
    },
    {
      id: 'aacap-kaygi-kilavuzu',
      kitle: 'Çocuk ve ergenler',
      ilaclar: ['sertralin', 'fluoksetin', 'essitalopram', 'fluvoksamin'],
      soru: 'Çocukluk çağı kaygısında SSRI ve psikoterapi için kanıt ne söylüyor?',
      tur: 'AACAP kılavuzu · İlaç sınıfı',
      kaynak: 'Walter ve ark. · JAACAP · 2020',
      pmid: '32439401',
      doi: '10.1016/j.jaac.2020.05.005',
      bulgu: 'Kılavuz, çocuk ve ergenlerde kaygı bozukluklarının kısa süreli tedavisinde hem bilişsel davranışçı terapiyi hem de SSRI grubu ilaçları destekleyen çalışmalar bildiriyor.',
      sinir: 'Kılavuzun sınıf düzeyindeki bulgusu, tek tek ilaçların ruhsat kapsamını veya birbirine üstünlüğünü göstermez.'
    },
    {
      id: 'sga-gercek-yasam-isvec',
      kitle: '7–17 yaş',
      ilaclar: ['risperidon', 'aripiprazol', 'olanzapin', 'ketiapin'],
      soru: 'İkinci kuşak antipsikotik başlanan gençlerde yatış riski nasıl değişti?',
      tur: 'Kayıt kohortu · İlaç sınıfı',
      kaynak: 'Zhang ve ark. · JAACAP · 2026',
      pmid: '41581551',
      doi: '10.1016/j.jaac.2026.01.009',
      bulgu: 'İsveç’te 21.306 gencin kayıtlarında psikiyatrik yatış riski tedavi öncesinde yükseldi. Başlangıçtan sonra azalsa da önceki düzeyine tam olarak dönmedi.',
      sinir: 'Tedaviye başlama zamanı krizin en ağır dönemine denk gelebilir. Bu karşılaştırma tek bir ilacın nedensel etkisini ölçmüyor.'
    },
    {
      id: 'yeme-bozuklugu-naltrekson-fmri-rkc',
      kitle: '13–20 yaş',
      ilaclar: ['naltrekson'],
      soru: 'Yeme bozukluğunda beyin görüntüleme bulgusu klinik düzelmeyi gösterir mi?',
      tur: 'Randomize çapraz çalışma · Biyobelirteç',
      kaynak: 'Stancil ve ark. · JAACAP · 2026',
      pmid: '43186920',
      doi: '10.1016/j.jaac.2026.12.006',
      bulgu: 'Tıkınırcasına yeme veya çıkarma davranışları olan 52 gençte tek doz naltrekson, plaseboya kıyasla ödül görevi sırasında bazı beyin bölgelerindeki aktiviteyi değiştirdi.',
      sinir: 'Sonuç tek doz sonrası görüntülemeye dayanıyor. Yeme belirtilerinin uzun vadede azalıp azalmadığı bu ölçümden anlaşılamaz.'
    }
  ].concat(window.ILAC_OKUMALARI || []);

  window.KOSE_TASI_CALISMALAR = [
    /* ═══════════════════════ 1. DEHB (8 ÇALIŞMA) ═══════════════════════ */
    {
      id: 'mta',
      kisaAd: 'MTA',
      yil: 1999,
      alan: 'dehb',
      tur: 'rkc',
      turEtiket: 'Çok Merkezli RKÇ',
      etkiOzeti: 'Normalleşme %68 (Komb) / %56 (İlaç)',
      tamAd: 'Multimodal Treatment Study of Children with ADHD',
      altBaslik: 'Okul çağı DEHB\'de algoritmik ilaç titrasyonu, yoğun davranışçı tedavi ve kombine yaklaşımın 14 aylık karşılaştırması',
      kaynak: 'MTA Cooperative Group · Arch Gen Psychiatry 1999; 56(12):1073–1086',
      pmid: '10591283',
      doi: '10.1001/archpsyc.56.12.1073',
      url: 'https://pubmed.ncbi.nlm.nih.gov/10591283/',
      orneklem: 'N = 579 · 7–9,9 yaş (Bileşik tip DEHB) · 14 ay RKÇ',
      tasarim: 'Çok merkezli 4 kollu RKÇ (NIMH)',
      ilaclar: ['metilfenidat'],
      barBaslik: '14. ayda SNAP-IV belirtilerinde normalleşme oranı (Swanson 2001 ikincil analizi, %)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Kombine tedavi (İlaç + Davranışçı)', 68, true],
        ['Algoritmik ilaç yönetimi (Metilfenidat)', 56, true],
        ['Yoğun davranışçı tedavi', 34, false],
        ['Toplum olağan bakımı (%67\'si ilaçlı)', 25, false]
      ],
      bulgu: 'Çekirdek DEHB belirtilerinde aylık izlenen algoritmik ilaç yönetimi ve kombine tedavi, yalnız davranışçı tedavi ve toplum olağan bakımından belirgin üstün bulundu. Kombine tedavi; karşıt olma, içselleştirme/anksiyete, sosyal beceri ve ebeveyn-çocuk ilişkisinde ek üstünlük sağladı ve ~%20 daha düşük metilfenidat dozuyla aynı çekirdek yanıtı verdi.',
      klinikIlke: 'Toplum kolunun %67\'si de stimülan alıyordu ama yanıt %25\'te kaldı! Farkı yaratan yalnızca molekül değil; **yapılandırılmış doz titrasyonu, günde 3 doz kapsama ve aylık öğretmen/aile ölçekli izlem**dir.',
      guvenlikNotu: 'İştah azalması ve uyku gecikmesi en sık yan etkilerdi; uzun dönem izlemde kesintisiz stimülan kullananlarda erişkin boyunda ortalama ~2 cm düzeyinde büyüme hızı farkı bildirildi.',
      uzunDonem: '3., 8. (Molina 2009, JAACP) ve 16. yıl (Swanson 2017) doğal izlemlerinde randomize gruplar arasındaki başlangıç farkı kapandı; ancak ergenlikte belirti şiddeti ve eşlik eden davranım sorunları uzun dönem işlevselliğin ana belirleyicisi oldu.',
      metodoloji: 'Plasebo kolu yerine aktif "toplum olağan bakımı" içerir; davranışçı kol tedavi kesildikten sonra genelleme güçlüğü yaşarken ilaç kolu aktif kullanım süresince etkiyi korumuştur.'
    },
    {
      id: 'michelson-atomoksetin',
      kisaAd: 'Atomoksetin Doz-Yanıt',
      yil: 2001,
      alan: 'dehb',
      tur: 'rkc',
      turEtiket: 'Faz III Doz-Yanıt RKÇ',
      etkiOzeti: '1,2 mg/kg plato (d ≈ 0,7)',
      tamAd: 'Atomoxetine Pediatric Dose-Response Trial',
      altBaslik: 'DEHB\'de onay alan ilk stimülan dışı ilacın kg başına doz-yanıt (0,5 vs 1,2 vs 1,8 mg/kg) çalışması',
      kaynak: 'Michelson D et al. · Pediatrics 2001; 108(5):e83',
      pmid: '11694667',
      doi: '10.1542/peds.108.5.e83',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11694667/',
      orneklem: 'N = 297 · 8–18 yaş · 8 hafta RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü doz-yanıt RKÇ',
      ilaclar: ['atomoksetin'],
      barBaslik: 'ADHD-RS toplam puanında başlangıca göre ortalama düşüş (%)',
      barMaks: 60,
      barBirim: '%',
      kollar: [
        ['Atomoksetin 1,2 mg/kg/gün (hedef doz)', 37, true],
        ['Atomoksetin 1,8 mg/kg/gün', 36, false],
        ['Atomoksetin 0,5 mg/kg/gün', 25, false],
        ['Plasebo', 15, false]
      ],
      bulgu: '1,2 mg/kg/gün dozu hem dikkatsizlik hem hiperaktivite-dürtüsellikte plaseboya belirgin üstünlük sağladı; 1,8 mg/kg/gün ek etkinlik getirmezken 0,5 mg/kg/gün ara düzeyde yanıt verdi.',
      klinikIlke: 'Atomoksetinde **0,5 mg/kg/gün yalnızca başlangıç/alıştırma basamağıdır**; klinik etkinlik platosu **1,2 mg/kg/gün** düzeyindedir ve 1,4 mg/kg/gün (veya 100 mg) üzerine çıkmanın ek yararı yoktur.',
      guvenlikNotu: 'İştah azalması, bulantı, somnolans ve ılımlı nabız/diyastolik KB artışı izlendi; CYP2D6 zayıf metabolizörlerde (veya fluoksetin/paroksetin eş kullanımında) yarı ömür 5 saatten ~21 saate uzar.',
      uzunDonem: 'Ardışık çalışmalarda (Michelson 2002, 2004) tek sabah dozunun 24 saat kapsama sağladığı ve tam etkinin oturmasının 4–6 haftayı bulabildiği gösterildi.',
      metodoloji: 'Kademeli zorunlu doz-yanıt tasarımı sayesinde gereksiz yüksek doz tırmanışının önüne geçen net bir pediatrik tavan (1,4 mg/kg) belirlenmesini sağlamıştır.'
    },
    {
      id: 'rupp-osb-mph',
      kisaAd: 'RUPP Otizm-MPH',
      yil: 2005,
      alan: 'dehb',
      tur: 'rkc',
      turEtiket: 'Çapraz RKÇ (NIMH)',
      etkiOzeti: 'Yanıt %49 · Bırakma %18',
      tamAd: 'RUPP Autism Network Methylphenidate Trial',
      altBaslik: 'Otizm spektrum bozukluğuna eşlik eden hiperaktivitede metilfenidat yanıtı ve yan etki duyarlılığı',
      kaynak: 'RUPP Autism Network · Arch Gen Psychiatry 2005; 62(11):1266–1274',
      pmid: '16275814',
      doi: '10.1001/archpsyc.62.11.1266',
      url: 'https://pubmed.ncbi.nlm.nih.gov/16275814/',
      orneklem: 'N = 72 · 5–14 yaş (OSB + belirgin hiperaktivite) · Test dozu + 4 hf çapraz RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü çapraz çalışma (NIMH)',
      ilaclar: ['metilfenidat'],
      barBaslik: 'Klinik yanıt ve yan etkiyle bırakma oranları (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['RUPP OSB\'de metilfenidat yanıtı', 49, true],
        ['Nörotipik DEHB\'de beklenen yanıt (referans)', 75, false],
        ['OSB\'de irritabilite/yan etkiyle bırakma', 18, false]
      ],
      bulgu: 'Metilfenidat (yaklaşık 0,125–0,5 mg/kg/doz ×3) hiperaktivite ve dürtüsellikte plaseboya üstün bulundu (d ≈ 0,20–0,54); ancak yanıt oranı (%49) tipik DEHB\'den düşük, yan etki nedeniyle bırakma (%18) belirgin yüksek saptandı.',
      klinikIlke: 'OSB + DEHB birlikteliğinde stimülanlar etkili bir ilk seçenektir; ancak aileye yanıt olasılığının **~%50** olduğu önceden açıklanmalı ve düşük test dozuyla başlanmalıdır.',
      guvenlikNotu: 'En sık bırakma nedeni **irritabilite artışı, ağlama nöbetleri, sosyal içe çekilme** ve iştah kaybıdır; özellikle yüksek mg/kg basamağında belirginleşir.',
      uzunDonem: 'Yanıt veren %49\'luk alt grup 8 haftalık açık etiketli sürdürüm fazında kazanımını korumuştur.',
      metodoloji: '1 haftalık test-dozu tolerabilite aşamasında bile 6 çocuk (%8) yan etkiyle ayrılmıştır; gerçek yaşamda en küçük doz basamağıyla başlama kuralının kanıtıdır.'
    },
    {
      id: 'pats',
      kisaAd: 'PATS',
      yil: 2006,
      alan: 'dehb',
      tur: 'rkc',
      turEtiket: 'Okul Öncesi RKÇ (NIMH)',
      etkiOzeti: 'd ≈ 0,4–0,8 · Bırakma %11',
      tamAd: 'Preschool ADHD Treatment Study',
      altBaslik: 'Okul öncesi (3–5,5 yaş) ağır DEHB\'de kısa etkili metilfenidatın etkinlik ve güvenlilik sınırları',
      kaynak: 'Greenhill LL et al. · J Am Acad Child Adolesc Psychiatry 2006; 45(11):1284–1293 (güvenlilik: Wigal T et al. 2006; PMID 17028508)',
      pmid: '17023867',
      doi: '10.1097/01.chi.0000235077.32661.61',
      url: 'https://pubmed.ncbi.nlm.nih.gov/17023867/',
      orneklem: 'N = 303 kayıt / N = 165 randomize · 3–5,5 yaş · Çok aşamalı RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü çapraz + paralel RKÇ (NIMH)',
      ilaclar: ['metilfenidat'],
      barBaslik: 'Aşamalı protokol akışı ve yan etki oranı (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Ebeveyn eğitimi / tarama sonrası ilaç fazına geçmeyenler', 45.5, false],
        ['Titrasyon fazında aktif optimum metilfenidat dozu tanımlananlar', 62, true],
        ['Paralel fazda okul çağı MTA katı remisyon ölçütüne ulaşanlar (plasebo %13)', 21, false],
        ['İlaçla ilişkili yan etki nedeniyle tedaviyi bırakanlar (Wigal 2006)', 11, false]
      ],
      bulgu: '10 haftalık ebeveyn eğitiminden yeterince yarar görmeyen ağır DEHB\'li okul öncesi çocuklarda metilfenidat (2,5–7,5 mg ×3; ort. optimum 14,2 ± 8,1 mg/gün ≈ 0,7 mg/kg/gün) plaseboya üstün bulundu; ancak etki büyüklüğü (d = 0,4–0,8) ve MTA katı remisyon oranı (%21 vs plasebo %13) okul çağından daha düşük çıktı.',
      klinikIlke: 'Okul öncesi (4–5 yaş) DEHB\'de **birinci basamak her zaman yapılandırılmış ebeveyn eğitimidir**; ilaç yalnızca orta-ağır işlev kaybı sürüyorsa kısa etkili düşük dozla eklenir.',
      guvenlikNotu: 'Okul öncesinde emosyonel labilite/huzursuzluk, iştah kaybı, uykusuzluk (%11 bırakma) ve yıllık boy (~%20 yavaşlama) / kilo artış hızında düşüş daha belirgindir; 3 eşlik eden tanı varsa yanıt düşer.',
      uzunDonem: '6 yıllık PATS izleminde (Riddle 2013, JAACP) okul öncesi ağır DEHB tanısının %89 oranında okul çağında da sürdüğü, erken tanının geçici bir gelişimsel varyant olmadığı gösterildi.',
      metodoloji: 'Etik tasarım gereği tüm ailelere önce 10 haftalık davranışsal ebeveyn eğitimi verilmiş, yalnızca ağır ve dirençli olgular ilaca randomize edilmiştir.'
    },
    {
      id: 'biederman-ldx',
      kisaAd: 'Lisdeksamfetamin Faz III',
      yil: 2007,
      alan: 'dehb',
      tur: 'rkc',
      turEtiket: 'Faz III Zorunlu Doz RKÇ',
      etkiOzeti: 'd = 1,21–1,60 (30–70 mg)',
      tamAd: 'Lisdexamfetamine Dimesylate (NRP-104) Pediatric Phase III Trial',
      altBaslik: 'Eritrosit hidroliziyle etkinleşen ön-ilaç (prodrug) d-amfetamin tasarımının çocuk DEHB\'sinde gün boyu etkinliği',
      kaynak: 'Biederman J et al. · Clin Ther 2007; 29(3):450–463',
      pmid: '17577466',
      doi: '10.1016/s0149-2918(07)80083-x',
      url: 'https://pubmed.ncbi.nlm.nih.gov/17577466/',
      orneklem: 'N = 290 · 6–12 yaş · 4 hafta zorunlu doz RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü 4 kollu RKÇ',
      ilaclar: ['lisdeksamfetamin'],
      barBaslik: 'ADHD-RS-IV toplam puanında ortalama azalma (puan; başlangıç ~43)',
      barMaks: 32,
      barBirim: ' p',
      kollar: [
        ['Lisdeksamfetamin 70 mg sabah', 26.7, true],
        ['Lisdeksamfetamin 50 mg sabah', 23.4, true],
        ['Lisdeksamfetamin 30 mg sabah', 21.8, true],
        ['Plasebo', 6.2, false]
      ],
      bulgu: 'Tek sabah dozu 30, 50 ve 70 mg lisdeksamfetamin ilk haftadan itibaren plaseboya güçlü üstünlük sağladı ve ebeveyn değerlendirmelerinde akşam 18:00\'e dek etkisini korudu.',
      klinikIlke: 'Lisdeksamfetamin mide pH\'ından etkilenmeyen bir **ön-ilaç (L-lizin + d-amfetamin)** olduğundan kapsül açılıp suya/yoğurda karıştırılabilir ve pik-çukur dalgalanması daha yumuşaktır; çocukta çoğunlukla metilfenidata yetersiz yanıt sonrası ikinci basamakta değerlendirilir.',
      guvenlikNotu: 'İştah azalması (%39), uykusuzluk (%19), üst karın ağrısı ve irritabilite en sık yan etkilerdir; zorunlu 70 mg kolunda yan etkiyle bırakma (%14) 30–50 mg kollarından yüksektir.',
      uzunDonem: 'Avrupa aktif karşılaştırıcılı çalışmasında (Coghill 2013) OROS metilfenidat ve plaseboya karşı güçlü etki büyüklüğü doğrulandı.',
      metodoloji: 'Zorunlu doz (forced-dose) tasarımı nedeniyle bazı küçük çocuklar hızla 70 mg\'a çıkmıştır; klinikte 30 mg (veya 20 mg) ile başlayıp yanıta göre yavaş çıkmak tolerabiliteyi belirgin artırır.'
    },
    {
      id: 'biederman-guanfasin',
      kisaAd: 'Guanfasin XR Faz III',
      yil: 2008,
      alan: 'dehb',
      tur: 'rkc',
      turEtiket: 'Faz III Sabit Doz RKÇ',
      etkiOzeti: '0,05–0,12 mg/kg bandı',
      tamAd: 'Guanfacine Extended Release Pediatric Trial (SPD503)',
      altBaslik: 'Seçici alfa-2A adrenerjik agonistin çocuk ve ergen DEHB\'sinde monoterapi etkinliği',
      kaynak: 'Biederman J et al. · Pediatrics 2008; 121(1):e73–e84',
      pmid: '18166547',
      doi: '10.1542/peds.2006-3695',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18166547/',
      orneklem: 'N = 345 · 6–17 yaş · 8 hafta sabit doz RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü RKÇ',
      ilaclar: ['guanfasin'],
      barBaslik: 'ADHD-RS-IV toplam puanında en küçük kareler (LS) ortalama düşüşü (puan; başlangıç ~40)',
      barMaks: 25,
      barBirim: ' p',
      kollar: [
        ['Guanfasin XR 4 mg/gün', 18.9, true],
        ['Guanfasin XR 3 mg/gün', 16.4, true],
        ['Guanfasin XR 2 mg/gün', 16.2, true],
        ['Plasebo', 8.5, false]
      ],
      bulgu: 'Günde tek doz guanfasin XR tüm aktif kollarda ADHD-RS-IV toplam puanında plaseboya (-8,48) kıyasla anlamlı düşüş sağladı (2 mg: -16,18; 3 mg: -16,43; 4 mg: -18,87); ağırlığa göre düzeltilmiş analizde en güçlü yanıt 0,05–0,12 mg/kg/gün bandında elde edildi.',
      klinikIlke: 'Guanfasin XR dozlaması vücut ağırlığına (mg/kg) duyarlıdır; stimülana kısmi yanıtta onaylı ek tedavi olarak veya tik/uyku/emosyonel düzensizlik eş tanısında değerli bir seçenektir.',
      guvenlikNotu: 'İlk 2–3 haftada somnolans, yorgunluk ve KB/nabızda ılımlı düşüş sıktır; **ani kesmede rebound hipertansiyon** riski nedeniyle 3–7 günde en fazla 1 mg azaltılarak kesilir.',
      uzunDonem: 'Wilens 2012 çalışmasında stimülana yetersiz yanıtlı DEHB\'de sabah veya akşam guanfasin XR eklenmesinin plaseboya üstün ek düzelme sağladığı gösterildi.',
      metodoloji: '13–17 yaş ergen alt grubunda 2–4 mg sabit dozlar düşük mg/kg\'a karşılık geldiğinden ilk analizde ayrışma zayıf kalmış; daha sonra kiloya göre 7 mg\'a dek çıkan ergen çalışmasıyla (Wilens 2015) ergen etkinliği doğrulanmıştır.'
    },
    {
      id: 'cortese-dehb-nma',
      kisaAd: 'Cortese DEHB Ağ Meta-Analizi',
      yil: 2018,
      alan: 'dehb',
      tur: 'meta',
      turEtiket: 'Lancet Ağ Meta-Analizi',
      etkiOzeti: 'Çocukta 1. tercih: Metilfenidat',
      tamAd: 'Lancet Psychiatry ADHD Medications Network Meta-Analysis',
      altBaslik: 'Çocuk-ergen ve erişkinde tüm DEHB ilaçlarının etkinlik ve tolerabilite hiyerarşisini belirleyen 133 RKÇ\'lik sentez',
      kaynak: 'Cortese S et al. · Lancet Psychiatry 2018; 5(9):727–738',
      pmid: '30097390',
      doi: '10.1016/S2215-0366(18)30269-4',
      url: 'https://pubmed.ncbi.nlm.nih.gov/30097390/',
      orneklem: '133 çift kör RKÇ · 14.346 çocuk/ergen + 10.296 erişkin (~12 hafta)',
      tasarim: 'Sistematik derleme ve ağ meta-analizi (yayınlanmamış FDA/EMA verileri dahil)',
      ilaclar: ['metilfenidat', 'lisdeksamfetamin', 'amfetamin', 'atomoksetin', 'guanfasin', 'klonidin', 'bupropion', 'modafinil'],
      barBaslik: 'Çocuk ve ergenlerde klinisyen değerlendirmeli etki büyüklüğü (SMD × 100; büyük = daha güçlü)',
      barMaks: 115,
      barBirim: ' (|SMD|×100)',
      kollar: [
        ['Amfetaminler (SMD -1,02 · ancak yan etki/kilo kaybı daha fazla)', 102, false],
        ['Metilfenidat (SMD -0,78 · en iyi etkinlik + tolerabilite dengesi)', 78, true],
        ['Guanfasin (SMD -0,67 · sedasyonla bırakma daha yüksek)', 67, false],
        ['Atomoksetin (SMD -0,56 · non-stimülan referans)', 56, true]
      ],
      bulgu: '12 haftalık akut tedavide hem klinisyen hem öğretmen değerlendirmelerinde etkinlik ve tolerabilite (yan etkiyle bırakmama, kilo/KB güvenliği) birlikte tartıldığında **çocuk ve ergenlerde birinci tercih metilfenidat**, **erişkinlerde ise amfetaminler** olarak belirlendi.',
      klinikIlke: 'NICE ve çağdaş kılavuzların temel dayanağıdır: çocuk ve ergende farmakoterapiye aksini gerektiren özel bir kontrendikasyon yoksa **metilfenidat** ile başlanır; yetersiz yanıtta lisdeksamfetamin/amfetamin veya atomoksetin/guanfasine geçilir.',
      guvenlikNotu: 'Plaseboya kıyasla ağırlık kaybı amfetamin, metilfenidat, atomoksetin ve modafinilde; yan etkiyle tedaviyi bırakma ise amfetamin ve guanfasinde anlamlı daha yüksekti.',
      uzunDonem: 'Yazarlar RKÇ verilerinin çoğunlukla 12 haftayla sınırlı olduğunu, uzun dönem gerçek yaşam kayıt çalışmalarının (İsveç ulusal kayıtları: kazalarda, madde kullanımında ve suç davranışında azalma) tamamlayıcı kanıt sunduğunu vurguladı.',
      metodoloji: 'Hem ebeveyn hem öğretmen değerlendirmelerini ayrı ayrı analiz etmiş ve öğretmen ölçeklerinde yalnızca metilfenidat ile modafinilin yeterli kesinlikte plasebodan ayrıştığını göstermiştir.'
    },
    {
      id: 'nasser-viloksazin',
      kisaAd: 'Viloksazin ER Faz III',
      yil: 2020,
      alan: 'dehb',
      tur: 'rkc',
      turEtiket: 'Faz III RKÇ',
      etkiOzeti: '1. haftadan başlayan non-stimülan etki',
      tamAd: 'Viloxazine Extended-Release (SPN-812) Pediatric ADHD Trial',
      altBaslik: 'Serotonin-noradrenalin modülatörü yeni nesil non-stimülanın okul çağı çocuklarında Faz III etkinliği',
      kaynak: 'Nasser A et al. · Clin Ther 2020; 42(8):1452–1466',
      pmid: '32723670',
      doi: '10.1016/j.clinthera.2020.05.021',
      url: 'https://pubmed.ncbi.nlm.nih.gov/32723670/',
      orneklem: 'N = 477 · 6–11 yaş · 6 hafta çift kör RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü 3 kollu Faz III RKÇ',
      ilaclar: ['viloksazin'],
      barBaslik: '6. hafta ADHD-RS-5 toplam puan düşüşü (puan)',
      barMaks: 25,
      barBirim: ' p',
      kollar: [
        ['Viloksazin ER 200 mg/gün', 17.7, true],
        ['Viloksazin ER 100 mg/gün', 16.6, true],
        ['Plasebo', 10.9, false]
      ],
      bulgu: '100 mg ve 200 mg/gün viloksazin ER kolları 1. haftadan itibaren plasebodan anlamlı ayrıştı ve 6. haftada hem dikkatsizlik hem hiperaktivite alt ölçeklerinde anlamlı düzelme sağladı.',
      klinikIlke: 'Yaklaşık 10 yılı aşkın aradan sonra pediatrik DEHB\'de FDA onayı alan yeni stimülan dışı seçenektir; kapsülü açılıp elma püresine serpilebilir ancak **güçlü CYP1A2 inhibitörü** olduğu mutlaka hatırlanmalıdır.',
      guvenlikNotu: 'Somnolans, iştah azalması, yorgunluk ve baş ağrısı en sık yan etkilerdir; pediatrik antidepresan sınıf geçmişi nedeniyle intihar düşüncesi kara kutu uyarısı taşır ve güçlü CYP1A2 inhibisyonuyla kafein, melatonin, klozapin, olanzapin düzeyini artırır.',
      uzunDonem: 'Ergen (12–17 yaş, 200–400 mg/gün) Faz III çalışmasında da benzer güvenlik ve etkinlik profili doğrulanarak ≥6 yaş onayı alınmıştır.',
      metodoloji: 'Kısa (6 haftalık) çalışma süresinde 1. haftada istatistiksel ayrışma göstermesi non-stimülan sınıfı içinde dikkat çekicidir; ancak doğrudan atomoksetin veya metilfenidatla baş başa RKÇ karşılaştırması henüz sınırlıdır.'
    },

    /* ═══════════════════════ 2. DEPRESYON & SUİSİDALİTE (9 ÇALIŞMA) ═══════════════════════ */
    {
      id: 'emslie-1997',
      kisaAd: 'Emslie Fluoksetin',
      yil: 1997,
      alan: 'depresyon',
      tur: 'rkc',
      turEtiket: 'Kurucu RKÇ',
      etkiOzeti: 'Yanıt %56 vs %33 (NNT ≈ 4,3)',
      tamAd: 'First Positive Pediatric SSRI Trial in MDD (Emslie et al.)',
      altBaslik: 'Çocuk ve ergen majör depresyonunda trisikliklerin başarısızlığından sonra bir SSRI\'ın üstünlüğünü gösteren ilk RKÇ',
      kaynak: 'Emslie GJ et al. · Arch Gen Psychiatry 1997; 54(11):1031–1037',
      pmid: '9366660',
      doi: '10.1001/archpsyc.1997.01830230069010',
      url: 'https://pubmed.ncbi.nlm.nih.gov/9366660/',
      orneklem: 'N = 96 · 7–17 yaş (Majör Depresif Bozukluk) · 8 hafta RKÇ',
      tasarim: 'Tek merkezli çift kör plasebo kontrollü RKÇ (NIMH destekli)',
      ilaclar: ['fluoksetin'],
      barBaslik: '8. hafta CGI-I klinik yanıt oranı (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Fluoksetin 20 mg/gün', 56, true],
        ['Plasebo', 33, false]
      ],
      bulgu: 'Fluoksetin 20 mg/gün alan çocuk ve ergenlerin %56\'sında klinik yanıt görülürken plaseboda bu oran %33 oldu; tam remisyon oranları ise 8 haftada her iki grupta da mütevazı kaldı (%31 vs %23).',
      klinikIlke: 'Pediatrik depresyonda trisiklik antidepresanların 10\'dan fazla RKÇ\'de plasebodan ayrışmamasına karşın fluoksetinin hem çocuklarda (≥8 yaş) hem ergenlerde etkili olduğunu kanıtlayarak ikinci çok merkezli çalışmayla (Emslie 2002) birlikte FDA onayını sağladı.',
      guvenlikNotu: 'Manik kayma / davranışsal aktivasyon aktif kolda (%6) plasebodan (%0) daha sık izlendi; erken dönemde aktivasyon takibinin önemini gösterdi.',
      uzunDonem: '1 yıllık izlemde akut yanıt sonrası erken ilaç kesenlerde nüks oranının yüksek olduğu, en az 6–12 ay sürdürüm tedavisi gerektiği gösterildi (Emslie 2004/2008).',
      metodoloji: 'Randomizasyon öncesi 3 haftalık kapsamlı tanısal değerlendirme ve 1 haftalık tek kör plasebo eleme dönemi uygulanması sayesinde plasebo yanıtı %33\'te tutulabilmiştir (sonraki çok merkezli endüstri çalışmalarında plasebo yanıtı %50\'ye yaklaşarak ilaç ayrışmasını zorlaştırmıştır!).'
    },
    {
      id: 'tads',
      kisaAd: 'TADS',
      yil: 2004,
      alan: 'depresyon',
      tur: 'rkc',
      turEtiket: 'Çok Merkezli RKÇ (NIMH)',
      etkiOzeti: 'Kombine %71 > Flx %61 > BDT %43',
      tamAd: 'Treatment for Adolescents with Depression Study',
      altBaslik: 'Ergen majör depresyonunda fluoksetin, BDT ve kombine tedavinin etkinlik ve suisidalite karşılaştırması',
      kaynak: 'TADS Team (March J et al.) · JAMA 2004; 292(7):807–820',
      pmid: '15315995',
      doi: '10.1001/jama.292.7.807',
      url: 'https://pubmed.ncbi.nlm.nih.gov/15315995/',
      orneklem: 'N = 439 · 12–17 yaş (Orta-ağır MDB) · 12 hafta akut (36 hf + 5 yıl izlem)',
      tasarim: 'Çok merkezli 4 kollu RKÇ (NIMH)',
      ilaclar: ['fluoksetin'],
      barBaslik: '12. hafta CGI-I yanıt oranı (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Fluoksetin + BDT (Kombine)', 71, true],
        ['Yalnız Fluoksetin (10–40 mg/gün)', 61, true],
        ['Yalnız BDT', 43, false],
        ['Plasebo', 35, false]
      ],
      bulgu: 'Akut 12 haftada en hızlı ve en yüksek iyileşmeyi Fluoksetin + BDT (%71, NNT ≈ 3) sağladı; yalnız fluoksetin (%61) yalnız BDT\'den (%43) anlamlı üstün iken yalnız BDT 12. haftada plasebodan (%35) anlamlı ayrışmadı.',
      klinikIlke: 'Orta-ağır ergen depresyonunda altın standart **Fluoksetin + BDT** kombinasyonudur; BDT eklenmesi hem tam remisyonu hızlandırır hem de ilaçla ilişkili suisidal olay riskini koruyucu biçimde düşürür.',
      guvenlikNotu: 'İntihar düşüncesi tüm kollarda azaldı; ancak klinik anlamlı suisidal olaylar yalnız fluoksetin kolunda (~%11,9) kombine (%8,4), BDT (%4,5) ve plasebo (%5,4) kollarından daha sıktı (tamamlanmış intihar: 0).',
      uzunDonem: '36. haftada (March 2007) yalnız BDT ve yalnız fluoksetin yanıt oranları kombine kola (~%81–86) yakınsadı; ancak kombine tedavi iyileşmeyi aylar önce sağladı. 5 yıllık SOFTAD izleminde (Curry 2011) ergenlerin %96\'sı düzeldi ama %47\'si 5 yıl içinde yeni bir depresif atak yaşadı!',
      metodoloji: 'Yalnız fluoksetin ve plasebo kolları çift kör iken Kombine ve yalnız BDT kollarının doğası gereği körleştirilememiş olması, kombine koldaki beklenti etkisini kısmen artırmış olabilir.'
    },
    {
      id: 'adapt',
      kisaAd: 'ADAPT',
      yil: 2007,
      alan: 'depresyon',
      tur: 'rkc',
      turEtiket: 'Pragmatik RKÇ (NHS)',
      etkiOzeti: 'Aktif bakım+SSRI %61 vs +BDT %53',
      tamAd: 'Adolescent Depression Antidepressant and Psychotherapy Trial',
      altBaslik: 'Gerçek yaşam uzman klinik bakımında SSRI tedavisine BDT eklenmesinin 28 haftalık etkisi (Birleşik Krallık)',
      kaynak: 'Goodyer I et al. · BMJ 2007; 335(7611):142',
      pmid: '17556431',
      doi: '10.1136/bmj.39224.494340.55',
      url: 'https://pubmed.ncbi.nlm.nih.gov/17556431/',
      orneklem: 'N = 208 · 11–17 yaş (Orta-ağır MDB, aktif suisidalite/NSSI dışlanmamış) · 28 hafta',
      tasarim: 'Çok merkezli pragmatik RKÇ (NHS CAMHS klinikleri)',
      ilaclar: ['fluoksetin'],
      barBaslik: '28. hafta CGI-I belirgin iyileşme oranı (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Aktif uzman klinik bakım + SSRI (çoğu fluoksetin)', 61, true],
        ['Aktif uzman klinik bakım + SSRI + BDT', 53, true]
      ],
      bulgu: 'Kısa psikososyal müdahaleye yanıtsız gerçek yaşam ağır ergen depresyonunda, empatik izlem, aile çalışması ve okul koordinasyonu içeren aktif CAMHS bakımı + fluoksetine ayrıca 19 seans BDT eklenmesi 28 haftada ek üstünlük sağlamadı.',
      klinikIlke: 'Ağır ergen depresyonunda BDT\'ye hemen ulaşılamayan klinik koşullarda **yapılandırılmış iyi klinik bakım + fluoksetin** tedavisi geciktirilmemelidir; nitelikli poliklinik izlemi pasif bir reçete yazımı değildir.',
      guvenlikNotu: 'Aktif intihar düşüncesi ve kendine zarar verme öyküsü olan ağır hastalar dışlanmadığı halde suisidal düşünce her iki kolda da düzenli biçimde azaldı.',
      uzunDonem: 'Maliyet-etkinlik analizinde (Byford 2007) rutin uzman bakımı + SSRI üzerine akut fazda rutin BDT eklenmesinin maliyet-etkin olmadığı; BDT\'nin kısmi yanıt veya nüks önleme aşamasında hedeflenebileceği tartışıldı.',
      metodoloji: 'TADS\'tan farklı olarak aktif suisidal olguları içeren gerçek dünya ("pragmatik") örneklemi kullanmış ve kontrol koluna çok güçlü uzman psikiyatrik bakım sunmuştur.'
    },
    {
      id: 'fda-bridge-suisidalite',
      kisaAd: 'FDA & Bridge Meta-Analizi',
      yil: 2007,
      alan: 'depresyon',
      tur: 'meta',
      turEtiket: 'Kapsamlı RKÇ Meta-Analizi',
      etkiOzeti: 'NNT 3–10 vs Suisidal NNH ≈ 143',
      tamAd: 'Pediatric Antidepressant Efficacy vs Suicidality Meta-Analyses (Hammad 2006 · Bridge 2007)',
      altBaslik: 'Kara kutu uyarısının dayanağı olan 5.310 pediatrik hastanın yarar (NNT) ve suisidalite riski (NNH) dengesi',
      kaynak: 'Hammad TA et al., Arch Gen Psychiatry 2006 (PMID 16520440) · Bridge JA et al., JAMA 2007; 297(15):1683–1696',
      pmid: '17440145',
      doi: '10.1001/jama.297.15.1683',
      url: 'https://pubmed.ncbi.nlm.nih.gov/17440145/',
      orneklem: '27 pediatrik RKÇ · N = 5.310 (15 MDB, 6 OKB, 6 non-OKB anksiyete)',
      tasarim: 'Kapsamlı pediatrik plasebo kontrollü RKÇ meta-analizi',
      ilaclar: ['fluoksetin', 'sertralin', 'essitalopram', 'fluvoksamin', 'paroksetin', 'venlafaksin'],
      barBaslik: 'Tedavi yanıtında ilaç-plasebo mutlak yarar farkı (%) vs suisidal düşünce/davranış mutlak farkı (%)',
      barMaks: 45,
      barBirim: '%',
      kollar: [
        ['Non-OKB Anksiyete yarar farkı (NNT ≈ 3)', 37, true],
        ['Pediatrik OKB yarar farkı (NNT ≈ 6)', 20, true],
        ['Pediatrik MDB yarar farkı (NNT ≈ 10)', 11, true],
        ['Suisidal düşünce/davranış mutlak artışı (NNH ≈ 143)', 0.7, false]
      ],
      bulgu: 'FDA analizinde (Hammad 2006) aktif ilaçta spontan suisidal düşünce/davranış ~%4 iken plaseboda ~%2 bulundu (tamamlanmış intihar: 0). Daha geniş Bridge 2007 analizinde toplu suisidal risk farkı yalnızca +%0,7 (NNH ≈ 143) bulunurken NNT anksiyetede 3, OKB\'de 6, depresyonda 10 hesaplandı.',
      klinikIlke: '2004 Kara Kutu uyarısından sonra reçetelerin aşırı düşmesiyle genç intihar hızlarında artış gözlenmiştir: **uyarı "ilaç vermeyin" değil, "endikasyonu doğru koyun, aileyi bilgilendirin ve ilk 4 hafta yakın izleyin" demektir**.',
      guvenlikNotu: '5.310 çocuğun hiçbirinde tamamlanmış intihar görülmedi; <12 yaş depresyonda yalnızca fluoksetinin anlamlı yararı gösterildi.',
      uzunDonem: 'Epidemiyolojik izlem çalışmaları (Gibbons 2007; Lu 2014) uyarı sonrası tedavisiz kalan ağır depresyon vakalarının halk sağlığı maliyetini ortaya koymuştur.',
      metodoloji: 'Plasebo yanıtının MDB çalışmalarında çok yüksek (%40–50), OKB çalışmalarında çok düşük (~%10) olması NNT farkının ana matematiksel nedenidir!'
    },
    {
      id: 'tordia',
      kisaAd: 'TORDIA',
      yil: 2008,
      alan: 'depresyon',
      tur: 'rkc',
      turEtiket: '2×2 Faktöriyel RKÇ (NIMH)',
      etkiOzeti: 'Geçiş + BDT %55 > Yalnız Geçiş %41',
      tamAd: 'Treatment of SSRI-Resistant Depression in Adolescents',
      altBaslik: 'İlk SSRI tedavisine yanıt vermeyen ergen depresyonunda ikinci SSRI vs venlafaksin ± BDT seçimi',
      kaynak: 'Brent D et al. · JAMA 2008; 299(8):901–913',
      pmid: '18314433',
      doi: '10.1001/jama.299.8.901',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18314433/',
      orneklem: 'N = 334 · 12–18 yaş (En az 8 hf yeterli doz ilk SSRI\'a yanıtsız MDB) · 12 hafta',
      tasarim: 'Çok merkezli 2×2 faktöriyel RKÇ (NIMH)',
      ilaclar: ['fluoksetin', 'paroksetin', 'sitalopram', 'essitalopram', 'sertralin', 'venlafaksin'],
      barBaslik: '12. hafta klinik yanıt oranı (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['İlaç değişimi + BDT', 55, true],
        ['Yalnız ilaç değişimi (BDT\'siz)', 41, false],
        ['Başka bir SSRI\'a geçiş (toplam)', 47, true],
        ['Venlafaksine (SNRI) geçiş (toplam)', 48, false]
      ],
      bulgu: 'İlaç değişimine BDT eklenmesi yanıtı %40,5\'ten %54,8\'e çıkardı (NNT ≈ 7). Başka bir SSRI\'a geçmek (%47) ile venlafaksine geçmek (%48) arasında etkinlik farkı bulunmadı; ancak venlafaksin daha fazla kardiyovasküler ve deri yan etkisi yaptı.',
      klinikIlke: 'İlk SSRI\'a yanıtsız ergen depresyonunda SNRI\'a geçmeden önce **ikinci bir SSRI\'a (fluoksetin/sertralin/essitalopram) geçiş + BDT eklenmesi** kanıta dayalı standart ikinci basamaktır.',
      guvenlikNotu: 'Venlafaksin kolunda diyastolik KB ve nabız artışı ile cilt sorunları daha sıktı; ayrıca eşlik eden uyku ilacı (özellikle trazodon!) kullanılan alt grupta CYP/farmakodinamik nedenlerle BDT yanıtının zayıfladığı ikincil analizde tartışıldı.',
      uzunDonem: '72 haftalık izlemde (Emslie 2010; Vitiello 2011) 12. haftaya dek erken yanıt verenlerin uzun dönem remisyon şansı belirgin yüksek bulundu; kalıntı uykusuzluk ve aile çatışması nüksü öngördü.',
      metodoloji: 'Çalışmanın ilk yarısında SSRI kolunda paroksetin kullanılırken güvenlik uyarıları sonrası sitalopram/fluoksetine geçilmiştir; ikinci SSRI seçenekleri kendi aralarında eşit etkinlik göstermiştir.'
    },
    {
      id: 'emslie-essitalopram',
      kisaAd: 'Essitalopram Ergen MDB',
      yil: 2009,
      alan: 'depresyon',
      tur: 'rkc',
      turEtiket: 'Faz III RKÇ (FDA Onayı)',
      etkiOzeti: '12–17 yaşta onaylı 2. SSRI',
      tamAd: 'Escitalopram in the Treatment of Adolescent Depression',
      altBaslik: 'Fluoksetin dışında ergen majör depresyonunda (12–17 yaş) FDA onayını getiren çok merkezli plasebo kontrollü çalışma',
      kaynak: 'Emslie GJ et al. · J Am Acad Child Adolesc Psychiatry 2009; 48(7):721–729',
      pmid: '19465881',
      doi: '10.1097/CHI.0b013e3181a2b304',
      url: 'https://pubmed.ncbi.nlm.nih.gov/19465881/',
      orneklem: 'N = 312 · 12–17 yaş (MDB) · 8 hafta çift kör RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü esnek doz RKÇ',
      ilaclar: ['essitalopram'],
      barBaslik: '8. hafta CDRS-R toplam puan düşüşü (puan)',
      barMaks: 30,
      barBirim: ' p',
      kollar: [
        ['Essitalopram 10–20 mg/gün', 22.1, true],
        ['Plasebo', 18.8, false]
      ],
      bulgu: 'Essitalopram (10–20 mg/gün) 8. haftada CDRS-R ve CGI-I ölçütlerinde plaseboya istatistiksel anlamlı üstünlük sağladı ve iyi tolere edildi (yan etkiyle bırakma %2,6 vs %0,6).',
      klinikIlke: 'Ergen (≥12 yaş) majör depresyonunda düşük CYP450 etkileşim profili ve iyi tolerabilitesiyle fluoksetine en güçlü kanıta dayalı alternatiftir; ancak **<12 yaş çocuk depresyonunda** önceki çalışmada (Wagner 2006) plasebodan ayrışmamıştır.',
      guvenlikNotu: 'Baş ağrısı, bulantı, uykusuzluk ve hafif abdominal yakınmalar görüldü; yüksek dozlarda QTc uzaması sinyali nedeniyle günlük 20 mg tavanı aşılmamalıdır.',
      uzunDonem: '16 haftalık çift kör sürdürüm uzatma çalışmasında (Findling 2013) kazanımın korunduğu doğrulandı.',
      metodoloji: 'Plasebo yanıtının yüksekliğine (-18,8 puan!) karşın yalnızca ergen yaş grubuna (12–17 yaş) odaklanılması istatistiksel ayrışmayı sağlamıştır.'
    },
    {
      id: 'study-329-riat',
      kisaAd: 'Study 329 (RIAT)',
      yil: 2015,
      alan: 'depresyon',
      tur: 'negatif',
      turEtiket: 'Negatif / RIAT Yeniden Analiz',
      etkiOzeti: 'Paroksetin & İmipramin = Plasebo + Zarar ↑',
      tamAd: 'Restoring Study 329 — Paroxetine & Imipramine Reanalysis in Adolescents',
      altBaslik: 'Pediatrik psikofarmakolojinin en büyük metodolojik ve etik dersi: ham verilerin bağımsız yeniden analizi',
      kaynak: 'Le Noury J et al. · BMJ 2015; 351:h4320 (Özgün yayın: Keller MB et al., JAACP 2001)',
      pmid: '26376805',
      doi: '10.1136/bmj.h4320',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26376805/',
      orneklem: 'N = 275 · 12–18 yaş (MDB) · 8 hafta çift kör RKÇ ham veri yeniden analizi',
      tasarim: 'RIAT (Restoring Invisible and Abandoned Trials) ham klinik çalışma raporu analizi',
      ilaclar: ['paroksetin', 'imipramin'],
      barBaslik: 'Ham verilerde HAM-D düşüşü (puan; fark anlamsız) ve ciddi suisidal/kendine zarar verme olayları (olgu sayısı)',
      barMaks: 15,
      barBirim: '',
      kollar: [
        ['Paroksetin HAM-D düşüşü (plasebodan farksız)', 10.7, false],
        ['İmipramin HAM-D düşüşü (plasebodan farksız)', 9.0, false],
        ['Plasebo HAM-D düşüşü', 9.1, false],
        ['Paroksetin suisidal/kendine zarar verme olgusu (RIAT akut+azaltma; Plasebo: 2 [1 kesin])', 11, false]
      ],
      bulgu: '2001\'de paroksetinin ergen depresyonunda "etkili ve iyi tolere edilir" biçiminde yayımlanan çalışmanın 77.000 sayfalık ham bireysel hasta verileri incelendiğinde, önceden belirlenmiş **hiçbir birincil veya ikincil etkinlik ölçütünde** ne paroksetinin ne imipraminin plasebodan üstün olmadığı; buna karşın paroksetinde suisidal davranışların ("emosyonel labilite" altında gizlenerek) ve imipraminde kardiyovasküler yan etkilerin belirgin arttığı saptandı.',
      klinikIlke: 'Çocuk ve ergen depresyonunda **paroksetin ve trisiklik antidepresanlar (imipramin) kullanılmamalıdır**; bilimsel makalelerde özet/sonuç paragrafıyla yetinmeyip önceden kayıtlı birincil sonlanım ve ham yan etki tablolarını okumak hayati önemdedir.',
      guvenlikNotu: 'Paroksetin kısa yarı ömrü, antikolinerjik etkisi, CYP2D6 otoinhibisyonu, ağır kesilme sendromu ve pediatrik suisidalite/ajitasyon sinyali nedeniyle çocuk-ergende kaçınılan SSRI\'dır.',
      uzunDonem: '6 aylık devam fazı verileri de yeniden analiz edildiğinde paroksetinin nüks önlemede plaseboya üstünlük sağlamadığı görüldü.',
      metodoloji: 'Kanıta dayalı tıpta protokol değiştirme (outcome switching), seçici raporlama ve gölge yazarlığın (ghostwriting) klasik ders kitabı örneğidir.'
    },
    {
      id: 'cipriani-mdd-nma',
      kisaAd: 'Cipriani Antidepresan NMA',
      yil: 2016,
      alan: 'depresyon',
      tur: 'meta',
      turEtiket: 'Lancet Ağ Meta-Analizi',
      etkiOzeti: 'Net üstün tek ajan: Fluoksetin',
      tamAd: 'Lancet Network Meta-Analysis of Antidepressants in Youth MDD',
      altBaslik: 'Çocuk ve ergen majör depresyonunda 14 antidepresanın karşılaştırmalı etkinlik, tolerabilite ve suisidalite sentezi',
      kaynak: 'Cipriani A et al. · Lancet 2016; 388(10047):881–890',
      pmid: '27289172',
      doi: '10.1016/S0140-6736(16)30385-3',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27289172/',
      orneklem: '34 çift kör RKÇ · N = 5.260 (9–18 yaş) · 14 antidepresan',
      tasarim: 'Sistematik derleme ve ağ meta-analizi (yayınlanmamış çalışmalar dahil)',
      ilaclar: ['fluoksetin', 'essitalopram', 'sertralin', 'sitalopram', 'paroksetin', 'venlafaksin', 'duloksetin', 'mirtazapin', 'imipramin', 'amitriptilin', 'klomipramin'],
      barBaslik: 'Plaseboya göre standartlaştırılmış ortalama fark (|SMD| × 100; yalnızca Fluoksetin %95 GA\'da anlamlı)',
      barMaks: 60,
      barBirim: ' (|SMD|×100)',
      kollar: [
        ['Fluoksetin (SMD -0,51 · istatistiksel ve klinik anlamlı tek ajan)', 51, true],
        ['Essitalopram (SMD -0,17 · yalnız ≥12 yaş RKÇ\'de pozitif)', 17, false],
        ['Sertralin (SMD -0,11 · yüksek plasebo yanıtı etkisi)', 11, false],
        ['İmipramin / Paroksetin (etkisiz + düşük tolerabilite)', 4, false]
      ],
      bulgu: '14 antidepresan içinde akut pediatrik MDB\'de etkinlik açısından plaseboya net üstünlüğü kanıtlanan tek ilaç **fluoksetin** oldu; tolerabilitede de fluoksetin duloksetin ve imipraminden üstündü. **Venlafaksin**, plaseboya ve 5 diğer antidepresana kıyasla suisidal düşünce/girişim riskini anlamlı artırdı.',
      klinikIlke: 'Çocuk ve ergen majör depresyonunda farmakoterapi gerektiğinde küresel birinci basamak **fluoksetin**dir; ergenlerde (≥12 yaş) fluoksetin uygun değilse essitalopram veya sertralin dikkatli izlemle ikinci basamakta düşünülür, venlafaksin ve TCA\'lardan ilk basamakta kaçınılır.',
      guvenlikNotu: 'İmipramin, venlafaksin ve duloksetin advers olay nedeniyle en yüksek tedavi bırakma oranlarına sahipti.',
      uzunDonem: '2020\'deki bireysel/ağ meta-analiz güncellemesinde (Zhou et al., Lancet Psychiatry 2020) **Fluoksetin + BDT** kombinasyonunun yalnız ilaç ve yalnız psikoterapiden üstün olduğu yeniden teyit edildi.',
      metodoloji: 'GRADE kanıt kalitesi çoğu ilaç için küçük örneklem, yüksek plasebo yanıtı ve endüstri yanlılığı riski nedeniyle "düşük–çok düşük" olarak derecelendirilmiştir.'
    },
    {
      id: 'emslie-fluoksetin-surdurum',
      kisaAd: 'Fluoksetin Nüks Önleme',
      yil: 2008,
      alan: 'depresyon',
      tur: 'rkc',
      turEtiket: 'Çift Kör Sürdürüm RKÇ (NIMH)',
      etkiOzeti: '6 ayda nüks %42 vs %69 (NNT ≈ 3,7)',
      tamAd: 'Fluoxetine Continuation Treatment for Relapse Prevention in Pediatric MDD',
      altBaslik: 'Pediatrik majör depresyonda akut düzelme sonrası en az 6–12 ay ilaç sürdürümü kuralının doğrudan RKÇ kanıtı',
      kaynak: 'Emslie GJ et al. · Am J Psychiatry 2008; 165(4):459–467 (öncül 32 hf RKÇ: Emslie GJ et al., JAACAP 2004; 43(11):1397–1405, PMID 15502599)',
      pmid: '18281410',
      doi: '10.1176/appi.ajp.2007.07091453',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18281410/',
      orneklem: 'N = 168 akut açık fluoksetin → N = 102 yanıtlı randomize (50 fluoksetin, 52 plasebo) · 7–18 yaş (MDB) · 12 hf akut + 24 hf çift kör sürdürüm',
      tasarim: 'Tek merkezli çift kör plasebo kontrollü randomize kesme / sürdürüm RKÇ (NIMH)',
      ilaclar: ['fluoksetin'],
      barBaslik: '24 haftalık sürdürüm fazında depresif nüks oranları (düşük = daha iyi koruma, %)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Fluoksetine devam — Birincil klinik nüks oranı', 42.0, true],
        ['Plaseboya geçiş — Birincil klinik nüks oranı', 69.2, false],
        ['Fluoksetine devam — Katı CDRS-R ≥ 40 nüks ölçütü', 22.0, true],
        ['Plaseboya geçiş — Katı CDRS-R ≥ 40 nüks ölçütü', 48.1, false]
      ],
      bulgu: '12 haftalık açık fluoksetin tedavisinde yanıt veren 102 çocuk ve ergende fluoksetine 6 ay devam edilmesi nüksü %69,2\'den %42,0\'a (katı CDRS-R ≥ 40 ölçütünde %48,1\'den %22,0\'a) düşürdü ve nükse kadar geçen süreyi anlamlı uzattı. Öncül 32 haftalık çok merkezli çalışmada da (Emslie 2004, N = 40) nüks fluoksetinde %34 iken plaseboda %60 (p = 0,046) bulunmuştu.',
      klinikIlke: 'Çocuk ve ergen depresyonunda "belirtiler düzeldi" diye 2.–3. ayda antidepresan kesmek olguların üçte ikisinde erken nükse yol açar; tam remisyon sağlandıktan sonra **en az 6–12 ay aynı etkin dozda sürdürüm** ve okul/sınav stresi düşük bir dönemde yavaş azaltma esastır.',
      guvenlikNotu: 'Uzun yarı ömürlü fluoksetin/norfluoksetin sayesinde plaseboya çift kör geçişte akut kesilme sendromu görülmedi; bu durum gözlenen farkın ilaç çekilme artefaktı değil gerçek depresif nüks olduğunu doğrulamıştır.',
      uzunDonem: 'Kennard ve ark. (JAACAP 2014/2015; PMID 26598474) akut fluoksetin yanıtı sonrası nüks önleme odaklı BDT eklenmesinin sürdürüm koruyuculuğunu daha da güçlendirdiğini göstermiştir.',
      metodoloji: 'Fluoksetine devam kolunda dahi kalıntı belirtisi (residual symptoms) bulunan gençlerde nüks riskinin daha yüksek çıkması, hedefin yalnızca "%50 yanıt" değil **tam semptomatik remisyon (CDRS-R ≤ 28)** olması gerektiğini kanıtlamıştır.'
    },

    /* ═══════════════════════ 3. ANKSİYETE & OKB (6 ÇALIŞMA) ═══════════════════════ */
    {
      id: 'deveaugh-klomipramin',
      kisaAd: 'Klomipramin OKB',
      yil: 1992,
      alan: 'anksiyete',
      tur: 'rkc',
      turEtiket: 'Kurucu RKÇ',
      etkiOzeti: 'CY-BOCS -%37 vs -%8',
      tamAd: 'Multicenter Pediatric Clomipramine OCD Trial',
      altBaslik: 'Çocuk ve ergen OKB\'sinde plaseboya üstünlüğü kanıtlanıp onay alan ilk serotonerjik ajan',
      kaynak: 'DeVeaugh-Geiss J et al. · J Am Acad Child Adolesc Psychiatry 1992; 31(1):45–49',
      pmid: '1537780',
      doi: '10.1097/00004583-199201000-00008',
      url: 'https://pubmed.ncbi.nlm.nih.gov/1537780/',
      orneklem: 'N = 60 · 10–17 yaş (OKB) · 8 hafta çift kör RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü RKÇ',
      ilaclar: ['klomipramin'],
      barBaslik: '8. haftada CY-BOCS puanında ortalama azalma (%)',
      barMaks: 60,
      barBirim: '%',
      kollar: [
        ['Klomipramin (≤ 3 mg/kg/gün, maks 200 mg)', 37, true],
        ['Plasebo', 8, false]
      ],
      bulgu: 'Klomipramin CY-BOCS puanlarında %37 ortalama düşüş sağlayarak plasebodan (%8) çok güçlü ayrıştı; önceki çalışmalarda noradrenerjik desipramine yanıt vermeyen çocukların klomipramine yanıt vermesi OKB\'nin serotonerjik özgüllüğünü kanıtladı.',
      klinikIlke: 'Etki büyüklüğü SSRI\'lar kadar veya biraz daha yüksek olsa da kardiyak/antikolinerjik riski nedeniyle günümüzde **en az iki yeterli SSRI + ERP-BDT** denemesine dirençli pediatrik OKB\'de üçüncü basamak rezervdir.',
      guvenlikNotu: 'Ağız kuruluğu (%63), somnolans, tremor, kabızlık ve taşikardi sıktır; başlangıç ve her doz artışında EKG (PR <200 ms, QRS <120 ms, QTc <450 ms) zorunludur.',
      uzunDonem: '1 yıllık açık etiketli uzatmada etkinlik ve klinik kazanım sürdürülmüştür.',
      metodoloji: 'Pediatrik OKB\'de plasebo yanıtının ne kadar düşük (%8!) olduğunu gösteren ilk klasik çalışmadır.'
    },
    {
      id: 'rupp-anksiyete',
      kisaAd: 'RUPP Anksiyete',
      yil: 2001,
      alan: 'anksiyete',
      tur: 'rkc',
      turEtiket: 'Çok Merkezli RKÇ (NIMH)',
      etkiOzeti: 'Yanıt %76 vs %29 (NNT ≈ 2,1)',
      tamAd: 'RUPP Anxiety Study Group — Fluvoxamine Trial',
      altBaslik: 'Ayrılma anksiyetesi, sosyal anksiyete ve yaygın anksiyete bozukluğunda SSRI etkinliğinin ilk çok merkezli kanıtı',
      kaynak: 'RUPP Anxiety Study Group · N Engl J Med 2001; 344(17):1279–1285',
      pmid: '11323729',
      doi: '10.1056/NEJM200104263441703',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11323729/',
      orneklem: 'N = 128 · 6–17 yaş (Sosyal fobi, AAB, YAB) · 8 hafta RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü RKÇ (NIMH)',
      ilaclar: ['fluvoksamin'],
      barBaslik: '8. hafta CGI-I klinik yanıt oranı (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Fluvoksamin (maks 250–300 mg/gün)', 76, true],
        ['Plasebo', 29, false]
      ],
      bulgu: '3 haftalık destekleyici psikososyal müdahaleye yanıt vermeyen çocuklarda fluvoksamin %76 yanıt oranıyla plaseboya (%29) çok büyük bir üstünlük (d ≈ 1,1; NNT ≈ 2,1) sağladı.',
      klinikIlke: 'Pediatrik non-OKB anksiyete bozuklukları SSRI tedavisine çocuk psikiyatrisindeki en güçlü farmakolojik yanıtlardan birini verir; üç anksiyete tanısının (AAB, YAB, Sosyal Fobi) ortak tedaviye yanıt verdiği "pediatrik anksiyete üçlüsü" yaklaşımını başlatmıştır.',
      guvenlikNotu: 'Karın ağrısı ve davranışsal aktivasyon/disinhibisyon aktif kolda daha sıktı; fluvoksaminin çok güçlü CYP1A2 ve CYP2C19 inhibitörü olduğu unutulmamalıdır.',
      uzunDonem: '6 aylık açık uzatma çalışmasında (Walkup 2002) fluvoksamin yanıtlılarının %94\'ü iyilik halini korudu; plasebo yanıtsızları fluvoksamine geçince %56 yanıt verdi.',
      metodoloji: 'Randomizasyon öncesi 3 haftalık psikososyal eleme uygulanması, kendiliğinden düzelecek hafif olguları ayıklayarak gerçek ilaç etkisini netleştirmiştir.'
    },
    {
      id: 'pots',
      kisaAd: 'POTS I & II',
      yil: 2004,
      alan: 'anksiyete',
      tur: 'rkc',
      turEtiket: 'Çok Merkezli RKÇ Dizisi (NIMH)',
      etkiOzeti: 'Remisyon %54 (Komb) · POTS II +%69',
      tamAd: 'Pediatric OCD Treatment Study (POTS I 2004 & POTS II 2011)',
      altBaslik: 'Pediatrik OKB\'de sertralin, tepki önlemeli maruz bırakma (ERP-BDT) ve kısmi yanıtta güçlendirme stratejisi',
      kaynak: 'POTS Team, JAMA 2004; 292(16):1969–1976 · Franklin ME et al. (POTS II), JAMA 2011; 306(11):1224–1232',
      pmid: '15507582',
      doi: '10.1001/jama.292.16.1969',
      url: 'https://pubmed.ncbi.nlm.nih.gov/15507582/',
      orneklem: 'POTS I: N = 112 · POTS II: N = 124 · 7–17 yaş (OKB) · 12 hafta RKÇ',
      tasarim: 'Çok merkezli RKÇ dizisi (NIMH)',
      ilaclar: ['sertralin', 'fluoksetin', 'fluvoksamin'],
      barBaslik: 'POTS I 12. hafta klinik remisyon oranı (CY-BOCS ≤ 10, %)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Sertralin + ERP-BDT (Kombine)', 54, true],
        ['Yalnız ERP-BDT', 39, true],
        ['Yalnız Sertralin (maks 200 mg)', 21, false],
        ['Plasebo', 4, false]
      ],
      bulgu: 'POTS I\'de tam remisyonda Kombine tedavi (%53,6) ve yalnız ERP-BDT (%39,3), yalnız sertralinden (%21,4) ve plasebodan (%3,6) üstün çıktı. POTS II\'de ise bir SSRI\'a kısmi yanıt veren OKB\'li gençlerde tam protokol ERP-BDT eklenmesi %68,6 yanıt sağlarken, ilaç vizitinde verilen kısa BDT talimatları (%34) yalnız ilaç sürdürümünden (%30) ayrışmadı!',
      klinikIlke: 'Pediatrik OKB\'de tedaviye **yalnız ERP-BDT veya (ağır olguda / ailede güçlü OKB öyküsü varsa) ERP-BDT + SSRI** ile başlanır. SSRI\'a kısmi yanıtta antipsikotik eklemeden önce mutlaka **tam doz uzman ERP-BDT** eklenmelidir.',
      guvenlikNotu: 'Sertralin çocuklarda güvenli ve iyi tolere edildi; suisidal olay görülmedi. Kısa poliklinik vizitinde "maruz kalmaya çalış" demek (POTS II kol 2) gerçek ERP-BDT\'nin yerini tutmaz!',
      uzunDonem: 'Nordik uzun dönem pediatrik OKB çalışması (NordLOTS) da ERP yanıtsızlarında sertralin eklenmesinin ve 1–3 yıllık sürdürümün kalıcı remisyon sağladığını doğruladı.',
      metodoloji: 'POTS I\'de merkez etkisi dikkat çekicidir: BDT uzmanlığı çok güçlü merkezde yalnız ERP kombine kadar etkiliyken, diğer merkezde Kombine tedavi açık farkla üstün çıkmıştır.'
    },
    {
      id: 'cams',
      kisaAd: 'CAMS',
      yil: 2008,
      alan: 'anksiyete',
      tur: 'rkc',
      turEtiket: 'Çok Merkezli 4 Kollu RKÇ (NIMH)',
      etkiOzeti: 'Kombine %81 > BDT %60 ≈ Srt %55',
      tamAd: 'Child/Adolescent Anxiety Multimodal Study',
      altBaslik: 'Çocukluk çağı anksiyete bozukluklarında sertralin, Coping Cat BDT ve kombine tedavinin büyük ölçekli karşılaştırması',
      kaynak: 'Walkup JT et al. · N Engl J Med 2008; 359(26):2753–2766',
      pmid: '18974308',
      doi: '10.1056/NEJMoa0804633',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18974308/',
      orneklem: 'N = 488 · 7–17 yaş (AAB, YAB, Sosyal Anksiyete) · 12 hafta RKÇ',
      tasarim: 'Çok merkezli 4 kollu RKÇ (NIMH)',
      ilaclar: ['sertralin'],
      barBaslik: '12. hafta CGI-I çok/oldukça düzelme oranı (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Sertralin + BDT (Kombine)', 81, true],
        ['Yalnız BDT (Coping Cat)', 60, true],
        ['Yalnız Sertralin (maks 200 mg/gün)', 55, true],
        ['Plasebo', 24, false]
      ],
      bulgu: 'Kombine tedavi %80,7 yanıt (ve %68 tam remisyon!) ile tüm kollardan belirgin üstün bulundu (NNT ≈ 1,8); yalnız BDT (%59,7) ve yalnız sertralin (%54,9) eşdeğer etkinlikte ve plasebodan (%23,7) açıkça üstündü.',
      klinikIlke: 'Hafif-orta anksiyetede BDT veya SSRI tek başına başlanabilir; ağır işlev kaybında, okul reddinde veya hızlı yanıt gerektiğinde **Sertralin + BDT kombinasyonu** çocuk psikiyatrisindeki en yüksek başarı oranını (~%81) sunar.',
      guvenlikNotu: 'Sertralin kolunda suisidal olay artışı saptanmadı; BDT kolunda ilaç kaynaklı uykusuzluk, yorgunluk ve huzursuzluk daha azdı.',
      uzunDonem: '6 yıllık **CAMELS** doğal izleminde (Ginsburg 2014/2018, JAACP) şaşırtıcı bir ders çıktı: akut tedavide düzelen gençlerin yalnızca **%22\'si** tüm yıllar boyunca kesintisiz remisyonda kaldı, **~%48\'i dalgalı nüksler, %30\'u kronik anksiyete** yaşadı! Pediatrik anksiyete "tek kürle biten" değil, aralıklı izlem gerektiren kronik-dalgalı bir seyir gösterebilir.',
      metodoloji: 'Sosyal anksiyete bozukluğu alt grubunda ilaç içeren kollar yalnız BDT\'ye göre biraz daha güçlü akut etki eğilimi göstermiştir.'
    },
    {
      id: 'strawn-duloksetin-yab',
      kisaAd: 'Duloksetin Pediatrik YAB',
      yil: 2015,
      alan: 'anksiyete',
      tur: 'rkc',
      turEtiket: 'Faz III RKÇ (FDA ≥7y)',
      etkiOzeti: 'd = 0,50 · Yanıt %59 vs %42',
      tamAd: 'Duloxetine in Children and Adolescents with Generalized Anxiety Disorder',
      altBaslik: '7–17 yaş yaygın anksiyete bozukluğunda ilk FDA onayını alan SNRI çalışması ve SSRI sonrası ikinci basamak konumlandırması',
      kaynak: 'Strawn JR et al. · J Am Acad Child Adolesc Psychiatry 2015; 54(4):283–293',
      pmid: '25791145',
      doi: '10.1016/j.jaac.2015.01.008',
      url: 'https://pubmed.ncbi.nlm.nih.gov/25791145/',
      orneklem: 'N = 272 (135 duloksetin, 137 plasebo) · 7–17 yaş (Yaygın Anksiyete Bozukluğu) · 10 hafta çift kör RKÇ + 18 hf açık uzatma',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü esnek doz RKÇ',
      ilaclar: ['duloksetin'],
      barBaslik: '10. hafta PARS-YAB yanıt, semptomatik remisyon ve CGAS işlevsel remisyon oranları (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Duloksetin (30–120 mg/gün) — PARS ≥%50 yanıt', 59, true],
        ['Plasebo — PARS ≥%50 yanıt', 42, false],
        ['Duloksetin — Semptomatik remisyon (PARS-YAB ≤ 8; plasebo %34)', 50, true],
        ['Duloksetin — İşlevsel remisyon (CGAS > 70; plasebo %24)', 37, false]
      ],
      bulgu: 'Duloksetin (30–120 mg/gün) 10. haftada PARS-YAB şiddet puanında plaseboya kıyasla anlamlı düşüş (-9,7 vs -7,1; p ≤ 0,001; Cohen d = 0,50) sağladı ve yanıt (%59 vs %42), remisyon (%50 vs %34) ile CGAS > 70 işlevsel remisyonda (%37 vs %24; tümü p ≤ 0,05) üstün bulundu.',
      klinikIlke: 'Duloksetin 7–17 yaş YAB\'da FDA onayı alan ilk ilaçtır; ancak AACAP kılavuzlarında daha geniş etkinlik kanıtı (CAMS, RUPP) ve daha elverişli otonom/tolerabilite profili nedeniyle **birinci basamakta SSRI\'lar (sertralin, essitalopram, fluoksetin)** tercih edilir, duloksetin **SSRI\'lara yetersiz yanıt veya eşlik eden kronik ağrı** varlığında ikinci basamak seçenektir.',
      guvenlikNotu: 'Nabız artışı (+6,5 vs plasebo +2,0 atım/dk), hafif ağırlık farkı (-0,1 kg vs +1,1 kg; p ≤ 0,01), bulantı, karın ağrısı, baş dönmesi ve çarpıntı daha sık izlendi; KB/nabız takibi ve kademeli kesme gereklidir.',
      uzunDonem: '18 haftalık açık etiketli uzatma fazında anksiyete ve işlevsellik kazanımı korundu.',
      metodoloji: 'Çalışmada tavan doz 120 mg/gün\'e çıkabilse de klinik pratikte ve alt analizlerde pediatrik hastaların çoğunda **30–60 mg/gün** bandının yeterli olduğu, yüksek dozların noradrenerjik yan etkileri artırdığı vurgulanmıştır.'
    },
    {
      id: 'strawn-essitalopram-yab',
      kisaAd: 'Essitalopram Pediatrik YAB',
      yil: 2023,
      alan: 'anksiyete',
      tur: 'rkc',
      turEtiket: 'Modern Faz III RKÇ (FDA Onayı)',
      etkiOzeti: '7–17 yaş YAB FDA onayı (LS fark -1,42)',
      tamAd: 'Escitalopram in Children and Adolescents with Generalized Anxiety Disorder',
      altBaslik: '7–17 yaş yaygın anksiyete bozukluğunda modern FDA onayını sağlayan çok merkezli plasebo kontrollü çalışma',
      kaynak: 'Strawn JR et al. · J Child Adolesc Psychopharmacol 2023; 33(3):91–100',
      pmid: '37074330',
      doi: '10.1089/cap.2023.0004',
      url: 'https://pubmed.ncbi.nlm.nih.gov/37074330/',
      orneklem: 'N = 275 (138 essitalopram, 137 plasebo) · 7–17 yaş (Yaygın Anksiyete Bozukluğu) · 8 hafta çift kör RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü RKÇ',
      ilaclar: ['essitalopram'],
      barBaslik: '8. hafta PARS-YAB şiddet puanında en küçük kareler (LS) ortalama düşüşü (puan; NCT03924323)',
      barMaks: 10,
      barBirim: ' p',
      kollar: [
        ['Essitalopram 10–20 mg/gün PARS-YAB LS düşüşü', 7.81, true],
        ['Plasebo PARS-YAB LS düşüşü', 6.38, false]
      ],
      bulgu: 'Essitalopram (10–20 mg/gün) 8. haftada birincil sonlanım olan PARS-YAB şiddet puanında plaseboya anlamlı üstünlük sağladı (-7,81 vs -6,38; LS ortalama farkı -1,42; p = 0,028) ve duloksetinden sonra 7–17 yaş YAB\'da FDA onayı alan ilk SSRI oldu; CGAS işlevsellik artışı ise sayısal olarak essitalopram lehine olmakla birlikte istatistiksel anlamlılığa ulaşmadı (p = 0,286).',
      klinikIlke: 'Pediatrik anksiyetede SSRI iyileşme eğrisi logaritmiktir: etkilerin önemli bölümü ilk 2–4 haftada görünmeye başlar; CYP2C19 metabolizör durumu essitalopram maruziyetini ve tolerabilitesini etkiler.',
      guvenlikNotu: 'Bulantı, uykusuzluk/somnolans ve baş ağrısı genellikle hafif seyretti; vital bulgu ve QTc değişimleri klinik anlamlı sınırlar içinde kaldı.',
      uzunDonem: 'Pediatrik YAB\'da SSRI onayı sayesinde SNRI (duloksetin) öncesinde birinci basamak SSRI tercihinin ruhsat düzleminde de karşılığı güçlenmiştir.',
      metodoloji: 'Çağdaş pediatrik çalışmalarda yükselen plasebo yanıtına karşın PARS ölçeğiyle hassas ayrışma sağlanmıştır.'
    },

    /* ═══════════════════════ 4. OTİZM, İRRİTABİLİTE & UYKU (6 ÇALIŞMA) ═══════════════════════ */
    {
      id: 'rupp-osb-risperidon',
      kisaAd: 'RUPP Otizm-Risperidon',
      yil: 2002,
      alan: 'osb',
      tur: 'rkc',
      turEtiket: 'Çok Merkezli RKÇ (NIMH)',
      etkiOzeti: 'Yanıt %69 vs %12 (NNT ≈ 1,7)',
      tamAd: 'RUPP Autism Network — Risperidone for Irritability',
      altBaslik: 'Otizme eşlik eden ağır öfke nöbetleri, agresyon ve kendine zarar vermede ilk FDA onayını getiren çalışma',
      kaynak: 'McCracken JT et al. (RUPP Autism Network) · N Engl J Med 2002; 347(5):314–321',
      pmid: '12151468',
      doi: '10.1056/NEJMoa013171',
      url: 'https://pubmed.ncbi.nlm.nih.gov/12151468/',
      orneklem: 'N = 101 · 5–17 yaş (Otizm + ağır irritabilite) · 8 hafta RKÇ + kesme fazı',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü RKÇ (NIMH)',
      ilaclar: ['risperidon'],
      barBaslik: '8. hafta olumlu klinik yanıt oranı (ABC-İrritabilite ≥%25 düşüş + CGI-I 1–2, %)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Risperidon (ort. doz 1,8 mg/gün; 0,5–3,5 mg)', 69, true],
        ['Plasebo', 12, false]
      ],
      bulgu: 'Risperidon ABC-İrritabilite puanında %56,9 azalma (plasebo %14,1) ve %69,4 klinik yanıt sağladı. 6 ay sonunda körleştirilmiş kesme fazında plaseboya geçirilenlerin %62,5\'inde belirtiler hızla nüksetti (devam edenlerde %12,5).',
      klinikIlke: 'Risperidon otizmin çekirdek sosyal-iletişimsel belirtilerini **tedavi etmez**; yalnızca güvenliği ve eğitimi engelleyen **ağır irritabilite, agresyon ve kendine zarar vermeyi** hedefler ve çocukta düşük dozlar (0,5–2 mg/gün) yeterlidir.',
      guvenlikNotu: 'Yalnızca 8 haftada ortalama kilo artışı **+2,7 kg** (plasebo +0,8 kg) oldu; iştah artışı (%73), yorgunluk/uykululuk (%59), salya artışı ve prolaktin yüksekliği yakın izlenmelidir.',
      uzunDonem: '6. ayda kör kesmede %62,5 nüks görülmesi, ilacın davranışsal müdahaleler yerleşmeden aniden kesilmemesi ama periyodik olarak doz azaltma/kesme penceresinin değerlendirilmesi gerektiğini gösterir.',
      metodoloji: 'Çok düşük plasebo yanıtı (%11,5) ve büyük etki büyüklüğü (d ≈ 1,2) ile çocuk psikiyatrisi tarihinin en keskin ilaç-plasebo ayrışmalarından biridir.'
    },
    {
      id: 'staart-sitalopram',
      kisaAd: 'STAART Otizm-Sitalopram',
      yil: 2009,
      alan: 'osb',
      tur: 'negatif',
      turEtiket: 'Negatif / Uyarıcı RKÇ (NIH)',
      etkiOzeti: 'Plasebodan farksız (%33 vs %34) + Aktivasyon ↑',
      tamAd: 'STAART Network — Lack of Efficacy of Citalopram for Repetitive Behavior in ASD',
      altBaslik: 'OSB\'deki tekrarlayıcı/stereotipik davranışlarda SSRI kullanımını sorgulatan dönüm noktası negatif çalışma',
      kaynak: 'King BH et al. · Arch Gen Psychiatry 2009; 66(6):583–590',
      pmid: '19487623',
      doi: '10.1001/archgenpsychiatry.2009.30',
      url: 'https://pubmed.ncbi.nlm.nih.gov/19487623/',
      orneklem: 'N = 149 · 5–17 yaş (OSB + en az orta düzey tekrarlayıcı davranış) · 12 hafta RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü RKÇ (NIH STAART Ağı)',
      ilaclar: ['sitalopram', 'fluoksetin'],
      barBaslik: '12. hafta CGI-I yanıt oranı (%) ve enerji artışı/dürtüsellik aktivasyon yan etkisi (%)',
      barMaks: 60,
      barBirim: '%',
      kollar: [
        ['Sitalopram (ort. 16,5 mg/gün) CGI-I yanıt oranı', 32.9, false],
        ['Plasebo CGI-I yanıt oranı', 34.2, false],
        ['Sitalopram enerji düzeyinde artış / aktivasyon (Tablo 3)', 38.4, false],
        ['Plasebo enerji düzeyinde artış / aktivasyon (Tablo 3)', 19.7, false]
      ],
      bulgu: '12 hafta sonunda sitalopram sıvı formu genel iyileşmede (%32,9 vs %34,2; RR = 0,96, p > 0,99) ve CY-BOCS-PDD tekrarlayıcı davranış düşüşünde (-2,0 vs -1,9 puan; p = 0,81) plasebodan **hiçbir fark yaratmadı**. Buna karşın sitalopram grubunda enerji artışı (%38,4 vs %19,7; p = 0,02), dürtüsellik (%19,2 vs %6,6), konsantrasyon azalması, hiperaktivite, uykusuzluk ve ishal anlamlı daha yüksek görüldü.',
      klinikIlke: '**Otizmdeki aynılık ısrarı ve stereotipiler = OKB kompülsiyonu değildir!** Eşlik eden gerçek bir anksiyete bozukluğu, OKB veya majör depresyon yoksa çekirdek OSB tekrarlayıcı davranışları için rutin SSRI başlanmaz.',
      guvenlikNotu: 'OSB\'li çocukların serotonerjik **davranışsal aktivasyona (disinhibisyon, uykusuzluk, dürtüsellik)** nörotipik çocuklardan çok daha duyarlı olduğunu kanıtlamıştır.',
      uzunDonem: 'Daha sonra Avustralya ve ABD\'de yapılan pediatrik OSB fluoksetin çalışmaları da (Reddihough 2019, JAMA) kayıp veri düzeltildiğinde tekrarlayıcı davranışlarda kalıcı bir üstünlük gösteremedi.',
      metodoloji: 'Negatif sonuçların yayınlanmasının binlerce çocuğu etkisiz ve aktivasyon yapıcı endikasyon dışı reçetelerden nasıl koruduğunun en parlak örneğidir.'
    },
    {
      id: 'rupp-osb-ebeveyn',
      kisaAd: 'RUPP İlaç + Ebeveyn Eğitimi',
      yil: 2009,
      alan: 'osb',
      tur: 'rkc',
      turEtiket: 'Kombine RKÇ (NIMH RUBI)',
      etkiOzeti: 'Daha düşük dozla üstün uyum',
      tamAd: 'RUPP Autism Network — Medication Plus Parent Training (RUBI)',
      altBaslik: 'OSB ağır davranış sorunlarında antipsikotik tedaviye yapılandırılmış ebeveyn eğitimi eklenmesinin katkısı',
      kaynak: 'Aman MG et al. · J Am Acad Child Adolesc Psychiatry 2009; 48(12):1143–1154',
      pmid: '19858761',
      doi: '10.1097/CHI.0b013e3181bfd669',
      url: 'https://pubmed.ncbi.nlm.nih.gov/19858761/',
      orneklem: 'N = 124 · 4–13 yaş (OSB + ciddi davranış sorunları) · 24 hafta RKÇ',
      tasarim: 'Çok merkezli randomize klinik çalışma (NIMH)',
      ilaclar: ['risperidon', 'aripiprazol'],
      barBaslik: '24. hafta Ev Durumları Anketi (HSQ) uyumsuzluk puanında düzelme (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['İlaç (Risperidon) + RUBI Ebeveyn Eğitimi', 71, true],
        ['Yalnız İlaç (Risperidon)', 60, false]
      ],
      bulgu: 'Risperidona yapılandırılmış davranışsal ebeveyn eğitimi (RUBI protokolü; ort. 10,9 seans) eklenen grupta hem birincil sonlanım olan HSQ günlük uyumsuz davranışlar (4,31 → 1,23 vs 4,16 → 1,68; p = 0,006; d = 0,34) hem ABC-İrritabilite (d = 0,48) ve Hiperaktivite/Uyumsuzluk (d = 0,55) daha fazla azaldı, hem de gereksinim duyulan ortalama risperidon dozu daha düşük kaldı (1,98 vs 2,26 mg/gün; p = 0,04).',
      klinikIlke: 'OSB irritabilitesinde ilaç çocuğu "öğrenebilir pencereye" getirir; kalıcı beceri ve kriz önlemeyi ise **işlevsel davranış analizine (ABC: Öncül-Davranış-Sonuç) dayalı ebeveyn eğitimi** sağlar.',
      guvenlikNotu: 'Ebeveyn eğitimi sayesinde gereksiz antipsikotik doz artırımlarının ve buna bağlı metabolik yükün önüne geçilir.',
      uzunDonem: 'Sonraki RUBI çalışmasında (Bearss 2015, JAMA; N = 180, 3–7 yaş) tek başına RUBI ebeveyn eğitiminin bile orta düzey OSB yıkıcı davranışlarında ilaçsız %68,5 yanıt sağladığı gösterildi!',
      metodoloji: 'Aktif ilaç koluna karşı kombine yaklaşımı 24 hafta gibi uzun bir sürede sınayan güçlü bir tasarımdır.'
    },
    {
      id: 'aripiprazol-osb-2009',
      kisaAd: 'Aripiprazol OSB RKÇ\'leri',
      yil: 2009,
      alan: 'osb',
      tur: 'rkc',
      turEtiket: 'Faz III RKÇ\'ler (FDA Onayı)',
      etkiOzeti: '5 mg ≈ 15 mg plato (NNT: Owen ≈ 3, Marcus ≈ 5)',
      tamAd: 'Aripiprazole Fixed-Dose & Flexible-Dose Trials in Autistic Disorder',
      altBaslik: 'Otizm irritabilitesinde parsiyel D2 agonistinin sabit (5/10/15 mg) ve esnek doz etkinliği',
      kaynak: 'Marcus RN et al., JAACP 2009 (PMID 19797985) · Owen R et al., Pediatrics 2009; 124(6):1533–1540',
      pmid: '19948625',
      doi: '10.1542/peds.2008-3782',
      url: 'https://pubmed.ncbi.nlm.nih.gov/19948625/',
      orneklem: 'Marcus: N = 218 (sabit doz) · Owen: N = 98 (esnek doz) · 6–17 yaş · 8 hafta RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü Faz III RKÇ\'ler',
      ilaclar: ['aripiprazol'],
      barBaslik: 'Yanıt oranı (ABC-İrritabilite ≥ %25 azalma + CGI-I 1–2, %): sabit ve esnek doz kolları',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Marcus sabit doz 5 mg/gün', 55.8, true],
        ['Marcus sabit doz 10 mg/gün', 49.2, false],
        ['Marcus sabit doz 15 mg/gün', 52.8, false],
        ['Marcus plasebo', 34.7, false],
        ['Owen esnek doz (2–15 mg/gün)', 52.2, true],
        ['Owen plasebo', 14.3, false]
      ],
      bulgu: 'Hem esnek doz (Owen: %52,2 vs %14,3) hem sabit doz (Marcus: 5, 10 ve 15 mg/gün ile %55,8, %49,2 ve %52,8; plasebo %34,7) kollarında ABC-İrritabilite anlamlı azaldı. Sabit doz çalışmasında **10 mg ve 15 mg dozların 5 mg/gün dozuna üstünlüğü saptanmadı**.',
      klinikIlke: 'OSB irritabilitesinde aripiprazol 2 mg/gün ile başlanır ve çoğu hastada **5 mg/gün (gerekirse 10 mg)** yeterlidir; yanıt yoksa 15 mg\'a tırmanmak yerine çevresel/tıbbi tetikleyicileri (ağrı, kabızlık, diş, uyku, iletişim engeli) yeniden araştırın.',
      guvenlikNotu: 'Prolaktini yükseltmemesi (hatta düşürmesi) risperidona göre belirgin avantajdır; ancak sedasyon (%17–21), akatizi/tremor, salya artışı ve 8 haftada +1,3–2,0 kg kilo artışı görülür.',
      uzunDonem: 'Uzun dönem nüks önleme çalışmasında (Findling 2014) 16 hafta stabilize edilen hastalarda kesme sonrası nüks farkı risperidondaki kadar keskin çıkmamış; stabil olgularda dönemsel azaltma değerlendirilebileceği vurgulanmıştır.',
      metodoloji: 'Sabit doz kollarının (5 vs 10 vs 15 mg) ayrı ayrı plaseboyla karşılaştırılması klinisyene "daha yüksek doz = daha iyi etki değildir" kanıtını doğrudan vermiştir.'
    },
    {
      id: 'rupp-osb-guanfasin',
      kisaAd: 'RUPP Otizm-Guanfasin ER',
      yil: 2015,
      alan: 'osb',
      tur: 'rkc',
      turEtiket: 'Çok Merkezli RKÇ (RUPP)',
      etkiOzeti: 'Yanıt %50 vs %9,4 (d = 1,67)',
      tamAd: 'RUPP Autism Network — Extended-Release Guanfacine for Hyperactivity in ASD',
      altBaslik: 'OSB\'ye eşlik eden hiperaktivite, dürtüsellik ve dikkat dağınıklığında stimülan dışı güçlü alfa-2A agonist kanıtı',
      kaynak: 'Scahill L et al. (RUPP Autism Network) · Am J Psychiatry 2015; 172(12):1197–1206',
      pmid: '26315981',
      doi: '10.1176/appi.ajp.2015.15010055',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26315981/',
      orneklem: 'N = 62 (30 guanfasin ER, 32 plasebo; ort. yaş 8,5) · 5–14 yaş (OSB + hiperaktivite) · 8 hafta çift kör RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü paralel grup RKÇ (RUPP Autism Network)',
      ilaclar: ['guanfasin'],
      barBaslik: '8. hafta CGI-I klinik yanıt oranı ve ABC-Hiperaktivite puanında ortalama azalma (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Guanfasin ER (modal doz 3 mg/gün; 1–4 mg) — CGI-I yanıtı', 50.0, true],
        ['Plasebo — CGI-I yanıtı', 9.4, false],
        ['Guanfasin ER — ABC-Hiperaktivite düşüşü (34,2 → 19,3)', 43.6, true],
        ['Plasebo — ABC-Hiperaktivite düşüşü (34,2 → 29,7)', 13.2, false]
      ],
      bulgu: 'Guanfasin ER alan çocuklarda ABC-Hiperaktivite alt ölçeği %43,6 gerilerken plaseboda %13,2 geriledi (d = 1,67); CGI-I olumlu yanıt oranı guanfasin ER\'de %50,0 (15/30), plaseboda %9,4 (3/32; NNT ≈ 2,5) bulundu ve çalışma belleği/motor planlama testlerinde bilişsel bozulma gözlenmedi.',
      klinikIlke: 'OSB + DEHB hiperaktivitesinde metilfenidat (RUPP 2005; %49 yanıt, %18 irritabiliteyle bırakma) tolere edilemediğinde, tik/uyku sorunu eşlik ettiğinde veya stimülan istenmediğinde **guanfasin ER** en güçlü RKÇ kanıtına sahip seçenektir.',
      guvenlikNotu: 'Uyku hali, yorgunluk ve iştah azalması en sık yan etkilerdi; kan basıncı ilk 4 haftada düşüp 8. haftada bazale yaklaşırken nabız daha düşük kaldı, EKG\'de anlamlı değişiklik saptanmadı. Kesilirken kademeli azaltma şarttır.',
      uzunDonem: 'İkincil analizlerde (Politte et al. 2018) karşıt olma ve yineleyici davranış alt boyutlarında da ılımlı ikincil iyileşme bildirilmiştir.',
      metodoloji: 'Plasebo yanıtının çok düşük (%9,4) kalması büyük etki büyüklüğüne (d = 1,67) katkıda bulunmuştur; bilişsel batarya eklenmesi sedasyona karşın yürütücü işlevlerin bozulmadığını doğrulamıştır.'
    },
    {
      id: 'gringras-melatonin-osb',
      kisaAd: 'PedPRM Melatonin OSB Uyku',
      yil: 2017,
      alan: 'osb',
      tur: 'rkc',
      turEtiket: 'Faz III RKÇ (EMA Onayı)',
      etkiOzeti: '+57,5 dk uyku · -39,6 dk latans',
      tamAd: 'Pediatric Prolonged-Release Melatonin (PedPRM) in ASD Insomnia',
      altBaslik: 'Davranışsal uyku hijyenine dirençli OSB uykusuzluğunda uzatılmış salımlı mini-tablet melatoninin hem uykuya dalma hem uyku sürdürümüne etkisi',
      kaynak: 'Gringras P et al. · J Am Acad Child Adolesc Psychiatry 2017; 56(11):948–957',
      pmid: '29096777',
      doi: '10.1016/j.jaac.2017.09.414',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29096777/',
      orneklem: 'N = 125 · 2–17,5 yaş (OSB / Smith-Magenis + kronik uykusuzluk) · 13 hafta çift kör RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü RKÇ',
      ilaclar: ['melatonin'],
      barBaslik: '13. haftada klinik anlamlı uyku yanıtı (≥45 dk ek uyku veya ≥15 dk kısa latans, %)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['PedPRM Melatonin (2 → 5 mg mini-tablet)', 69, true],
        ['Plasebo (davranışsal uyku eğitimi sonrası)', 39, false]
      ],
      bulgu: 'Kısa etkili melatoninin sıkça yetersiz kaldığı "gece uyanmaları ve toplam uyku kısalığı" sorununda PedPRM (2–5 mg) toplam uykuyu ortalama **+57,5 dk** uzattı (plasebo +9,1 dk), uyku latansını **-39,6 dk** kısalttı ve ebeveyn yaşam kalitesini anlamlı artırdı (NNT ≈ 3,4).',
      klinikIlke: 'OSB\'de yalnızca uykuya dalma güçlüğü varsa kısa etkili düşük doz melatonin yatmadan 30–60 dk önce yeterli olabilir; ancak **gece bölünmesi ve erken uyanma** baskınsa uzatılmış salımlı mini-tablet (ezilmeden bütün yutulan 3 mm form) üstündür.',
      guvenlikNotu: '2 yıllık açık uzatmada (Maras 2018/Malow 2021) büyüme, ergenlik/puberte gelişimi veya endojen melatonin baskılanması yönünden olumsuz güvenlik sinyali saptanmadı.',
      uzunDonem: '104 haftalık izlemde tolerans gelişmediği, kesildiğinde ise rebound uykusuzluk olmadan bazal uyku örüntüsüne dönüldüğü gösterildi.',
      metodoloji: 'Duyusal hassasiyeti olan 2 yaş üstü otizmli çocukların bile yutabildiği 3 mm kokusuz/tatsız mini-tablet formülasyon tasarımı pediatrik farmasötik ergonominin örnek başarısıdır.'
    },

    /* ═══════════════════════ 5. ERKEN PSİKOZ, BİPOLAR & METABOLİK (8 ÇALIŞMA) ═══════════════════════ */
    {
      id: 'shaw-klozapin',
      kisaAd: 'Klozapin vs Olanzapin RKÇ\'leri',
      yil: 2006,
      alan: 'psikoz_bp',
      tur: 'rkc',
      turEtiket: 'Dirençli Şizofreni RKÇ\'leri',
      etkiOzeti: 'Negatif belirtide etki 0,89 · Yanıt %66 vs %33',
      tamAd: 'Clozapine vs Olanzapine in Childhood-Onset (Shaw 2006) and Refractory Early-Onset (Kumra 2008) Schizophrenia',
      altBaslik: 'Tedaviye dirençli erken başlangıçlı şizofrenide klozapinin benzersiz konumu',
      kaynak: 'Shaw P et al. · Arch Gen Psychiatry 2006; 63(7):721–730 · Kumra S et al., Biol Psychiatry 2008; 63(5):524–529 (PMID 17651705) · öncül: Kumra 1996 (PMID 8956674)',
      pmid: '16818861',
      doi: '10.1001/archpsyc.63.7.721',
      url: 'https://pubmed.ncbi.nlm.nih.gov/16818861/',
      orneklem: 'Shaw: N = 25 · 7–16 yaş · 8 hafta + 2 yıl izlem · Kumra: N = 39 · 10–18 yaş · 12 hafta (ikisinde de en az 2 antipsikotik başarısız)',
      tasarim: 'İki çift kör randomize karşılaştırma (Shaw: NIMH; Kumra: esnek doz)',
      ilaclar: ['klozapin', 'olanzapin'],
      barBaslik: 'Kumra 2008, 12. hafta yanıt oranı (BPRS ≥ %30 azalma + CGI-I 1–2, %)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Klozapin (ort. 403 mg/gün)', 66, true],
        ['Yüksek doz olanzapin (ort. 26, en çok 30 mg/gün)', 33, false]
      ],
      bulgu: '**Shaw 2006:** Klozapin (ort. 327 mg/gün) bütün ölçümlerde düzelme sağladı, olanzapinin (ort. 18 mg/gün) etkisi daha tutarsızdı; iki ilaç arasındaki fark yalnızca negatif belirtilerde anlamlıydı (etki büyüklüğü 0,89; p = 0,04). **Kumra 2008:** Yanıt oranı klozapinde %66, yüksek doz olanzapinde %33 bulundu.',
      klinikIlke: 'İki farklı antipsikotiğin yeterli doz ve sürede (6–8 hafta) başarısız olduğu dirençli erken başlangıçlı şizofrenide üçüncü standart antipsikotik veya polifarmasi yerine **klozapin** altın standarttır.',
      guvenlikNotu: 'Çocuklarda klozapinle taşikardi, hipersalivasyon, enürezis, kilo/lipid artışı, EEG yavaşlaması/nöbet ve nötropeni riski erişkinden daha sık olabildiğinden sıkı MNS (ANC) protokolü zorunludur.',
      uzunDonem: 'Shaw: 2 yıllık izlemde klozapin kullanan 15 hastada düzelme sürdü; 6 hastada lipid bozukluğu, 1 hastada nöbet görüldü. Kumra: Yüksek doz olanzapine yanıtsız 10 hastanın 7\'si 12 haftalık açık klozapin denemesine yanıt verdi (PMID 18759640).',
      metodoloji: 'Çocukluk başlangıçlı şizofreni çok nadir (~1/40.000) olduğundan Shaw örneklemi (N = 25) bu alan için olağanüstü titiz (ilaçsız yataklı gözlem sonrası çift kör) bir NIMH kohortudur; yazarlar yine de klozapinin üstünlüğünün kesin olarak gösterilemediğini belirtir.'
    },
    {
      id: 'teoss',
      kisaAd: 'TEOSS',
      yil: 2008,
      alan: 'psikoz_bp',
      tur: 'rkc',
      turEtiket: 'Çok Merkezli RKÇ (NIMH)',
      etkiOzeti: 'Eşit etkinlik · Olanzapin +6,1 kg ile durduruldu',
      tamAd: 'Treatment of Early-Onset Schizophrenia Spectrum Disorders',
      altBaslik: 'Erken başlangıçlı şizofrenide ikinci kuşak (risperidon, olanzapin) ve birinci kuşak (molindon) antipsikotik karşılaştırması',
      kaynak: 'Sikich L et al. · Am J Psychiatry 2008; 165(11):1420–1431',
      pmid: '18794207',
      doi: '10.1176/appi.ajp.2008.08050756',
      url: 'https://pubmed.ncbi.nlm.nih.gov/18794207/',
      orneklem: 'N = 119 · 8–19 yaş (Şizofreni / Şizoaffektif bozukluk) · 8 hafta çift kör RKÇ',
      tasarim: 'Çok merkezli çift kör 3 kollu RKÇ (NIMH)',
      ilaclar: ['risperidon', 'olanzapin'],
      barBaslik: '8. hafta yanıt oranı (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Molindon (1. kuşak karşılaştırıcı)', 50, false],
        ['Risperidon (0,5–6 mg/gün)', 46, true],
        ['Olanzapin (2,5–20 mg/gün · güvenlik kurulunca erken durduruldu!)', 34, false]
      ],
      bulgu: 'Üç ilaç arasında akut antipsikotik etkinlik açısından üstünlük saptanmadı (yanıt oranları ≤%50); buna karşın **olanzapin kolu 8 haftada ortalama +6,1 kg kilo artışı ve kolesterol/insülin/transaminaz yükselmeleri nedeniyle DSMB tarafından erken durduruldu**.',
      klinikIlke: 'Pediatrik psikozda ikinci kuşak antipsikotikler birinci kuşağa göre "mucizevi üstün etkinlik" sağlamaz; seçim yan etki profiline göre yapılır ve **olanzapin çocuk-ergende birinci basamak antipsikotik olarak seçilmez**.',
      guvenlikNotu: 'Risperidonda prolaktin yükselmesi, olanzapinde dramatik erken metabolik sendrom riski, molindonda akatizi ön plandaydı.',
      uzunDonem: '52 haftalık çift kör sürdürüm fazında (Findling 2010) hastaların yalnızca %12\'si aynı ilaçla tam 1 yılı sorunsuz tamamladı; erken başlangıçlı psikozun ne kadar zorlu bir tablo olduğunu gösterdi.',
      metodoloji: 'Erişkin CATIE çalışmasının pediatrik karşılığıdır; molindon koluna akatizi nedeniyle profilaktik benztropin verilmiş olması EPS farkını kısmen maskelemiştir.'
    },
    {
      id: 'satiety',
      kisaAd: 'SATIETY',
      yil: 2009,
      alan: 'psikoz_bp',
      tur: 'kohort',
      turEtiket: 'Antipsikotik-Naif Kohort',
      etkiOzeti: '11 haftada +4,4 ile +8,5 kg artış!',
      tamAd: 'Second-Generation Antipsychotic Treatment Indications, Effectiveness and Tolerability in Youth',
      altBaslik: 'Daha önce hiç antipsikotik kullanmamış çocuk ve ergenlerde ilk ~11 haftada dramatik kilo ve lipid değişimi',
      kaynak: 'Correll CU et al. · JAMA 2009; 302(16):1765–1773',
      pmid: '19861668',
      doi: '10.1001/jama.2009.1549',
      url: 'https://pubmed.ncbi.nlm.nih.gov/19861668/',
      orneklem: 'N = 272 antipsikotik-naif genç (4–19 yaş) · Medyan 10,8 hafta prospektif izlem',
      tasarim: 'Prospektif antipsikotik-naif pediatrik kohort çalışması',
      ilaclar: ['olanzapin', 'ketiapin', 'risperidon', 'aripiprazol', 'metformin'],
      barBaslik: 'İlk ~11 haftada ortalama ağırlık artışı (kg)',
      barMaks: 10,
      barBirim: ' kg',
      kollar: [
        ['Olanzapin (+%15,2 ağırlık · %84\'ünde ≥%7 kilo artışı!)', 8.5, false],
        ['Ketiapin (+%10,4 ağırlık · trigliserid/kolesterol ↑)', 6.1, false],
        ['Risperidon (+%10,4 ağırlık · trigliserid ↑)', 5.3, false],
        ['Aripiprazol (+%8,1 ağırlık · lipid değişimi anlamlı değil)', 4.4, true],
        ['İlaçsız psikiyatrik karşılaştırma grubu', 0.2, false]
      ],
      bulgu: 'Daha önce antipsikotik maruziyeti olmayan gençlerin metabolik duyarlılığının erişkin çalışmalarında görünenden katbekat yüksek olduğu ortaya kondu: 11 haftada ≥%7 kilo artışı olanzapinde %84, risperidonda %64, aripiprazolde %58, ketiapinde %56 oldu!',
      klinikIlke: 'Erişkinde "kilo açısından hafif" sanılan aripiprazol ve ketiapin bile **antipsikotik-naif çocukta 3 ayda 4,4–6,1 kg** aldırır! Başlangıçta ve 1.–3. aylarda tartı/BKİ persentili, bel çevresi, açlık glukoz ve lipid profili zorunludur.',
      guvenlikNotu: '≥%7 kilo artışı geliştiğinde yaşam tarzı danışmanlığı, daha düşük metabolik yüklü ajana geçiş (ör. lurasidon/aripiprazol/ziprasidon) veya kanıta dayalı metformin (Klein 2006 / Anagnostou 2016 IMPACT) değerlendirilir.',
      uzunDonem: 'Önceki pediatrik RKÇ\'lerde hastaların çoğu daha önce antipsikotik alıp zaten kilo almış ("tavan etkisi") olduğundan gerçek ilk-kullanım kilo sıçraması SATIETY\'ye dek hafife alınmıştı.',
      metodoloji: 'Randomize olmamasına karşın "tamamen antipsikotik-naif" örneklem seçimi ve ilaç reddeden kontrol kolu sayesinde gerçek bazal metabolik etkiyi en temiz yakalayan çalışmadır.'
    },
    {
      id: 'team',
      kisaAd: 'TEAM',
      yil: 2012,
      alan: 'psikoz_bp',
      tur: 'rkc',
      turEtiket: 'Çok Merkezli RKÇ (NIMH)',
      etkiOzeti: 'Risperidon %69 > Lityum %36 / VPA %24',
      tamAd: 'Treatment of Early Age Mania',
      altBaslik: 'Çocuk ve erken ergen Bipolar I manik/karma dönemde risperidon, lityum ve valproatın doğrudan karşılaştırması',
      kaynak: 'Geller B et al. · Arch Gen Psychiatry 2012; 69(5):515–528',
      pmid: '22213771',
      doi: '10.1001/archgenpsychiatry.2011.1508',
      url: 'https://pubmed.ncbi.nlm.nih.gov/22213771/',
      orneklem: 'N = 279 · 6–15 yaş (DSM-IV Bipolar I manik/karma dönem) · 8 hafta RKÇ',
      tasarim: 'Çok merkezli paralel 3 kollu RKÇ (NIMH)',
      ilaclar: ['risperidon', 'lityum', 'valproat'],
      barBaslik: '8. hafta CGI-BP-İyileşme (Mani) akut yanıt oranı (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Risperidon (ort. 2,57 mg/gün; tavan 4–6 mg)', 68.5, true],
        ['Lityum (ort. serum 1,09 mEq/L; hedef 1,1–1,3)', 35.6, false],
        ['Divalproeks sodyum (ort. serum 113,6 µg/mL)', 24.0, false]
      ],
      bulgu: 'Birincil sonlanım olan CGI-BP-I-Mania akut manik/karma belirti yanıtında risperidon (%68,5), hem lityumdan (%35,6; p < 0,001) hem divalproeks sodyumdan (%24,0; p < 0,001) büyük farkla üstün bulundu; lityum ile divalproeks arasında anlamlı fark saptanmadı.',
      klinikIlke: 'Pediatrik akut manide ikinci kuşak antipsikotikler klasik duygudurum dengeleyicilerden daha hızlı ve yüksek yanıt sağlar; ancak metabolik/prolaktin bedeli yüksek olduğundan stabilizasyon sonrası uzun dönem lityum stratejisi ayrıca tartılmalıdır.',
      guvenlikNotu: 'Risperidonda 8 haftada kilo artışı (+3,3 kg vs lityum +1,4 kg) ve prolaktin yükselmesi belirgindi; lityumda TSH yükselmesi ve bırakma oranı daha fazlaydı.',
      uzunDonem: 'Yanıtsız olgularda diğer gruba geçiş/ekleme aşamasında (Walkup 2015) lityum/valproat yanıtsızlarının risperidona güçlü yanıt verdiği görüldü.',
      metodoloji: 'Örneklemde yüksek DEHB komorbiditesi ve çok hızlı döngülü/kronik karma fenotip oranı ("Geller fenotipi") bulunduğundan, sonuçların klasik epizodik ergen Bipolar I\'e genellenmesi literatürde tartışılmıştır.'
    },
    {
      id: 'colt-lityum',
      kisaAd: 'CoLT Pediatrik Lityum',
      yil: 2015,
      alan: 'psikoz_bp',
      tur: 'rkc',
      turEtiket: 'Plasebo Kontrollü RKÇ (FDA ≥7y)',
      etkiOzeti: 'Yanıt %47 vs %21 · Kilo = Plasebo',
      tamAd: 'Collaborative Lithium Trials (CoLT) — Acute Pediatric Mania RCT',
      altBaslik: 'Onlarca yıllık tarihsel kullanımdan sonra çocuklarda (7–17 yaş) lityumun plaseboya üstünlüğünü kanıtlayan modern RKÇ',
      kaynak: 'Findling RL et al. · Pediatrics 2015; 136(5):885–894',
      pmid: '26459650',
      doi: '10.1542/peds.2015-0743',
      url: 'https://pubmed.ncbi.nlm.nih.gov/26459650/',
      orneklem: 'N = 81 (53 lityum, 28 plasebo) · 7–17 yaş (Bipolar I manik/karma) · 8 hafta RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü RKÇ (NIH/NICHD CoLT Ağı)',
      ilaclar: ['lityum'],
      barBaslik: '8. hafta CGI-I belirgin düzelme oranı (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Lityum (kiloya göre başlangıç: 600–900 mg → düzeye göre)', 47, true],
        ['Plasebo', 21, false]
      ],
      bulgu: 'Lityum 8. haftada YMRS puan düşüşünde (d = 0,53) ve CGI-I genel düzelmede (%47 vs %21) plaseboya anlamlı üstünlük sağladı ve FDA pediatrik onay yaşının ≥7 yaşa indirilmesinin temel dayanağı oldu.',
      klinikIlke: 'Klasik epizodik Bipolar I bozukluğu olan çocuk ve ergenlerde **lityum** kanıta dayalı, antipsikotiklerin aksine **belirgin kilo artışı yapmayan** ve uzun dönemde anti-suisidal özelliği bilinen temel ajandır.',
      guvenlikNotu: 'Lityum kolunda ağırlık değişimi plasebodan farksızdı! Buna karşın kusma/bulantı, tremor ve ortalama TSH artışı (%25\'inde TSH yükselmesi) nedeniyle böbrek ve tiroid izlemi zorunludur.',
      uzunDonem: 'CoLT sürdürüm ve kesme fazlarında (Findling 2019) stabilize olan hastalarda lityuma devamın duygudurum nükslerini geciktirdiği doğrulandı.',
      metodoloji: 'Önce farmakokinetik faz (20–30 kg vs >30 kg başlangıç şeması) çalışılıp ardından çift kör plasebo kontrollü etkinlik fazına geçilen örnek bir pediatrik ilaç geliştirme programıdır.'
    },
    {
      id: 'anagnostou-metformin-impact',
      kisaAd: 'Metformin İKA Kilo Artışı',
      yil: 2016,
      alan: 'psikoz_bp',
      tur: 'rkc',
      turEtiket: 'Çift Kör RKÇ\'ler (OSB & Pediatrik İKA)',
      etkiOzeti: 'VKİ z-skoru -0,10 · Ağırlık -2,73 kg',
      tamAd: 'Metformin for Atypical Antipsychotic-Induced Weight Gain in Youth (Anagnostou 2016 & Klein 2006)',
      altBaslik: 'Çocuk ve ergenlerde ikinci kuşak antipsikotik kaynaklı hızlı kilo artışını frenleyen çift kör metformin RKÇ\'leri',
      kaynak: 'Anagnostou E et al. · JAMA Psychiatry 2016; 73(9):928–937 (öncül RKÇ: Klein DJ et al., Am J Psychiatry 2006; 163(12):2072–2079, PMID 17151157)',
      pmid: '27556593',
      doi: '10.1001/jamapsychiatry.2016.1232',
      url: 'https://pubmed.ncbi.nlm.nih.gov/27556593/',
      orneklem: 'Anagnostou: N = 61 (60 tedavi, 6–17 yaş OSB) · Klein: N = 39 (10–17 yaş, >%10 kilo artışı) · 16 hafta çift kör RKÇ',
      tasarim: 'Çok merkezli (4 merkez) ve tek merkezli çift kör plasebo kontrollü 16 haftalık RKÇ\'ler',
      ilaclar: ['metformin', 'risperidon', 'aripiprazol', 'olanzapin', 'ketiapin'],
      barBaslik: '16. hafta metformin – plasebo vücut bileşimi farkı ve Gİ yan etkili gün oranı',
      barMaks: 30,
      barBirim: '',
      kollar: [
        ['Anagnostou 2016 — Plaseboya göre ham ağırlık azalması (kg)', 2.73, true],
        ['Anagnostou 2016 — Plaseboya göre VKİ z-skoru azalması (×10)', 1.0, true],
        ['Metformin — Gİ yan etkili tedavi günü oranı (%)', 25.1, false],
        ['Plasebo — Gİ yan etkili tedavi günü oranı (%)', 6.8, false]
      ],
      bulgu: 'Anagnostou ve ark. (2016; 6–9 yaşta 2×500 mg, 10–17 yaşta 2×850 mg) 16 haftada plaseboya kıyasla VKİ z-skorunda -0,10 (p = 0,003), ham VKİ\'de -0,95 kg/m² ve ağırlıkta -2,73 kg anlamlı düşüş saptadı (lipit/glukoz değişkenlerinde 16 haftada ek ayrışma görülmedi). Klein ve ark. (2006; 2×850 mg) ise olanzapin/risperidon/ketiapin altında >%10 kilo alan gençlerde plasebo kolu +0,31 kg/hafta almaya devam ederken metforminin kiloyu sabitlediğini ve HOMA-IR insülin direncini düşürdüğünü gösterdi.',
      klinikIlke: 'SATIETY çalışmasının gösterdiği pediatrik İKA kilo sıçramasında yaşam tarzı düzenlemesi ve düşük metabolik riskli ajana geçiş mümkün/yeterli olmadığında **metformin (akşam yemeğiyle düşük doz başlanıp 2×500–850 mg\'a çıkılarak)** kanıta dayalı birinci sıra farmakolojik ek müdahaledir.',
      guvenlikNotu: 'Gastrointestinal yakınmalar (bulantı, yumuşak dışkı, karın ağrısı) yemeklerle birlikte yavaş titrasyonla azalır; başlangıçta böbrek/karaciğer fonksiyonu kontrol edilmeli, uzun dönem kullanımda yıllık B12 vitamini izlenmelidir (Anagnostou\'da 5 olgu ajitasyon/sedasyonla bırakmıştır).',
      uzunDonem: '16 haftalık açık uzatma izleminde (Handen et al. 2017) metformine devam edenlerde VKİ z-skoru kazanımının korunduğu gösterildi.',
      metodoloji: 'Büyümekte olan çocukta boy uzaması sürerken kilonun sabit kalması bile yaşa/cinsiyete göre düzeltilmiş **VKİ z-skorunu** anlamlı düşürür; bu nedenle pediatrik metabolik çalışmalarda birincil ölçüt ham kilo değil VKİ z-skorudur.'
    },
    {
      id: 'goldman-lurasidon-sizofreni',
      kisaAd: 'Lurasidon Ergen Şizofreni',
      yil: 2017,
      alan: 'psikoz_bp',
      tur: 'rkc',
      turEtiket: 'Faz III Sabit Doz RKÇ (FDA ≥13y)',
      etkiOzeti: '40 mg ≈ 80 mg (d = 0,51) · Metabolik nötr',
      tamAd: 'Efficacy and Safety of Lurasidone in Adolescents with Schizophrenia',
      altBaslik: 'Ergen şizofrenisinde (13–17 yaş) 40 mg ve 80 mg sabit dozların eşit antipsikotik etkinliği ve düşük kardiyometabolik/prolaktin yükü',
      kaynak: 'Goldman R et al. · J Child Adolesc Psychopharmacol 2017; 27(6):516–525',
      pmid: '28475373',
      doi: '10.1089/cap.2016.0189',
      url: 'https://pubmed.ncbi.nlm.nih.gov/28475373/',
      orneklem: 'N = 326 (40 mg: 108, 80 mg: 106, plasebo: 112) · 13–17 yaş (Şizofreni akut alevlenme) · 6 hafta sabit doz RKÇ',
      tasarim: 'Uluslararası çok merkezli çift kör plasebo kontrollü 3 kollu Faz III RKÇ',
      ilaclar: ['lurasidon'],
      barBaslik: '6. hafta PANSS yanıt oranı (≥%20 azalma, %)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Lurasidon 80 mg/gün (PANSS LS değişim -18,3; d = 0,48)', 65.1, true],
        ['Lurasidon 40 mg/gün (PANSS LS değişim -18,6; d = 0,51)', 63.9, true],
        ['Plasebo (PANSS LS değişim -10,5)', 42.0, false]
      ],
      bulgu: 'Hem 40 mg/gün (-18,6; p < 0,001; d = 0,51; yanıt %63,9) hem 80 mg/gün (-18,3; p < 0,001; d = 0,48; yanıt %65,1) lurasidon kolları PANSS toplam ve CGI-S puanlarında plaseboya (-10,5; yanıt %42,0) belirgin üstünlük sağladı; **80 mg/gün dozu 40 mg/gün dozuna ek antipsikotik üstünlük getirmedi**.',
      klinikIlke: 'TEOSS ve SATIETY çalışmalarının ortaya koyduğu ağır pediatrik kilo/lipid/prolaktin yükü karşısında lurasidon, ≥13 yaş ergen şizofrenisinde **40 mg/gün başlangıç ve hedef dozuyla (≥350 kcal yemekle)** metabolik açıdan en koruyucu FDA onaylı seçeneklerden biridir.',
      guvenlikNotu: 'Ağırlık, lipidler, glukoz ve prolaktin üzerinde klinik anlamlı yük oluşturmadı; en sık yan etkiler bulantı (%12,7–14,4 vs %2,7), somnolans (%9,1–11,5) ve akatizi (~%9 vs %1,8) oldu.',
      uzunDonem: '2 yıllık açık etiketli uzatma çalışmasında (Correll et al. 2020) beklenen büyüme eğrisinin ötesinde anlamlı kilo veya metabolik sapma gelişmediği doğrulandı.',
      metodoloji: 'Sabit doz 40 mg ve 80 mg kollarının neredeyse özdeş PANSS düşüşü (-18,6 vs -18,3) göstermesi, ergenlerde gereksiz 80 mg tırmanışından kaçınarak bulantı ve somnolansı azaltma olanağı tanır.'
    },
    {
      id: 'delbello-lurasidon',
      kisaAd: 'Lurasidon Bipolar Depresyon',
      yil: 2017,
      alan: 'psikoz_bp',
      tur: 'rkc',
      turEtiket: 'Faz III RKÇ (FDA ≥10y)',
      etkiOzeti: 'd = 0,45 · Metabolik nötr profil',
      tamAd: 'Lurasidone Monotherapy in Youth with Bipolar I Depression',
      altBaslik: 'Ketiapinin başarısız olduğu pediatrik Bipolar I depresyonunda monoterapi FDA onayını ve metabolik güvenliği getiren çalışma',
      kaynak: 'DelBello MP et al. · J Am Acad Child Adolesc Psychiatry 2017; 56(12):1015–1025',
      pmid: '29173735',
      doi: '10.1016/j.jaac.2017.10.006',
      url: 'https://pubmed.ncbi.nlm.nih.gov/29173735/',
      orneklem: 'N = 347 · 10–17 yaş (Bipolar I depresif dönem) · 6 hafta çift kör RKÇ',
      tasarim: 'Uluslararası çok merkezli çift kör plasebo kontrollü RKÇ',
      ilaclar: ['lurasidon', 'ketiapin', 'olanzapin', 'fluoksetin'],
      barBaslik: '6. hafta CDRS-R yanıt oranı (≥%50 azalma, %)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Lurasidon 20–80 mg/gün (akşam yemekle)', 60, true],
        ['Plasebo', 37, false]
      ],
      bulgu: 'Lurasidon (20–80 mg/gün) 2. haftadan itibaren CDRS-R toplam puanında plaseboya belirgin üstünlük sağladı (-21,0 vs -15,3; p < 0,0001; d = 0,45; yanıt %59,5 vs %36,5; NNT ≈ 4,3). Manik kayma oranı plaseboyla aynı (%1,7 vs %2,3) kaldı.',
      klinikIlke: 'Pediatrik Bipolar I depresyonunda erişkinden farklı olarak **ketiapin iki RKÇ\'de plasebodan ayrışamamış**, olanzapin/fluoksetin kombinasyonu (OFC) ise ağır kilo/lipid yükü yapmıştır; bu nedenle ≥10 yaş bipolar depresyonda **lurasidon** metabolik açıdan en elverişli kanıtlı monoterapidir.',
      guvenlikNotu: 'Ağırlık, kolesterol, trigliserid, glukoz ve prolaktin değişimi plaseboya çok yakındı; en sık yan etkiler bulantı ve somnolans olup emilim için mutlaka **en az 350 kcal yemekle** alınmalıdır.',
      uzunDonem: '2 yıllık açık uzatma çalışmasında (DelBello 2021) düşük metabolik etki ve depresif remisyonun korunduğu gösterildi.',
      metodoloji: 'Yüksek dozların düşük dozlara (20–40 mg) kıyasla ek antidepresan üstünlüğü sınırlı iken akatizi/bulantıyı artırabildiği alt analizlerde gösterilmiştir.'
    },

    /* ═══════════════════════ 6. TİK BOZUKLUKLARI & AGRESYON (5 ÇALIŞMA) ═══════════════════════ */
    {
      id: 'scahill-guanfasin-tik',
      kisaAd: 'Guanfasin Tik+DEHB',
      yil: 2001,
      alan: 'tik_agresyon',
      tur: 'rkc',
      turEtiket: 'Çift Kör RKÇ (Yale)',
      etkiOzeti: 'DEHB -%37 · Tik -%31',
      tamAd: 'Guanfacine in Children with Tic Disorders and ADHD (Scahill et al.)',
      altBaslik: 'Tik bozukluğu ve DEHB eş tanısında alfa-2 agonist ile hem dikkat hem tik şiddetinde eşzamanlı düzelme',
      kaynak: 'Scahill L et al. · Am J Psychiatry 2001; 158(7):1067–1074',
      pmid: '11431228',
      doi: '10.1176/appi.ajp.158.7.1067',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11431228/',
      orneklem: 'N = 34 · 7–14 yaş (DEHB + Tik bozukluğu) · 8 hafta çift kör RKÇ',
      tasarim: 'Çift kör plasebo kontrollü RKÇ (Yale Child Study Center)',
      ilaclar: ['guanfasin', 'klonidin'],
      barBaslik: 'Öğretmen DEHB ölçeği ve YGTSS tik şiddetinde ortalama iyileşme (%)',
      barMaks: 60,
      barBirim: '%',
      kollar: [
        ['Guanfasin — Öğretmen ADHD-RS düzelmesi', 37, true],
        ['Guanfasin — YGTSS tik şiddeti azalması', 31, true],
        ['Plasebo — Öğretmen ADHD-RS değişimi', 8, false],
        ['Plasebo — Tik şiddeti değişimi', 0, false]
      ],
      bulgu: 'Guanfasin alan çocukların %53\'ü CGI-I\'da çok/oldukça düzeldi (plasebo %0); öğretmen DEHB puanları %37 ve objektif tik şiddeti %31 geriledi.',
      klinikIlke: 'Tik + DEHB birlikteliğinde alfa-2 agonistler (guanfasin, klonidin) her iki belirtiyi aynı anda azaltır. Ayrıca **TACT çalışması (Tourette\'s Syndrome Study Group 2002, Neurology)** metilfenidatın grup düzeyinde tikleri kötüleştirmediğini ve klonidin + metilfenidat kombinasyonunun en güçlü yanıtı verdiğini göstermiştir.',
      guvenlikNotu: 'Geçici sedasyon dışında ciddi kardiyovasküler olay görülmedi; KB, nabız ve ani kesmeme eğitimi esastır.',
      uzunDonem: 'Davranışsal tarafta **CBIT çalışması (Piacentini et al. 2010, JAMA; N = 126)** kapsamlı davranışsal tik terapisinin %52,5 yanıt (d = 0,68) sağladığını göstererek hafif-orta tiklerde ilaç öncesi birinci basamağa yerleşmiştir.',
      metodoloji: 'Hem öğretmen ölçeği hem klinisyen YGTSS hem de bilgisayarlı CPT dikkat testiyle üçlü doğrulama yapılmıştır.'
    },
    {
      id: 'tact-klonidin-mph',
      kisaAd: 'TACT (Klonidin + MPH)',
      yil: 2002,
      alan: 'tik_agresyon',
      tur: 'rkc',
      turEtiket: '2×2 Faktöriyel RKÇ (Neurology)',
      etkiOzeti: 'En güçlü: Klonidin+MPH · MPH tik artırmadı',
      tamAd: 'Treatment of ADHD in Children with Tics (Tourette\'s Syndrome Study Group)',
      altBaslik: '"Tik bozukluğu varsa metilfenidat kontrendikedir" tabusunu yıkan ve klonidin + metilfenidat sinerjisini kanıtlayan 2×2 RKÇ',
      kaynak: 'Tourette\'s Syndrome Study Group · Neurology 2002; 58(4):527–536',
      pmid: '11865128',
      doi: '10.1212/wnl.58.4.527',
      url: 'https://pubmed.ncbi.nlm.nih.gov/11865128/',
      orneklem: 'N = 136 (MPH: 37, Klonidin: 34, Klonidin + MPH: 33, Plasebo: 32) · 7–14 yaş (DEHB + Kronik Tik/Tourette) · 16 hafta RKÇ',
      tasarim: 'Çok merkezli çift kör plasebo kontrollü 2×2 faktöriyel RKÇ',
      ilaclar: ['klonidin', 'metilfenidat'],
      barBaslik: 'Yan etki olarak "tik kötüleşmesi" bildiren katılımcı oranı (düşük/farksız = güvenli, %) ve sedasyon (%)',
      barMaks: 50,
      barBirim: '%',
      kollar: [
        ['Metilfenidat kolunda tik kötüleşmesi bildirimi (plasebodan farksız!)', 20, true],
        ['Plasebo kolunda tik kötüleşmesi bildirimi', 22, false],
        ['Yalnız Klonidin kolunda tik kötüleşmesi bildirimi', 26, false],
        ['Klonidin içeren kollarda orta-ağır sedasyon yan etkisi', 28, false]
      ],
      bulgu: 'Öğretmen Conners DEHB birincil sonlanımında hem yalnız klonidin (p < 0,002; hiperaktivite/dürtüsellikte belirgin) hem yalnız metilfenidat (p < 0,003; dikkatsizlikte belirgin) plaseboya üstün bulundu; **en büyük düzelme Klonidin + Metilfenidat kombinasyonunda** elde edildi (p < 0,0001). Tik kötüleşmesi yan etkisi metilfenidatta (%20), klonidin (%26) ve plasebodan (%22) yüksek çıkmadı; aksine ölçülen ortalama tik şiddeti üç aktif kolda da plaseboya göre azaldı (Klonidin + MPH > Klonidin > MPH).',
      klinikIlke: 'Tik bozukluğu eşlik eden DEHB\'de **metilfenidat mutlak kontrendike değildir**; dikkat eksikliği baskın çocukta düşük dozla güvenle başlanabilir, hem tik hem dürtüsellik/uyku sorunu baskınsa alfa-2 agonist (klonidin/guanfasin) tek başına veya metilfenidatla kombine seçilir.',
      guvenlikNotu: 'Klonidin kolunda orta-ağır sedasyon sıktı (%28); klonidin + metilfenidat kombinasyonunda tarihsel vaka bildirimlerinden korkulanın aksine klinik kardiyak toksisite veya ciddi EKG bozukluğu saptanmadı (yine de bazal kardiyak öykü, KB/nabız izlemi ve ani kesmeme kuralı uygulanır).',
      uzunDonem: 'Bloch ve ark. (JAACAP 2009) meta-analizi de metilfenidatın grup düzeyinde tikleri kötüleştirmediğini ve alfa-2 agonist + stimülan kombinasyonunun her iki boyutta en güçlü etkiyi sunduğunu doğrulamıştır.',
      metodoloji: 'Tiklerin doğal dalgalı (waxing-and-waning) seyri nedeniyle plasebo kolunda bile %22 "tik artışı" bildirilmesi, kontrolsüz vaka serilerinin neden yıllarca yanlışlıkla metilfenidatı suçladığını açıklayan parlak bir metodoloji dersidir.'
    },
    {
      id: 'piacentini-cbit-tourette',
      kisaAd: 'CBIT Tourette RKÇ',
      yil: 2010,
      alan: 'tik_agresyon',
      tur: 'rkc',
      turEtiket: 'Gözlemci Kör RKÇ (JAMA)',
      etkiOzeti: 'Yanıt %52,5 vs %18,5 (NNT = 3, d = 0,68)',
      tamAd: 'Comprehensive Behavioral Intervention for Tics (CBIT) Pediatric Trial',
      altBaslik: 'Pediatrik Tourette ve kronik tik bozukluğunda ilaç öncesi birinci basamağı değiştiren kapsamlı davranışsal tik müdahalesi',
      kaynak: 'Piacentini J et al. · JAMA 2010; 303(19):1929–1937',
      pmid: '20483969',
      doi: '10.1001/jama.2010.607',
      url: 'https://pubmed.ncbi.nlm.nih.gov/20483969/',
      orneklem: 'N = 126 (61 CBIT, 65 destekleyici terapi + psikoeğitim) · 9–17 yaş (Tourette / Kronik Tik) · 10 hafta (8 seans) RKÇ + 6 ay izlem',
      tasarim: 'Çok merkezli randomize gözlemci kör aktif kontrollü klinik çalışma (NIMH)',
      ilaclar: [],
      barBaslik: '10. hafta CGI-I klinik yanıt oranı ve 6. ay yanıt kalıcılığı (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['CBIT (Alışkanlığı Tersine Çevirme + İşlevsel Müdahale) CGI-I yanıtı', 52.5, true],
        ['Destekleyici Terapi + Psikoeğitim (aktif kontrol) CGI-I yanıtı', 18.5, false],
        ['CBIT yanıtlılarında 6. ayda klinik kazanımın korunma oranı', 87.0, true]
      ],
      bulgu: '10 haftada 8 seans CBIT, YGTSS Toplam Tik Puanını 24,7\'den 17,1\'e düşürerek aktif kontrol koluna (24,6 → 21,1; fark 4,1 puan; p < 0,001; d = 0,68) ve CGI-I çok/oldukça düzelme oranında (%52,5 vs %18,5; p < 0,001; NNT = 3) belirgin üstünlük sağladı.',
      klinikIlke: 'AAN ve ESSTS uluslararası kılavuzlarında **CBIT (öncül dürtü farkındalığı + yarışan tepki eğitimi + işlevsel çevre düzenlemesi)**, sedasyon, kilo, EPS veya QTc riski taşımadan antipsikotiklere yakın etki büyüklüğü (d = 0,68) sunduğu için erişilebildiğinde **tüm orta-ağır tik bozukluklarında ilaç öncesi birinci basamak** tedavidir.',
      guvenlikNotu: 'Ailelerin sık sorduğu "tiki bastırmak tiki azdırır veya başka tike dönüştürür mü?" korkusu yanlışlandı: tik kötüleşmesi yalnızca %4 (5/126) bildirildi ve bırakma oranı çok düşüktü (%9,5).',
      uzunDonem: 'Akut fazda yanıt veren çocukların %87\'si 6 ay sonraki değerlendirmede ilaç eklenmeden iyilik halini korudu.',
      metodoloji: 'Katılımcıların %36,5\'i sabit doz tik ilacı kullanırken çalışmaya alınmıştır; CBIT hem ilaçsız hastalarda hem kısmi yanıtlı ilaç tedavisi üzerine ek müdahale olarak etkili bulunmuştur.'
    },
    {
      id: 'tosca',
      kisaAd: 'TOSCA',
      yil: 2014,
      alan: 'tik_agresyon',
      tur: 'rkc',
      turEtiket: 'Aşamalı RKÇ (NIMH)',
      etkiOzeti: 'Önce MPH+Ebeveyn · Ek Risp d = 0,43',
      tamAd: 'Treatment of Severe Childhood Aggression',
      altBaslik: 'DEHB + yıkıcı davranım bozukluğu ve şiddetli fiziksel agresyonda basamaklı tedavi: önce stimülan + ebeveyn eğitimi, gerekirse risperidon',
      kaynak: 'Aman MG et al. · J Am Acad Child Adolesc Psychiatry 2014; 53(1):47–60',
      pmid: '24342385',
      doi: '10.1016/j.jaac.2013.09.022',
      url: 'https://pubmed.ncbi.nlm.nih.gov/24342385/',
      orneklem: 'N = 168 · 6–12 yaş (DEHB + KOKGB/DB + şiddetli fiziksel agresyon) · 9 hafta aşamalı RKÇ',
      tasarim: 'Çok merkezli iki aşamalı çift kör plasebo kontrollü RKÇ (NIMH)',
      ilaclar: ['metilfenidat', 'risperidon'],
      barBaslik: '9. hafta CGI-I çok/oldukça düzelme oranı (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Temel tedavi (OROS-MPH + Ebeveyn Eğitimi) + Risperidon', 79, true],
        ['Temel tedavi (OROS-MPH + Ebeveyn Eğitimi) + Plasebo', 70, true],
        ['Yalnız ilk 3 haftada temel tedaviyle ek ilaca hiç gerek kalmayanlar', 14, false]
      ],
      bulgu: 'İlk 3 haftada OROS metilfenidat titrasyonu + ebeveyn eğitimi başlatıldı; hâlâ agresyonu sürenlere risperidon (ort. ~1,7 mg/gün) veya plasebo eklendi. Risperidon eklenmesi NCBRF yıkıcı davranış ölçeğinde d = 0,43 orta düzey ek üstünlük sağladı; ancak yalnız OROS-MPH + ebeveyn eğitimi + plasebo kolu da %70 CGI-I yanıtına ulaştı!',
      klinikIlke: 'Şiddetli agresyonla başvuran DEHB\'li çocukta **ilk vizitte iki ilaç (stimülan + antipsikotik) birden başlanmaz!** Önce stimülan optimizasyonu + ebeveyn eğitimi uygulanır; ikinci ilaç yalnızca dirençli fiziksel agresyonda sınırlı süreyle eklenir.',
      guvenlikNotu: 'Risperidon eklenen kolda prolaktin yüksekliği (%46) ve kilo artışı daha sıktı.',
      uzunDonem: '52 haftalık TOSCA izleminde (Findling 2017) iki grup arasındaki başlangıçtaki d = 0,43 farkın 1 yıl sonunda büyük ölçüde azaldığı; bu nedenle güçlendirme antipsikotiğinin süresiz devam ettirilmeyip periyodik azaltılmasının değerlendirilmesi gerektiği gösterildi.',
      metodoloji: 'Polifarmasiyi teşvik etmek için değil, tam tersine "önce tekli tedaviyi ve ebeveyn eğitimini optimize etmenin" gücünü test etmek için tasarlanmış örnek bir basamaklı (stepped-care) çalışmadır.'
    },
    {
      id: 'sallee-aripiprazol-tourette',
      kisaAd: 'Aripiprazol Tourette Faz III',
      yil: 2017,
      alan: 'tik_agresyon',
      tur: 'rkc',
      turEtiket: 'Faz III RKÇ (FDA Onayı)',
      etkiOzeti: 'CGI-TS yanıt %69–74 vs %38',
      tamAd: 'Multicenter Phase III Trial of Aripiprazole in Pediatric Tourette\'s Disorder',
      altBaslik: 'Çocuk ve ergen Tourette bozukluğunda kiloya göre düşük ve yüksek doz oral aripiprazolün etkinliği ve EPS/kardiyak güvenliği',
      kaynak: 'Sallee F et al. · J Child Adolesc Psychopharmacol 2017; 27(9):771–781 (Asya RKÇ: Yoo HK et al. 2013)',
      pmid: '28686474',
      doi: '10.1089/cap.2016.0026',
      url: 'https://pubmed.ncbi.nlm.nih.gov/28686474/',
      orneklem: 'N = 133 · 7–17 yaş (Tourette Bozukluğu, YGTSS-TTS ≥ 20) · 8 hafta çift kör RKÇ',
      tasarim: 'Uluslararası çok merkezli çift kör plasebo kontrollü 3 kollu Faz III RKÇ',
      ilaclar: ['aripiprazol', 'haloperidol', 'pimozid', 'risperidon'],
      barBaslik: '8. hafta Tourette CGI-İyileşme yanıt oranı (%)',
      barMaks: 100,
      barBirim: '%',
      kollar: [
        ['Aripiprazol yüksek doz (<50 kg: 10 mg · ≥50 kg: 20 mg)', 74, true],
        ['Aripiprazol düşük doz (<50 kg: 5 mg · ≥50 kg: 10 mg)', 69, true],
        ['Plasebo', 38, false]
      ],
      bulgu: 'Kiloya göre ayarlanmış hem düşük doz (5/10 mg) hem yüksek doz (10/20 mg) aripiprazol kolları YGTSS Toplam Tik Puanı düşüşünde (-13,4 ve -16,9 vs plasebo -7,1) ve CGI-TS yanıtında (%69 ve %74 vs %38) plaseboya anlamlı üstünlük sağladı.',
      klinikIlke: 'CBIT davranışsal tedavisi ve alfa-2 agonistlerin (guanfasin/klonidin) yetersiz kaldığı orta-ağır Tourette bozukluğunda aripiprazol, klasik nöroleptiklere (haloperidol, pimozid — QTc ve ağır EPS riski) kıyasla çok daha elverişli tolerabiliteyle FDA onaylı birinci sıra antipsikotik seçenektir; çoğu hastada **düşük kilo bandı hedefi (<50 kg: 5 mg, ≥50 kg: 10 mg)** yeterlidir.',
      guvenlikNotu: 'Sedasyon, yorgunluk, iştah artışı ve hafif akatizi görüldü; QTc uzaması saptanmadı ve prolaktin düzeyi düştü.',
      uzunDonem: 'Kilo bandına (<50 kg vs ≥50 kg) göre dozlama şeması doğrudan bu çalışmadan KÜB ve FDA etiketine geçmiştir.',
      metodoloji: 'Pediatrik ağırlık eşiği (<50 kg / ≥50 kg) kullanan sabit hedef doz tasarımı klinik reçetelemeye bire bir rehberlik etmektedir.'
    }
  ];

  /* ═════════════════════════════════════════════════════════════════════════
     KLİNİK KARAR SORULARI REHBERİ ("Hangi Soruya Hangi Çalışma Yanıt Verir?")
     ═════════════════════════════════════════════════════════════════════════ */
  window.KLINIK_SORU_REHBERI = [
    {
      soru: '1. İlk SSRI tedavisine (8–12 hafta yeterli doz) yanıt vermeyen ergen depresyonunda SNRI\'a (venlafaksin) mı geçelim, ikinci bir SSRI\'a mı?',
      yanit: 'Önce **ikinci bir SSRI\'a (fluoksetin, sertralin veya essitalopram) geçiş + BDT eklenmesi** seçilir. TORDIA çalışmasında venlafaksin ikinci SSRI\'dan daha etkili çıkmamış (%48 vs %47), buna karşın kardiyovasküler/cilt yan etkilerini artırmış ve Cipriani 2016 Lancet meta-analizinde suisidalite artışıyla ilişkilendirilmiştir.',
      calismalar: ['tordia', 'cipriani-mdd-nma'],
      ilaclar: ['fluoksetin', 'sertralin', 'essitalopram', 'venlafaksin']
    },
    {
      soru: '2. Otizmli bir çocukta aynılık ısrarı ve tekrarlayıcı/stereotipik hareketler için SSRI başlayalım mı?',
      yanit: '**Hayır.** STAART çalışmasında (King 2009) sitalopram OSB tekrarlayıcı davranışlarında plasebodan hiç ayrışmamış (%32,9 vs %34,2), buna karşın dürtüsellik, hiperaktivite ve uykusuzluk (davranışsal aktivasyon) yan etkisini iki katına çıkarmıştır. SSRI yalnızca eşlik eden gerçek OKB, anksiyete veya depresyon varsa düşük dozla düşünülür.',
      calismalar: ['staart-sitalopram'],
      ilaclar: ['sitalopram', 'fluoksetin']
    },
    {
      soru: '3. DEHB ve şiddetli fiziksel agresyonla gelen 8 yaşındaki çocukta ilk vizitte stimülan + risperidon ikili tedavisi mi başlayalım?',
      yanit: '**Hayır.** TOSCA çalışması (Aman 2014) önce **stimülan (OROS-MPH) optimizasyonu + yapılandırılmış ebeveyn eğitimi** başlandığında yüksek oranda düzelme sağlandığını; risperidonun yalnızca buna rağmen ağır agresyonu süren olgularda basamaklı ve süreli olarak eklenmesi gerektiğini göstermiştir.',
      calismalar: ['tosca', 'mta'],
      ilaclar: ['metilfenidat', 'risperidon']
    },
    {
      soru: '4. Kara kutu uyarısından endişe eden aileye pediatrik SSRI yarar/risk dengesini sayısal kanıtla nasıl açıklarım?',
      yanit: 'Bridge et al. (2007, JAMA; 27 RKÇ, N = 5.310) verisiyle: tamamlanmış intihar sayısı **sıfırdır**; ilaçla ilişkili suisidal düşünce/davranış mutlak farkı **+%0,7 (NNH ≈ 143)** iken klinik iyileşme için NNT anksiyetede **3**, OKB\'de **6**, depresyonda **10**\'dur. Ayrıca TADS çalışması BDT eklenmesinin koruyucu katkı sağladığını göstermiştir.',
      calismalar: ['fda-bridge-suisidalite', 'tads'],
      ilaclar: ['fluoksetin', 'sertralin', 'essitalopram']
    },
    {
      soru: '5. SSRI tedavisine kısmi yanıt veren pediatrik OKB\'de antipsikotik mi ekleyelim, yoksa ERP-BDT mi?',
      yanit: '**Önce tam protokol uzman ERP-BDT eklenir.** POTS II (Franklin 2011, JAMA) SSRI\'a kısmi yanıtlı OKB\'de tam ERP-BDT eklenmesinin **%68,6** yanıt sağladığını, ilaç vizitinde ayaküstü verilen kısa BDT önerilerinin ise (%34) etkisiz kaldığını kanıtlamıştır.',
      calismalar: ['pots'],
      ilaclar: ['sertralin', 'fluoksetin', 'fluvoksamin']
    },
    {
      soru: '6. Daha önce hiç antipsikotik kullanmamış (naif) bir gençte "aripiprazol veya ketiapin kilo aldırmaz" diyebilir miyiz?',
      yanit: '**Diyemeyiz.** SATIETY kohortu (Correll 2009, JAMA) yalnızca 11 haftada ortalama kilo artışının olanzapinde **+8,5 kg**, ketiapinde **+6,1 kg**, risperidonda **+5,3 kg** ve aripiprazolde **+4,4 kg** olduğunu göstermiştir (aripiprazol lipidler açısından daha avantajlıdır; lurasidon ise DelBello 2017 ve Goldman 2017 çalışmalarında plaseboya yakın kilo/metabolik profil göstermiştir).',
      calismalar: ['satiety', 'teoss', 'delbello-lurasidon', 'goldman-lurasidon-sizofreni'],
      ilaclar: ['olanzapin', 'ketiapin', 'risperidon', 'aripiprazol', 'lurasidon']
    },
    {
      soru: '7. Okul öncesi (4–5 yaş) ağır DEHB\'de metilfenidat yanıtı okul çağıyla aynı mıdır?',
      yanit: '**Değildir.** PATS çalışması (Greenhill 2006) birinci basamağın mutlaka **ebeveyn eğitimi** olduğunu; metilfenidat gerektiğinde etki büyüklüğünün okul çağından daha düşük, emosyonel labilite/iştahsızlık/uykusuzluk (%11 bırakma) ve büyüme yavaşlaması duyarlılığının ise daha yüksek olduğunu göstermiştir.',
      calismalar: ['pats', 'mta'],
      ilaclar: ['metilfenidat']
    },
    {
      soru: '8. Otizm + DEHB hiperaktivitesi olan çocukta metilfenidat ne oranda işe yarar ve tolere edilemezse kanıta dayalı alternatif nedir?',
      yanit: 'RUPP Otizm-MPH çalışmasında (2005) metilfenidat olumlu yanıt oranı **~%49** (tipik DEHB\'deki ~%75\'ten düşük), irritabilite/ağlama artışı nedeniyle bırakma oranı ise **%18** bulunmuştur. Metilfenidat tolere edilemezse **RUPP Guanfasin ER çalışması (Scahill 2015)** 1–4 mg/gün guanfasin ER ile **%50,0 vs plasebo %9,4** yanıt (d = 1,67) kanıtlamıştır.',
      calismalar: ['rupp-osb-mph', 'rupp-osb-guanfasin'],
      ilaclar: ['metilfenidat', 'guanfasin']
    },
    {
      soru: '9. Pediatrik Bipolar I akut manide ve bipolar depresyonda kanıt hiyerarşisi nasıldır?',
      yanit: '**Akut manide** TEAM (2012) risperidonun (%68,5) lityum (%35,6) ve valproattan (%24) hızlı yanıt verdiğini; CoLT (2015) ise lityumun plasebodan üstün (%47 vs %21) ve **kilo açısından nötr** olduğunu göstermiştir. **Bipolar depresyonda** ise ketiapin pediatrik RKÇ\'lerde başarısız olmuş, **lurasidon** (DelBello 2017, ≥10 yaş) düşük metabolik yükle monoterapi onayını almıştır.',
      calismalar: ['team', 'colt-lityum', 'delbello-lurasidon'],
      ilaclar: ['risperidon', 'lityum', 'valproat', 'lurasidon']
    },
    {
      soru: '10. Çocuk ve ergen depresyonunda neden paroksetin ve trisiklik antidepresanlardan kaçınıyoruz?',
      yanit: 'Study 329\'un ham verilerinin RIAT yeniden analizi (Le Noury 2015, BMJ) ve Cipriani 2016 Lancet ağ meta-analizi, hem paroksetinin hem imipraminin ergen depresyonunda **plasebodan hiç ayrışmadığını**, buna karşın suisidal/davranışsal ve kardiyovasküler zararları artırdığını kesinleştirmiştir.',
      calismalar: ['study-329-riat', 'cipriani-mdd-nma'],
      ilaclar: ['paroksetin', 'imipramin', 'fluoksetin']
    },
    {
      soru: '11. Çocukluk çağı anksiyete bozukluğu akut tedavide düzeldikten sonra tamamen biter mi ve YAB\'da SSRI/SNRI sırası nasıldır?',
      yanit: 'CAMS çalışmasında Sertralin + BDT 12 haftada **%80,7** yanıt sağlamıştır; ancak 6 yıllık **CAMELS** izleminde gençlerin yalnızca %22\'sinin kesintisiz remisyonda kaldığı, ~%78\'inin dalgalı veya süregen anksiyete dönemleri yaşadığı görülmüştür. YAB\'da hem **essitalopram** (Strawn 2023) hem **duloksetin** (Strawn 2015) ≥7 yaş FDA onaylıdır; tolerabilite nedeniyle SSRI birinci, SNRI ikinci basamaktır.',
      calismalar: ['cams', 'rupp-anksiyete', 'strawn-essitalopram-yab', 'strawn-duloksetin-yab'],
      ilaclar: ['sertralin', 'fluvoksamin', 'essitalopram', 'duloksetin']
    },
    {
      soru: '12. OSB irritabilitesinde veya Tourette bozukluğunda aripiprazol dozunu 15–20 mg\'a hızla çıkarmak ek yarar sağlar mı?',
      yanit: 'Marcus 2009 sabit doz OSB çalışmasında **5 mg/gün (%55,8 yanıt)** ile **15 mg/gün (%52,8 yanıt)** arasında ek etkinlik farkı görülmemiştir; Sallee 2017 Tourette çalışmasında da düşük kilo bandı dozu (<50 kg: 5 mg, ≥50 kg: 10 mg) güçlü etkinlik (%69) sağlamıştır. Benzer biçimde ergen şizofrenisinde lurasidon 40 mg ile 80 mg eşdeğer PANSS yanıtı (%63,9 vs %65,1; Goldman 2017) vermiştir.',
      calismalar: ['aripiprazol-osb-2009', 'sallee-aripiprazol-tourette', 'goldman-lurasidon-sizofreni'],
      ilaclar: ['aripiprazol', 'lurasidon']
    },
    {
      soru: '13. Kronik tik bozukluğu veya Tourette eşlik eden DEHB\'li çocukta metilfenidat tikleri kötüleştireceği için yasak mıdır?',
      yanit: '**Hayır.** 136 çocukluk **TACT 2×2 faktöriyel RKÇ\'si** (Tourette\'s Syndrome Study Group 2002, Neurology) metilfenidat kolunda tik kötüleşmesi bildirenlerin oranının (**%20**) klonidin (**%26**) ve plasebodan (**%22**) farklı olmadığını, en güçlü DEHB ve tik düzelmesinin ise **Klonidin + Metilfenidat** kombinasyonuyla sağlandığını kanıtlamıştır. Guanfasin de (Scahill 2001) tek başına her iki belirtiyi azaltır.',
      calismalar: ['tact-klonidin-mph', 'scahill-guanfasin-tik'],
      ilaclar: ['metilfenidat', 'klonidin', 'guanfasin']
    },
    {
      soru: '14. Orta-ağır Tourette bozukluğunda antipsikotik (aripiprazol/risperidon) başlamadan önce ilaç dışı kanıta dayalı bir birinci basamak var mıdır?',
      yanit: '**Evet — CBIT (Kapsamlı Davranışsal Tik Müdahalesi).** Piacentini ve ark. (2010, JAMA; N = 126) 10 haftada 8 seans CBIT\'in **%52,5 vs %18,5** klinik yanıt (**NNT = 3, d = 0,68**) sağladığını, yanıtın 6. ayda **%87** korunduğunu ve tiki bastırmanın "rebound tik artışı" yapmadığını kanıtlamıştır.',
      calismalar: ['piacentini-cbit-tourette', 'scahill-guanfasin-tik', 'sallee-aripiprazol-tourette'],
      ilaclar: ['guanfasin', 'aripiprazol']
    },
    {
      soru: '15. Çocuk ve ergende risperidon/aripiprazol/olanzapin kullanımına bağlı belirgin kilo artışında metformin eklemenin RKÇ kanıtı nedir?',
      yanit: 'İki çift kör 16 haftalık pediatrik RKÇ (**Klein 2006, Am J Psychiatry** ve **Anagnostou 2016, JAMA Psychiatry**) yemekle yavaş titre edilen metforminin (6–9 yaşta **2×500 mg**, 10–17 yaşta **2×850 mg**) plaseboya kıyasla VKİ z-skorunu **-0,10 puan** ve ağırlığı **-2,73 kg** düşürdüğünü, ayrıca HOMA-IR insülin direncini iyileştirdiğini göstermiştir.',
      calismalar: ['anagnostou-metformin-impact', 'satiety'],
      ilaclar: ['metformin', 'risperidon', 'aripiprazol', 'olanzapin']
    },
    {
      soru: '16. Akut tedavide düzelen çocuk ve ergen majör depresyonunda fluoksetin ne zaman kesilmelidir?',
      yanit: '**Erken kesilmemelidir; tam remisyon sonrası en az 6–12 ay sürdürülmelidir.** Emslie ve ark. (2008, Am J Psychiatry; N = 102) 12 haftalık akut yanıt sonrası plaseboya geçirilen gençlerin **%69,2\'sinin** 6 ay içinde nüksettiğini, fluoksetine devam edenlerde ise nüksün **%42,0\'a** (katı ölçütte %48,1\'den %22,0\'a) indiğini kanıtlamıştır.',
      calismalar: ['emslie-fluoksetin-surdurum', 'emslie-1997', 'tads'],
      ilaclar: ['fluoksetin']
    }
  ];

  /* ═════════════════════════════════════════════════════════════════════════
     KENDİNİ SINA: 15 UZMANLIK VAKA & KÖŞE TAŞI SINAV SORUSU
     ═════════════════════════════════════════════════════════════════════════ */
  window.KOSE_TASI_SINAV = [
    {
      id: 's1',
      alan: 'depresyon',
      calismaId: 'tordia',
      soru: '15 yaşında MDB tanılı ergen 10 haftadır 40 mg/gün fluoksetin kullanmasına karşın CDRS-R puanında anlamlı düşüş olmuyor. TORDIA çalışmasına göre etkinlik ve tolerabilite dengesi en elverişli bir sonraki adım hangisidir?',
      secenekler: [
        'Venlafaksine geçmek (BDT eklemeden)',
        'Başka bir SSRI\'a (ör. sertralin/essitalopram) geçmek ve BDT eklemek',
        'İmipramin veya paroksetine geçmek',
        'Fluoksetine devam edip trazodon eklemek'
      ],
      dogru: 1,
      aciklama: 'TORDIA (Brent et al. 2008, JAMA) çalışmasında ilaç değişimine BDT eklenmesi yanıtı %40,5\'ten %54,8\'e çıkarmış; ikinci bir SSRI (%47) ile venlafaksin (%48) eşit etkinlik gösterirken venlafaksin daha fazla kardiyovasküler/deri yan etkisi yapmıştır.'
    },
    {
      id: 's2',
      alan: 'osb',
      calismaId: 'staart-sitalopram',
      soru: '9 yaşında OSB tanılı, eşlik eden anksiyete veya depresyonu olmayan çocukta yoğun el çırpma ve rutin ısrarı için sıvı sitalopram başlanması planlanıyor. STAART (King et al., 2009) çalışmasının bu konudaki temel bulgusu nedir?',
      secenekler: [
        'Sitalopram tekrarlayıcı davranışlarda %69 yanıt sağlar',
        'Sitalopram plasebodan farksızdır (%32,9 vs %34,2) ve davranışsal aktivasyon/dürtüselliği iki kat artırır',
        'Sitalopram yalnız yüksek dozda (>40 mg) etkilidir',
        'Sitalopram sosyal iletişimi düzeltir ama stereotipiyi etkilemez'
      ],
      dogru: 1,
      aciklama: 'NIH STAART çalışmasında sitalopram OSB tekrarlayıcı davranışlarında plasebodan hiç ayrışmamış (%32,9 vs %34,2; RR = 0,96, p > 0,99), buna karşın enerji artışı (%38,4 vs %19,7), dürtüsellik, hiperaktivite ve uykusuzluğu belirgin artırmıştır.'
    },
    {
      id: 's3',
      alan: 'psikoz_bp',
      calismaId: 'teoss',
      soru: 'Erken başlangıçlı şizofreni spektrum bozukluklarında yürütülen TEOSS (Sikich et al., 2008) çalışmasında Veri Güvenliği İzlem Kurulu (DSMB) hangi tedavi kolunu hangi nedenle erken durdurmuştur?',
      secenekler: [
        'Molindon kolunu — ağır tardiv diskinezi nedeniyle',
        'Risperidon kolunu — QTc > 500 ms uzaması nedeniyle',
        'Olanzapin kolunu — etkinlik üstünlüğü olmadan 8 haftada ort. +6,1 kg ağırlık ve metabolik artış nedeniyle',
        'Klozapin kolunu — agranülositoz nedeniyle'
      ],
      dogru: 2,
      aciklama: 'TEOSS çalışmasında molindon (%50), risperidon (%46) ve olanzapin (%34) arasında etkinlik üstünlüğü saptanmamış; olanzapin kolu dramatik kilo (+6,1 kg) ve lipid/karaciğer enzimi artışları nedeniyle erken durdurulmuştur.'
    },
    {
      id: 's4',
      alan: 'anksiyete',
      calismaId: 'pots',
      soru: 'Pediatrik OKB\'de yürütülen POTS I (2004) ve POTS II (2011) çalışmalarının ortak klinik mesajı aşağıdakilerden hangisidir?',
      secenekler: [
        'Yalnız sertralin hastaların %70\'inde tam remisyon sağlar; ERP-BDT gerekmez',
        'Plasebo yanıtı pediatrik OKB\'de çok yüksektir (~%45)',
        'En yüksek tam remisyonu Sertralin + ERP-BDT (%53,6) sağlar; SSRI\'a kısmi yanıtta ilk güçlendirme adımı tam protokol ERP-BDT\'dir (%68,6 yanıt)',
        'İlaç vizitinde hekimin verdiği 10 dakikalık BDT ödevleri tam ERP-BDT kadar etkilidir'
      ],
      dogru: 2,
      aciklama: 'POTS I\'de tam remisyon Kombine kolda %53,6, yalnız ERP\'de %39,3, yalnız sertralinde %21,4, plaseboda %3,6 bulunmuştur. POTS II ise kısmi yanıtta kısa BDT talimatlarının (%34) değil, tam protokol ERP-BDT\'nin (%68,6) güçlü yanıt sağladığını kanıtlamıştır.'
    },
    {
      id: 's5',
      alan: 'dehb',
      calismaId: 'mta',
      soru: 'MTA (1999) çalışmasında "Toplum Olağan Bakımı" grubundaki çocukların yaklaşık üçte ikisi de stimülan kullandığı halde neden MTA Algoritmik İlaç Yönetimi kolundan (%56 vs %25 normalleşme) çok daha düşük yanıt almıştır?',
      secenekler: [
        'Toplum grubunda yalnızca atomoksetin kullanıldığı için',
        'MTA ilaç kolunda dikkatli başlangıç titrasyonu, günde 3 doz kapsama, daha yeterli doz ve aylık öğretmen/aile ölçekli izlem uygulandığı için',
        'Toplum grubundaki çocukların yaş ortalaması 16 olduğu için',
        'MTA ilaç koluna haftalık psikanalitik terapi eklendiği için'
      ],
      dogru: 1,
      aciklama: 'MTA çalışması yalnızca reçete yazmanın değil; yapılandırılmış titrasyon, gün içi yeterli doz kapsaması ve öğretmen geri bildirimli düzenli aylık izlemin sonucu iki katından fazla iyileştirdiğini göstermiştir.'
    },
    {
      id: 's6',
      alan: 'depresyon',
      calismaId: 'fda-bridge-suisidalite',
      soru: 'Bridge ve ark. (JAMA, 2007) tarafından 27 pediatrik antidepresan RKÇ\'sinde (N = 5.310) yapılan meta-analize göre klinik yanıt açısından NNT (tedavi edilmesi gereken hasta sayısı) sıralaması hangi seçenekte doğru verilmiştir (en güçlü ayrışmadan daha dar ayrışmaya)?',
      secenekler: [
        'Majör Depresyon (NNT 3) > OKB (NNT 6) > Non-OKB Anksiyete (NNT 10)',
        'Non-OKB Anksiyete (NNT ≈ 3) > OKB (NNT ≈ 6) > Majör Depresyon (NNT ≈ 10)',
        'OKB (NNT 2) > Majör Depresyon (NNT 3) > Non-OKB Anksiyete (NNT 15)',
        'Her üç bozuklukta da NNT ≈ 12\'dir'
      ],
      dogru: 1,
      aciklama: 'Pediatrik non-OKB anksiyetede ilaç-plasebo farkı çok geniştir (NNT ≈ 3); OKB\'de plasebo yanıtı çok düşük olduğu için NNT ≈ 6\'dır; MDB\'de ise yüksek plasebo yanıtı nedeniyle NNT ≈ 10\'dur (suisidal düşünce/davranış NNH ≈ 143, tamamlanmış intihar = 0).'
    },
    {
      id: 's7',
      alan: 'psikoz_bp',
      calismaId: 'satiety',
      soru: 'Daha önce hiç antipsikotik kullanmamış gençlerde yürütülen SATIETY kohortunda (Correll et al., 2009) ilk ~11 haftada ortalama kilo artışı en yüksekten en düşüğe nasıl sıralanmıştır?',
      secenekler: [
        'Risperidon > Olanzapin > Aripiprazol > Ketiapin',
        'Olanzapin (+8,5 kg) > Ketiapin (+6,1 kg) > Risperidon (+5,3 kg) > Aripiprazol (+4,4 kg)',
        'Olanzapin (+3,0 kg) > Risperidon (+2,0 kg) > Ketiapin (0 kg) = Aripiprazol (0 kg)',
        'Ketiapin > Olanzapin > Risperidon > Aripiprazol'
      ],
      dogru: 1,
      aciklama: 'SATIETY çalışması antipsikotik-naif gençlerde aripiprazolün bile 11 haftada ortalama +4,4 kg (%58\'inde ≥%7 ağırlık artışı) yaptığını, ancak trigliserid/kolesterol artışının olanzapin, ketiapin ve risperidonda anlamlıyken aripiprazolde anlamlı olmadığını göstermiştir.'
    },
    {
      id: 's8',
      alan: 'tik_agresyon',
      calismaId: 'tosca',
      soru: 'DEHB, karşıt olma karşı gelme bozukluğu ve şiddetli fiziksel agresyonu olan 6–12 yaş çocuklarda yürütülen TOSCA (Aman et al., 2014) çalışmasının klinik algoritmaya öğrettiği temel kural nedir?',
      secenekler: [
        'İlk günden OROS metilfenidat + risperidon + valproat üçlü tedavisi başlanmalıdır',
        'Agresyon varsa stimülanlar kontrendikedir, yalnız risperidon verilir',
        'Önce stimülan optimizasyonu + ebeveyn eğitimi başlanır (tek başına da yüksek yanıt verir); risperidon yalnız buna rağmen ağır agresyon sürüyorsa basamaklı eklenir',
        'Ebeveyn eğitimi agresyonda etkisizdir'
      ],
      dogru: 2,
      aciklama: 'TOSCA\'da OROS-MPH + ebeveyn eğitimi + plasebo kolu bile %70 CGI-I yanıtına ulaşmış; risperidon eklenmesi dirençli olgularda orta düzey ek yarar (d = 0,43) sağlamış ancak prolaktin ve kilo yükünü artırmıştır.'
    },
    {
      id: 's9',
      alan: 'depresyon',
      calismaId: 'study-329-riat',
      soru: 'Ergen depresyonunda 2001\'de yayımlanan Study 329\'un ham verilerinin 2015\'te BMJ\'de RIAT girişimiyle yeniden analizi (Le Noury et al.) neyi ortaya koymuştur?',
      secenekler: [
        'İmipraminin fluoksetinden daha etkili olduğunu',
        'Paroksetin ve imipraminin hiçbir etkinlik ölçütünde plasebodan ayrışmadığını ve suisidal/kardiyovasküler zararların özgün yayında eksik raporlandığını',
        'Paroksetinin 12 yaş altında ilk seçenek olduğunu',
        'Plasebo grubunda hiç yan etki görülmediğini'
      ],
      dogru: 1,
      aciklama: 'RIAT yeniden analizi ham klinik çalışma raporlarına eriştiğinde paroksetin ve imipraminin plaseboya hiçbir üstünlüğü olmadığını ve paroksetindeki suisidal olayların "emosyonel labilite" etiketi altında gizlendiğini göstermiştir.'
    },
    {
      id: 's10',
      alan: 'dehb',
      calismaId: 'cortese-dehb-nma',
      soru: 'Cortese ve ark. (Lancet Psychiatry, 2018) tarafından 133 RKÇ üzerinden yapılan ağ meta-analizine göre etkinlik ve tolerabilite birlikte değerlendirildiğinde yaş grubuna göre birinci basamak DEHB ilacı eşleştirmesi nasıldır?',
      secenekler: [
        'Çocuk-ergende atomoksetin · Erişkinde guanfasin',
        'Çocuk-ergende metilfenidat · Erişkinde amfetaminler (lisdeksamfetamin dahil)',
        'Hem çocukta hem erişkinde modafinil',
        'Çocuk-ergende amfetaminler · Erişkinde klonidin'
      ],
      dogru: 1,
      aciklama: 'Cortese 2018 Lancet Psychiatry ağ meta-analizi, etkinlik ve yan etkiyle bırakma/kilo/KB dengesi birlikte tartıldığında çocuk ve ergenlerde metilfenidatı, erişkinlerde ise amfetaminleri birinci sıraya yerleştirmiştir.'
    },
    {
      id: 's11',
      alan: 'psikoz_bp',
      calismaId: 'delbello-lurasidon',
      soru: '14 yaşında Bipolar I bozukluk depresif dönem tanılı ergende hem FDA onaylı monoterapi kanıtı hem de düşük kilo/lipid yükü nedeniyle öne çıkan ajan ve dayanak çalışması hangisidir?',
      secenekler: [
        'Ketiapin — DelBello 2009 pozitif çalışması',
        'Lurasidon (20–80 mg/gün, akşam yemekle) — DelBello et al. 2017 RKÇ (d = 0,45)',
        'Yalnız paroksetin monoterapisi — Study 329',
        'Klorpromazin — TEOSS'
      ],
      dogru: 1,
      aciklama: 'Pediatrik bipolar depresyonda ketiapin plasebodan ayrışamamış, OFC ise belirgin metabolik yük yapmıştır; DelBello 2017 çalışmasında lurasidon 10–17 yaş Bipolar I depresyonda hem anlamlı etkinlik (d = 0,45) hem plaseboya yakın ağırlık/lipid profili göstermiştir.'
    },
    {
      id: 's12',
      alan: 'anksiyete',
      calismaId: 'cams',
      soru: 'CAMS (Walkup et al., 2008) çalışmasında 12 haftada %80,7 yanıt elde edilen çocukluk çağı anksiyete hastalarının 6 yıllık CAMELS doğal izleminde nasıl bir uzun dönem seyir gözlenmiştir?',
      secenekler: [
        'Hastaların %95\'i bir daha hiç anksiyete belirtisi yaşamamıştır',
        'Yalnızca ~%22\'si tüm izlem boyunca kesintisiz remisyonda kalmış, çoğu dalgalı nüksler veya süregen seyir göstermiştir',
        'Sertralin alanların tümünde bipolar dönüşüm gelişmiştir',
        'BDT alanların hiçbiri nüks yaşamamıştır'
      ],
      dogru: 1,
      aciklama: 'CAMELS izlemi pediatrik anksiyete bozukluklarının yüksek akut tedavi yanıtına karşın uzun dönemde dalgalı seyir gösterebildiğini ve aralıklı güçlendirme/izlem planının önemini ortaya koymuştur.'
    },
    {
      id: 's13',
      alan: 'dehb',
      calismaId: 'michelson-atomoksetin',
      soru: 'Michelson ve ark. (Pediatrics, 2001) atomoksetin pediatrik doz-yanıt çalışmasına göre klinik etkinlik platosu hangi dozda elde edilir?',
      secenekler: [
        '0,2 mg/kg/gün',
        '1,2 mg/kg/gün (1,8 mg/kg/gün ek etkinlik sağlamamıştır)',
        '2,5 mg/kg/gün',
        'Kilodan bağımsız herkeste 18 mg/gün'
      ],
      dogru: 1,
      aciklama: '0,5 mg/kg/gün ara düzeyde yanıt verirken tam klinik plato 1,2 mg/kg/gün dozunda yakalanmış, 1,8 mg/kg/gün ek yarar sağlamamıştır (etiket tavanı min[1,4 mg/kg, 100 mg]).'
    },
    {
      id: 's14',
      alan: 'psikoz_bp',
      calismaId: 'colt-lityum',
      soru: 'Pediatrik Bipolar I manik/karma dönemde yürütülen CoLT çalışmasında (Findling et al., 2015) lityum için aşağıdakilerden hangisi doğrudur?',
      secenekler: [
        'Plasebodan ayrışmamıştır',
        '8 haftada ortalama +7 kg kilo artışı yapmıştır',
        'YMRS ve CGI-I\'da plaseboya anlamlı üstünlük sağlamış (%47 vs %21), kilo değişimi plasebodan farksız çıkmış ancak TSH yüksekliği nedeniyle tiroid izlemi gerektirmiştir',
        'Yalnızca 15 yaş üzerinde etkili bulunmuştur'
      ],
      dogru: 2,
      aciklama: 'CoLT çalışması 7–17 yaş akut manide lityumun plaseboya üstünlüğünü ve ikinci kuşak antipsikotiklerin aksine kilo açısından nötr profilini kanıtlamış, ancak %25 TSH artışı nedeniyle tiroid izlemini vurgulamıştır.'
    },
    {
      id: 's15',
      alan: 'osb',
      calismaId: 'aripiprazol-osb-2009',
      soru: 'Marcus ve ark. (2009) sabit doz pediatrik otizm irritabilite çalışmasında 5 mg/gün, 10 mg/gün ve 15 mg/gün aripiprazol kolları karşılaştırıldığında hangi sonuca ulaşılmıştır?',
      secenekler: [
        'Yalnızca 15 mg/gün plasebodan üstün bulunmuştur',
        '5 mg/gün (%56 yanıt) plasebodan anlamlı üstündür; 10 ve 15 mg/gün dozların 5 mg\'a belirgin ek etkinlik üstünlüğü görülmemiştir',
        'Aripiprazol prolaktini tüm dozlarda 3 kat artırmıştır',
        'Hiçbir dozda sedasyon görülmemiştir'
      ],
      dogru: 1,
      aciklama: 'Sabit doz çalışması OSB irritabilitesinde 5–10 mg/gün bandının çoğu çocukta yeterli olduğunu, otomatik 15 mg tırmanışının ek yarar yerine yan etkiyi artırabileceğini göstermiştir.'
    },
    {
      id: 's16',
      alan: 'tik_agresyon',
      calismaId: 'tact-klonidin-mph',
      soru: '10 yaşında bileşik tip DEHB ve Tourette bozukluğu olan çocukta TACT 2×2 faktöriyel RKÇ\'sinin (Tourette\'s Syndrome Study Group, Neurology 2002; N = 136) temel sonucu aşağıdakilerden hangisidir?',
      secenekler: [
        'Metilfenidat çocukların %75\'inde tikleri şiddetlendirmiş ve çalışma erken durdurulmuştur',
        'Tik kötüleşmesi yan etkisi metilfenidatta (%20) plasebodan (%22) yüksek çıkmamış; en güçlü DEHB ve tik düzelmesi Klonidin + Metilfenidat kombinasyonunda elde edilmiştir',
        'Klonidin yalnızca dikkatsizliği düzeltmiş, tikler üzerinde hiç etki göstermemiştir',
        'Klonidin + metilfenidat kombinasyonunda hastaların %15\'inde ağır ventriküler aritmi gelişmiştir'
      ],
      dogru: 1,
      aciklama: 'TACT çalışması DEHB + tik eş tanısında metilfenidatın grup düzeyinde tikleri kötüleştirmediğini (%20 vs plasebo %22) ve Klonidin + Metilfenidat kombinasyonunun hem DEHB (p < 0,0001) hem tik şiddetinde en güçlü iyileşmeyi sağladığını kanıtlamıştır.'
    },
    {
      id: 's17',
      alan: 'osb',
      calismaId: 'rupp-osb-guanfasin',
      soru: '8 yaşında OSB ve şiddetli hiperaktivitesi olan çocukta düşük doz metilfenidat ile yoğun ağlama ve irritabilite gelişerek ilaç kesiliyor. RUPP Otizm Ağı\'nın 2015 çalışmasına (Scahill et al., Am J Psychiatry) göre en güçlü RKÇ kanıtlı stimülan dışı seçenek ve yanıt oranı hangisidir?',
      secenekler: [
        'Sıvı sitalopram — %70 yanıt',
        'Uzatılmış salımlı guanfasin (modal doz 3 mg/gün) — CGI-I yanıtı %50,0 vs plasebo %9,4 (d = 1,67)',
        'İmipramin — %65 yanıt',
        'Klonazepam — %60 yanıt'
      ],
      dogru: 1,
      aciklama: 'Scahill ve ark. (2015) OSB + hiperaktivitede guanfasin ER\'nin (1–4 mg/gün) ABC-Hiperaktivite puanını %43,6 düşürdüğünü (plasebo %13,2; d = 1,67) ve %50,0 vs %9,4 CGI-I yanıtı sağladığını göstermiştir.'
    },
    {
      id: 's18',
      alan: 'psikoz_bp',
      calismaId: 'anagnostou-metformin-impact',
      soru: '12 yaşında OSB irritabilitesi nedeniyle risperidon kullanan ve hızlı kilo artışı gelişen çocukta metformin eklenmesini değerlendiren Anagnostou ve ark. (JAMA Psychiatry, 2016) ile Klein ve ark. (Am J Psychiatry, 2006) 16 haftalık çift kör RKÇ\'leri için hangisi doğrudur?',
      secenekler: [
        'Metformin pediatrik İKA kilo artışında plasebodan farksız bulunmuştur',
        'Metformin (10–17 yaşta 2×850 mg\'a titre) 16 haftada VKİ z-skorunu (-0,10) ve ağırlığı (-2,73 kg) plaseboya göre anlamlı azaltmıştır',
        'Metformin antipsikotiğin etkinliğini ortadan kaldırarak tüm hastalarda psikotik nükse yol açmıştır',
        'Metformin yalnızca aç karnına tek doz 2000 mg olarak başlandığında tolere edilir'
      ],
      dogru: 1,
      aciklama: 'Her iki 16 haftalık çift kör RKÇ de yemeklerle kademeli titre edilen metforminin (6–9 yaş 2×500 mg; 10–17 yaş 2×850 mg) İKA kaynaklı VKİ z-skoru artışını anlamlı biçimde gerilettiğini kanıtlamıştır.'
    },
    {
      id: 's19',
      alan: 'depresyon',
      calismaId: 'emslie-fluoksetin-surdurum',
      soru: '14 yaşında MDB tanılı genç 12 haftalık fluoksetin tedavisiyle tam remisyona giriyor ve ailesi "düzeldiğine göre ilacı hemen bırakalım" diyor. Emslie ve ark. (Am J Psychiatry, 2008; N = 102) çift kör sürdürüm RKÇ\'sine göre sonraki 6 ayda plaseboya geçilenler ile fluoksetine devam edenlerin nüks oranları nasıldır?',
      secenekler: [
        'Her iki grupta da nüks oranı %5\'in altındadır',
        'Plaseboya erken geçirilenlerde nüks %69,2 iken fluoksetine devam edenlerde %42,0\'a düşmüştür (katı CDRS-R ≥ 40 ölçütünde %48,1 vs %22,0)',
        'Fluoksetine devam edenlerde nüks daha yüksek çıkmıştır',
        'Ergenlerde sürdürüm tedavisi yalnızca 2 hafta sürdürülür'
      ],
      dogru: 1,
      aciklama: 'Emslie 2008 (ve öncül Emslie 2004) sürdürüm RKÇ\'leri, akut yanıt sonrası erken ilaç kesmenin yüksek nüksle (%60–69) sonuçlandığını ve en az 6–12 ay sürdürüm tedavisi gerektiğini kanıtlamıştır.'
    },
    {
      id: 's20',
      alan: 'tik_agresyon',
      calismaId: 'piacentini-cbit-tourette',
      soru: '11 yaşında orta şiddette Tourette bozukluğu (YGTSS toplam tik puanı = 25) olan çocukta Piacentini ve ark. (JAMA, 2010; N = 126) CBIT RKÇ\'sine dayalı en doğru klinik bilgi hangisidir?',
      secenekler: [
        'Davranışsal tik müdahalesi tiklerin %60 oranında başka bölgeye sıçramasına (semptom ikamesine) yol açar',
        '10 haftada 8 seans CBIT, destekleyici terapiye kıyasla %52,5 vs %18,5 yanıt (NNT = 3, d = 0,68) sağlar ve yanıtlıların %87\'sinde kazanım 6. ayda korunur',
        'CBIT yalnızca 18 yaş üstü erişkinlerde etkilidir',
        'CBIT destekleyici sohbet terapisinden ayrışmamıştır'
      ],
      dogru: 1,
      aciklama: 'JAMA 2010 pediatrik CBIT çalışması alışkanlığı tersine çevirme ve işlevsel müdahalenin NNT = 3 ile güçlü ve kalıcı tik azalması sağladığını, tik kötüleşmesinin ise yalnızca %4 olduğunu kanıtlayarak uluslararası kılavuzlarda birinci basamağa yerleşmiştir.'
    }
  ];

  /* ═════════════════════════════════════════════════════════════════════════
     ASİSTAN HEKİM PEDAGOJİK KATMANI:
     - 3 Kademeli Asistan Öğrenme Rotası (1. Yıl İlk 10 · 2–3. Yıl · Kıdemli/Sınav)
     - Her çalışma için "Vizitte 1 Cümlede Söyle" & "Akılda Tutma Anahtarı"
     - En Sık Karıştırılan 7 Kısaltma Ailesi Rehberi
     - Vaka Sınavı Düşünme İpuçları
     ═════════════════════════════════════════════════════════════════════════ */
  window.ASISTAN_ROTALARI = {
    1: { kisa: '🌱 1. Yıl İlk 10', ad: '1. Yıl — Poliklinik ve Nöbet Temel 10', aciklama: 'Poliklinikte ilk reçeteyi yazarken ve sabah vizitinde her asistanın mutlaka bilmesi gereken 10 temel çalışma.' },
    2: { kisa: '🩺 2–3. Yıl Klinik', ad: '2–3. Yıl — Dirençli Olgu ve Özel Durumlar', aciklama: 'İkinci basamak geçişler, sürdürüm süresi, okul öncesi yaş, OSB/tik komorbiditesi, CBIT ve antipsikotik kilo yönetimini belirleyen klinik çalışmalar.' },
    3: { kisa: '🎖️ Kıdemli & Sınav', ad: 'Kıdemli & Uzmanlık Sınavı — İleri Kanıt ve Metodoloji', aciklama: 'Dirençli şizofreni, RIAT metodolojik eleştirisi, kurucu tarihsel RKÇ\'ler ve yeni nesil pediatrik FDA onay çalışmalarını kapsayan ileri düzey seçki.' }
  };

  var ASISTAN_HARITASI = {
    'mta': {
      seviye: 1,
      vizit: 'Yalnızca reçete yazmak (%25) yetmez; aylık öğretmen/aile ölçeğiyle titre edilen metilfenidat (%56) ve kombine tedavi (%68) yanıtı iki katından fazla artırır.',
      ipucu: 'MTA = Metilfenidat Titrasyonu + Aylık ölçekli izlem (14 ay; 8–16 yılda grup farkı kapanır).'
    },
    'cortese-dehb-nma': {
      seviye: 1,
      vizit: '133 RKÇ\'lik Lancet ağ meta-analizine göre etkinlik + tolerabilite dengesinde çocuk-ergende birinci basamak metilfenidat, erişkinde ise amfetaminlerdir.',
      ipucu: 'Cortese 2018 = Çocukta Metilfenidat, Erişkinde Amfetamin 1. sıra.'
    },
    'tads': {
      seviye: 1,
      vizit: 'Orta-ağır ergen depresyonunda 12 haftada en hızlı ve güvenli yanıt Fluoksetin + BDT kombinasyonundadır (%71); BDT eklenmesi suisidal riski de tamponlar.',
      ipucu: 'TADS = İlk tedavi ergen MDB → Kombine %71 > Fluoksetin %61 > BDT %43 ≈ Plasebo %35.'
    },
    'cipriani-mdd-nma': {
      seviye: 1,
      vizit: '14 antidepresanlık Lancet ağ meta-analizinde çocuk-ergen akut depresyonunda plaseboya net üstün tek ajan fluoksetindir; venlafaksin suisidalite riskini artırmıştır.',
      ipucu: 'Cipriani 2016 = Pediatrik MDB\'de Fluoksetin tek net kazanan; Venlafaksin ve TCA\'dan kaçın.'
    },
    'fda-bridge-suisidalite': {
      seviye: 1,
      vizit: '5.310 çocukta tamamlanmış intihar sıfırdır; suisidal düşünce artışı NNH ≈ 143 (+%0,7) iken klinik yarar NNT anksiyetede 3, OKB\'de 6, depresyonda 10\'dur.',
      ipucu: 'Bridge 2007 = NNT 3 (Anks) / 6 (OKB) / 10 (MDB) vs NNH 143 (Suisidal olay).'
    },
    'cams': {
      seviye: 1,
      vizit: 'Pediatrik anksiyetede Sertralin + BDT %81 yanıtla altın standarttır; ancak 6 yıllık CAMELS izleminde olguların %78\'i dalgalı/kronik seyir göstermiştir.',
      ipucu: 'CAMS = Anksiyetede Kombine %81 > BDT %60 ≈ Sertralin %55 > Plasebo %24.'
    },
    'pots': {
      seviye: 1,
      vizit: 'Pediatrik OKB\'de tam remisyonda Sertralin + ERP-BDT (%54) liderdir; SSRI\'a kısmi yanıtta antipsikotik eklemeden önce tam protokol ERP-BDT (%69 yanıt) eklenir.',
      ipucu: 'POTS I = İlk tedavi (Plasebo %4 çok düşük!) · POTS II = Kısmi yanıtta uzman ERP-BDT güçlendirmesi.'
    },
    'rupp-osb-risperidon': {
      seviye: 1,
      vizit: 'Otizmde ağır öfke, agresyon ve kendine zarar vermede düşük doz risperidon %69 yanıt verir (plasebo %12); ancak 8 haftada ortalama +2,7 kg aldırır ve çekirdek otizmi düzeltmez.',
      ipucu: 'RUPP-Risperidon = OSB irritabilitede keskin etki (%69 vs %12), 6. ayda kesilirse %62,5 nüks.'
    },
    'satiety': {
      seviye: 1,
      vizit: 'Antipsikotik-naif gençte metabolik nötr sanılan ilaçlar bile hızla kilo aldırır: 11 haftada olanzapin +8,5 kg, ketiapin +6,1 kg, risperidon +5,3 kg, aripiprazol +4,4 kg.',
      ipucu: 'SATIETY = İlk kullanım 11 hf kilo sırası: OLA 8,5 > KET 6,1 > RİS 5,3 > ARİ 4,4 kg.'
    },
    'tosca': {
      seviye: 1,
      vizit: 'Şiddetli agresyonlu DEHB\'de ilk gün iki ilaç başlanmaz; önce OROS-metilfenidat + ebeveyn eğitimi optimize edilir (%70 yanıt), risperidon yalnız dirençli agresyonda eklenir.',
      ipucu: 'TOSCA = Basamaklı tedavi: 1) Stimülan + Ebeveyn eğitimi → 2) Sürüyorsa Risperidon ekle.'
    },

    'tordia': {
      seviye: 2,
      vizit: 'İlk SSRI\'a yanıtsız ergen depresyonunda venlafaksin ikinci bir SSRI\'dan üstün değildir ve daha çok yan etki yapar; doğru adım 2. SSRI\'a geçip BDT eklemektir (%55 yanıt).',
      ipucu: 'TORDIA = Dirençli ergen MDB → 2. SSRI + BDT (Venlafaksin yan etkisi yüksek, ek yararı yok).'
    },
    'pats': {
      seviye: 2,
      vizit: 'Okul öncesi (3–5,5 yaş) DEHB\'de önce 10 hafta ebeveyn eğitimi şarttır; metilfenidat gerekirse okul çağına göre etkisi daha küçük, huzursuzluk/büyüme yan etkisi daha fazladır.',
      ipucu: 'PATS = Preschool (3–5,5y) → Önce ebeveyn eğitimi; düşük doz MPH, %11 yan etkiyle bırakma.'
    },
    'rupp-osb-mph': {
      seviye: 2,
      vizit: 'OSB\'ye eşlik eden hiperaktivitede metilfenidat ~%49 yanıt verir ama çocukların %18\'i irritabilite/ağlama artışı nedeniyle ilacı bırakır; düşük test dozuyla başlanır.',
      ipucu: 'RUPP-MPH = OSB+DEHB\'de %49 yanıt (nörotipik %75\'ten düşük), %18 irritabilite ile bırakma.'
    },
    'staart-sitalopram': {
      seviye: 2,
      vizit: 'OSB\'deki stereotipi ve rutin ısrarında sitalopram plasebodan tamamen farksızdır (%33 vs %34) ve dürtüsellik/uykusuzluk aktivasyonunu iki katına çıkarır.',
      ipucu: 'STAART = Negatif çalışma! OSB tekrarlayıcı davranışında rutin SSRI verilmez.'
    },
    'aripiprazol-osb-2009': {
      seviye: 2,
      vizit: 'OSB irritabilitesinde aripiprazol 5 mg/gün (%56 yanıt) ile 15 mg/gün (%53 yanıt) benzer etkinliktedir; prolaktini yükseltmez ama sedasyon ve kilo artışı yine izlenir.',
      ipucu: 'Marcus & Owen 2009 = OSB aripiprazolde 5–10 mg yeterli; 15 mg\'a çıkmak ek yarar sağlamaz.'
    },
    'gringras-melatonin-osb': {
      seviye: 2,
      vizit: 'OSB\'de gece uyanmalarıyla giden dirençli uykusuzlukta uzatılmış salımlı mini-tablet melatonin toplam uykuyu +57,5 dk uzatır, uykuya dalmayı ~40 dk kısaltır.',
      ipucu: 'PedPRM 2017 = Slenyto 2–5 mg bütün yutulan mini-tablet → hem dalma hem sürdürüm (+57,5 dk).'
    },
    'michelson-atomoksetin': {
      seviye: 2,
      vizit: 'Atomoksetinde 0,5 mg/kg başlangıç alıştırma dozudur; tam klinik plato 1,2 mg/kg/gün\'de yakalanır, 1,8 mg/kg\'a çıkmanın ek etkinlik getirisi yoktur.',
      ipucu: 'Michelson 2001 = Atomoksetin hedef 1,2 mg/kg/gün (tavan min[1,4 mg/kg, 100 mg]).'
    },
    'biederman-guanfasin': {
      seviye: 2,
      vizit: 'Guanfasin XR tüm sabit dozlarda (2–4 mg) etkilidir ancak gerçek optimum pencere kiloya göre 0,05–0,12 mg/kg/gün bandıdır; asla aniden kesilmez (rebound HT).',
      ipucu: 'Guanfasin XR = 0,05–0,12 mg/kg/gün; keserken 3–7 günde en fazla 1 mg azalt.'
    },
    'teoss': {
      seviye: 2,
      vizit: 'Erken başlangıçlı şizofrenide risperidon (%46), molindon (%50) ve olanzapin (%34) eşit etkinlik gösterdi; olanzapin kolu 8 haftada +6,1 kg artışla erken durduruldu.',
      ipucu: 'TEOSS = Pediatrik psikozda olanzapin ilk basamak seçilmez (güvenlik kurulunca durduruldu).'
    },
    'team': {
      seviye: 2,
      vizit: 'Çocuk-erken ergen akut manisinde risperidon (%69 yanıt), lityum (%36) ve valproattan (%24) hızlı kontrol sağladı ancak kilo ve prolaktin yükü çok daha yüksekti.',
      ipucu: 'TEAM 2012 = Akut manide Risperidon %69 > Lityum %36 > Valproat %24 (Geller hızlı döngülü örneklem).'
    },
    'colt-lityum': {
      seviye: 2,
      vizit: 'CoLT çalışması ≥7 yaş Bipolar I manide lityumun plaseboya üstün (%47 vs %21) ve antipsikotiklerin aksine kilo açısından nötr olduğunu kanıtladı; TSH yakın izlenmelidir.',
      ipucu: 'CoLT 2015 = Pediatrik Lityum ≥7 yaş FDA onayı; kilo = plasebo, %25 TSH artışı.'
    },
    'delbello-lurasidon': {
      seviye: 2,
      vizit: 'Ketiapinin plasebodan ayrışamadığı pediatrik Bipolar I depresyonunda (10–17 yaş) lurasidon 20–80 mg akşam yemekle hem etkili (d = 0,45) hem metabolik açıdan nötrdür.',
      ipucu: 'DelBello 2017 = ≥10y Bipolar depresyonda Lurasidon (≥350 kcal yemekle, düşük kilo/lipid etkisi).'
    },
    'scahill-guanfasin-tik': {
      seviye: 2,
      vizit: 'DEHB + tik bozukluğu eş tanısında alfa-2 agonist guanfasin öğretmen DEHB puanını %37, YGTSS tik şiddetini %31 azaltarak iki hedefi tek ilaçla toplar.',
      ipucu: 'Scahill 2001 = Tik + DEHB\'de Guanfasin hem dikkati hem tiki düzeltir.'
    },
    'tact-klonidin-mph': {
      seviye: 2,
      vizit: 'Tik eşlikli DEHB\'de metilfenidat tik kötüleşmesini plasebodan fazla artırmaz (%20 vs %22); en güçlü DEHB ve tik kontrolünü Klonidin + Metilfenidat kombinasyonu sağlar.',
      ipucu: 'TACT 2002 (2×2 RKÇ) = Tik var diye MPH yasak değildir; Klonidin + MPH en güçlü kol (%28 sedasyona dikkat).'
    },
    'piacentini-cbit-tourette': {
      seviye: 2,
      vizit: '9–17 yaş Tourette bozukluğunda 8 seans CBIT %52,5 yanıt (aktif kontrol %18,5; NNT = 3, d = 0,68) ve 6. ayda %87 kalıcılık sağlayarak ilaç öncesi birinci basamak olmuştur.',
      ipucu: 'CBIT (JAMA 2010) = Alışkanlığı tersine çevirme + işlevsel müdahale; tiki bastırmak rebound yapmaz!'
    },
    'rupp-osb-guanfasin': {
      seviye: 2,
      vizit: 'OSB + hiperaktivitede guanfasin ER (modal 3 mg/gün) %50,0 vs plasebo %9,4 yanıt (d = 1,67) sağlayarak metilfenidata intolerans gelişen çocukta en güçlü alternatifi sunar.',
      ipucu: 'RUPP Guanfasin 2015 = OSB hiperaktivitesinde ABC-Hiperaktivite -%43,6 vs -%13,2 (bilişsel bozulma yok).'
    },
    'anagnostou-metformin-impact': {
      seviye: 2,
      vizit: 'İkinci kuşak antipsikotiklerle kilo alan çocuk ve ergenlerde yemekle titre edilen metformin (2×500–850 mg) 16 haftada VKİ z-skorunu -0,10 ve ağırlığı -2,73 kg azaltır.',
      ipucu: 'Anagnostou 2016 & Klein 2006 = Pediatrik İKA kilo artışında Metformin (6–9y 2×500 mg; 10–17y 2×850 mg).'
    },
    'emslie-fluoksetin-surdurum': {
      seviye: 2,
      vizit: 'Pediatrik MDB\'de 12 haftalık akut düzelme sonrası plaseboya geçilenlerin %69,2\'si 6 ay içinde nüksederken fluoksetine devam edilmesi nüksü %42,0\'a (katı ölçütte %22,0\'a) indirir.',
      ipucu: 'Emslie 2008 (& 2004) = Pediatrik depresyonda remisyon sonrası en az 6–12 ay aynı dozda sürdürüm!'
    },

    'study-329-riat': {
      seviye: 3,
      vizit: '2001\'de pozitif sunulan Study 329\'un ham verileri 2015 BMJ RIAT analizinde açıldığında paroksetin ve imipraminin plasebodan farksız olduğu ve suisidal zararların gizlendiği kanıtlandı.',
      ipucu: 'Study 329 RIAT = Ergen depresyonunda Paroksetin ve İmipramin etkisiz + zararlı; makalede ham veriye bak!'
    },
    'shaw-klozapin': {
      seviye: 3,
      vizit: 'En az 2 antipsikotiğe dirençli erken başlangıçlı şizofrenide klozapin olanzapinden daha etkilidir: negatif belirtilerde etki büyüklüğü 0,89 (Shaw 2006), yüksek doz olanzapine karşı yanıt %66 vs %33 (Kumra 2008).',
      ipucu: 'Shaw 2006 & Kumra 2008 = 2 antipsikotiğe dirençli erken başlangıçlı şizofrenide 3. standart ilaç değil, Klozapin!'
    },
    'adapt': {
      seviye: 3,
      vizit: 'Aktif suisidal gençlerin dışlanmadığı İngiltere NHS kliniklerinde, nitelikli aktif uzman bakımı + fluoksetin alan ergenlerde akut dönemde ek BDT fark yaratmadı (%61 vs %53).',
      ipucu: 'ADAPT 2007 = BDT yoksa tedaviyi geciktirme; iyi yapılandırılmış klinik izlem + fluoksetin güçlüdür.'
    },
    'emslie-1997': {
      seviye: 3,
      vizit: 'Trisikliklerin tüm pediatrik RKÇ\'lerde başarısız olmasından sonra çocuk-ergen depresyonunda bir SSRI\'ın (fluoksetin %56 vs plasebo %33) işe yaradığını gösteren ilk tarihi çalışmadır.',
      ipucu: 'Emslie 1997 = ≥8 yaş pediatrik depresyonda Fluoksetin FDA onayının kapısını açan ilk RKÇ.'
    },
    'emslie-essitalopram': {
      seviye: 3,
      vizit: 'Essitalopram 10–20 mg/gün, 12–17 yaş ergen depresyonunda plaseboya üstünlük göstererek fluoksetin dışında ergen MDB\'de FDA onayı alan ikinci SSRI olmuştur (<12 yaşta kanıt yok).',
      ipucu: 'Emslie 2009 = Essitalopram ≥12 yaş ergen MDB\'de onaylı (düşük CYP etkileşimli alternatif).'
    },
    'strawn-duloksetin-yab': {
      seviye: 3,
      vizit: '7–17 yaş YAB\'da duloksetin (30–120 mg) %59 vs %42 yanıtla (d = 0,50) ilk FDA onayını almıştır; ancak taşikardi/bulantı yükü nedeniyle klinikte SSRI sonrası 2. basamaktır.',
      ipucu: 'Strawn 2015 = ≥7 yaş YAB\'da Duloksetin onaylı (çoğu hastada 30–60 mg yeterli; nabız +6,5/dk izle).'
    },
    'strawn-essitalopram-yab': {
      seviye: 3,
      vizit: '7–17 yaş yaygın anksiyete bozukluğunda essitalopram 10–20 mg PARS-YAB şiddetinde anlamlı üstünlük (-7,81 vs -6,38; p = 0,028) sağlayarak pediatrik YAB\'da FDA onayı alan ilk SSRI olmuştur.',
      ipucu: 'Strawn 2023 = ≥7 yaş YAB\'da Essitalopram modern FDA onayı (PARS LS farkı -1,42).'
    },
    'goldman-lurasidon-sizofreni': {
      seviye: 3,
      vizit: '13–17 yaş ergen şizofrenisinde lurasidon 40 mg (%63,9 yanıt, d = 0,51) ile 80 mg (%65,1 yanıt) eşdeğer antipsikotik etki göstermiş; kilo, lipid ve prolaktini korumuştur.',
      ipucu: 'Goldman 2017 = ≥13y Şizofrenide Lurasidon 40 mg ≈ 80 mg (akşam ≥350 kcal yemekle; metabolik koruyucu).'
    },
    'deveaugh-klomipramin': {
      seviye: 3,
      vizit: 'Pediatrik OKB\'de plaseboya üstünlüğü (%37 vs %8 CY-BOCS düşüşü) kanıtlanan ilk ilaç klomipramindir; ancak EKG/antikolinerjik riski nedeniyle bugün 2 SSRI + ERP sonrası 3. basamaktır.',
      ipucu: 'DeVeaugh-Geiss 1992 = Pediatrik OKB\'nin kurucu çalışması; güçlü serotonerjik ama bugün 3. basamak.'
    },
    'rupp-anksiyete': {
      seviye: 3,
      vizit: 'Ayrılma anksiyetesi, sosyal fobi ve YAB\'lı çocuklarda fluvoksamin 8 haftada %76 yanıt (plasebo %29, NNT ≈ 2,1) vererek non-OKB anksiyetede SSRI çağını başlattı.',
      ipucu: 'RUPP Anksiyete 2001 = Fluvoksamin %76 vs %29 (çok güçlü etki; CYP1A2/2C19 inhibisyonuna dikkat!).'
    },
    'rupp-osb-ebeveyn': {
      seviye: 3,
      vizit: 'OSB ağır davranış sorunlarında risperidona RUBI ebeveyn eğitimi eklenmesi daha düşük risperidon dozuyla (1,98 vs 2,26 mg) daha yüksek günlük uyum sağladı.',
      ipucu: 'RUPP-RUBI 2009 = İlaç krizi yatıştırır, ABC temelli ebeveyn eğitimi dozu düşürür ve beceri kazandırır.'
    },
    'biederman-ldx': {
      seviye: 3,
      vizit: 'Ön-ilaç tasarımlı lisdeksamfetamin (30–70 mg tek sabah dozu) eritrositlerde d-amfetamine dönüşerek akşam 18:00\'e dek düzgün etki sağlar; kapsül suya/yoğurda açılabilir.',
      ipucu: 'Biederman 2007 = Lisdeksamfetamin prodrug (L-lizin + d-amfetamin), güçlü etki ama iştah/uyku izlemi.'
    },
    'nasser-viloksazin': {
      seviye: 3,
      vizit: 'Serotonin-noradrenalin modülatörü viloksazin ER (100–200 mg) çocuk DEHB\'sinde 1. haftadan itibaren plasebodan ayrışan yeni non-stimülandır; güçlü CYP1A2 inhibitörüdür.',
      ipucu: 'Nasser 2020 = Viloksazin ER (yeni non-stimülan, kapsül serpilebilir, güçlü CYP1A2 inhibitörü!).'
    },
    'sallee-aripiprazol-tourette': {
      seviye: 3,
      vizit: 'Pediatrik Tourette bozukluğunda kiloya göre düşük doz aripiprazol (<50 kg: 5 mg, ≥50 kg: 10 mg) %69 yanıtla haloperidol/pimozide göre çok daha güvenli FDA onaylı seçenektir.',
      ipucu: 'Sallee 2017 = Tourette\'te kilo bandı (<50 kg: 5 mg, ≥50 kg: 10 mg) aripiprazol çoğu olguda yeterli.'
    }
  };

  (window.KOSE_TASI_CALISMALAR || []).forEach(function (c) {
    var m = ASISTAN_HARITASI[c.id] || { seviye: 2, vizit: c.klinikIlke, ipucu: c.kisaAd + ' (' + c.yil + ')' };
    c.seviye = m.seviye;
    c.vizitCumlesi = m.vizit;
    c.ezberIpucu = m.ipucu;
  });

  window.KARISTIRILAN_CALISMALAR = [
    {
      baslik: '1. Ergen Depresyonu Üçlüsü: TADS vs TORDIA vs ADAPT',
      ipucu: 'İlk basamak mı, SSRI\'a dirençli 2. basamak mı, yoksa gerçek yaşam NHS bakımı mı?',
      ogeler: [
        { id: 'tads', etiket: 'TADS (2004)', rol: 'İlk basamak orta-ağır ergen MDB', fark: 'Fluoksetin + BDT (%71) > Yalnız Fluoksetin (%61) > BDT (%43) ≈ Plasebo (%35). BDT suisidaliteye karşı koruyucu.' },
        { id: 'tordia', etiket: 'TORDIA (2008)', rol: 'İlk SSRI\'a DİRENÇLİ ergen MDB', fark: '2. SSRI + BDT (%55) > Yalnız ilaç geçişi (%41). Venlafaksin 2. SSRI\'dan üstün değil ama KV/cilt yan etkisi fazla!' },
        { id: 'adapt', etiket: 'ADAPT (2007)', rol: 'Gerçek yaşam NHS CAMHS (suisidal olgular dahil)', fark: 'Yapılandırılmış aktif klinik bakım + Fluoksetin zaten %61 yanıt verdi; akut dönemde ek BDT fark yaratmadı (%53).' }
      ]
    },
    {
      baslik: '2. Anksiyete ve OKB Üçlüsü: CAMS vs POTS I vs POTS II',
      ipucu: 'Non-OKB anksiyete üçlüsü mü, OKB ilk tedavi mi, yoksa SSRI\'a kısmi yanıtlı OKB güçlendirmesi mi?',
      ogeler: [
        { id: 'cams', etiket: 'CAMS (2008)', rol: 'Non-OKB Anksiyete (AAB, YAB, Sosyal Fobi)', fark: 'Sertralin + Coping Cat BDT %81! Yalnız BDT (%60) ≈ Yalnız Sertralin (%55) > Plasebo (%24). (6 yıl izlemi: CAMELS).' },
        { id: 'pots', etiket: 'POTS I (2004)', rol: 'Pediatrik OKB — İlk Tedavi', fark: 'Plasebo yanıtı çok düşük (%4)! Tam remisyonda Sertralin + ERP-BDT (%54) ve Yalnız ERP (%39) > Yalnız Sertralin (%21).' },
        { id: 'pots', etiket: 'POTS II (2011)', rol: 'Pediatrik OKB — SSRI\'a Kısmi Yanıt', fark: 'SSRI yanına tam protokol uzman ERP-BDT eklemek %68,6 yanıt verir; ilaç vizitinde kısa BDT önerisi (%34) işe yaramaz.' }
      ]
    },
    {
      baslik: '3. DEHB Yaş ve Eş Tanı Üçlüsü: MTA vs PATS vs RUPP-MPH',
      ipucu: 'Aynı ilaç (metilfenidat) okul çağında, okul öncesinde ve otizmde nasıl farklı davranır?',
      ogeler: [
        { id: 'mta', etiket: 'MTA (1999)', rol: 'Okul Çağı (7–9,9 yaş) Bileşik Tip DEHB', fark: 'Algoritmik titrasyonlu MPH (%56) ve Kombine (%68) >> Toplum olağan bakımı (%25). Aylık ölçekli izlem belirleyici.' },
        { id: 'pats', etiket: 'PATS (2006)', rol: 'Okul Öncesi (3–5,5 yaş) Ağır DEHB', fark: 'Önce 10 hf ebeveyn eğitimi! MPH etkisi okul çağından daha küçük, huzursuzluk/iştah/büyüme yan etkisi (%11 bırakma) daha fazla.' },
        { id: 'rupp-osb-mph', etiket: 'RUPP-MPH (2005)', rol: 'Otizm (5–14 yaş) + Hiperaktivite', fark: 'Yanıt oranı ~%49\'a düşer, irritabilite/ağlama artışı nedeniyle bırakma %18\'e çıkar → çok düşük test dozuyla başla!' }
      ]
    },
    {
      baslik: '4. Pediatrik Bipolar Üçlüsü: TEAM vs CoLT vs DelBello Lurasidon',
      ipucu: 'Akut manide karşılaştırma mı, lityumun plasebo kanıtı mı, yoksa bipolar depresyon mu?',
      ogeler: [
        { id: 'team', etiket: 'TEAM (2012)', rol: '6–15 yaş Akut Mani/Karma — Baş Başa Karşılaştırma', fark: 'Risperidon (%68,5) >> Lityum (%35,6) ve Valproat (%24), ancak risperidonda kilo ve prolaktin artışı ağır.' },
        { id: 'colt-lityum', etiket: 'CoLT (2015)', rol: '7–17 yaş Akut Mani — Lityum vs Plasebo', fark: 'Lityum plasebodan üstün (%47 vs %21 → ≥7y FDA onayı) ve kilo artışı plasebodan farksız! TSH (%25 artış) izlenmeli.' },
        { id: 'delbello-lurasidon', etiket: 'DelBello (2017)', rol: '10–17 yaş Bipolar I DEPRESYON', fark: 'Ketiapin pediatrik bipolar depresyonda başarısızken Lurasidon (20–80 mg yemekle) etkili (d = 0,45) ve metabolik nötr.' }
      ]
    },
    {
      baslik: '5. Antipsikotik ve Psikoz Üçlüsü: TEOSS vs Shaw COS vs SATIETY',
      ipucu: 'İlk basamak erken psikoz mu, dirençli şizofreni mi, yoksa antipsikotik-naif metabolik kohort mu?',
      ogeler: [
        { id: 'teoss', etiket: 'TEOSS (2008)', rol: '8–19 yaş Erken Başlangıçlı Şizofreni — İlk Basamak', fark: 'Molindon (%50), Risperidon (%46), Olanzapin (%34) eşit etkili; Olanzapin kolu +6,1 kg artışla erken durduruldu!' },
        { id: 'shaw-klozapin', etiket: 'Shaw COS (2006)', rol: '7–16 yaş En Az 2 İlaca DİRENÇLİ Çocukluk Şizofrenisi', fark: 'Klozapinin olanzapine (ort. 18 mg/gün) üstünlüğü yalnız negatif belirtilerde anlamlı (etki büyüklüğü 0,89). %66 vs %33 yanıt farkı Kumra 2008\'dendir (yüksek doz olanzapin, N = 39).' },
        { id: 'satiety', etiket: 'SATIETY (2009)', rol: '4–19 yaş Antipsikotik-Naif İlk 11 Hafta Metabolik Risk', fark: 'Olanzapin +8,5 kg, Ketiapin +6,1 kg, Risperidon +5,3 kg, Aripiprazol +4,4 kg (aripiprazolde lipid artışı yok).' }
      ]
    },
    {
      baslik: '6. Otizm ve Yıkıcı Davranış Üçlüsü: RUPP-Risperidon vs STAART vs TOSCA',
      ipucu: 'OSB irritabilitesi mi, OSB stereotipisi mi, yoksa DEHB + şiddetli fiziksel agresyon mu?',
      ogeler: [
        { id: 'rupp-osb-risperidon', etiket: 'RUPP-Risp (2002)', rol: 'OSB + Ağır Öfke, Agresyon, Kendine Zarar Verme', fark: 'Risperidon %69 vs Plasebo %12 (çok güçlü pozitif etki, +2,7 kg kilo artışı; çekirdek sosyal belirtiyi değiştirmez).' },
        { id: 'staart-sitalopram', etiket: 'STAART (2009)', rol: 'OSB + Tekrarlayıcı / Stereotipik Davranışlar', fark: 'Sitalopram %32,9 vs Plasebo %34,2 (p > 0,99; tamamen NEGATİF!) + enerji artışı/aktivasyon iki kat (%38,4 vs %19,7).' },
        { id: 'tosca', etiket: 'TOSCA (2014)', rol: 'DEHB + KOKGB/DB + Şiddetli Fiziksel Agresyon', fark: 'Önce OROS-MPH + ebeveyn eğitimi (%70 yanıt!); risperidon yalnız 3. haftada hâlâ süren agresyonda eklenir.' }
      ]
    },
    {
      baslik: '7. Tik Bozukluğu ve DEHB Eş Tanı Üçlüsü: Scahill Guanfasin vs TACT vs CBIT',
      ipucu: 'Tek ilaçla tik+dikkat mi, metilfenidat tik tabusunu yıkan 2×2 kombinasyon mu, yoksa ilaçsız birinci basamak davranış terapisi mi?',
      ogeler: [
        { id: 'scahill-guanfasin-tik', etiket: 'Scahill (2001)', rol: '7–14 yaş DEHB + Tik — Alfa-2 Agonist Monoterapi', fark: 'Guanfasin öğretmen DEHB puanını %37, YGTSS tik şiddetini %31 düşürdü (CGI-I yanıtı %53 vs plasebo %0).' },
        { id: 'tact-klonidin-mph', etiket: 'TACT (2002)', rol: '7–14 yaş DEHB + Tik — Klonidin ± Metilfenidat 2×2 RKÇ', fark: 'MPH tik kötüleşmesini plasebodan fazla artırmadı (%20 vs %22)! En güçlü yanıt Klonidin + MPH kombinasyonunda.' },
        { id: 'piacentini-cbit-tourette', etiket: 'CBIT (2010)', rol: '9–17 yaş Tourette — İlaçsız 1. Basamak Davranış Terapisi', fark: '8 seans CBIT %52,5 vs kontrol %18,5 yanıt (NNT = 3, d = 0,68) ve 6. ayda %87 kalıcılık; tiki bastırmak rebound yapmaz.' }
      ]
    }
  ];

  var SINAV_IPUCLARI = {
    s1: 'TORDIA 2×2 tasarımını hatırla: BDT eklemek ne yaptı, venlafaksin ikinci SSRI\'ı geçebildi mi?',
    s2: 'OSB\'deki aynılık ısrarı = OKB kompülsiyonu mudur? NIH STAART ağının serotonerjik aktivasyon bulgusunu düşün.',
    s3: 'Üç ilaç da ~%34–50 bandında yanıt verdi ama bir kolda 8 haftada >6 kg ağırlık sıçraması oldu.',
    s4: 'POTS I\'de plasebo yanıtı sadece %3,6 idi; POTS II ise kısmi yanıtta "ayaküstü öneri" ile "tam protokol ERP"yi kıyasladı.',
    s5: 'Toplum kolu yılda 1–2 kez kısa kontrole giderken MTA ilaç kolunda aylık öğretmen ölçeği ve günde 3 doz kapsama vardı.',
    s6: 'Plasebo yanıtı hangi bozuklukta %45–50\'ye çıkarak ilaç-plasebo makasını daraltır (NNT\'yi büyütür)?',
    s7: 'En yüksek H1/5-HT2C blokajı yapan ajandan parsiyel agoniste doğru sırala; naif gençte en düşüğü bile +4,4 kg idi.',
    s8: 'TOSCA "polifarmasiye hemen başla" çalışması değil, "önce tekli stimülan + ebeveyn eğitimini optimize et" çalışmasıdır.',
    s9: 'RIAT girişimi ham klinik çalışma raporlarındaki "emosyonel labilite" kodlarının altında ne buldu?',
    s10: 'NICE kılavuzunun da benimsediği yaş ayrımı: çocukta tolerabiliteyle öne çıkan stimülan hangisi, erişkinde hangisi?',
    s11: 'Erişkin bipolar depresyonda çok kullanılan ketiapin çocuklarda yüksek plasebo yanıtını aşamadı; 2017\'de ≥10 yaş onayı alan yemekle alınan ajan hangisi?',
    s12: 'Akut %81 başarı harikadır ama 6 yıllık CAMELS izleminde kesintisiz remisyonda kalan oran dörtte birden bile azdı.',
    s13: '0,5 mg/kg başlangıç basamağıdır; 1,8 mg/kg ile arasında fark olmayan hedef mg/kg basamağını düşün.',
    s14: 'İkinci kuşak antipsikotiklerden farklı olarak lityum metabolik açıdan rahattır ama hangi endokrin testi (%25 artış) ister?',
    s15: 'Marcus 2009 sabit doz çalışmasında doz yükseldikçe yanıt çizgisi düzleşti (plato); yüksek doz akatizi/sedasyonu artırır.',
    s16: 'Tiklerin doğal dalgalı seyri nedeniyle plasebo kolunda bile %22 "tik artışı" bildirildi; MPH kolundaki orana ve kombine kola bak.',
    s17: 'STAART sitalopramın etkisiz olduğunu göstermişti; RUPP ağının 2015\'te d = 1,67 etki büyüklüğü bulduğu seçici alfa-2A agonisti hatırla.',
    s18: 'Büyüyen çocukta kilonun sabit kalması bile yaşa göre düzeltilmiş VKİ z-skorunu düşürür; 6–9 yaş ve 10–17 yaş hedef dozlarını düşün.',
    s19: 'Akut düzelme sonrası ilk 2–3 ayda kesilen pediatrik depresyonda 3 gençten 2\'si nükseder; en az 6–12 ay kuralının kanıtıdır.',
    s20: 'Öncül dürtü (premonitory urge) farkındalığı ve yarışan tepki eğitimi antipsikotiğe yakın etki büyüklüğü (d = 0,68) sağlar.'
  };
  (window.KOSE_TASI_SINAV || []).forEach(function (s) {
    s.ipucu = SINAV_IPUCLARI[s.id] || '';
  });
})();
