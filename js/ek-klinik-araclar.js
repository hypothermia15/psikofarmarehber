/* Psikofarmakoloji Rehberi — İleri Klinik Karar Destek ve Eğitim Araçları (v41)
   Kapsam (yalnız doğrulanmış veri kümesi + standart matematiksel/farmakokinetik denklemler):
   1. Klinik İlaç Seçici ve Yan Etkiden Kaçınma Matrisi (#/secici)
   2. Pediatrik Kilo Bazlı Doz (mg/kg) ve Oral Sıvı Ölçek (mL / damla) Hesaplayıcı (#/ilac/:id)
   3. Farmakokinetik Kararlı Durum (5×t½) ve Kesme Sonrası Arınma (Washout) SVG Simülatörü (#/ilac/:id)
   4. Gerçek Tarihli Yazdırılabilir Geçiş Takvimi (#/degisim), Poliklinik Güvenlik Hesaplayıcıları
      (QTc Bazett/Fridericia, Klozapin MNS/ANC, %Kilo Değişimi — #/izlem) ve Ruhsat Süzgeçleri (#/onay) */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function aktifKitle() {
    return document.documentElement.getAttribute('data-kitle') === 'eri' ? 'eri' : 'ped';
  }
  function ilacBul(id) {
    return (window.ILACLAR || []).find(function (x) { return x.id === id; }) || null;
  }
  function trSayi(n, basamak) {
    if (!isFinite(n)) return '—';
    var b = basamak != null ? basamak : (Math.abs(n - Math.round(n)) < 0.005 ? 0 : (Math.abs(n * 10 - Math.round(n * 10)) < 0.05 ? 1 : 2));
    return Number(n).toFixed(b).replace('.', ',');
  }
  function kopyalaMetin(metin, durumEl, mesaj) {
    if (!navigator.clipboard || !navigator.clipboard.writeText) return;
    navigator.clipboard.writeText(metin).then(function () {
      if (durumEl) {
        durumEl.textContent = mesaj || '✓ Panoya kopyalandı.';
        setTimeout(function () { durumEl.textContent = ''; }, 2600);
      }
    }).catch(function () {});
  }

  /* ─────────────────────────────────────────────────────────────────────────
     VERİ: Doğrulanmış Oral Sıvı / Damla Konsantrasyonları (ilac.form + TR_KUB)
     ───────────────────────────────────────────────────────────────────────── */
  var SIVI_FORMLAR = {
    fluoksetin: [
      { ad: '20 mg / 5 mL oral çözelti (4 mg/mL · örn. Psenac KÜB)', mgMl: 4 }
    ],
    sertralin: [
      { ad: '20 mg / mL oral konsantre', mgMl: 20 }
    ],
    essitalopram: [
      { ad: '10 mg / mL oral damla (örn. Celiante KÜB · 1 damla ≈ 0,5 mg)', mgMl: 10, damlaMg: 0.5 },
      { ad: '20 mg / mL oral damla (1 damla ≈ 1 mg)', mgMl: 20, damlaMg: 1 },
      { ad: '5 mg / 5 mL oral çözelti (1 mg/mL · örn. Egisit KÜB)', mgMl: 1 }
    ],
    paroksetin: [
      { ad: '33,1 mg / mL oral damla (örn. Paxotin KÜB)', mgMl: 33.1 }
    ],
    mirtazapin: [
      { ad: '15 mg / mL oral çözelti (örn. Zestat KÜB)', mgMl: 15 }
    ],
    atomoksetin: [
      { ad: '4 mg / mL oral çözelti (örn. Strattera / Setinox KÜB)', mgMl: 4 }
    ],
    risperidon: [
      { ad: '1 mg / mL oral çözelti (örn. Risperdal / Ricus KÜB)', mgMl: 1 }
    ],
    aripiprazol: [
      { ad: '1 mg / mL oral çözelti (örn. Abilify / Aripa KÜB)', mgMl: 1 }
    ],
    haloperidol: [
      { ad: '2 mg / mL oral damla (Norodol KÜB · 1 damla = 0,1 mg)', mgMl: 2, damlaMg: 0.1 }
    ],
    amisulpirid: [
      { ad: '100 mg / mL oral çözelti (Solian KÜB)', mgMl: 100 }
    ],
    zuklopentiksol: [
      { ad: '20 mg / mL oral damla (Clopixol KÜB · 1 damla = 1 mg)', mgMl: 20, damlaMg: 1 }
    ],
    valproat: [
      { ad: '57,64 mg / mL şurup (288 mg / 5 mL · Depakin KÜB)', mgMl: 57.64 },
      { ad: '40 mg / mL standart şurup (200 mg / 5 mL)', mgMl: 40 }
    ],
    karbamazepin: [
      { ad: '100 mg / 5 mL oral süspansiyon (20 mg/mL · Tegretol KÜB)', mgMl: 20 }
    ],
    okskarbazepin: [
      { ad: '60 mg / mL oral süspansiyon (Trileptal KÜB)', mgMl: 60 }
    ],
    melatonin: [
      { ad: '1 mg / mL oral çözelti (örn. Melogen KÜB)', mgMl: 1 }
    ],
    hidroksizin: [
      { ad: '2 mg / mL şurup (10 mg / 5 mL · Atarax KÜB)', mgMl: 2 },
      { ad: '50 mg / mL oral damla (Hidrax KÜB)', mgMl: 50 }
    ],
    klonazepam: [
      { ad: '2,5 mg / mL oral damla (Rivoclon KÜB · 1 damla ≈ 0,1 mg)', mgMl: 2.5, damlaMg: 0.1 }
    ],
    pregabalin: [
      { ad: '20 mg / mL oral çözelti (Lyrica KÜB)', mgMl: 20 }
    ],
    propranolol: [
      { ad: '3,75 mg / mL oral çözelti (Hemangiol KÜB)', mgMl: 3.75 }
    ],
    gabapentin: [
      { ad: '250 mg / 5 mL oral solüsyon (50 mg/mL · ABD)', mgMl: 50 }
    ]
  };

  /* ─────────────────────────────────────────────────────────────────────────
     VERİ: Doğrulanmış Pediatrik Kilo Bazlı / Kilo Bantlı Kurallar (veri-*.js)
     ───────────────────────────────────────────────────────────────────────── */
  function aralikMetin(alt, ust, birim) {
    if (Math.abs(alt - ust) < 0.01) return trSayi(alt) + ' ' + (birim || 'mg/gün');
    return trSayi(alt) + '–' + trSayi(ust) + ' ' + (birim || 'mg/gün');
  }

  var KILO_KURALLARI = {
    atomoksetin: function (kg) {
      if (kg <= 70) {
        var bas = 0.5 * kg, hedef = 1.2 * kg, maks = Math.min(1.4 * kg, 100);
        return {
          kural: '≤ 70 kg: başlangıç 0,5 mg/kg/gün · hedef 1,2 mg/kg/gün · tavan min(1,4 mg/kg/gün, 100 mg)',
          bas: trSayi(bas, 1) + ' mg/gün',
          hedef: trSayi(hedef, 1) + ' mg/gün',
          maks: trSayi(maks, 1) + ' mg/gün',
          ornekTekDoz: Math.round(bas * 2) / 2
        };
      }
      return {
        kural: '> 70 kg: sabit erişkin/büyük ergen şeması (40 → 80 → maks 100 mg/gün)',
        bas: '40 mg/gün', hedef: '80 mg/gün', maks: '100 mg/gün', ornekTekDoz: 40
      };
    },
    metilfenidat: function (kg) {
      var irAlt = 0.3 * kg, irUst = 1.0 * kg;
      var orosErgenTavan = Math.min(2 * kg, 72);
      return {
        kural: 'Hedef 0,3–1 mg/kg/gün (kısa etkili eşdeğeri) · OROS tavan: 6–12 yaş 54 mg, ≥13 yaş min(2 mg/kg, 72 mg) · IR/MR maks 60 mg/gün',
        bas: 'OROS 18 mg · MR 10 mg · IR 5 mg ×1–2',
        hedef: aralikMetin(irAlt, irUst, 'mg/gün (IR eşdeğeri)'),
        maks: '6–12 yaş OROS 54 mg · ≥13 yaş OROS ' + trSayi(orosErgenTavan, 0) + ' mg · IR/MR 60 mg',
        ornekTekDoz: 10
      };
    },
    guanfasin: function (kg) {
      var hAlt = 0.05 * kg, hUst = 0.12 * kg;
      return {
        kural: 'Başlangıç 1 mg/gün · hedef 0,05–0,12 mg/kg/gün · maksimum 6–12 yaş 4 mg/gün, 13–17 yaş kiloya göre 7 mg/gün\'e dek',
        bas: '1 mg/gün',
        hedef: aralikMetin(hAlt, Math.min(hUst, 7), 'mg/gün'),
        maks: '6–12 yaş: 4 mg/gün · 13–17 yaş: ≤ 7 mg/gün',
        ornekTekDoz: 1
      };
    },
    klonidin: function (kg) {
      var hAlt = 0.003 * kg, hUst = 0.005 * kg;
      var tavan = kg < 27 ? '≤ 0,1–0,2 mg/gün (dikkatli titrasyon)' : (kg <= 40 ? '0,2 mg/gün' : (kg <= 45 ? '0,3 mg/gün' : '0,4 mg/gün'));
      return {
        kural: 'Başlangıç 0,05 mg gece · hedef 3–5 µg/kg/gün (0,1–0,3 mg/gün) · kilo tavanı 27–40 kg: 0,2 mg · 40–45 kg: 0,3 mg · >45 kg: 0,4 mg',
        bas: '0,05 mg (gece)',
        hedef: aralikMetin(hAlt, hUst, 'mg/gün') + ' (' + trSayi(hAlt * 1000, 0) + '–' + trSayi(hUst * 1000, 0) + ' µg/gün)',
        maks: tavan,
        ornekTekDoz: 0.05
      };
    },
    modafinil: function (kg) {
      return {
        kural: 'Başlangıç 50–100 mg sabah · hedef < 30 kg: 200–300 mg/gün, ≥ 30 kg: 300–400 mg/gün',
        bas: '50–100 mg sabah',
        hedef: kg < 30 ? '200–300 mg/gün' : '300–400 mg/gün',
        maks: '400 mg/gün',
        ornekTekDoz: 50
      };
    },
    risperidon: function (kg) {
      var kucuk = kg < 20;
      return {
        kural: 'OSB irritabilite kilo bandı: < 20 kg başlangıç 0,25 mg/gün · ≥ 20 kg başlangıç 0,5 mg/gün',
        bas: kucuk ? '0,25 mg/gün (< 20 kg)' : '0,5 mg/gün (≥ 20 kg)',
        hedef: kucuk ? '0,5 mg/gün (0,5–3 mg)' : '1 mg/gün (0,5–3 mg/gün)',
        maks: '6 mg/gün (> 3 mg üzerinde EPS belirgin artar)',
        ornekTekDoz: kucuk ? 0.25 : 0.5
      };
    },
    aripiprazol: function (kg) {
      var kucuk = kg < 50;
      return {
        kural: 'Başlangıç 2 mg/gün (duyarlı çocukta 1 mg) · Tourette kilo bandı: < 50 kg hedef 5 mg (maks 10 mg), ≥ 50 kg hedef 10 mg (maks 20 mg)',
        bas: '2 mg/gün (veya 1 mg)',
        hedef: kucuk ? 'Tourette/irritabilite: 5 mg/gün · psikoz/mani: 10 mg' : 'Tourette/psikoz/mani: 10 mg/gün (irritabilite: 5–10 mg)',
        maks: 'İrritabilite 15 mg · Tourette ' + (kucuk ? '10 mg (< 50 kg)' : '20 mg (≥ 50 kg)') + ' · Psikoz/mani 30 mg',
        ornekTekDoz: 2
      };
    },
    haloperidol: function (kg) {
      var tikAlt = 0.05 * kg, tikUst = 0.075 * kg, psiUst = 0.15 * kg;
      return {
        kural: '3–12 yaş (15–40 kg): başlangıç 0,25–0,5 mg/gün · tik/davranış 0,05–0,075 mg/kg/gün · psikoz 0,05–0,15 mg/kg/gün',
        bas: '0,25–0,5 mg/gün (2–3 doza bölünmüş)',
        hedef: 'Tik: ' + aralikMetin(tikAlt, tikUst, 'mg/gün') + ' · Psikoz: ' + aralikMetin(tikAlt, psiUst, 'mg/gün'),
        maks: trSayi(Math.min(0.15 * kg, 6), 2) + ' mg/gün (ergende ≤ 6–10 mg/gün)',
        ornekTekDoz: 0.25
      };
    },
    paliperidon: function (kg) {
      return {
        kural: 'Ergen şizofreni kilo bandı: < 51 kg maksimum 6 mg/gün · ≥ 51 kg maksimum 12 mg/gün',
        bas: '3 mg/gün (sabah)',
        hedef: '3–6 mg/gün',
        maks: kg < 51 ? '6 mg/gün (< 51 kg)' : '12 mg/gün (≥ 51 kg)',
        ornekTekDoz: 3
      };
    },
    ziprasidon: function (kg) {
      return {
        kural: 'Bipolar mani pediatrik kilo bandı: < 45 kg hedef/maks 60–80 mg/gün · ≥ 45 kg hedef/maks 80–160 mg/gün (yemekle)',
        bas: '20 mg/gün (yemekle)',
        hedef: kg < 45 ? '60–80 mg/gün (< 45 kg)' : '80–160 mg/gün (≥ 45 kg)',
        maks: kg < 45 ? '80 mg/gün (< 45 kg)' : '160 mg/gün (≥ 45 kg)',
        ornekTekDoz: 20
      };
    },
    pimozid: function (kg) {
      var bas = Math.min(Math.max(0.05 * kg, 0.5), 2);
      var maks = Math.min(0.2 * kg, 10);
      return {
        kural: 'Başlangıç 0,05 mg/kg gece (0,5–1 mg) · maksimum min(0,2 mg/kg/gün, 10 mg/gün)',
        bas: trSayi(0.05 * kg, 2) + ' mg gece (pratikte 0,5–1 mg)',
        hedef: '2–4 mg/gün',
        maks: trSayi(maks, 1) + ' mg/gün',
        ornekTekDoz: Math.round(bas * 2) / 2
      };
    },
    klorpromazin: function (kg) {
      return {
        kural: 'Başlangıç 0,5 mg/kg/doz (4–6 saatte bir; pratikte 10–25 mg ×2–3) · yaş tavanı <5 yaş 40 mg, 5–12 yaş 75 mg/gün',
        bas: trSayi(0.5 * kg, 1) + ' mg/doz (pratikte 10–25 mg ×2–3)',
        hedef: 'Çocuk: 50–100 mg/gün · Ergen: 100–400 mg/gün',
        maks: '<5 yaş: 40 mg · 5–12 yaş: 75 mg (ağır yatan olguda 200 mg)',
        ornekTekDoz: Math.min(25, Math.round(0.5 * kg))
      };
    },
    venlafaksin: function (kg) {
      var maks = kg < 25 ? '≤ 112,5 mg/gün (düşük tartı)' : (kg <= 39 ? '112,5 mg/gün (25–39 kg)' : (kg <= 49 ? '150 mg/gün (40–49 kg)' : '225 mg/gün (≥ 50 kg)'));
      return {
        kural: 'Başlangıç 37,5 mg/gün · kilo bandı tavanı: 25–39 kg 112,5 mg · 40–49 kg 150 mg · ≥ 50 kg 225 mg/gün',
        bas: '37,5 mg/gün (sabah, yemekle)',
        hedef: '75–150 mg/gün',
        maks: maks,
        ornekTekDoz: 37.5
      };
    },
    bupropion: function (kg) {
      var hAlt = 3 * kg, hUst = Math.min(6 * kg, 300), maks = Math.min(6 * kg, 300);
      return {
        kural: 'Ergen başlangıç 150 mg/gün (~3 mg/kg/gün) · hedef 3–6 mg/kg/gün · tavan min(6 mg/kg/gün, 300 mg)',
        bas: '150 mg/gün sabah (~' + trSayi(3 * kg, 0) + ' mg)',
        hedef: aralikMetin(Math.min(hAlt, 300), hUst, 'mg/gün'),
        maks: trSayi(maks, 0) + ' mg/gün',
        ornekTekDoz: 150
      };
    },
    klomipramin: function (kg) {
      var hAlt = 2 * kg, hUst = Math.min(3 * kg, 200), maks = Math.min(3 * kg, 200);
      return {
        kural: 'Başlangıç 25 mg/gün gece · hedef 2–3 mg/kg/gün · tavan min(3 mg/kg/gün, 200 mg)',
        bas: '25 mg/gün (gece, yemekle)',
        hedef: aralikMetin(Math.min(hAlt, 200), hUst, 'mg/gün'),
        maks: trSayi(maks, 0) + ' mg/gün',
        ornekTekDoz: 25
      };
    },
    imipramin: function (kg) {
      var maks611 = Math.min(2.5 * kg, 50), maks12 = Math.min(2.5 * kg, 75);
      return {
        kural: 'Başlangıç 25 mg gece · tavan 2,5 mg/kg/gün (6–11 yaş maks 50 mg · ≥ 12 yaş maks 75 mg)',
        bas: '25 mg (yatmadan 1 saat önce)',
        hedef: '6–11 yaş: 25–50 mg · ≥ 12 yaş: 25–75 mg',
        maks: '6–11 yaş: ' + trSayi(maks611, 0) + ' mg · ≥ 12 yaş: ' + trSayi(maks12, 0) + ' mg/gün',
        ornekTekDoz: 25
      };
    },
    amitriptilin: function (kg) {
      var bas = 0.25 * kg, maks = Math.min(1.5 * kg, 100);
      return {
        kural: 'Başlangıç 0,25 mg/kg gece (~10 mg) · maksimum min(1,5 mg/kg/gün, 100 mg/gün)',
        bas: trSayi(bas, 1) + ' mg gece (pratikte ~10 mg)',
        hedef: 'Ağrı/migren: 10–50 mg · Ergen depresyon: 50–100 mg/gün',
        maks: trSayi(maks, 0) + ' mg/gün',
        ornekTekDoz: 10
      };
    },
    lityum: function (kg) {
      var bas = kg < 20 ? '< 20 kg: uzman değerlendirmesi (serum düzeyi odaklı düşük doz)' : (kg <= 30 ? '300 mg ×2 (600 mg/gün)' : '300 mg ×3 (900 mg/gün)');
      return {
        kural: '≥ 7 yaş kilo bandı: 20–30 kg başlangıç 300 mg ×2 · > 30 kg başlangıç 300 mg ×3 · doz her zaman 12. saat serum düzeyiyle belirlenir',
        bas: bas,
        hedef: 'Akut mani: 0,8–1,2 mEq/L · Sürdürüm: 0,6–1,0 mEq/L',
        maks: 'Serum düzeyi ≤ 1,2 mEq/L',
        ornekTekDoz: 300
      };
    },
    valproat: function (kg) {
      var bAlt = 10 * kg, bUst = 15 * kg, hAlt = 20 * kg, hUst = 30 * kg, maks = 60 * kg;
      return {
        kural: 'Başlangıç 10–15 mg/kg/gün (2 doza bölünmüş) · olağan hedef 20–30 mg/kg/gün (düzey 50–100 µg/mL) · tavan 60 mg/kg/gün',
        bas: aralikMetin(bAlt, bUst, 'mg/gün') + ' (2 doza bölünmüş)',
        hedef: aralikMetin(hAlt, hUst, 'mg/gün') + ' (50–100 µg/mL)',
        maks: trSayi(maks, 0) + ' mg/gün',
        ornekTekDoz: Math.round((bAlt / 2) / 25) * 25 || Math.round(bAlt / 2)
      };
    },
    okskarbazepin: function (kg) {
      var bAlt = Math.min(8 * kg, 600), bUst = Math.min(10 * kg, 600);
      var hAlt = Math.min(20 * kg, 2100), hUst = Math.min(30 * kg, 2100);
      return {
        kural: 'Başlangıç 8–10 mg/kg/gün ikiye bölünmüş (≤ 600 mg/gün) · hedef 20–30 mg/kg/gün · tavan 900–2100 mg/gün',
        bas: aralikMetin(bAlt, bUst, 'mg/gün') + ' (2 doza bölünmüş)',
        hedef: aralikMetin(hAlt, hUst, 'mg/gün'),
        maks: 'Kiloya göre 900–2100 mg/gün',
        ornekTekDoz: Math.round(bAlt / 2)
      };
    },
    topiramat: function (kg) {
      var bAlt = 1 * kg, bUst = Math.min(3 * kg, 25), hAlt = 5 * kg, hUst = Math.min(9 * kg, 400);
      return {
        kural: 'Ek tedavi başlangıç 1–3 mg/kg/gün (≤ 25 mg gece) · hedef 5–9 mg/kg/gün · migren (≥12y) hedef 100 mg/gün',
        bas: aralikMetin(Math.min(bAlt, 25), Math.max(Math.min(bAlt, 25), bUst), 'mg/gece'),
        hedef: 'Ek tedavi: ' + aralikMetin(Math.min(hAlt, 400), hUst, 'mg/gün') + ' · Migren: 100 mg/gün',
        maks: '400 mg/gün (ek tedavi)',
        ornekTekDoz: Math.min(25, Math.max(15, Math.round(bAlt)))
      };
    },
    gabapentin: function (kg) {
      var bAlt = 10 * kg, bUst = 15 * kg, hAlt = 25 * kg, hUst = 35 * kg, maks = Math.min(50 * kg, 3600);
      return {
        kural: '< 12 yaş: başlangıç 10–15 mg/kg/gün (3 doza bölünmüş) · hedef 5–11 yaş 25–35 mg/kg/gün (3–4 yaş 40 mg/kg/gün) · maks 50 mg/kg/gün',
        bas: aralikMetin(bAlt, bUst, 'mg/gün') + ' (3 doza bölünmüş)',
        hedef: aralikMetin(hAlt, hUst, 'mg/gün') + ' (≥12 yaş: erişkin şeması)',
        maks: trSayi(maks, 0) + ' mg/gün',
        ornekTekDoz: Math.round(bAlt / 3)
      };
    },
    hidroksizin: function (kg) {
      var tek = 0.5 * kg, gAlt = 1 * kg, gUst = Math.min(2 * kg, 100);
      var maks = kg <= 40 ? (2 * kg) : 100;
      return {
        kural: 'Tek doz 0,5 mg/kg · günlük 1–2 mg/kg/gün bölünmüş · TİTCK/EMA tavanı ≤ 40 kg: 2 mg/kg/gün, > 40 kg: 100 mg/gün',
        bas: trSayi(tek, 1) + ' mg/doz (genellikle 10–12,5 mg gece)',
        hedef: aralikMetin(Math.min(gAlt, maks), Math.min(gUst, maks), 'mg/gün (bölünmüş)'),
        maks: trSayi(maks, 0) + ' mg/gün',
        ornekTekDoz: Math.round(tek * 2) / 2
      };
    },
    diazepam: function (kg) {
      var bAlt = 0.1 * kg, bUst = 0.3 * kg, maks = Math.min(0.8 * kg, 30);
      return {
        kural: 'Başlangıç 0,1–0,3 mg/kg/gün (2–3 doza bölünmüş) · maksimum min(0,8 mg/kg/gün, 30 mg/gün)',
        bas: aralikMetin(bAlt, bUst, 'mg/gün (bölünmüş)'),
        hedef: 'Çocuk: 2–10 mg/gün · Ergen: 4–20 mg/gün',
        maks: trSayi(maks, 1) + ' mg/gün',
        ornekTekDoz: Math.max(1, Math.round(bAlt / 2 * 2) / 2)
      };
    },
    lorazepam: function (kg) {
      var aAlt = Math.min(0.05 * kg, 2), aUst = Math.min(0.1 * kg, 2);
      return {
        kural: 'Akut ajitasyon: 0,05–0,1 mg/kg/doz (maks 2 mg/doz) · Anksiyete: 0,25–0,5 mg ×1–2',
        bas: 'Akut ajitasyon: ' + aralikMetin(aAlt, aUst, 'mg/doz') + ' · Anksiyete: 0,25–0,5 mg',
        hedef: 'Anksiyete: 0,5–2 mg/gün · Katatoni: 3–8 mg/gün',
        maks: 'Akut tek doz: 2 mg · Günlük anksiyete: ≤ 4 mg',
        ornekTekDoz: Math.round(aAlt * 4) / 4 || 0.25
      };
    },
    klonazepam: function (kg) {
      return {
        kural: 'Başlangıç 0,25 mg gece veya ~0,01 mg/kg/gün · hedef 0,25–1 mg/gün (2 doza bölünmüş)',
        bas: trSayi(0.01 * kg, 2) + ' mg/gün veya 0,25 mg gece',
        hedef: '0,25–1 mg/gün',
        maks: 'Anksiyetede genellikle ≤ 2 mg/gün',
        ornekTekDoz: 0.25
      };
    },
    propranolol: function (kg) {
      return {
        kural: 'Ergen akatizi başlangıç 10 mg ×1–2 · hedef 20–40 mg/gün · tavan min(2 mg/kg/gün, 80 mg/gün)',
        bas: '10 mg ×1–2',
        hedef: '20–40 mg/gün (2–3 doza bölünmüş)',
        maks: trSayi(Math.min(2 * kg, 80), 0) + ' mg/gün',
        ornekTekDoz: 10
      };
    }
  };

  /* Yardımcılar: Form ve Onay Yaşı Çözümleme */
  function ilacFormOzellikleri(ilac) {
    var kub = (window.TR_KUB || {})[ilac.id] || {};
    var kayStr = (kub.kaynaklar || []).map(function (k) { return (k.form || '') + ' ' + (k.urun || ''); }).join(' ');
    var birlesik = (ilac.form || '') + ' ' + kayStr;
    var sivi = !!SIVI_FORMLAR[ilac.id] || /solüsyon|şurup|süspansiyon|oral çözelti|oral konsantre|damla/i.test(birlesik);
    var odt = /ağızda dağılan|ağızda çözünür|dilaltı|dil altı|çiğneme|suda dağılan|serpme|efervesan/i.test(birlesik);
    var kapsulAcilir = false;
    var pedNot = ((ilac.ped && ilac.ped.not) || []).join(' ');
    if (/kapsül açılıp|serpilebilir/i.test(pedNot)) kapsulAcilir = true;
    var depo = (window.DEPOLAR || []).some(function (d) { return d.oral === ilac.id; });
    return {
      sivi: sivi,
      odt: odt || kapsulAcilir,
      kolayYutma: sivi || odt || kapsulAcilir,
      depo: depo
    };
  }

  function metinYasAralik(t) {
    t = String(t || '');
    if (/tüm yaşlar|yenidoğandan/i.test(t)) return { min: 0, max: 18 };
    var m = t.match(/(\d+)\s*[–-]\s*(\d+)\s*yaş/);
    if (m) return { min: +m[1], max: Math.min(18, +m[2]) };
    m = t.match(/[≥>]\s*(\d+)\s*(yaş|ay)/);
    if (m) return { min: m[2] === 'ay' ? +m[1] / 12 : +m[1], max: 18 };
    m = t.match(/(\d+)\s*yaş(ından büyük| ve üstü)/);
    if (m) return { min: +m[1], max: 18 };
    if (/^ergen/i.test(t)) return { min: 12, max: 18 };
    return null;
  }

  function ilacEnKucukPedYas(ilac) {
    var kub = (window.TR_KUB || {})[ilac.id] || {};
    var adaylar = [];
    (ilac.onay || []).forEach(function (o) {
      var a = metinYasAralik(o[1]);
      if (a) adaylar.push(a);
    });
    (kub.pediatrik || []).forEach(function (x) {
      var b = String(x).indexOf(' · ');
      var a = metinYasAralik(b < 0 ? '' : String(x).slice(b + 3));
      if (a) adaylar.push(a);
    });
    if (!adaylar.length) return null;
    var enAz = Math.min.apply(null, adaylar.map(function (a) { return a.min; }));
    var enCok = Math.max.apply(null, adaylar.map(function (a) { return a.max; }));
    return { min: enAz, max: enCok, araliklar: adaylar };
  }

  function ilacYastaOnayliMi(ilac, yas) {
    if (yas == null || yas < 0) return true;
    var bilgi = ilacEnKucukPedYas(ilac);
    if (!bilgi) return false;
    return bilgi.araliklar.some(function (a) { return a.min <= yas && yas <= a.max; });
  }

  function dusukCypRiskiMi(ilac) {
    var m = (window.METAB || {})[ilac.id];
    if (!m) return true;
    var ortaGucluInh = Object.keys(m.inh || {}).some(function (e) { return m.inh[e] >= 2; });
    var ortaGucluInd = Object.keys(m.ind || {}).some(function (e) { return m.ind[e] >= 2; });
    return !ortaGucluInh && !ortaGucluInd;
  }

  function toplamProfilYuku(ilac) {
    var p = ilac.profil || {};
    return Object.keys(p).reduce(function (t, k) { return t + (p[k] || 0); }, 0);
  }

  /* ═════════════════════════════════════════════════════════════════════════
     1. SAYFA: KLİNİK İLAÇ SEÇİCİ VE YAN ETKİDEN KAÇINMA MATRİSİ (#/secici)
     ═════════════════════════════════════════════════════════════════════════ */
  var SECICI_SENARYOLAR = [
    { id: 'kilo-dostu', baslik: '⚖️ Kilo / Metabolik Dostu', acik: 'Kilo artışı puanı ≤ 1 olan ilaçlar', uygula: function (d) { d.kacin = { kilo: 1 }; } },
    { id: 'qt-guvenli', baslik: '💓 QTc Güvenli (QT = 0)', acik: 'Göreli QT uzaması puanı 0 olanlar', uygula: function (d) { d.kacin = { qt: 0 }; } },
    { id: 'sedasyonsuz', baslik: '☀️ Sedasyon Yapmayan', acik: 'Gündüz sedasyon puanı 0 olanlar', uygula: function (d) { d.kacin = { sed: 0 }; } },
    { id: 'prolaktin-koruyucu', baslik: '🧬 Prolaktin Koruyucu AP', acik: 'Antipsikotikler içinde prolaktin puanı 0 olanlar', uygula: function (d) { d.sinif = 'ap'; d.kacin = { prl: 0 }; } },
    { id: 'kolay-yutma', baslik: '💧 Yutma Kolaylığı (Sıvı / ODT)', acik: 'Şurup, damla, çözelti, ağızda dağılan veya serpilebilir formlar', uygula: function (d) { d.kolayYutma = true; } },
    { id: 'dusuk-cyp', baslik: '🛡️ Düşük CYP Etkileşimi', acik: 'Orta/güçlü CYP450 inhibisyonu veya indüksiyonu yapmayanlar', uygula: function (d) { d.dusukCyp = true; } },
    { id: 'tr-pediatrik', baslik: '🇹🇷 Türkiye Pediatrik KÜB', acik: 'Türkiye KÜB özetinde pediatrik endikasyonu bulunanlar', uygula: function (d) { d.trPed = true; } },
    { id: 'dusuk-kesilme', baslik: '🌿 Kesilme Riski Düşük', acik: 'Kesilme belirtisi riski 0–1 olanlar', uygula: function (d) { d.kacin = { kes: 1 }; } }
  ];

  var KACINMA_KRITERLERI = [
    { k: 'kilo', maks: 1, etiket: 'Kilo artışı az (≤1)' },
    { k: 'sed', maks: 1, etiket: 'Sedasyon az (≤1)' },
    { k: 'qt', maks: 0, etiket: 'QT uzaması yok (=0)' },
    { k: 'eps', maks: 1, etiket: 'EPS / akatizi az (≤1)' },
    { k: 'prl', maks: 0, etiket: 'Prolaktin artışı yok (=0)' },
    { k: 'ach', maks: 0, etiket: 'Antikolinerjik yok (=0)' },
    { k: 'akt', maks: 1, etiket: 'Aktivasyon / uykusuzluk az (≤1)' },
    { k: 'istah', maks: 1, etiket: 'İştah azalması az (≤1)' },
    { k: 'kv', maks: 1, etiket: 'Ortostatik / KV etki az (≤1)' },
    { k: 'kes', maks: 1, etiket: 'Kesilme riski düşük (≤1)' }
  ];

  function varsayilanSeciciDurum() {
    return {
      sinif: 'hepsi',
      yas: -1,
      kolayYutma: false,
      trRuhsat: false,
      pedOnay: false,
      trPed: false,
      dusukCyp: false,
      depoVar: false,
      kacin: {},
      sirala: 'sinif',
      aktifSenaryo: ''
    };
  }

  var seciciDurum = varsayilanSeciciDurum();

  function sayfaSecici(altParam) {
    var icerik = document.getElementById('icerik');
    if (!icerik) return;
    if (altParam) {
      var sen = SECICI_SENARYOLAR.find(function (s) { return s.id === altParam; });
      if (sen) {
        seciciDurum = varsayilanSeciciDurum();
        seciciDurum.aktifSenaryo = sen.id;
        sen.uygula(seciciDurum);
      }
    }

    var siniflar = window.SINIFLAR || {};
    var h = '<section class="kart bolum pr-secici-ust-kart">' +
      '<div class="pr-secici-baslik-satir">' +
        '<div>' +
          '<h2>Klinik İlaç Seçici ve Yan Etkiden Kaçınma Matrisi</h2>' +
          '<div class="alt-baslik">Hastanın klinik önceliklerine, kaçınılması gereken yan etkilere, yutma şekline, CYP etkileşim yüküne ve onay yaşına göre 71 ilacı daraltın.</div>' +
        '</div>' +
        '<button type="button" class="pr-eylem-btn" id="prSeciciSifirla">↺ Filtreleri Sıfırla</button>' +
      '</div>' +
      '<div class="cagri bilgi" style="margin-bottom:14px">' +
        '<div><b>Karar destek notu:</b> Bu süzgeç yeni klinik iddia üretmez; rehberdeki doğrulanmış göreli yan etki puanlarını (0–3), form bilgilerini, CYP450 kayıtlarını ve FDA/Türkiye KÜB onay yaşlarını çok ölçütlü olarak süzer. Klinik seçim her zaman hastanın tanısı ve güncel KÜB ile doğrulanmalıdır.</div>' +
      '</div>' +

      '<div class="alt-b" style="margin-top:0">Hızlı klinik senaryolar (tek tıkla uygula)</div>' +
      '<div class="pr-senaryo-izgara" id="prSenaryoIzgara">' +
        SECICI_SENARYOLAR.map(function (s) {
          var ak = seciciDurum.aktifSenaryo === s.id;
          return '<button type="button" class="pr-senaryo-kart' + (ak ? ' aktif' : '') + '" data-senaryo="' + esc(s.id) + '" aria-pressed="' + (ak ? 'true' : 'false') + '">' +
            '<b>' + esc(s.baslik) + '</b><small>' + esc(s.acik) + '</small></button>';
        }).join('') +
      '</div>' +

      '<div class="pr-secici-panel">' +
        '<div class="pr-secici-grup">' +
          '<span class="pr-secici-etiket">1. Farmakolojik sınıf</span>' +
          '<div class="cipler" id="prSeciciSinif">' +
            '<button type="button" class="cip' + (seciciDurum.sinif === 'hepsi' ? ' aktif' : '') + '" data-sinif="hepsi">Tümü (71)</button>' +
            Object.keys(siniflar).map(function (sk) {
              var s = siniflar[sk];
              return '<button type="button" class="cip' + (seciciDurum.sinif === sk ? ' aktif' : '') + '" data-sinif="' + esc(sk) + '" style="--sinif:' + s.renk + '"><i class="nokta"></i>' + esc(s.ad) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="pr-secici-grup">' +
          '<span class="pr-secici-etiket">2. Kaçınılacak yan etkiler (birden çok seçilebilir)</span>' +
          '<div class="pr-kacin-izgara" id="prSeciciKacin">' +
            KACINMA_KRITERLERI.map(function (kr) {
              var secili = Object.prototype.hasOwnProperty.call(seciciDurum.kacin, kr.k);
              return '<button type="button" class="pr-kacin-cip' + (secili ? ' aktif' : '') + '" data-k="' + esc(kr.k) + '" data-maks="' + kr.maks + '" aria-pressed="' + (secili ? 'true' : 'false') + '">' +
                '<span class="pr-kacin-ikon">' + (secili ? '✓' : '+') + '</span>' + esc(kr.etiket) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="pr-secici-iki">' +
          '<div class="pr-secici-grup">' +
            '<span class="pr-secici-etiket">3. Form, metabolizma ve ruhsat özellikleri</span>' +
            '<div class="pr-ozellik-cipler" id="prSeciciOzellik">' +
              [
                ['kolayYutma', '💧 Sıvı / Damla / ODT / Serpme'],
                ['dusukCyp', '🛡️ Düşük CYP Etkileşimi'],
                ['trRuhsat', '🇹🇷 Türkiye\'de Ruhsatlı'],
                ['pedOnay', '🧒 Pediatrik Onaylı (FDA/TR)'],
                ['trPed', '📋 Türkiye Pediatrik KÜB'],
                ['depoVar', '💉 Uzun Etkili Depo Formu Var']
              ].map(function (oz) {
                var ak = !!seciciDurum[oz[0]];
                return '<button type="button" class="pr-kacin-cip ozellik' + (ak ? ' aktif' : '') + '" data-oz="' + oz[0] + '" aria-pressed="' + (ak ? 'true' : 'false') + '">' + esc(oz[1]) + '</button>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="pr-secici-grup pr-secici-sag-kontroller">' +
            '<div>' +
              '<label class="pr-secici-etiket" for="prSeciciYas">4. Pediatrik onay yaşı süzgeci: <b id="prSeciciYasEt">' + (seciciDurum.yas < 0 ? 'Yaş sınırı yok' : seciciDurum.yas + ' yaşta onaylı') + '</b></label>' +
              '<div class="pr-yas-satir">' +
                '<input type="range" id="prSeciciYas" min="-1" max="18" step="1" value="' + seciciDurum.yas + '">' +
                '<button type="button" class="cip" id="prSeciciYasTemizle">Tümü</button>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<label class="pr-secici-etiket" for="prSeciciSirala">5. Sıralama ölçütü</label>' +
              '<select id="prSeciciSirala">' +
                [
                  ['sinif', 'Farmakolojik sınıf sırası'],
                  ['yuk', 'En düşük toplam yan etki yükü'],
                  ['t12kisa', 'En kısa yarı ömür (t½ ↑)'],
                  ['t12uzun', 'En uzun yarı ömür (t½ ↓)'],
                  ['ad', 'Alfabetik (A → Z)']
                ].map(function (sr) {
                  return '<option value="' + sr[0] + '"' + (seciciDurum.sirala === sr[0] ? ' selected' : '') + '>' + esc(sr[1]) + '</option>';
                }).join('') +
              '</select>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +
    '<section id="prSeciciSonucAlan" aria-live="polite"></section>';

    icerik.innerHTML = h;
    seciciSonuclariCiz();
    seciciEtkilesimBagla();
  }

  function seciciFiltrele() {
    var sira = ['ad', 'dehb', 'ap', 'dd', 'anks', 'diger'];
    var eslesen = (window.ILACLAR || []).filter(function (il) {
      if (seciciDurum.sinif !== 'hepsi' && il.sinif !== seciciDurum.sinif) return false;
      var kub = (window.TR_KUB || {})[il.id] || {};
      var fOz = ilacFormOzellikleri(il);
      if (seciciDurum.kolayYutma && !fOz.kolayYutma) return false;
      if (seciciDurum.dusukCyp && !dusukCypRiskiMi(il)) return false;
      if (seciciDurum.trRuhsat && kub.ruhsatsiz) return false;
      if (seciciDurum.pedOnay && !((il.onay && il.onay.length) || (kub.pediatrik && kub.pediatrik.length))) return false;
      if (seciciDurum.trPed && !(kub.pediatrik && kub.pediatrik.length)) return false;
      if (seciciDurum.depoVar && !fOz.depo) return false;
      if (seciciDurum.yas >= 0 && !ilacYastaOnayliMi(il, seciciDurum.yas)) return false;

      var p = il.profil || {};
      var kAnahtarlar = Object.keys(seciciDurum.kacin);
      for (var n = 0; n < kAnahtarlar.length; n++) {
        var k = kAnahtarlar[n];
        var izin = seciciDurum.kacin[k];
        var deger = k === 'kes' ? ((il.kesme && il.kesme.risk) || 0) : (p[k] || 0);
        if (deger > izin) return false;
      }
      return true;
    });

    eslesen.sort(function (a, b) {
      if (seciciDurum.sirala === 'yuk') return toplamProfilYuku(a) - toplamProfilYuku(b) || a.ad.localeCompare(b.ad, 'tr');
      if (seciciDurum.sirala === 't12kisa') return (a.t12s || 999) - (b.t12s || 999) || a.ad.localeCompare(b.ad, 'tr');
      if (seciciDurum.sirala === 't12uzun') return (b.t12s || 0) - (a.t12s || 0) || a.ad.localeCompare(b.ad, 'tr');
      if (seciciDurum.sirala === 'ad') return a.ad.localeCompare(b.ad, 'tr');
      return sira.indexOf(a.sinif) - sira.indexOf(b.sinif) || a.ad.localeCompare(b.ad, 'tr');
    });
    return eslesen;
  }

  function seciciSonuclariCiz() {
    var alan = document.getElementById('prSeciciSonucAlan');
    if (!alan) return;
    var liste = seciciFiltrele();
    var kitle = aktifKitle();
    var karsSecili = (window.PR_KARS && window.PR_KARS.liste) ? window.PR_KARS.liste() : [];
    var kAnahtarlar = Object.keys(seciciDurum.kacin);

    if (!liste.length) {
      alan.innerHTML = '<div class="kart bos"><b>Bu ölçütlerin tümünü aynı anda karşılayan ilaç bulunamadı.</b><p style="margin-top:6px">Kaçınma ölçütlerinden birini gevşetin, yaş kaydırıcısını sıfırlayın veya <button type="button" class="pr-metin- dugme" id="prSeciciBosSifirla" style="color:var(--vurgu);border:0;background:none;font-weight:700;text-decoration:underline">tüm filtreleri temizleyin</button>.</p></div>';
      var bSif = document.getElementById('prSeciciBosSifirla');
      if (bSif) bSif.onclick = function () { seciciDurum = varsayilanSeciciDurum(); sayfaSecici(); };
      return;
    }

    var h = '<div class="pr-secici-ozet-bar">' +
      '<span><b>' + liste.length + '</b> / ' + (window.ILACLAR || []).length + ' ilaç eşleşti · Gösterilen doz: <b>' + (kitle === 'eri' ? 'Erişkin' : 'Çocuk-ergen') + '</b></span>' +
      '<span class="kucuk">Kartlardaki <b>⚖</b> düğmesiyle en fazla 3 ilacı yan yana radarla karşılaştırın.</span>' +
    '</div>' +
    '<div class="pr-secici-sonuc-izgara">';

    liste.forEach(function (il) {
      var sRenk = (window.SINIFLAR && window.SINIFLAR[il.sinif]) ? window.SINIFLAR[il.sinif].renk : 'var(--vurgu)';
      var sAd = (window.SINIFLAR && window.SINIFLAR[il.sinif]) ? window.SINIFLAR[il.sinif].ad : il.sinif;
      var fOz = ilacFormOzellikleri(il);
      var kub = (window.TR_KUB || {})[il.id] || {};
      var rec = (window.RECETE || {})[il.id];
      var ekIz = (window.EK_IZLEM || {})[il.id];
      var yasBilgi = ilacEnKucukPedYas(il);
      var dozBilgi = (il[kitle] && il[kitle].bas) ? il[kitle].bas : '—';
      var kOn = karsSecili.indexOf(il.id) >= 0;

      var rozetler = [];
      if (fOz.sivi) rozetler.push('<span class="pr-secici-rozet sivi">💧 Sıvı / Damla</span>');
      if (fOz.odt) rozetler.push('<span class="pr-secici-rozet odt">🫧 ODT / Kolay yutma</span>');
      if (fOz.depo) rozetler.push('<span class="pr-secici-rozet depo">💉 Depo formu var</span>');
      if (dusukCypRiskiMi(il)) rozetler.push('<span class="pr-secici-rozet iyi">🛡️ Düşük CYP yükü</span>');
      if (yasBilgi) rozetler.push('<span class="pr-secici-rozet onay">🧒 ≥ ' + trSayi(yasBilgi.min, yasBilgi.min < 1 ? 1 : 0) + ' yaş onay</span>');
      if (kub.ruhsatsiz) rozetler.push('<span class="pr-secici-rozet uyari">TR ruhsatsız</span>');
      if (rec && window.RECETE_LISTE && window.RECETE_LISTE[rec.tur]) {
        if (rec.tur === 'kirmizi' || rec.tur === 'yesil') {
          rozetler.push('<span class="pr-mini-hap ' + rec.tur + '">' + esc(window.RECETE_LISTE[rec.tur].ad) + '</span>');
        }
      }
      if (ekIz) rozetler.push('<span class="pr-secici-rozet uyari" title="TİTCK Ek İzlemeye Tabi İlaç">▼ Ek izlem</span>');

      // Mini yan etki göstergesi (en kritik 5 eksen + aktif kaçınma eksenleri)
      var gosterEksenler = ['sed', 'kilo', 'qt', 'eps', 'akt'];
      kAnahtarlar.forEach(function (k) { if (gosterEksenler.indexOf(k) < 0) gosterEksenler.unshift(k); });
      gosterEksenler = gosterEksenler.slice(0, 6);
      var kisaEtiket = { sed: 'Sed', kilo: 'Kilo', qt: 'QT', eps: 'EPS', prl: 'Prl', ach: 'AKol', akt: 'Akt', istah: 'İştah', kv: 'KV', gis: 'GİS', kes: 'Kes' };

      var miniPiller = gosterEksenler.map(function (ek) {
        var v = ek === 'kes' ? ((il.kesme && il.kesme.risk) || 0) : ((il.profil && il.profil[ek]) || 0);
        var aranan = Object.prototype.hasOwnProperty.call(seciciDurum.kacin, ek);
        return '<span class="pr-secici-pip d' + v + (aranan ? ' vurgulu' : '') + '" title="' + esc((window.PROFIL_ETIKET && window.PROFIL_ETIKET[ek]) || ek) + ': ' + v + '/3">' +
          esc(kisaEtiket[ek] || ek) + ' <b>' + v + '</b></span>';
      }).join('');

      h += '<article class="kart pr-secici-kart" style="--sinif:' + sRenk + '">' +
        '<div class="pr-sk-bas">' +
          '<div>' +
            '<span class="pr-sk-sinif"><i class="nokta"></i>' + esc(sAd) + ' · ' + esc(il.altSinif || '') + '</span>' +
            '<h3><a href="#/ilac/' + esc(il.id) + '">' + esc(il.ad) + '</a></h3>' +
          '</div>' +
          '<div class="pr-sk-butonlar">' +
            '<button type="button" class="pr-eylem-btn kucuk-btn' + (kOn ? ' aktif' : '') + '" data-secici-kars="' + esc(il.id) + '" title="Yan yana karşılaştırmaya ekle/çıkar">⚖' + (kOn ? ' ✓' : '') + '</button>' +
            '<button type="button" class="pr-eylem-btn kucuk-btn" data-secici-cyp="' + esc(il.id) + '" title="Çoklu ilaç CYP450 ve kümülatif yük kontrolörüne ekle">CYP</button>' +
          '</div>' +
        '</div>' +
        (rozetler.length ? '<div class="pr-secici-rozetler">' + rozetler.join('') + '</div>' : '') +
        '<div class="pr-secici-meta">' +
          '<div><small>Başlangıç (' + (kitle === 'eri' ? 'erişkin' : 'çocuk/ergen') + ')</small><b>' + esc(dozBilgi) + '</b></div>' +
          '<div><small>Yarı ömür (t½)</small><b>' + esc(il.t12) + '</b></div>' +
        '</div>' +
        '<div class="pr-secici-piller">' + miniPiller + '</div>' +
      '</article>';
    });

    h += '</div>';
    alan.innerHTML = h;
  }

  function seciciEtkilesimBagla() {
    var sifirla = document.getElementById('prSeciciSifirla');
    if (sifirla) sifirla.onclick = function () {
      seciciDurum = varsayilanSeciciDurum();
      history.replaceState(null, '', '#/secici');
      sayfaSecici();
    };
    var senIzgara = document.getElementById('prSenaryoIzgara');
    if (senIzgara) senIzgara.onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-senaryo]');
      if (!b) return;
      var id = b.dataset.senaryo;
      if (seciciDurum.aktifSenaryo === id) {
        seciciDurum = varsayilanSeciciDurum();
        history.replaceState(null, '', '#/secici');
      } else {
        var sen = SECICI_SENARYOLAR.find(function (x) { return x.id === id; });
        if (sen) {
          seciciDurum = varsayilanSeciciDurum();
          seciciDurum.aktifSenaryo = id;
          sen.uygula(seciciDurum);
          history.replaceState(null, '', '#/secici/' + id);
        }
      }
      sayfaSecici();
    };
    var sinifKap = document.getElementById('prSeciciSinif');
    if (sinifKap) sinifKap.onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-sinif]');
      if (!b) return;
      seciciDurum.sinif = b.dataset.sinif;
      seciciDurum.aktifSenaryo = '';
      Array.prototype.forEach.call(sinifKap.querySelectorAll('.cip'), function (c) { c.classList.toggle('aktif', c === b); });
      seciciSonuclariCiz();
    };
    var kacinKap = document.getElementById('prSeciciKacin');
    if (kacinKap) kacinKap.onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-k]');
      if (!b) return;
      var k = b.dataset.k, maks = +b.dataset.maks;
      if (Object.prototype.hasOwnProperty.call(seciciDurum.kacin, k)) delete seciciDurum.kacin[k];
      else seciciDurum.kacin[k] = maks;
      seciciDurum.aktifSenaryo = '';
      var on = Object.prototype.hasOwnProperty.call(seciciDurum.kacin, k);
      b.classList.toggle('aktif', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      var ik = b.querySelector('.pr-kacin-ikon');
      if (ik) ik.textContent = on ? '✓' : '+';
      seciciSonuclariCiz();
    };
    var ozKap = document.getElementById('prSeciciOzellik');
    if (ozKap) ozKap.onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-oz]');
      if (!b) return;
      var oz = b.dataset.oz;
      seciciDurum[oz] = !seciciDurum[oz];
      seciciDurum.aktifSenaryo = '';
      b.classList.toggle('aktif', seciciDurum[oz]);
      b.setAttribute('aria-pressed', seciciDurum[oz] ? 'true' : 'false');
      seciciSonuclariCiz();
    };
    var yasInp = document.getElementById('prSeciciYas');
    var yasEt = document.getElementById('prSeciciYasEt');
    if (yasInp) yasInp.oninput = function () {
      seciciDurum.yas = +yasInp.value;
      if (yasEt) yasEt.textContent = seciciDurum.yas < 0 ? 'Yaş sınırı yok' : seciciDurum.yas + ' yaşta onaylı';
      seciciSonuclariCiz();
    };
    var yasTem = document.getElementById('prSeciciYasTemizle');
    if (yasTem && yasInp) yasTem.onclick = function () { yasInp.value = -1; yasInp.oninput(); };
    var siralaSel = document.getElementById('prSeciciSirala');
    if (siralaSel) siralaSel.onchange = function () {
      seciciDurum.sirala = siralaSel.value;
      seciciSonuclariCiz();
    };
    var sonucAlan = document.getElementById('prSeciciSonucAlan');
    if (sonucAlan) sonucAlan.onclick = function (e) {
      var kb = e.target.closest && e.target.closest('[data-secici-kars]');
      if (kb && window.PR_KARS && window.PR_KARS.degistir) {
        window.PR_KARS.degistir(kb.dataset.seciciKars);
        seciciSonuclariCiz();
        return;
      }
      var cb = e.target.closest && e.target.closest('[data-secici-cyp]');
      if (cb && window.PR_CYP && window.PR_CYP.ekleAc) {
        window.PR_CYP.ekleAc(cb.dataset.seciciCyp);
      }
    };
  }

  /* Ana sayfaya (#/) hızlı Klinik Seçici davet şeridi */
  function anaSayfaSeciciSeridiEkle() {
    if (document.getElementById('prAnaSeciciSerit')) return;
    var sinifBant = document.getElementById('prSinifBant') || document.querySelector('#icerik .kahraman');
    if (!sinifBant || !sinifBant.parentNode) return;
    var div = document.createElement('div');
    div.id = 'prAnaSeciciSerit';
    div.className = 'kart pr-ana-secici-serit';
    div.innerHTML =
      '<div class="pr-ass-sol">' +
        '<b>🎯 Klinik Senaryo ve Yan Etkiden Kaçınma Seçicisi</b>' +
        '<span>Kilo aldırmayan, QTc uzatmayan, şurup/damla/ODT formu olan veya düşük CYP etkileşimli ilaçları saniyeler içinde süzün:</span>' +
      '</div>' +
      '<div class="pr-ass-sag">' +
        '<a class="cip" href="#/secici/kilo-dostu">⚖️ Kilo dostu</a>' +
        '<a class="cip" href="#/secici/qt-guvenli">💓 QTc güvenli</a>' +
        '<a class="cip" href="#/secici/kolay-yutma">💧 Şurup / ODT</a>' +
        '<a class="cip aktif" href="#/secici">Tüm Klinik Seçici →</a>' +
      '</div>';
    sinifBant.parentNode.insertBefore(div, sinifBant.nextSibling);
  }

  /* ═════════════════════════════════════════════════════════════════════════
     2. PEDİATRİK KİLO BAZLI DOZ VE SIVI ÖLÇEK HESAPLAYICI (#/ilac/:id → #baslama)
     ═════════════════════════════════════════════════════════════════════════ */
  var sonSecilenKilo = 28;

  function ilacHesaplayiciEkle(id) {
    var ilac = ilacBul(id);
    if (!ilac) return;
    var baslama = document.getElementById('baslama');
    var dozAlan = document.getElementById('dozAlan');
    if (!baslama || !dozAlan) return;

    var kiloKural = KILO_KURALLARI[id];
    var siviListe = SIVI_FORMLAR[id];
    if (!kiloKural && !siviListe) return;

    // #yasSekme tıklandığında dozAlan yenilenir; hesaplayıcı dozAlan'ın hemen sonrasında kalıcı durur
    var mevcut = document.getElementById('prDozHesapKutu');
    if (mevcut) mevcut.remove();

    var kutu = document.createElement('div');
    kutu.id = 'prDozHesapKutu';
    kutu.className = 'pr-hesap-kutu';

    var basliklar = [];
    if (kiloKural) basliklar.push('Pediatrik Kilo Bazlı Doz (mg/kg)');
    if (siviListe) basliklar.push('Oral Sıvı / Damla Ölçek Dönüştürücü');

    var ilkSonuc = kiloKural ? kiloKural(sonSecilenKilo) : null;
    var varsayilanTekDoz = ilkSonuc && ilkSonuc.ornekTekDoz ? ilkSonuc.ornekTekDoz : (siviListe ? siviListe[0].mgMl : 5);

    var h = '<div class="pr-hesap-ust">' +
      '<div><b>🧮 ' + esc(basliklar.join(' + ')) + '</b>' +
      '<small>' + esc(ilac.ad) + ' kaydındaki doğrulanmış doz kuralları ve KÜB sıvı konsantrasyonlarından otomatik hesaplanır.</small></div>' +
    '</div>';

    if (kiloKural) {
      h += '<div class="pr-kilo-kontroller">' +
        '<div class="pr-kilo-girdi-grup">' +
          '<label for="prKiloGirdi">Hasta ağırlığı (kg)</label>' +
          '<div class="pr-kilo-satir">' +
            '<input type="number" id="prKiloGirdi" min="8" max="110" step="0.5" value="' + sonSecilenKilo + '">' +
            '<input type="range" id="prKiloSlider" min="10" max="90" step="1" value="' + Math.min(90, Math.max(10, sonSecilenKilo)) + '" aria-label="Hasta kilosu kaydırıcı">' +
          '</div>' +
        '</div>' +
        '<div class="pr-kilo-hazir" aria-label="Hızlı kilo seçimi">' +
          [15, 22, 30, 45, 60].map(function (k) {
            return '<button type="button" class="cip' + (sonSecilenKilo === k ? ' aktif' : '') + '" data-kilo="' + k + '">' + k + ' kg</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div id="prKiloSonucAlan"></div>';
    }

    if (siviListe) {
      h += '<div class="pr-sivi-bolum' + (kiloKural ? ' ust-cizgi' : '') + '">' +
        '<div class="pr-sivi-baslik">💧 Oral Sıvı / Damla Hacim Hesaplayıcı (mg → mL / damla)</div>' +
        '<div class="pr-sivi-izgara">' +
          '<div>' +
            '<label for="prSiviFormSec">Preparat konsantrasyonu</label>' +
            '<select id="prSiviFormSec">' +
              siviListe.map(function (sf, idx) {
                return '<option value="' + idx + '">' + esc(sf.ad) + '</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<div>' +
            '<label for="prSiviDozMg">Verilecek tek doz (mg)</label>' +
            '<input type="number" id="prSiviDozMg" min="0.05" max="2000" step="0.25" value="' + varsayilanTekDoz + '">' +
          '</div>' +
          '<div class="pr-sivi-cikti" id="prSiviCikti"></div>' +
        '</div>' +
      '</div>';
    }

    h += '<div class="pr-kopya-bar" style="margin-top:10px">' +
      '<button type="button" class="pr-eylem-btn" id="prHesapKopyaBtn">📋 Doz Hesabını Kopyala</button>' +
      '<span class="kucuk" id="prHesapKopyaDurum"></span>' +
    '</div>';

    kutu.innerHTML = h;
    dozAlan.parentNode.insertBefore(kutu, dozAlan.nextSibling);

    function kiloCiz() {
      if (!kiloKural) return null;
      var g = document.getElementById('prKiloGirdi');
      var kg = Math.max(5, Math.min(130, parseFloat(g && g.value) || 28));
      sonSecilenKilo = kg;
      var r = kiloKural(kg);
      var el = document.getElementById('prKiloSonucAlan');
      if (el) {
        el.innerHTML =
          '<div class="doz-kutular pr-kilo-kutular">' +
            '<div class="kutu"><div class="ad">' + trSayi(kg) + ' kg için başlangıç</div><div class="deger">' + esc(r.bas) + '</div></div>' +
            '<div class="kutu vurgulu"><div class="ad">' + trSayi(kg) + ' kg için hedef aralık</div><div class="deger">' + esc(r.hedef) + '</div></div>' +
            '<div class="kutu"><div class="ad">' + trSayi(kg) + ' kg için üst sınır</div><div class="deger">' + esc(r.maks) + '</div></div>' +
          '</div>' +
          '<p class="kucuk pr-kural-not"><b>Esas alınan kural:</b> ' + esc(r.kural) + '</p>';
      }
      return r;
    }

    function siviCiz() {
      if (!siviListe) return null;
      var secEl = document.getElementById('prSiviFormSec');
      var mgEl = document.getElementById('prSiviDozMg');
      var ciktiEl = document.getElementById('prSiviCikti');
      if (!secEl || !mgEl || !ciktiEl) return null;
      var sf = siviListe[+secEl.value] || siviListe[0];
      var mg = Math.max(0, parseFloat(mgEl.value) || 0);
      var ml = sf.mgMl > 0 ? (mg / sf.mgMl) : 0;
      var damlaMetin = sf.damlaMg ? (' · <b>' + trSayi(mg / sf.damlaMg, 1) + ' damla</b>') : '';
      var olcekIpucu = ml >= 2.5 ? (' (~' + trSayi(ml / 5, 2) + ' ölçek [5 mL])') : ' (oral enjektör ile ölçünüz)';
      ciktiEl.innerHTML = '<div class="ad">Uygulanacak hacim</div>' +
        '<div class="deger"><b>' + trSayi(ml, 2) + ' mL</b>' + damlaMetin + '</div>' +
        '<small>' + trSayi(mg, 2) + ' mg ÷ ' + trSayi(sf.mgMl, 2) + ' mg/mL' + (!sf.damlaMg ? olcekIpucu : '') + '</small>';
      return { sf: sf, mg: mg, ml: ml };
    }

    var ilkR = kiloCiz();
    siviCiz();

    var kGirdi = document.getElementById('prKiloGirdi');
    var kSlider = document.getElementById('prKiloSlider');
    if (kGirdi && kSlider) {
      kGirdi.oninput = function () {
        var v = parseFloat(kGirdi.value);
        if (isFinite(v)) kSlider.value = Math.min(90, Math.max(10, v));
        var r = kiloCiz();
        var sMg = document.getElementById('prSiviDozMg');
        if (sMg && r && r.ornekTekDoz) { sMg.value = r.ornekTekDoz; siviCiz(); }
      };
      kSlider.oninput = function () {
        kGirdi.value = kSlider.value;
        Array.prototype.forEach.call(kutu.querySelectorAll('[data-kilo]'), function (b) { b.classList.toggle('aktif', +b.dataset.kilo === +kSlider.value); });
        var r = kiloCiz();
        var sMg = document.getElementById('prSiviDozMg');
        if (sMg && r && r.ornekTekDoz) { sMg.value = r.ornekTekDoz; siviCiz(); }
      };
      kutu.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('[data-kilo]');
        if (!b) return;
        kGirdi.value = b.dataset.kilo;
        kSlider.value = b.dataset.kilo;
        Array.prototype.forEach.call(kutu.querySelectorAll('[data-kilo]'), function (c) { c.classList.toggle('aktif', c === b); });
        var r = kiloCiz();
        var sMg = document.getElementById('prSiviDozMg');
        if (sMg && r && r.ornekTekDoz) { sMg.value = r.ornekTekDoz; siviCiz(); }
      });
    }
    var sSec = document.getElementById('prSiviFormSec');
    var sMgIn = document.getElementById('prSiviDozMg');
    if (sSec) sSec.onchange = siviCiz;
    if (sMgIn) sMgIn.oninput = siviCiz;

    var kopBtn = document.getElementById('prHesapKopyaBtn');
    if (kopBtn) kopBtn.onclick = function () {
      var satirlar = [ilac.ad + ' — Doz Hesaplama Özeti'];
      if (kiloKural) {
        var kr = kiloKural(sonSecilenKilo);
        satirlar.push('Hasta ağırlığı: ' + trSayi(sonSecilenKilo) + ' kg');
        satirlar.push('Başlangıç: ' + kr.bas + ' | Hedef: ' + kr.hedef + ' | Üst sınır: ' + kr.maks);
        satirlar.push('Kural: ' + kr.kural);
      }
      if (siviListe) {
        var sr = siviCiz();
        if (sr) satirlar.push('Sıvı ölçek: ' + trSayi(sr.mg, 2) + ' mg = ' + trSayi(sr.ml, 2) + ' mL (' + sr.sf.ad + ')');
      }
      kopyalaMetin(satirlar.join('\n'), document.getElementById('prHesapKopyaDurum'), '✓ Doz hesabı panoya kopyalandı.');
    };
  }

  /* ═════════════════════════════════════════════════════════════════════════
     3. FARMAKOKİNETİK KARARLI DURUM (5×t½) & ARINMA (WASHOUT) SVG SİMÜLATÖRÜ
     ═════════════════════════════════════════════════════════════════════════ */
  var PK_VARYANTLAR = {
    fluoksetin: [
      { etiket: 'Ana bileşik Fluoksetin (t½ ≈ 5 gün)', t12s: 120 },
      { etiket: 'Aktif metabolit Norfluoksetin (t½ ≈ 10 gün · gerçek arınma belirleyicisi)', t12s: 240 }
    ],
    atomoksetin: [
      { etiket: 'CYP2D6 normal metabolizör (t½ ≈ 5 saat)', t12s: 5 },
      { etiket: 'CYP2D6 zayıf metabolizör / fluoksetin-paroksetin ile (t½ ≈ 21 saat)', t12s: 21 }
    ],
    karbamazepin: [
      { etiket: 'Otoindüksiyon sonrası sürdürüm (t½ ≈ 15 saat)', t12s: 15 },
      { etiket: 'İlk haftalar (otoindüksiyon öncesi, t½ ≈ 36 saat)', t12s: 36 }
    ],
    lamotrijin: [
      { etiket: 'Monoterapi (t½ ≈ 29 saat)', t12s: 29 },
      { etiket: 'Valproat ile birlikte (t½ ≈ 70 saat)', t12s: 70 },
      { etiket: 'Karbamazepin / enzim indükleyici ile (t½ ≈ 13 saat)', t12s: 13 }
    ]
  };

  function sureBirimFormat(saat) {
    if (!isFinite(saat) || saat <= 0) return '—';
    if (saat < 48) return trSayi(saat, saat < 10 ? 1 : 0) + ' saat';
    var gun = saat / 24;
    if (gun < 21) return trSayi(gun, gun < 5 ? 1 : 0) + ' gün';
    return trSayi(gun / 7, 1) + ' hafta (' + trSayi(gun, 0) + ' gün)';
  }

  function pkSvgCiz(t12Saat, mod, seciliOranX, renk) {
    var W = 560, H = 195, sol = 42, sag = 18, ust = 18, alt = 34;
    var icW = W - sol - sag, icH = H - ust - alt;
    var maksKat = 6; // 0 .. 6 × t1/2
    var noktalar = [];
    for (var s = 0; s <= 60; s++) {
      var kat = (s / 60) * maksKat;
      var yuzde = mod === 'arinma' ? (Math.pow(0.5, kat) * 100) : ((1 - Math.pow(0.5, kat)) * 100);
      var px = sol + (kat / maksKat) * icW;
      var py = ust + (1 - yuzde / 100) * icH;
      noktalar.push(px.toFixed(1) + ',' + py.toFixed(1));
    }
    var alanNoktalar = sol + ',' + (ust + icH) + ' ' + noktalar.join(' ') + ' ' + (sol + icW) + ',' + (ust + icH);

    // İşaretli nokta (seciliOranX: 0..6 t1/2 katı)
    var sKat = Math.max(0, Math.min(maksKat, seciliOranX));
    var sYuzde = mod === 'arinma' ? (Math.pow(0.5, sKat) * 100) : ((1 - Math.pow(0.5, sKat)) * 100);
    var sx = sol + (sKat / maksKat) * icW;
    var sy = ust + (1 - sYuzde / 100) * icH;

    // 5×t1/2 dikey kılavuz çizgisi (etiketi eğrinin boş bıraktığı yarıya yerleştir)
    var x5 = sol + (5 / maksKat) * icW;
    var etY5 = mod === 'arinma' ? (ust + 13) : (ust + icH - 8);

    var izgaralar = [0, 25, 50, 75, 100].map(function (yv) {
      var gy = ust + (1 - yv / 100) * icH;
      return '<line x1="' + sol + '" y1="' + gy.toFixed(1) + '" x2="' + (sol + icW) + '" y2="' + gy.toFixed(1) + '" stroke="var(--cizgi)" stroke-width="1" stroke-dasharray="' + (yv === 0 || yv === 100 ? 'none' : '3 3') + '"/>' +
        '<text x="' + (sol - 6) + '" y="' + (gy + 3.5).toFixed(1) + '" text-anchor="end" font-size="10.5" fill="var(--soluk)">%' + yv + '</text>';
    }).join('');

    var xEtiketler = [0, 1, 2, 3, 4, 5, 6].map(function (k) {
      var gx = sol + (k / maksKat) * icW;
      var saat = k * t12Saat;
      var altMet = k === 0 ? '0' : sureBirimFormat(saat);
      return '<line x1="' + gx.toFixed(1) + '" y1="' + (ust + icH) + '" x2="' + gx.toFixed(1) + '" y2="' + (ust + icH + 4) + '" stroke="var(--eksen)" stroke-width="1"/>' +
        '<text x="' + gx.toFixed(1) + '" y="' + (H - 16) + '" text-anchor="middle" font-size="10.5" font-weight="' + (k === 5 ? '700' : '500') + '" fill="' + (k === 5 ? 'var(--vurgu)' : 'var(--murekkep-2)') + '">' + k + '×t½</text>' +
        '<text x="' + gx.toFixed(1) + '" y="' + (H - 4) + '" text-anchor="middle" font-size="9.5" fill="var(--soluk)">' + esc(altMet) + '</text>';
    }).join('');

    return '<svg class="pr-pk-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Birinci derece farmakokinetik eğri">' +
      izgaralar +
      '<line x1="' + x5.toFixed(1) + '" y1="' + ust + '" x2="' + x5.toFixed(1) + '" y2="' + (ust + icH) + '" stroke="var(--vurgu)" stroke-width="1.3" stroke-dasharray="4 3"/>' +
      '<text x="' + (x5 - 5).toFixed(1) + '" y="' + etY5.toFixed(1) + '" text-anchor="end" font-size="10" font-weight="700" fill="var(--vurgu)">' + (mod === 'arinma' ? '%97 arınma (5×t½)' : '%97 kararlı durum (5×t½)') + '</text>' +
      '<polygon points="' + alanNoktalar + '" fill="' + renk + '" fill-opacity="0.13"/>' +
      '<polyline points="' + noktalar.join(' ') + '" fill="none" stroke="' + renk + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + sx.toFixed(1) + '" y2="' + (ust + icH) + '" stroke="var(--murekkep)" stroke-width="1.2" stroke-dasharray="2 2"/>' +
      '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="5" fill="' + renk + '" stroke="var(--yuzey)" stroke-width="2"/>' +
      xEtiketler +
    '</svg>';
  }

  function ilacFarmakokinetikEkle(id) {
    var ilac = ilacBul(id);
    if (!ilac || !ilac.t12s) return;
    var metabSec = document.getElementById('metabolizma');
    if (!metabSec || document.getElementById('prPkSimKutu')) return;

    var varyantlar = PK_VARYANTLAR[id] || null;
    var secVarIdx = 0;
    var mod = 'birikim'; // 'birikim' | 'arinma'
    var secKat = 5;
    var sRenk = (window.SINIFLAR && window.SINIFLAR[ilac.sinif]) ? window.SINIFLAR[ilac.sinif].renk : 'var(--vurgu)';

    var kutu = document.createElement('div');
    kutu.id = 'prPkSimKutu';
    kutu.className = 'pr-pk-kutu';

    function ciz() {
      var aktifT12 = varyantlar ? varyantlar[secVarIdx].t12s : ilac.t12s;
      var secSaat = secKat * aktifT12;
      var secYuzde = mod === 'arinma' ? (Math.pow(0.5, secKat) * 100) : ((1 - Math.pow(0.5, secKat)) * 100);

      kutu.innerHTML =
        '<div class="pr-pk-ust">' +
          '<div>' +
            '<b>⏱️ Farmakokinetik Kararlı Durum (5×t½) ve Arınma (Washout) Simülatörü</b>' +
            '<small>Tek kompartmanlı birinci derece kinetik modeli · Kayıtlı t½: <b>' + esc(ilac.t12) + '</b></small>' +
          '</div>' +
          '<div class="sekmeler pr-pk-sekmeler" role="tablist">' +
            '<button type="button" class="' + (mod === 'birikim' ? 'aktif' : '') + '" data-pkmod="birikim">📈 Kararlı Duruma Ulaşım</button>' +
            '<button type="button" class="' + (mod === 'arinma' ? 'aktif' : '') + '" data-pkmod="arinma">📉 Kesme Sonrası Arınma</button>' +
          '</div>' +
        '</div>' +
        (varyantlar ? '<div class="pr-pk-varyant"><label for="prPkVarSec">Klinik kinetik senaryo:</label><select id="prPkVarSec">' +
          varyantlar.map(function (v, idx) {
            return '<option value="' + idx + '"' + (idx === secVarIdx ? ' selected' : '') + '>' + esc(v.etiket) + '</option>';
          }).join('') + '</select></div>' : '') +
        '<div class="doz-kutular pr-pk-ozet-kutular">' +
          '<div class="kutu"><div class="ad">1 × t½ (%50 ' + (mod === 'arinma' ? 'kalan' : 'düzey') + ')</div><div class="deger">' + sureBirimFormat(aktifT12) + '</div></div>' +
          '<div class="kutu"><div class="ad">3 × t½ (%87,5 ' + (mod === 'arinma' ? 'atılım' : 'düzey') + ')</div><div class="deger">' + sureBirimFormat(aktifT12 * 3) + '</div></div>' +
          '<div class="kutu vurgulu"><div class="ad">5 × t½ (%97 ' + (mod === 'arinma' ? 'arınma' : 'kararlı durum') + ')</div><div class="deger">' + sureBirimFormat(aktifT12 * 5) + '</div></div>' +
        '</div>' +
        pkSvgCiz(aktifT12, mod, secKat, sRenk) +
        '<div class="pr-pk-kaydir-satir">' +
          '<label for="prPkKatSlider">Zaman noktası incele: <b>' + trSayi(secKat, 1) + ' × t½ (' + sureBirimFormat(secSaat) + ')</b> → ' +
            (mod === 'arinma' ? ('Plazmada kalan: <b>%' + trSayi(secYuzde, 1) + '</b>') : ('Kararlı duruma ulaşma: <b>%' + trSayi(secYuzde, 1) + '</b>')) +
          '</label>' +
          '<input type="range" id="prPkKatSlider" min="0" max="6" step="0.25" value="' + secKat + '">' +
        '</div>' +
        '<p class="kucuk" style="margin:6px 0 0;color:var(--soluk)">' +
          (mod === 'birikim'
            ? '<b>Klinik yorum:</b> Sabit doz başlandıktan veya doz artırıldıktan sonra yeni plazma kararlı durumunun ~%97\'sine <b>' + sureBirimFormat(aktifT12 * 5) + '</b> içinde ulaşılır; acil olmayan durumlarda bu süreden önce erken doz artışı birikici yan etki riskini artırabilir (reseptör adaptasyonu ve klinik yanıt ise yarı ömürden bağımsız olarak haftalar alabilir).'
            : '<b>Klinik yorum:</b> Son dozdan sonra ilacın ~%97\'si <b>' + sureBirimFormat(aktifT12 * 5) + '</b> içinde vücuttan uzaklaşır. Güçlü CYP inhibisyonu veya serotonerjik/MAOİ etkileşim riski bu arınma süresince devam edebilir.') +
        '</p>';

      kutu.querySelectorAll('[data-pkmod]').forEach(function (b) {
        b.onclick = function () { mod = b.dataset.pkmod; ciz(); };
      });
      var vSec = document.getElementById('prPkVarSec');
      if (vSec) vSec.onchange = function () { secVarIdx = +vSec.value; ciz(); };
      var sl = document.getElementById('prPkKatSlider');
      if (sl) sl.oninput = function () { secKat = parseFloat(sl.value) || 0; ciz(); };
    }

    ciz();
    metabSec.appendChild(kutu);
  }

  /* ═════════════════════════════════════════════════════════════════════════
     4A. GERÇEK TARİHLİ YAZDIRILABİLİR GEÇİŞ TAKVİMİ (#/degisim)
     ═════════════════════════════════════════════════════════════════════════ */
  function bugunIso() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var g = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + g;
  }
  function gunEkleFormat(isoStr, ekGun) {
    var parca = String(isoStr || '').split('-');
    var d = parca.length === 3 ? new Date(+parca[0], +parca[1] - 1, +parca[2]) : new Date();
    d.setDate(d.getDate() + Math.round(ekGun));
    return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function sureyiGuneCevir(sureMetni, p) {
    var s = String(sureMetni || '');
    var mHf = s.match(/(\d+)\s*[–-]\s*(\d+)\s*hafta/i) || s.match(/(\d+)\s*hafta/i);
    if (mHf) return (+mHf[1]) * 7;
    var mGun = s.match(/(\d+)\s*[–-]\s*(\d+)\s*gün/i) || s.match(/(\d+)\s*gün/i);
    if (mGun) return +mGun[1];
    if (p && p.tur === 'dogrudan') return 1;
    return 14;
  }
  function basamakEgrisiDeger(noktalar, gun) {
    if (!noktalar || !noktalar.length) return 0;
    var son = noktalar[0][1];
    for (var i = 0; i < noktalar.length; i++) {
      if (noktalar[i][0] <= gun + 0.001) son = noktalar[i][1];
      else break;
    }
    return son;
  }

  function gecisTakvimSatirlariUret(p, baslangicTarihIso, secilenToplamGun, dozA, dozB) {
    var egriA = p.egriA || [];
    var egriB = p.egriB || [];
    var tum = egriA.concat(egriB);
    // degisim.js egrileri t0=7. günde değişimi başlatır ([0..7] mevcut bazal şerittir)
    var pozitifGunler = tum.map(function (pt) { return pt[0]; }).filter(function (g) { return g > 0; });
    var kayma = pozitifGunler.length ? Math.min.apply(null, pozitifGunler) : 0;
    var hamSon = tum.length ? Math.max.apply(null, tum.map(function (pt) { return pt[0]; })) : (kayma + 14);
    var bazSure = Math.max(1, hamSon - kayma);
    var hedefSure = (isFinite(secilenToplamGun) && secilenToplamGun > 0) ? secilenToplamGun : bazSure;
    var olcek = bazSure > 0 ? (hedefSure / bazSure) : 1;

    var hamNoktalar = [];
    tum.forEach(function (pt) {
      if (pt[0] < kayma) return;
      if (hamNoktalar.indexOf(pt[0]) < 0) hamNoktalar.push(pt[0]);
    });
    if (p.bosluk && p.bosluk.length === 2) {
      [p.bosluk[0], p.bosluk[1]].forEach(function (bg) {
        if (bg >= kayma && hamNoktalar.indexOf(bg) < 0) hamNoktalar.push(bg);
      });
    }
    if (!hamNoktalar.length) hamNoktalar = [kayma];
    hamNoktalar.sort(function (u, v) { return u - v; });

    var satirlar = [
      {
        basamak: 0,
        gunNo: -1,
        etiketGun: 'Geçiş öncesi (mevcut)',
        tarih: 'Mevcut tedavi',
        yuzA: 100,
        yuzB: 0,
        eskiMetin: '%100' + (isFinite(dozA) && dozA > 0 ? ' (' + trSayi(dozA, 1) + ' mg)' : ' (mevcut tam doz)'),
        yeniMetin: '0 mg (henüz başlanmadı)'
      }
    ];

    hamNoktalar.forEach(function (hamG, idx) {
      var takvimGun = Math.round((hamG - kayma) * olcek);
      var yuzA = Math.round(basamakEgrisiDeger(egriA, hamG));
      var yuzB = Math.round(basamakEgrisiDeger(egriB, hamG));
      var arinmada = p.bosluk && hamG >= p.bosluk[0] && hamG < p.bosluk[1] && yuzA === 0 && yuzB === 0;

      var metA = yuzA <= 0
        ? 'Kesildi (0 mg)'
        : ('%' + yuzA + (isFinite(dozA) && dozA > 0 ? ' (~' + trSayi((dozA * yuzA) / 100, 1) + ' mg)' : ''));
      var metB = yuzB <= 0
        ? (arinmada ? 'İlaçsız arınma aralığı (0 mg)' : 'Henüz başlanmadı (0 mg)')
        : ('%' + yuzB + (isFinite(dozB) && dozB > 0 ? ' (~' + trSayi((dozB * yuzB) / 100, 1) + ' mg)' : ''));

      satirlar.push({
        basamak: idx + 1,
        gunNo: takvimGun,
        etiketGun: (takvimGun + 1) + '. gün',
        tarih: gunEkleFormat(baslangicTarihIso, takvimGun),
        yuzA: yuzA,
        yuzB: yuzB,
        eskiMetin: metA,
        yeniMetin: metB
      });
    });

    return { satirlar: satirlar, bazSure: bazSure };
  }

  function tarihliGecisTakvimiBagla() {
    var sonuc = document.getElementById('degisimSonuc');
    var aSel = document.getElementById('ilacA');
    var bSel = document.getElementById('ilacB');
    if (!sonuc || !aSel || !bSel) return;

    function takvimEkle() {
      var eskiKutu = document.getElementById('prTarihliTakvimKart');
      if (eskiKutu) eskiKutu.remove();
      var a = ilacBul(aSel.value), b = ilacBul(bSel.value);
      if (!a || !b || a.id === b.id || !window.Degisim) return;
      var kitle = aktifKitle();
      var p = window.Degisim.planla(a, b, kitle);
      if (!p) return;

      var onizleme = gecisTakvimSatirlariUret(p, bugunIso(), null, NaN, NaN);
      var toplamGun = onizleme.bazSure || sureyiGuneCevir(p.sure, p);
      var kart = document.createElement('section');
      kart.id = 'prTarihliTakvimKart';
      kart.className = 'kart bolum pr-takvim-kart';

      kart.innerHTML =
        '<div class="pr-secici-baslik-satir">' +
          '<div>' +
            '<h2>📅 Başlangıç Tarihli Yazılı Geçiş Takvimi Oluşturucu</h2>' +
            '<div class="alt-baslik">Başlangıç gününü ve isteğe bağlı mevcut/hedef mg dozlarını girin; hasta ve aileye yazılı verilebilecek tarihli basamak çizelgesi üretilir.</div>' +
          '</div>' +
        '</div>' +
        '<div class="pr-takvim-girdiler">' +
          '<div><label for="prTakvimTarih">Geçiş başlangıç tarihi</label><input type="date" id="prTakvimTarih" value="' + bugunIso() + '"></div>' +
          '<div><label for="prTakvimSüreGun">Planlanan geçiş süresi (gün)</label><input type="number" id="prTakvimSüreGun" min="1" max="120" step="1" value="' + toplamGun + '"></div>' +
          '<div><label for="prTakvimDozA">' + esc(a.ad) + ' mevcut doz (mg, opsiyonel)</label><input type="number" id="prTakvimDozA" min="0" max="3000" step="0.5" placeholder="Örn. 20"></div>' +
          '<div><label for="prTakvimDozB">' + esc(b.ad) + ' hedef doz (mg, opsiyonel)</label><input type="number" id="prTakvimDozB" min="0" max="3000" step="0.5" placeholder="Örn. 50"></div>' +
        '</div>' +
        '<div id="prTakvimTabloAlan"></div>' +
        '<div class="pr-kopya-bar" style="margin-top:12px">' +
          '<button type="button" class="pr-eylem-btn ana" id="prTakvimKopyaBtn">📋 Tarihli Takvimi Kopyala</button>' +
          '<button type="button" class="pr-eylem-btn" id="prTakvimYazdirBtn">🖨️ Geçiş Takvimini Yazdır / PDF</button>' +
          '<span class="kucuk" id="prTakvimDurum"></span>' +
        '</div>';

      // İlk bölüm kartından hemen sonrasına yerleştir
      var ilkKart = sonuc.querySelector('section.kart');
      if (ilkKart && ilkKart.nextSibling) sonuc.insertBefore(kart, ilkKart.nextSibling);
      else sonuc.appendChild(kart);

      function tabloUret() {
        var tStr = (document.getElementById('prTakvimTarih') || {}).value || bugunIso();
        var gunTop = Math.max(1, Math.min(180, parseInt((document.getElementById('prTakvimSüreGun') || {}).value, 10) || toplamGun));
        var dozA = parseFloat((document.getElementById('prTakvimDozA') || {}).value);
        var dozB = parseFloat((document.getElementById('prTakvimDozB') || {}).value);

        var sonucTakvim = gecisTakvimSatirlariUret(p, tStr, gunTop, dozA, dozB);
        var satirlar = sonucTakvim.satirlar;

        var tAlan = document.getElementById('prTakvimTabloAlan');
        if (tAlan) {
          tAlan.innerHTML =
            '<div class="pr-takvim-yazdir-alan" id="prGecisYazdirAlan">' +
              '<div class="pr-takvim-yazdir-baslik">' +
                '<b>' + esc(a.ad) + ' → ' + esc(b.ad) + ' İlaç Geçiş Takvimi (' + esc(p.strateji.ad) + ')</b>' +
                '<small>Önerilen şematik süre: ' + esc(p.sure) + ' · Hekiminizin klinik değerlendirmesine göre basamak hızları ve tablet bölme adımları uyarlanır.</small>' +
              '</div>' +
              '<div class="matris-sar"><table class="matris pr-takvim-tablo" style="min-width:0">' +
                '<thead><tr><th style="text-align:left">Tarih / Basamak</th><th style="text-align:left">Eski ilaç: ' + esc(a.ad) + '</th><th style="text-align:left">Yeni ilaç: ' + esc(b.ad) + '</th></tr></thead>' +
                '<tbody>' +
                  satirlar.map(function (st) {
                    return '<tr>' +
                      '<td style="text-align:left"><b>' + esc(st.tarih) + '</b> <span class="kucuk">(' + esc(st.etiketGun) + ')</span></td>' +
                      '<td style="text-align:left">' + esc(st.eskiMetin) + '</td>' +
                      '<td style="text-align:left;font-weight:600">' + esc(st.yeniMetin) + '</td>' +
                    '</tr>';
                  }).join('') +
                '</tbody>' +
              '</table></div>' +
              '<div class="pr-takvim-adim-ozet"><b>Klinik basamaklar:</b> ' + p.adim.map(function (ad, i) { return (i + 1) + ') ' + esc(ad); }).join(' · ') + '</div>' +
            '</div>';
        }
        return satirlar;
      }

      tabloUret();
      ['prTakvimTarih', 'prTakvimSüreGun', 'prTakvimDozA', 'prTakvimDozB'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) { el.oninput = tabloUret; el.onchange = tabloUret; }
      });

      var kBtn = document.getElementById('prTakvimKopyaBtn');
      if (kBtn) kBtn.onclick = function () {
        var satirlar = tabloUret();
        var metin = a.ad + ' → ' + b.ad + ' Geçiş Takvimi (' + p.strateji.ad + ' · ' + p.sure + ')\n' +
          satirlar.map(function (s) {
            return '• ' + s.tarih + ' (' + s.etiketGun + '): ' + a.ad + ' ' + s.eskiMetin + ' | ' + b.ad + ' ' + s.yeniMetin;
          }).join('\n') +
          '\n\nAdımlar:\n' + p.adim.map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n');
        kopyalaMetin(metin, document.getElementById('prTakvimDurum'), '✓ Tarihli geçiş takvimi panoya kopyalandı.');
      };
      var yBtn = document.getElementById('prTakvimYazdirBtn');
      if (yBtn) yBtn.onclick = function () {
        document.body.classList.add('pr-takvim-yazdir-modu');
        window.print();
        setTimeout(function () { document.body.classList.remove('pr-takvim-yazdir-modu'); }, 400);
      };
    }

    takvimEkle();
    if (!sonuc._prTakvimObs) {
      sonuc._prTakvimObs = new MutationObserver(function (muts) {
        var disDegisim = muts.some(function (m) {
          return Array.prototype.some.call(m.addedNodes, function (n) { return n.id !== 'prTarihliTakvimKart'; });
        });
        if (disDegisim) setTimeout(takvimEkle, 0);
      });
      sonuc._prTakvimObs.observe(sonuc, { childList: true });
    }
  }

  /* ═════════════════════════════════════════════════════════════════════════
     4B. POLİKLİNİK GÜVENLİK HESAPLAYICILARI (#/izlem: QTc, Klozapin MNS, %Kilo)
     ═════════════════════════════════════════════════════════════════════════ */
  function izlemHesaplayicilariEkle() {
    if (document.getElementById('prIzlemHesapKart')) return;
    var icerik = document.getElementById('icerik');
    if (!icerik) return;
    var kartlar = icerik.querySelectorAll('section.kart.bolum');
    var hedefKart = kartlar[1] || kartlar[0];
    if (!hedefKart) return;

    var sec = document.createElement('section');
    sec.id = 'prIzlemHesapKart';
    sec.className = 'kart bolum pr-izlem-hesap-kart';
    sec.innerHTML =
      '<h2>🧮 Poliklinik Güvenlik Hesaplayıcıları (EKG QTc · Klozapin MNS · %Kilo Değişimi)</h2>' +
      '<div class="alt-baslik">İzlem çizelgesindeki eşik değerleri hasta başı ölçümlerle anında karşılaştırın ve poliklinik notuna kopyalayın.</div>' +
      '<div class="pr-izlem-hesap-izgara">' +

        /* 1. QTc Bazett + Fridericia */
        '<div class="pr-ih-kutu">' +
          '<h3>💓 EKG QTc Hesaplayıcı (Bazett & Fridericia)</h3>' +
          '<p class="kucuk">Çocuk-ergenlerde ve taşikardide (KH > 90/dk) Bazett (QTcB) olduğundan yüksek ölçer; <b>Fridericia (QTcF)</b> daha güvenilirdir.</p>' +
          '<div class="pr-ih-alanlar">' +
            '<div><label for="prQtMs">QT aralığı (ms)</label><input type="number" id="prQtMs" min="200" max="700" step="1" value="380"></div>' +
            '<div><label for="prKhAtim">Kalp hızı (atım/dk)</label><input type="number" id="prKhAtim" min="35" max="200" step="1" value="84"></div>' +
            '<div><label for="prBazalQtc">Bazal QTc (ms, opsiyonel)</label><input type="number" id="prBazalQtc" min="250" max="650" step="1" placeholder="Örn. 410"></div>' +
          '</div>' +
          '<div id="prQtcSonuc" class="pr-ih-sonuc"></div>' +
          '<button type="button" class="pr-eylem-btn kucuk-btn" id="prQtcKopya">📋 EKG Notunu Kopyala</button>' +
        '</div>' +

        /* 2. Klozapin MNS / ANC */
        '<div class="pr-ih-kutu">' +
          '<h3>🩸 Klozapin Mutlak Nötrofil Sayısı (MNS / ANC)</h3>' +
          '<p class="kucuk">MNS = Lökosit (/mm³) × Nötrofil (%) ÷ 100 · Klozapin güvenlik eşikleriyle anlık karşılaştırma.</p>' +
          '<div class="pr-ih-alanlar iki">' +
            '<div><label for="prWbc">Lökosit — WBC (/mm³)</label><input type="number" id="prWbc" min="500" max="40000" step="100" value="6200"></div>' +
            '<div><label for="prNotroYuzde">Nötrofil oranı (%)</label><input type="number" id="prNotroYuzde" min="1" max="99" step="0.5" value="55"></div>' +
          '</div>' +
          '<div id="prAncSonuc" class="pr-ih-sonuc"></div>' +
          '<button type="button" class="pr-eylem-btn kucuk-btn" id="prAncKopya">📋 Hemogram Notunu Kopyala</button>' +
        '</div>' +

        /* 3. Antipsikotik %Kilo Değişimi */
        '<div class="pr-ih-kutu">' +
          '<h3>⚖️ Tedavi İzleminde %Kilo Değişimi</h3>' +
          '<p class="kucuk">Klinik müdahale eşiği: Çocuk-ergende başlangıca göre <b>≥ %7</b>, erişkinde <b>≥ %5</b> kilo artışı.</p>' +
          '<div class="pr-ih-alanlar iki">' +
            '<div><label for="prBazalKilo">Başlangıç kilo (kg)</label><input type="number" id="prBazalKilo" min="8" max="220" step="0.1" value="42"></div>' +
            '<div><label for="prGuncelKilo">Güncel kilo (kg)</label><input type="number" id="prGuncelKilo" min="8" max="220" step="0.1" value="44.5"></div>' +
          '</div>' +
          '<div id="prKiloDegSonuc" class="pr-ih-sonuc"></div>' +
          '<button type="button" class="pr-eylem-btn kucuk-btn" id="prKiloDegKopya">📋 İzlem Notunu Kopyala</button>' +
        '</div>' +

      '</div>' +
      '<span class="kucuk" id="prIzlemHesapDurum" style="display:block;margin-top:8px"></span>';

    hedefKart.parentNode.insertBefore(sec, hedefKart);

    function qtcHesapla() {
      var qt = parseFloat(document.getElementById('prQtMs').value) || 0;
      var kh = parseFloat(document.getElementById('prKhAtim').value) || 0;
      var baz = parseFloat(document.getElementById('prBazalQtc').value);
      var el = document.getElementById('prQtcSonuc');
      if (!qt || !kh || kh <= 0) return null;
      var rr = 60 / kh;
      var qtcb = Math.round(qt / Math.sqrt(rr));
      var qtcf = Math.round(qt / Math.cbrt(rr));
      var referans = kh > 90 ? qtcf : qtcb;
      var delta = isFinite(baz) && baz > 0 ? (referans - baz) : null;

      var durumSinif = 'iyi', mesaj = 'Normal aralık (< 450 ms)';
      if (referans > 500 || (delta != null && delta >= 60)) {
        durumSinif = 'kritik';
        mesaj = 'KRİTİK EŞİK (> 500 ms veya ΔQTc ≥ +60 ms): İlacı azaltın/kesin, elektrolit bakın, kardiyoloji konsültasyonu.';
      } else if (referans >= 450) {
        durumSinif = 'uyari';
        mesaj = 'Sınırda uzama (450–500 ms): K/Mg kontrolü, ek QT uzatan ilaçları gözden geçirin, EKG tekrarı.';
      }
      el.className = 'pr-ih-sonuc ' + durumSinif;
      el.innerHTML =
        '<div class="pr-ih-rakamlar">' +
          '<span>QTcB (Bazett): <b>' + qtcb + ' ms</b></span>' +
          '<span>QTcF (Fridericia): <b>' + qtcf + ' ms</b>' + (kh > 90 ? ' <em>(KH>90 önerilen)</em>' : '') + '</span>' +
          (delta != null ? '<span>ΔQTc: <b>' + (delta >= 0 ? '+' : '') + Math.round(delta) + ' ms</b></span>' : '') +
        '</div>' +
        '<small>' + esc(mesaj) + '</small>';
      return 'EKG: KH ' + kh + '/dk, QT ' + qt + ' ms → QTcB ' + qtcb + ' ms, QTcF ' + qtcf + ' ms' + (delta != null ? ' (ΔQTc ' + (delta >= 0 ? '+' : '') + Math.round(delta) + ' ms)' : '') + '. ' + mesaj;
    }

    function ancHesapla() {
      var wbc = parseFloat(document.getElementById('prWbc').value) || 0;
      var ny = parseFloat(document.getElementById('prNotroYuzde').value) || 0;
      var el = document.getElementById('prAncSonuc');
      var mns = Math.round((wbc * ny) / 100);
      var durumSinif = 'iyi', mesaj = 'Yeşil bölge (MNS ≥ 2000/mm³ ve WBC ≥ 3500/mm³): Standart izlem takvimine devam edilebilir.';
      if (mns < 1500 || wbc < 3000) {
        durumSinif = 'kritik';
        mesaj = 'KIRMIZI ALARM (MNS < 1500/mm³ veya WBC < 3000/mm³): Klozapini DERHAL KESİN, günlük hemogram ve hematoloji konsültasyonu!';
      } else if (mns < 2000 || wbc < 3500) {
        durumSinif = 'uyari';
        mesaj = 'SARI UYARI (MNS 1500–1999/mm³): Düzelene dek haftada 2 kez hemogram ve enfeksiyon bulguları açısından yakın izlem.';
      }
      el.className = 'pr-ih-sonuc ' + durumSinif;
      el.innerHTML = '<div class="pr-ih-rakamlar"><span>Mutlak Nötrofil (MNS): <b>' + mns + ' /mm³</b></span><span>Lökosit: <b>' + Math.round(wbc) + ' /mm³</b></span></div><small>' + esc(mesaj) + '</small>';
      return 'Klozapin hemogram izlemi: WBC ' + Math.round(wbc) + '/mm³, Nötrofil %' + trSayi(ny, 1) + ' → MNS (ANC) ' + mns + '/mm³. ' + mesaj;
    }

    function kiloDegHesapla() {
      var b = parseFloat(document.getElementById('prBazalKilo').value) || 0;
      var g = parseFloat(document.getElementById('prGuncelKilo').value) || 0;
      var el = document.getElementById('prKiloDegSonuc');
      if (b <= 0) return null;
      var fark = g - b;
      var yuzde = (fark / b) * 100;
      var eriskin = aktifKitle() === 'eri';
      var esik = eriskin ? 5 : 7;
      var asildi = yuzde >= esik;
      el.className = 'pr-ih-sonuc ' + (asildi ? 'uyari' : 'iyi');
      el.innerHTML =
        '<div class="pr-ih-rakamlar">' +
          '<span>Fark: <b>' + (fark >= 0 ? '+' : '') + trSayi(fark, 1) + ' kg</b></span>' +
          '<span>Yüzde değişim: <b>' + (yuzde >= 0 ? '+' : '') + trSayi(yuzde, 1) + '%</b></span>' +
        '</div>' +
        '<small>' + (asildi
          ? ('⚠️ ' + (eriskin ? 'Erişkin ≥ %5' : 'Çocuk-ergen ≥ %7') + ' eşiği aşıldı: Beslenme/hareket müdahalesi, metabolik tetkik, düşük riskli ilaca geçiş veya metformin değerlendirin.')
          : ('Eşik altında (' + (eriskin ? '< %5' : '< %7') + '): Rutin tartı/boy ve metabolik izleme devam edin.')) + '</small>';
      return 'Kilo izlemi: Başlangıç ' + trSayi(b, 1) + ' kg → Güncel ' + trSayi(g, 1) + ' kg (' + (fark >= 0 ? '+' : '') + trSayi(fark, 1) + ' kg, ' + (yuzde >= 0 ? '+' : '') + trSayi(yuzde, 1) + '%).';
    }

    qtcHesapla(); ancHesapla(); kiloDegHesapla();
    ['prQtMs', 'prKhAtim', 'prBazalQtc'].forEach(function (i) { document.getElementById(i).oninput = qtcHesapla; });
    ['prWbc', 'prNotroYuzde'].forEach(function (i) { document.getElementById(i).oninput = ancHesapla; });
    ['prBazalKilo', 'prGuncelKilo'].forEach(function (i) { document.getElementById(i).oninput = kiloDegHesapla; });

    var dEl = document.getElementById('prIzlemHesapDurum');
    document.getElementById('prQtcKopya').onclick = function () { var m = qtcHesapla(); if (m) kopyalaMetin(m, dEl, '✓ EKG QTc notu panoya kopyalandı.'); };
    document.getElementById('prAncKopya').onclick = function () { var m = ancHesapla(); if (m) kopyalaMetin(m, dEl, '✓ Klozapin MNS notu panoya kopyalandı.'); };
    document.getElementById('prKiloDegKopya').onclick = function () { var m = kiloDegHesapla(); if (m) kopyalaMetin(m, dEl, '✓ Kilo izlem notu panoya kopyalandı.'); };
  }

  /* ═════════════════════════════════════════════════════════════════════════
     4C. ONAY YAŞLARI SAYFASI: REÇETE TÜRÜ VE TİTCK EK İZLEM SÜZGEÇLERİ (#/onay)
     ═════════════════════════════════════════════════════════════════════════ */
  function onayRegulasyonZenginlestir() {
    var onayAlan = document.getElementById('onayAlan');
    var kaynakSec = document.getElementById('onayKaynak');
    if (!onayAlan || !kaynakSec || document.getElementById('prOnayRegBar')) return;

    var aktifFiltre = 'hepsi';
    var bar = document.createElement('div');
    bar.id = 'prOnayRegBar';
    bar.className = 'pr-onay-reg-bar';
    bar.innerHTML =
      '<span class="kucuk" style="font-weight:600">Ruhsat ve reçete süzgeci:</span>' +
      [
        ['hepsi', 'Tümü'],
        ['kirmizi', '🔴 Kırmızı Reçete'],
        ['yesil', '🟢 Yeşil Reçete'],
        ['ekizlem', '▼ TİTCK Ek İzlem'],
        ['fark', '⚖ FDA ≠ Türkiye KÜB Farkı']
      ].map(function (x) {
        return '<button type="button" class="cip' + (x[0] === 'hepsi' ? ' aktif' : '') + '" data-reg="' + x[0] + '">' + esc(x[1]) + '</button>';
      }).join('');

    kaynakSec.parentNode.insertBefore(bar, kaynakSec.nextSibling);

    function uygula() {
      var kartlar = onayAlan.querySelectorAll('.onay-ilac');
      Array.prototype.forEach.call(kartlar, function (k) {
        var a = k.querySelector('a.onay-bas');
        var id = a ? (a.getAttribute('href') || '').replace(/^#\/ilac\//, '') : '';
        var il = ilacBul(id);
        if (!il || aktifFiltre === 'hepsi') { k.hidden = false; return; }
        var rec = (window.RECETE || {})[id] || {};
        var ekIz = (window.EK_IZLEM || {})[id];
        var kub = (window.TR_KUB || {})[id] || {};
        var fdaVar = il.onay && il.onay.length > 0;
        var trVar = kub.pediatrik && kub.pediatrik.length > 0;
        var goster = true;
        if (aktifFiltre === 'kirmizi') goster = rec.tur === 'kirmizi';
        else if (aktifFiltre === 'yesil') goster = rec.tur === 'yesil';
        else if (aktifFiltre === 'ekizlem') goster = !!ekIz;
        else if (aktifFiltre === 'fark') goster = (fdaVar !== trVar) || !!(kub.fark && kub.fark.ped && kub.fark.ped.length);
        k.hidden = !goster;
      });
    }

    bar.onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-reg]');
      if (!b) return;
      aktifFiltre = b.dataset.reg;
      Array.prototype.forEach.call(bar.querySelectorAll('.cip'), function (c) { c.classList.toggle('aktif', c === b); });
      uygula();
    };

    if (!onayAlan._prRegObs) {
      onayAlan._prRegObs = new MutationObserver(function () { uygula(); });
      onayAlan._prRegObs.observe(onayAlan, { childList: true });
    }
  }

  /* ═════════════════════════════════════════════════════════════════════════
     5. KÖŞE TAŞI PEDİATRİK ÇALIŞMALAR SEKMESİ (#/calismalar) VE KANIT ENTEGRASYONU
     ═════════════════════════════════════════════════════════════════════════ */
  function sadeMetin(s) {
    return String(s || '').toLocaleLowerCase('tr')
      .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u')
      .replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c')
      .replace(/[âîû]/g, function (m) { return { 'â': 'a', 'î': 'i', 'û': 'u' }[m] || m; });
  }

  function zenginEsc(s) {
    return esc(s).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  }
  function duzYildizsiz(s) {
    return String(s == null ? '' : s).replace(/\*\*([^*]+)\*\*/g, '$1');
  }
  function kolSayiBicim(v) {
    var n = Number(v);
    if (!isFinite(n)) return String(v);
    if (n % 1 === 0) return trSayi(n, 0);
    if (Math.abs(Math.round(n * 10) - n * 10) < 1e-6) return trSayi(n, 1);
    return trSayi(n, 2);
  }

  function ilacinCalismalari(ilacId) {
    return (window.KOSE_TASI_CALISMALAR || []).filter(function (c) {
      return (c.ilaclar || []).indexOf(ilacId) >= 0;
    });
  }

  var CALISILAN_KEY = 'pr-calisilan-rkc';
  var SINAV_KEY = 'pr-calisma-sinav';
  var YOGUNLUK_KEY = 'pr-calisma-yogunluk';

  function calisilanOku() {
    try {
      var d = JSON.parse(localStorage.getItem(CALISILAN_KEY) || '[]');
      return Array.isArray(d) ? d : [];
    } catch (e) { return []; }
  }
  function calisilanDegistir(id) {
    var liste = calisilanOku();
    var idx = liste.indexOf(id);
    if (idx >= 0) liste.splice(idx, 1); else liste.push(id);
    try { localStorage.setItem(CALISILAN_KEY, JSON.stringify(liste)); } catch (e) {}
    return idx < 0;
  }
  function calisilanIsaretle(id) {
    var liste = calisilanOku();
    if (liste.indexOf(id) < 0) {
      liste.push(id);
      try { localStorage.setItem(CALISILAN_KEY, JSON.stringify(liste)); } catch (e) {}
    }
  }
  function sinavYanitOku() {
    try {
      var d = JSON.parse(localStorage.getItem(SINAV_KEY) || '{}');
      return (d && typeof d === 'object') ? d : {};
    } catch (e) { return {}; }
  }
  function sinavYanitKaydet(obj) {
    try { localStorage.setItem(SINAV_KEY, JSON.stringify(obj)); } catch (e) {}
  }
  function yogunlukOku() {
    try {
      var v = localStorage.getItem(YOGUNLUK_KEY);
      return v === 'detay' ? 'detay' : 'vizit';
    } catch (e) { return 'vizit'; }
  }

  var calismaDurum = {
    seviye: 0, // 0: tümü, 1: 1. Yıl İlk 10, 2: 2-3. Yıl, 3: Kıdemli & Sınav
    yogunluk: yogunlukOku(), // 'vizit' (10 sn özet) | 'detay' (tam akademik)
    alan: 'hepsi',
    tur: 'hepsi', // 'hepsi' | 'negatif' | 'meta' | 'calisilmayan'
    ilac: '',
    arama: '',
    gorunum: 'kart', // 'kart' | 'karisik' | 'ezber' | 'soru' | 'sinav' | 'tablo' | 'zaman'
    tabloAltMod: 'tablo', // 'tablo' | 'zaman'
    tabloSirala: 'alan', // 'alan' | 'yilYeni' | 'yilEski'
    ezberDeste: '1', // '1' (1. Yıl İlk 10) | 'kalan' | 'tumu'
    ezberIdx: 0,
    ezberArka: false,
    sinavTekMod: true,
    sinavAktifIdx: 0,
    sinavIpucuAcik: {},
    sentezAcik: false,
    vurguluId: ''
  };

  var SEVIYE_ROZET = {
    1: { kisa: '🌱 1. Yıl Temel', sinif: 'sev1' },
    2: { kisa: '🩺 2–3. Yıl', sinif: 'sev2' },
    3: { kisa: '🎖️ Kıdemli/Sınav', sinif: 'sev3' }
  };

  function kanitSentezSvgPanoUret() {
    // Sol SVG: Plasebo Yanıtı & NNT Paradoksu (Bridge 2007 JAMA · RUPP · POTS · TADS)
    var solVeri = [
      { ad: 'Non-OKB Anksiyete', aktif: 69, plasebo: 32, nnt: 'NNT ≈ 3', renk: 'var(--s-anks)' },
      { ad: 'Pediatrik OKB', aktif: 42, plasebo: 10, nnt: 'NNT ≈ 5–6', renk: 'var(--s-ap)' },
      { ad: 'Pediatrik MDB', aktif: 59, plasebo: 48, nnt: 'NNT ≈ 9–10', renk: 'var(--s-ad)' }
    ];
    var W = 470, H = 178;
    var solSvg = '<svg class="pr-sentez-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Pediatrik SSRI çalışmalarında aktif ilaç ve plasebo yanıt oranları ile NNT karşılaştırması">' +
      '<text x="12" y="16" font-size="11.5" font-weight="700" fill="var(--murekkep)">SSRI Aktif İlaç vs Plasebo Yanıtı ve NNT Paradoksu (Bridge 2007)</text>';
    solVeri.forEach(function (s, i) {
      var y0 = 32 + i * 44;
      var wAkt = (s.aktif / 100) * 230;
      var wPlc = (s.plasebo / 100) * 230;
      solSvg +=
        '<text x="12" y="' + (y0 + 12) + '" font-size="11" font-weight="650" fill="var(--murekkep)">' + esc(s.ad) + '</text>' +
        '<text x="12" y="' + (y0 + 26) + '" font-size="10" font-weight="700" fill="' + s.renk + '">' + esc(s.nnt) + '</text>' +
        '<rect x="135" y="' + y0 + '" width="' + wAkt.toFixed(1) + '" height="13" rx="3" fill="' + s.renk + '"/>' +
        '<text x="' + (140 + wAkt).toFixed(1) + '" y="' + (y0 + 10.5) + '" font-size="10" font-weight="700" fill="var(--murekkep)">İlaç %' + s.aktif + '</text>' +
        '<rect x="135" y="' + (y0 + 16) + '" width="' + wPlc.toFixed(1) + '" height="12" rx="3" fill="var(--eksen)" opacity="0.55"/>' +
        '<text x="' + (140 + wPlc).toFixed(1) + '" y="' + (y0 + 25.5) + '" font-size="9.8" fill="var(--murekkep-2)">Plasebo %' + s.plasebo + '</text>';
    });
    solSvg += '<text x="12" y="170" font-size="9.8" fill="var(--soluk)">Not: MDB\'de yüksek plasebo yanıtı (%48) NNT\'yi büyütür; suisidal olay farkı +%0,7 (NNH ≈ 143).</text></svg>';

    // Sağ SVG: Kombine Tedavi Sinerjisi (CAMS, TADS, MTA, POTS I, TORDIA)
    var sagVeri = [
      { ad: 'CAMS (Anksiyete)', komb: 81, ilac: 55, bdt: 60, plc: 24, renk: 'var(--s-anks)' },
      { ad: 'TADS (Ergen MDB)', komb: 71, ilac: 61, bdt: 43, plc: 35, renk: 'var(--s-ad)' },
      { ad: 'MTA (DEHB Normal.)', komb: 68, ilac: 56, bdt: 34, plc: 25, renk: 'var(--s-dehb)' },
      { ad: 'POTS I (OKB Remis.)', komb: 54, ilac: 21, bdt: 39, plc: 4, renk: 'var(--s-ap)' }
    ];
    var sagSvg = '<svg class="pr-sentez-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="NIMH çok merkezli çalışmalarda kombine tedavi, yalnız ilaç, yalnız BDT ve kontrol yanıtları">' +
      '<text x="12" y="16" font-size="11.5" font-weight="700" fill="var(--murekkep)">NIMH Çalışmalarında Kombine Tedavi (İlaç + BDT) Sinerjisi</text>';
    sagVeri.forEach(function (s, i) {
      var y0 = 30 + i * 33;
      var xBase = 132, olcek = 2.6;
      sagSvg +=
        '<text x="12" y="' + (y0 + 13) + '" font-size="10.6" font-weight="650" fill="var(--murekkep)">' + esc(s.ad) + '</text>' +
        '<rect x="' + xBase + '" y="' + y0 + '" width="' + (s.komb * olcek).toFixed(1) + '" height="8" rx="2" fill="' + s.renk + '"/>' +
        '<text x="' + (xBase + s.komb * olcek + 4).toFixed(1) + '" y="' + (y0 + 7.5) + '" font-size="9.5" font-weight="700" fill="var(--murekkep)">Komb %' + s.komb + '</text>' +
        '<rect x="' + xBase + '" y="' + (y0 + 10) + '" width="' + (s.ilac * olcek).toFixed(1) + '" height="6" rx="2" fill="var(--murekkep-2)" opacity="0.7"/>' +
        '<rect x="' + xBase + '" y="' + (y0 + 18) + '" width="' + (s.bdt * olcek).toFixed(1) + '" height="6" rx="2" fill="var(--iyi)" opacity="0.75"/>' +
        '<text x="' + (xBase + Math.max(s.ilac, s.bdt) * olcek + 4).toFixed(1) + '" y="' + (y0 + 21) + '" font-size="9" fill="var(--soluk)">İlaç %' + s.ilac + ' · Terapi %' + s.bdt + '</text>';
    });
    sagSvg += '<text x="12" y="170" font-size="9.8" fill="var(--soluk)">Tüm büyük NIMH çalışmalarında İlaç + BDT/Davranışçı kol en yüksek iyileşmeyi sağlamıştır.</text></svg>';

    return '<div class="pr-sentez-izgara">' + solSvg + sagSvg + '</div>';
  }

  function sayfaCalismalar(altParam) {
    var icerik = document.getElementById('icerik');
    if (!icerik) return;
    var tum = window.KOSE_TASI_CALISMALAR || [];
    var alanlar = window.CALISMA_ALANLAR || {};
    var sorular = window.KLINIK_SORU_REHBERI || [];
    var sinavSorulari = window.KOSE_TASI_SINAV || [];
    var karisiklar = window.KARISTIRILAN_CALISMALAR || [];
    var rotalar = window.ASISTAN_ROTALARI || {};

    calismaDurum.vurguluId = '';
    if (altParam) {
      if (altParam === 'sorular' || altParam === 'soru') {
        calismaDurum.gorunum = 'soru';
      } else if (altParam === 'sinav') {
        calismaDurum.gorunum = 'sinav';
      } else if (altParam === 'karistirilanlar' || altParam === 'karisik') {
        calismaDurum.gorunum = 'karisik';
      } else if (altParam === 'ezber' || altParam === 'flashcard') {
        calismaDurum.gorunum = 'ezber';
      } else if (altParam === 'tablo') {
        calismaDurum.gorunum = 'tablo';
        calismaDurum.tabloAltMod = 'tablo';
      } else if (altParam === 'kronoloji' || altParam === 'zaman') {
        calismaDurum.gorunum = 'tablo';
        calismaDurum.tabloAltMod = 'zaman';
      } else if (altParam === 'ilk10') {
        calismaDurum.seviye = 1;
        calismaDurum.gorunum = 'kart';
      } else if (alanlar[altParam]) {
        calismaDurum.alan = altParam;
        calismaDurum.seviye = 0;
        calismaDurum.gorunum = 'kart';
      } else if (tum.some(function (c) { return c.id === altParam; })) {
        calismaDurum.seviye = 0;
        calismaDurum.alan = 'hepsi';
        calismaDurum.tur = 'hepsi';
        calismaDurum.ilac = '';
        calismaDurum.arama = '';
        calismaDurum.gorunum = 'kart';
        calismaDurum.vurguluId = altParam;
      } else if (ilacBul(altParam)) {
        calismaDurum.seviye = 0;
        calismaDurum.alan = 'hepsi';
        calismaDurum.tur = 'hepsi';
        calismaDurum.ilac = altParam;
        calismaDurum.gorunum = 'kart';
      }
    }

    var ilacSayac = {};
    tum.forEach(function (c) {
      (c.ilaclar || []).forEach(function (id) {
        ilacSayac[id] = (ilacSayac[id] || 0) + 1;
      });
    });
    var calismaIlaclari = Object.keys(ilacSayac)
      .map(function (id) { return { id: id, ilac: ilacBul(id), sayi: ilacSayac[id] }; })
      .filter(function (x) { return !!x.ilac; })
      .sort(function (a, b) { return b.sayi - a.sayi || a.ilac.ad.localeCompare(b.ilac.ad, 'tr'); });

    var okunanSet = calisilanOku();
    var calisilanSayi = okunanSet.filter(function (id) { return tum.some(function (c) { return c.id === id; }); }).length;
    var negatifSayi = tum.filter(function (c) { return c.tur === 'negatif'; }).length;
    var metaSayi = tum.filter(function (c) { return c.tur === 'meta'; }).length;

    function seviyeSayilari(sv) {
      var alt = sv === 0 ? tum : tum.filter(function (c) { return c.seviye === sv; });
      var ok = alt.filter(function (c) { return okunanSet.indexOf(c.id) >= 0; }).length;
      return { top: alt.length, ok: ok };
    }

    var filtreGoster = (calismaDurum.gorunum === 'kart' || calismaDurum.gorunum === 'tablo');

    var h = '<section class="kart bolum pr-calisma-ust">' +
      '<div class="pr-secici-baslik-satir">' +
        '<div>' +
          '<h2>Çocuk ve Ergen Psikofarmakolojisi — Asistan Köşe Taşı Rehberi</h2>' +
          '<div class="alt-baslik">Sabah viziti, poliklinik, makale saati ve uzmanlık sınavı için kademelendirilmiş <b>' + tum.length + ' temel klinik çalışma</b> (1992–2023 · PubMed/DOI doğrulamalı) · <a href="https://hypothermia15.github.io/crs-makale-kulubu/" target="_blank" rel="noopener noreferrer" title="Güncel ÇRS literatürü ve eleştirel makale okuma bülteni">🔬 ÇRS Makale Kulübü ↗</a></div>' +
        '</div>' +
        '<div class="pr-calisma-sag-araclar">' +
          '<div class="pr-yogunluk-anahtar" id="prYogunlukAnahtar" role="group" aria-label="Kart okuma yoğunluğu"' + (calismaDurum.gorunum !== 'kart' ? ' hidden' : '') + '>' +
            '<button type="button" class="' + (calismaDurum.yogunluk === 'vizit' ? 'aktif' : '') + '" data-yog="vizit" title="10 saniyede vizit cümlesi, akılda tutma anahtarı ve grafik">⚡ Vizit Özeti</button>' +
            '<button type="button" class="' + (calismaDurum.yogunluk === 'detay' ? 'aktif' : '') + '" data-yog="detay" title="Tam bulgu, güvenlik, uzun dönem izlem ve metodolojik eleştiri">📖 Tam Kart</button>' +
          '</div>' +
          '<div class="pr-calisma-ilerleme-rozet" id="prCalismaIlerlemeRozet" title="Kartlardaki ve ezber destesindeki Çalışıldı düğmesiyle ilerlemenizi takip edin">' +
            '<span>✓ Öğrenilen: <b id="prCalisilanSayac">' + calisilanSayi + '</b> / ' + tum.length + '</span>' +
            '<i class="pr-ilerleme-cubuk"><em id="prCalisilanBar" style="width:' + Math.round((calisilanSayi / Math.max(1, tum.length)) * 100) + '%"></em></i>' +
          '</div>' +
        '</div>' +
      '</div>' +

      /* 6 Asistan Odaklı Mod Sekmesi */
      '<div class="sekmeler pr-calisma-gorunum-sec" id="prCalismaGorunum" role="tablist" aria-label="Asistan çalışma modu seçimi" style="margin-bottom:12px">' +
        '<button type="button" role="tab" aria-selected="' + (calismaDurum.gorunum === 'kart' ? 'true' : 'false') + '" class="' + (calismaDurum.gorunum === 'kart' ? 'aktif' : '') + '" data-gor="kart">📋 Çalışma Kartları</button>' +
        '<button type="button" role="tab" aria-selected="' + (calismaDurum.gorunum === 'karisik' ? 'true' : 'false') + '" class="' + (calismaDurum.gorunum === 'karisik' ? 'aktif' : '') + '" data-gor="karisik">🔀 Karıştırılanlar (' + karisiklar.length + ')</button>' +
        '<button type="button" role="tab" aria-selected="' + (calismaDurum.gorunum === 'ezber' ? 'true' : 'false') + '" class="' + (calismaDurum.gorunum === 'ezber' ? 'aktif' : '') + '" data-gor="ezber">🃏 Ezber Kartları</button>' +
        '<button type="button" role="tab" aria-selected="' + (calismaDurum.gorunum === 'soru' ? 'true' : 'false') + '" class="' + (calismaDurum.gorunum === 'soru' ? 'aktif' : '') + '" data-gor="soru">🧭 Poliklinik Soruları (' + sorular.length + ')</button>' +
        '<button type="button" role="tab" aria-selected="' + (calismaDurum.gorunum === 'sinav' ? 'true' : 'false') + '" class="' + (calismaDurum.gorunum === 'sinav' ? 'aktif' : '') + '" data-gor="sinav">🎯 Vaka Sınavı (' + sinavSorulari.length + ')</button>' +
        '<button type="button" role="tab" aria-selected="' + (calismaDurum.gorunum === 'tablo' ? 'true' : 'false') + '" class="' + (calismaDurum.gorunum === 'tablo' ? 'aktif' : '') + '" data-gor="tablo">📊 Tablo & Kronoloji</button>' +
      '</div>' +

      /* 3 Kademeli Asistan Öğrenme Rotası (Kart ve Tablo modlarında etkin) */
      '<div id="prCalismaFiltreBlok"' + (!filtreGoster ? ' hidden' : '') + '>' +
        '<div class="pr-asistan-rota-izgara" id="prAsistanRotaBar" role="group" aria-label="Asistan kıdem seviyesine göre çalışma rotası">' +
          [
            { sv: 0, bas: '📚 Tüm Çalışmalar', alt: '1992–2023 tam kanıt atlası' },
            { sv: 1, bas: '🌱 1. Yıl İlk 10', alt: 'Poliklinikte ilk bilinecek 10 temel' },
            { sv: 2, bas: '🩺 2–3. Yıl Klinik', alt: 'Dirençli olgu, okul öncesi & OSB' },
            { sv: 3, bas: '🎖️ Kıdemli & Sınav', alt: 'İleri kanıt, RIAT & yeni onaylar' }
          ].map(function (r) {
            var st = seviyeSayilari(r.sv);
            var ak = calismaDurum.seviye === r.sv;
            return '<button type="button" class="pr-rota-kart' + (ak ? ' aktif' : '') + '" data-seviye="' + r.sv + '" aria-pressed="' + (ak ? 'true' : 'false') + '">' +
              '<div class="pr-rk-ust"><b>' + esc(r.bas) + '</b><span class="pr-rk-sayi" data-rota-say="' + r.sv + '">' + st.ok + '/' + st.top + '</span></div>' +
              '<small>' + esc(r.alt) + '</small></button>';
          }).join('') +
        '</div>' +
        (calismaDurum.seviye > 0 && rotalar[calismaDurum.seviye]
          ? '<div class="pr-rota-aciklama">' + esc(rotalar[calismaDurum.seviye].aciklama) + '</div>'
          : '') +

        '<details class="pr-sentez-detay"' + (calismaDurum.sentezAcik ? ' open' : '') + ' id="prSentezDetay">' +
          '<summary>📊 Görsel Kanıt Özeti: Neden Anksiyetede NNT=3 iken Depresyonda NNT=10? & İlaç+BDT Sinerjisi</summary>' +
          kanitSentezSvgPanoUret() +
        '</details>' +

        '<div class="cipler" id="prCalismaAlanCip" style="margin:10px 0 8px">' +
          '<button type="button" class="cip' + (calismaDurum.alan === 'hepsi' ? ' aktif' : '') + '" data-alan="hepsi">Tüm Tanı Alanları</button>' +
          Object.keys(alanlar).map(function (ak) {
            var a = alanlar[ak];
            var n = tum.filter(function (c) { return c.alan === ak; }).length;
            return '<button type="button" class="cip' + (calismaDurum.alan === ak ? ' aktif' : '') + '" data-alan="' + esc(ak) + '" style="--sinif:' + a.renk + '"><i class="nokta"></i>' + esc(a.kisa) + ' (' + n + ')</button>';
          }).join('') +
        '</div>' +

        '<div class="pr-calisma-tur-bar" id="prCalismaTurBar">' +
          '<span class="pr-son-etiket">Hızlı süz:</span>' +
          '<button type="button" class="pr-ahb-cip' + (calismaDurum.tur === 'hepsi' ? ' aktif' : '') + '" data-ctur="hepsi">Tümü</button>' +
          '<button type="button" class="pr-ahb-cip' + (calismaDurum.tur === 'meta' ? ' aktif' : '') + '" data-ctur="meta">🌐 Lancet Ağ Meta-Analizleri (' + metaSayi + ')</button>' +
          '<button type="button" class="pr-ahb-cip' + (calismaDurum.tur === 'negatif' ? ' aktif' : '') + '" data-ctur="negatif">⚠️ Negatif / Uyarıcı Dersler (' + negatifSayi + ')</button>' +
          '<button type="button" class="pr-ahb-cip' + (calismaDurum.tur === 'calisilmayan' ? ' aktif' : '') + '" data-ctur="calisilmayan">☆ Henüz Öğrenmediklerim</button>' +
        '</div>' +

        '<div class="pr-calisma-filtre-satir" style="margin-top:10px">' +
          '<div class="pr-calisma-arama-kutu">' +
            '<input type="search" id="prCalismaArama" placeholder="Kısaltma (TADS, TORDIA, MTA, SATIETY…), ilaç veya klinik kavram ara…" value="' + esc(calismaDurum.arama) + '" autocomplete="off">' +
          '</div>' +
          '<div class="pr-calisma-ilac-sec">' +
            '<select id="prCalismaIlacSec" aria-label="İlaç süzgeci">' +
              '<option value="">İlaç süzgeci: Tüm ilaçlar (' + calismaIlaclari.length + ')</option>' +
              calismaIlaclari.map(function (x) {
                return '<option value="' + esc(x.id) + '"' + (calismaDurum.ilac === x.id ? ' selected' : '') + '>' + esc(x.ilac.ad) + ' (' + x.sayi + ' çalışma)</option>';
              }).join('') +
            '</select>' +
          '</div>' +
          '<button type="button" class="pr-eylem-btn" id="prCalismaSifirla">Sıfırla</button>' +
        '</div>' +
      '</div>' +
    '</section>' +
    '<div id="prCalismaListeAlan" aria-live="polite"></div>';

    icerik.innerHTML = h;
    calismalariCiz();

    var sentezDet = document.getElementById('prSentezDetay');
    if (sentezDet) sentezDet.ontoggle = function () { calismaDurum.sentezAcik = sentezDet.open; };

    var yogBar = document.getElementById('prYogunlukAnahtar');
    if (yogBar) yogBar.onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-yog]');
      if (!b) return;
      calismaDurum.yogunluk = b.dataset.yog;
      try { localStorage.setItem(YOGUNLUK_KEY, calismaDurum.yogunluk); } catch (er) {}
      Array.prototype.forEach.call(yogBar.querySelectorAll('button'), function (c) { c.classList.toggle('aktif', c === b); });
      calismalariCiz();
    };

    var rotaBar = document.getElementById('prAsistanRotaBar');
    if (rotaBar) rotaBar.onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-seviye]');
      if (!b) return;
      calismaDurum.seviye = +b.dataset.seviye;
      sayfaCalismalar();
    };

    document.getElementById('prCalismaGorunum').onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-gor]');
      if (!b) return;
      calismaDurum.gorunum = b.dataset.gor;
      Array.prototype.forEach.call(this.querySelectorAll('button'), function (c) {
        c.classList.toggle('aktif', c === b);
        c.setAttribute('aria-selected', c === b ? 'true' : 'false');
      });
      var fb = document.getElementById('prCalismaFiltreBlok');
      if (fb) fb.hidden = !(calismaDurum.gorunum === 'kart' || calismaDurum.gorunum === 'tablo');
      if (yogBar) yogBar.hidden = calismaDurum.gorunum !== 'kart';
      calismalariCiz();
    };
    document.getElementById('prCalismaAlanCip').onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-alan]');
      if (!b) return;
      calismaDurum.alan = b.dataset.alan;
      Array.prototype.forEach.call(this.querySelectorAll('.cip'), function (c) { c.classList.toggle('aktif', c === b); });
      calismalariCiz();
    };
    document.getElementById('prCalismaTurBar').onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-ctur]');
      if (!b) return;
      calismaDurum.tur = b.dataset.ctur;
      Array.prototype.forEach.call(this.querySelectorAll('.pr-ahb-cip'), function (c) { c.classList.toggle('aktif', c === b); });
      calismalariCiz();
    };
    var arInp = document.getElementById('prCalismaArama');
    arInp.oninput = function () { calismaDurum.arama = arInp.value; calismalariCiz(); };
    var ilSel = document.getElementById('prCalismaIlacSec');
    ilSel.onchange = function () { calismaDurum.ilac = ilSel.value; calismalariCiz(); };
    document.getElementById('prCalismaSifirla').onclick = function () {
      calismaDurum.seviye = 0;
      calismaDurum.alan = 'hepsi';
      calismaDurum.tur = 'hepsi';
      calismaDurum.ilac = '';
      calismaDurum.arama = '';
      calismaDurum.vurguluId = '';
      history.replaceState(null, '', '#/calismalar');
      sayfaCalismalar();
    };

    if (calismaDurum.vurguluId) {
      var vEl = document.getElementById('calisma-' + calismaDurum.vurguluId);
      if (vEl) setTimeout(function () { vEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
    }
  }

  function ilerlemeRozetGuncelle() {
    var tum = window.KOSE_TASI_CALISMALAR || [];
    var okunan = calisilanOku();
    var n = okunan.filter(function (id) { return tum.some(function (c) { return c.id === id; }); }).length;
    var sEl = document.getElementById('prCalisilanSayac');
    var bEl = document.getElementById('prCalisilanBar');
    if (sEl) sEl.textContent = String(n);
    if (bEl) bEl.style.width = Math.round((n / Math.max(1, tum.length)) * 100) + '%';
    [0, 1, 2, 3].forEach(function (sv) {
      var el = document.querySelector('[data-rota-say="' + sv + '"]');
      if (!el) return;
      var alt = sv === 0 ? tum : tum.filter(function (c) { return c.seviye === sv; });
      var ok = alt.filter(function (c) { return okunan.indexOf(c.id) >= 0; }).length;
      el.textContent = ok + '/' + alt.length;
    });
  }

  function calismaFiltrele() {
    var tum = (window.KOSE_TASI_CALISMALAR || []).slice();
    var calisilanlar = calisilanOku();
    var q = sadeMetin(calismaDurum.arama.trim());
    var parcalar = q ? q.split(/\s+/) : [];
    var suz = tum.filter(function (c) {
      if (calismaDurum.seviye > 0 && c.seviye !== calismaDurum.seviye) return false;
      if (calismaDurum.alan !== 'hepsi' && c.alan !== calismaDurum.alan) return false;
      if (calismaDurum.tur === 'negatif' && c.tur !== 'negatif') return false;
      if (calismaDurum.tur === 'meta' && c.tur !== 'meta') return false;
      if (calismaDurum.tur === 'calisilmayan' && calisilanlar.indexOf(c.id) >= 0) return false;
      if (calismaDurum.ilac && (c.ilaclar || []).indexOf(calismaDurum.ilac) < 0) return false;
      if (parcalar.length) {
        var ilacAdlari = (c.ilaclar || []).map(function (id) { var il = ilacBul(id); return il ? il.ad : id; }).join(' ');
        var saman = sadeMetin([c.kisaAd, c.yil, c.turEtiket, c.etkiOzeti, c.tamAd, c.altBaslik, c.kaynak, c.orneklem, c.vizitCumlesi, c.ezberIpucu, c.bulgu, c.klinikIlke, c.guvenlikNotu, c.uzunDonem, c.metodoloji, ilacAdlari].join(' '));
        if (!parcalar.every(function (p) { return saman.indexOf(p) >= 0; })) return false;
      }
      return true;
    });
    if (calismaDurum.gorunum === 'tablo' && calismaDurum.tabloAltMod === 'zaman') {
      suz.sort(function (a, b) { return a.yil - b.yil || a.kisaAd.localeCompare(b.kisaAd, 'tr'); });
    } else if (calismaDurum.gorunum === 'tablo') {
      if (calismaDurum.tabloSirala === 'yilYeni') suz.sort(function (a, b) { return b.yil - a.yil; });
      else if (calismaDurum.tabloSirala === 'yilEski') suz.sort(function (a, b) { return a.yil - b.yil; });
    }
    return suz;
  }

  function picoMetniUret(c) {
    var kolYazi = (c.kollar || []).map(function (k) {
      return k[0] + ': ' + kolSayiBicim(k[1]) + (c.barBirim == null ? '%' : c.barBirim);
    }).join(' | ');
    return '🎤 MAKALE SAATİ (JOURNAL CLUB) SUNUM ÖZETİ — ' + c.kisaAd + ' (' + c.yil + ')\n' +
      'Başlık: ' + c.tamAd + '\n' +
      'Kaynak: ' + c.kaynak + ' (' + c.url + ')\n\n' +
      '• P (Katılımcılar): ' + c.orneklem + '\n' +
      '• I / C (Tasarım ve Kollar): ' + c.tasarim + ' → ' + kolYazi + '\n' +
      '• O (Birincil Sonlanım): ' + c.barBaslik + ' (' + (c.etkiOzeti || '') + ')\n' +
      '• Vizit Ana Mesajı: ' + duzYildizsiz(c.vizitCumlesi || c.klinikIlke) + '\n' +
      '• Güvenlilik ve İzlem: ' + duzYildizsiz(c.guvenlikNotu) + '\n' +
      (c.uzunDonem ? '• Uzun Dönem İzlem: ' + duzYildizsiz(c.uzunDonem) + '\n' : '') +
      (c.metodoloji ? '• Eleştirel Okuma / Metodoloji: ' + duzYildizsiz(c.metodoloji) : '');
  }

  function calismaKartHtml(c) {
    var alanBilgi = (window.CALISMA_ALANLAR || {})[c.alan] || { ad: c.alan, kisa: c.alan, renk: 'var(--vurgu)' };
    var vurgulu = calismaDurum.vurguluId === c.id;
    var okundu = calisilanOku().indexOf(c.id) >= 0;
    var vizitModu = calismaDurum.yogunluk === 'vizit' && !vurgulu;
    var sevBilgi = SEVIYE_ROZET[c.seviye] || SEVIYE_ROZET[2];

    var ilacBaglar = (c.ilaclar || []).map(function (id) {
      var il = ilacBul(id);
      return il ? '<a class="pr-calisma-ilac-cip" href="#/ilac/' + esc(id) + '">💊 ' + esc(il.ad) + '</a>' : '';
    }).join('');

    var barlar = (c.kollar || []).map(function (kol) {
      var yuzdeGenislik = Math.min(100, Math.max(3, (kol[1] / (c.barMaks || 100)) * 100));
      var degerYazi = kolSayiBicim(kol[1]) + (c.barBirim == null ? '%' : c.barBirim);
      return '<div class="pr-ck-kol' + (kol[2] ? ' one-cikan' : '') + '">' +
        '<div class="pr-ck-kol-ust"><span>' + esc(kol[0]) + '</span><b>' + esc(degerYazi) + '</b></div>' +
        '<div class="pr-ck-cubuk-ray"><i style="width:' + yuzdeGenislik.toFixed(1) + '%"></i></div>' +
      '</div>';
    }).join('');

    var turSinif = c.tur === 'negatif' ? ' negatif' : (c.tur === 'meta' ? ' meta' : '');
    var kolOzetHtml = (c.kollar || []).map(function (k) {
      return '<li><b>' + esc(k[0]) + ':</b> ' + kolSayiBicim(k[1]) + esc(c.barBirim == null ? '%' : c.barBirim) + '</li>';
    }).join('');

    var detayBlok =
      '<div class="pr-ck-metinler">' +
        '<p><b>Temel bulgu:</b> ' + zenginEsc(c.bulgu) + '</p>' +
        '<div class="pr-ck-ilke"><b>💡 Poliklinik pratiğine yansıyan ilke:</b> ' + zenginEsc(c.klinikIlke) + '</div>' +
        '<p class="pr-ck-guvenlik"><b>⚠️ Güvenlilik ve izlem dersi:</b> ' + zenginEsc(c.guvenlikNotu) + '</p>' +
        ((c.uzunDonem || c.metodoloji)
          ? '<div class="pr-ck-derin-ic" style="padding-top:4px;border-top:1px dashed var(--cizgi)">' +
              (c.uzunDonem ? '<p><b>⏳ Uzun dönem izlem:</b> ' + zenginEsc(c.uzunDonem) + '</p>' : '') +
              (c.metodoloji ? '<p><b>🧭 Metodolojik kritik:</b> ' + zenginEsc(c.metodoloji) + '</p>' : '') +
            '</div>'
          : '') +
      '</div>';

    var picoDetay =
      '<details class="pr-ck-pico">' +
        '<summary>🎤 Makale Saati (PICO) Sunum Şablonu</summary>' +
        '<div class="pr-pico-govde">' +
          '<div><b>P (Örneklem):</b> ' + esc(c.orneklem) + '</div>' +
          '<div><b>I / C (Tasarım & Kollar):</b> ' + esc(c.tasarim) + '<ul>' + kolOzetHtml + '</ul></div>' +
          '<div><b>O (Birincil Sonlanım):</b> ' + esc(c.barBaslik) + ' (' + esc(c.etkiOzeti || '') + ')</div>' +
          (c.metodoloji ? '<div><b>⚖️ Eleştirel Okuma Notu:</b> ' + zenginEsc(c.metodoloji) + '</div>' : '') +
          '<button type="button" class="pr-eylem-btn kucuk-btn" data-pico-kopya="' + esc(c.id) + '">📋 Sunum Şablonunu Kopyala</button>' +
        '</div>' +
      '</details>';

    return '<article class="kart pr-calisma-kart' + (vurgulu ? ' vurgulu-calisma' : '') + (c.tur === 'negatif' ? ' negatif-kart' : '') + '" id="calisma-' + esc(c.id) + '" style="--sinif:' + alanBilgi.renk + '">' +
      '<div class="pr-ck-ust">' +
        '<div class="pr-ck-rozetler">' +
          '<span class="pr-ck-akronim">' + esc(c.kisaAd) + '</span>' +
          '<span class="pr-ck-yil">' + c.yil + '</span>' +
          '<span class="pr-seviye-rozet ' + sevBilgi.sinif + '">' + esc(sevBilgi.kisa) + '</span>' +
          '<span class="etiket"><i class="nokta"></i>' + esc(alanBilgi.kisa) + '</span>' +
          (c.tur === 'negatif' || c.tur === 'meta' ? '<span class="pr-ck-tur-rozet' + turSinif + '">' + esc(c.turEtiket) + '</span>' : '') +
          (c.etkiOzeti ? '<span class="pr-ck-etki-rozet">' + esc(c.etkiOzeti) + '</span>' : '') +
        '</div>' +
        '<div class="pr-ck-sag-ust">' +
          '<button type="button" class="pr-eylem-btn kucuk-btn' + (okundu ? ' aktif' : '') + '" data-calisma-okundu="' + esc(c.id) + '" title="Çalışıldı / öğrenildi olarak işaretle">' + (okundu ? '✓ Çalışıldı' : '☆ İşaretle') + '</button>' +
          '<a class="pr-eylem-btn kucuk-btn" href="' + esc(c.url) + '" target="_blank" rel="noopener" title="Birincil yayını PubMed üzerinde aç">' + (c.pmid ? 'PubMed ↗' : 'Kaynak ↗') + '</a>' + (c.doi ? '<a class="pr-eylem-btn kucuk-btn" href="https://doi.org/' + esc(c.doi) + '" target="_blank" rel="noopener" title="DOI: ' + esc(c.doi) + '">DOI ↗</a>' : '') +
        '</div>' +
      '</div>' +

      '<div>' +
        '<h3>' + esc(c.altBaslik) + '</h3>' +
        '<div class="pr-ck-orneklem" style="margin-top:3px">' + esc(c.tamAd) + ' · <b>' + esc(c.orneklem) + '</b></div>' +
      '</div>' +

      /* Asistan Vizit Kutusu (Her iki modda da en üstte net spot!) */
      '<div class="pr-vizit-spot">' +
        '<div class="pr-vs-cumle"><b>💬 Vizitte 1 cümlede:</b> ' + esc(c.vizitCumlesi || '') + '</div>' +
        (c.ezberIpucu ? '<div class="pr-vs-ipucu"><b>🧠 Akılda tut:</b> ' + esc(c.ezberIpucu) + '</div>' : '') +
      '</div>' +

      (barlar ? '<div class="pr-ck-grafik"><div class="pr-ck-grafik-baslik">' + esc(c.barBaslik) + '</div>' + barlar + '</div>' : '') +

      (vizitModu
        ? '<details class="pr-ck-derin"><summary>📖 Tam bulgu, güvenlik, uzun dönem izlem ve metodoloji notunu aç</summary><div style="margin-top:8px">' + detayBlok + '</div></details>'
        : detayBlok) +

      picoDetay +

      '<div class="pr-ck-alt">' +
        '<div class="pr-ck-ilaclar">' + ilacBaglar + '</div>' +
        '<div class="pr-ck-kaynak-satir">' +
          '<small>' + esc(c.kaynak) + '</small>' +
          '<button type="button" class="pr-eylem-btn kucuk-btn" data-calisma-kopya="' + esc(c.id) + '">📋 Özeti Kopyala</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function karistirilanlarHtml() {
    var gruplar = window.KARISTIRILAN_CALISMALAR || [];
    return '<div class="pr-secici-ozet-bar">' +
        '<span><b>🔀 Asistanların En Sık Karıştırdığı ' + gruplar.length + ' Kısaltma Üçlüsü</b> — Vizit ve sınav öncesi hızlı ayırt etme rehberi</span>' +
        '<span class="kucuk">Kısaltmaya tıklayarak tam çalışma kartına geçebilirsiniz.</span>' +
      '</div>' +
      '<div class="pr-karisik-liste">' +
        gruplar.map(function (g) {
          return '<section class="kart bolum pr-karisik-grup">' +
            '<h3>' + esc(g.baslik) + '</h3>' +
            '<p class="kucuk" style="margin:2px 0 12px;color:var(--soluk)">' + esc(g.ipucu) + '</p>' +
            '<div class="pr-karisik-uclu">' +
              g.ogeler.map(function (o) {
                return '<div class="pr-karisik-hucre">' +
                  '<div class="pr-kh-ust">' +
                    '<button type="button" class="pr-soru-calisma-btn" data-calisma-ac="' + esc(o.id) + '">' + esc(o.etiket) + ' →</button>' +
                    '<span class="pr-kh-rol">' + esc(o.rol) + '</span>' +
                  '</div>' +
                  '<p>' + esc(o.fark) + '</p>' +
                '</div>';
              }).join('') +
            '</div>' +
          '</section>';
        }).join('') +
      '</div>';
  }

  function ezberDesteListe() {
    var tum = window.KOSE_TASI_CALISMALAR || [];
    var okunan = calisilanOku();
    if (calismaDurum.ezberDeste === '1') return tum.filter(function (c) { return c.seviye === 1; });
    if (calismaDurum.ezberDeste === 'kalan') return tum.filter(function (c) { return okunan.indexOf(c.id) < 0; });
    return tum;
  }

  function ezberKartlariHtml() {
    var deste = ezberDesteListe();
    var tum = window.KOSE_TASI_CALISMALAR || [];
    var okunan = calisilanOku();
    var kalanSayi = tum.filter(function (c) { return okunan.indexOf(c.id) < 0; }).length;

    var ustBar = '<div class="pr-secici-ozet-bar">' +
      '<div class="pr-ezber-deste-sec"><span><b>🃏 Çevirmeli Ezber Kartları:</b></span>' +
        [
          ['1', '🌱 1. Yıl İlk 10'],
          ['kalan', '☆ Henüz Öğrenmediklerim (' + kalanSayi + ')'],
          ['tumu', '📚 Tüm ' + tum.length + ' Çalışma']
        ].map(function (d) {
          return '<button type="button" class="cip' + (calismaDurum.ezberDeste === d[0] ? ' aktif' : '') + '" data-ezdeste="' + d[0] + '">' + esc(d[1]) + '</button>';
        }).join('') +
      '</div>' +
      '<span class="kucuk">Karta dokunun veya <kbd>Boşluk</kbd> ile çevirin · <kbd>←</kbd> <kbd>→</kbd> ile geçin</span>' +
    '</div>';

    if (!deste.length) {
      return ustBar + '<div class="kart bos">🎉 Bu destedeki tüm çalışmaları öğrenildi olarak işaretlediniz! Yukarıdan <b>Tüm ' + tum.length + ' Çalışma</b> destesine geçebilirsiniz.</div>';
    }

    if (calismaDurum.ezberIdx >= deste.length) calismaDurum.ezberIdx = 0;
    if (calismaDurum.ezberIdx < 0) calismaDurum.ezberIdx = deste.length - 1;
    var c = deste[calismaDurum.ezberIdx];
    var alanBilgi = (window.CALISMA_ALANLAR || {})[c.alan] || { ad: c.alan, kisa: c.alan, renk: 'var(--vurgu)' };
    var sevBilgi = SEVIYE_ROZET[c.seviye] || SEVIYE_ROZET[2];
    var okundu = okunan.indexOf(c.id) >= 0;

    return ustBar +
      '<div class="pr-ezber-sahne">' +
        '<div class="kart pr-ezber-kart' + (calismaDurum.ezberArka ? ' arka-acik' : '') + '" id="prEzberKart" tabindex="0" role="button" aria-label="Ezber kartını çevirmek için tıklayın" style="--sinif:' + alanBilgi.renk + '">' +
          '<div class="pr-ek-ust-bilgi">' +
            '<span>Kart <b>' + (calismaDurum.ezberIdx + 1) + ' / ' + deste.length + '</b> · <span class="pr-seviye-rozet ' + sevBilgi.sinif + '">' + esc(sevBilgi.kisa) + '</span></span>' +
            '<span class="etiket"><i class="nokta"></i>' + esc(alanBilgi.ad) + '</span>' +
          '</div>' +

          (!calismaDurum.ezberArka
            ? '<div class="pr-ek-on">' +
                '<span class="pr-ek-buyuk-akronim">' + esc(c.kisaAd) + ' (' + c.yil + ')</span>' +
                '<h3>' + esc(c.tamAd) + '</h3>' +
                '<p class="pr-ek-soru-istem">Bu çalışmanın <b>örneklemi</b>, <b>karşılaştırdığı kollar</b> ve <b>vizitte söyleyeceğiniz 1 cümlelik klinik mesajı</b> nedir?</p>' +
                '<span class="pr-ek-ipucu-etiket">👆 Yanıtı görmek için karta dokunun</span>' +
              '</div>'
            : '<div class="pr-ek-arka">' +
                '<div class="pr-ek-arka-bas"><b>' + esc(c.kisaAd) + ' (' + c.yil + ')</b> · <span>' + esc(c.orneklem) + '</span></div>' +
                '<div class="pr-vizit-spot">' +
                  '<div class="pr-vs-cumle"><b>💬 Vizitte 1 cümlede:</b> ' + esc(c.vizitCumlesi) + '</div>' +
                  '<div class="pr-vs-ipucu"><b>🧠 Akılda tut:</b> ' + esc(c.ezberIpucu) + '</div>' +
                '</div>' +
                '<div class="pr-ek-arka-kollar">' +
                  (c.kollar || []).map(function (k) {
                    return '<span class="pr-secici-rozet' + (k[2] ? ' iyi' : '') + '">' + esc(k[0]) + ': <b>' + kolSayiBicim(k[1]) + esc(c.barBirim == null ? '%' : c.barBirim) + '</b></span>';
                  }).join('') +
                '</div>' +
                '<p class="kucuk" style="margin:0"><b>⚠️ Güvenlilik:</b> ' + zenginEsc(c.guvenlikNotu) + '</p>' +
              '</div>') +
        '</div>' +

        '<div class="pr-ezber-kontroller">' +
          '<button type="button" class="pr-eylem-btn" id="prEzberOnceki">← Önceki</button>' +
          '<button type="button" class="pr-eylem-btn" id="prEzberCevir">' + (calismaDurum.ezberArka ? '↺ Soruya Dön' : '🔄 Kartı Çevir') + '</button>' +
          '<button type="button" class="pr-eylem-btn ana" id="prEzberOgrendim">' + (okundu ? '✓ Öğrenildi · Sonraki →' : '✓ Öğrendim & Sonraki →') + '</button>' +
          '<button type="button" class="pr-eylem-btn" id="prEzberSonraki">Atla →</button>' +
        '</div>' +
      '</div>';
  }

  function klinikSoruRehberiHtml() {
    var sorular = window.KLINIK_SORU_REHBERI || [];
    var tum = window.KOSE_TASI_CALISMALAR || [];
    return '<div class="pr-secici-ozet-bar">' +
        '<span><b>🧭 Nöbet ve Poliklinikte Sık Sorulan ' + sorular.length + ' Klinik Karar Sorusu</b></span>' +
        '<span class="kucuk">Çalışma rozetlerine tıklayarak tam karta geçebilirsiniz.</span>' +
      '</div>' +
      '<div class="pr-soru-izgara">' +
        sorular.map(function (sr) {
          var cRozetler = (sr.calismalar || []).map(function (cid) {
            var c = tum.find(function (x) { return x.id === cid; });
            return c ? '<button type="button" class="pr-soru-calisma-btn" data-calisma-ac="' + esc(c.id) + '">📚 ' + esc(c.kisaAd) + ' (' + c.yil + ') →</button>' : '';
          }).join('');
          var iRozetler = (sr.ilaclar || []).map(function (iid) {
            var il = ilacBul(iid);
            return il ? '<a class="pr-calisma-ilac-cip" href="#/ilac/' + esc(iid) + '">💊 ' + esc(il.ad) + '</a>' : '';
          }).join('');
          return '<article class="kart pr-soru-kart">' +
            '<h3>' + esc(sr.soru) + '</h3>' +
            '<p>' + zenginEsc(sr.yanit) + '</p>' +
            '<div class="pr-soru-baglar">' + cRozetler + iRozetler + '</div>' +
          '</article>';
        }).join('') +
      '</div>';
  }

  function tekSinavKartiHtml(s, idx, toplam, yanitlar, alanlar, tum, tekMod) {
    var secilen = Object.prototype.hasOwnProperty.call(yanitlar, s.id) ? yanitlar[s.id] : null;
    var aBilgi = alanlar[s.alan] || { kisa: s.alan, renk: 'var(--vurgu)' };
    var c = tum.find(function (x) { return x.id === s.calismaId; });
    var ipucuAcik = !!calismaDurum.sinavIpucuAcik[s.id];

    return '<article class="kart pr-sinav-kart" style="--sinif:' + aBilgi.renk + '">' +
      '<div class="pr-sk-ust-meta">' +
        '<span class="etiket"><i class="nokta"></i>Vaka ' + (idx + 1) + ' / ' + toplam + ' · ' + esc(aBilgi.kisa) + '</span>' +
        '<div style="display:flex;align-items:center;gap:6px">' +
          (secilen === null && s.ipucu
            ? '<button type="button" class="pr-eylem-btn kucuk-btn" data-sinav-ipucu="' + esc(s.id) + '">' + (ipucuAcik ? '💡 İpucunu Gizle' : '💡 İpucu Göster') + '</button>'
            : '') +
          (secilen !== null ? (secilen === s.dogru ? '<span class="pr-sinav-durum dogru">✓ Doğru yanıt</span>' : '<span class="pr-sinav-durum yanlis">✕ Yanlış yanıt</span>') : '<span class="kucuk">Bir seçenek işaretleyin</span>') +
        '</div>' +
      '</div>' +
      '<p class="pr-sinav-soru">' + esc(s.soru) + '</p>' +
      (ipucuAcik && secilen === null && s.ipucu
        ? '<div class="pr-sinav-ipucu-kutu"><b>💡 Düşünme ipucu:</b> ' + esc(s.ipucu) + '</div>'
        : '') +
      '<div class="pr-sinav-secenekler">' +
        s.secenekler.map(function (secMetin, sIdx) {
          var sinifEk = '';
          if (secilen !== null) {
            if (sIdx === s.dogru) sinifEk = ' dogru';
            else if (sIdx === secilen) sinifEk = ' yanlis';
          }
          var harf = ['A', 'B', 'C', 'D'][sIdx] || String(sIdx + 1);
          return '<button type="button" class="pr-sinav-secenek' + sinifEk + '" data-sinav-soru="' + esc(s.id) + '" data-sinav-sec="' + sIdx + '">' +
            '<span class="pr-ss-harf">' + harf + '</span><span>' + esc(secMetin) + '</span></button>';
        }).join('') +
      '</div>' +
      (secilen !== null
        ? '<div class="pr-sinav-aciklama ' + (secilen === s.dogru ? 'dogru' : 'yanlis') + '">' +
            '<p><b>Uzmanlık açıklaması:</b> ' + esc(s.aciklama) + '</p>' +
            '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">' +
              (c ? '<button type="button" class="pr-soru-calisma-btn" data-calisma-ac="' + esc(c.id) + '">📚 ' + esc(c.kisaAd) + ' (' + c.yil + ') kartını aç →</button>' : '') +
              (tekMod && idx < toplam - 1 ? '<button type="button" class="pr-eylem-btn ana kucuk-btn" data-sinav-git="' + (idx + 1) + '">Sonraki Vaka (' + (idx + 2) + ') →</button>' : '') +
            '</div>' +
          '</div>'
        : '') +
    '</article>';
  }

  function sinavModuHtml() {
    var sorular = window.KOSE_TASI_SINAV || [];
    var tum = window.KOSE_TASI_CALISMALAR || [];
    var alanlar = window.CALISMA_ALANLAR || {};
    var yanitlar = sinavYanitOku();
    var cevaplanan = 0, dogruSayi = 0;
    sorular.forEach(function (s) {
      if (Object.prototype.hasOwnProperty.call(yanitlar, s.id)) {
        cevaplanan++;
        if (yanitlar[s.id] === s.dogru) dogruSayi++;
      }
    });
    if (calismaDurum.sinavAktifIdx >= sorular.length) calismaDurum.sinavAktifIdx = 0;

    var h = '<div class="pr-secici-ozet-bar">' +
      '<span><b>🎯 Asistan Vaka Sınavı</b> · Yanıtlanan: <b>' + cevaplanan + ' / ' + sorular.length + '</b> · Doğru: <b>' + dogruSayi + '</b>' + (cevaplanan ? ' (%' + Math.round((dogruSayi / cevaplanan) * 100) + ')' : '') + '</span>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
        '<button type="button" class="pr-eylem-btn kucuk-btn" id="prSinavModDegistir">' + (calismaDurum.sinavTekMod ? '📜 Tümünü Alt Alta Göster' : '🎯 Tek Soru Odaklı Görünüm') + '</button>' +
        '<button type="button" class="pr-eylem-btn kucuk-btn" id="prSinavSifirla">↺ Sıfırla</button>' +
      '</div>' +
    '</div>';

    if (calismaDurum.sinavTekMod && sorular.length) {
      h += '<div class="pr-sinav-numaralar" role="tablist" aria-label="Vaka sorusu seç">' +
        sorular.map(function (s, i) {
          var y = Object.prototype.hasOwnProperty.call(yanitlar, s.id) ? yanitlar[s.id] : null;
          var dr = y === null ? '' : (y === s.dogru ? ' dogru' : ' yanlis');
          var secili = i === calismaDurum.sinavAktifIdx;
          return '<button type="button" role="tab" aria-selected="' + (secili ? 'true' : 'false') + '" class="pr-sn-nokta' + (secili ? ' aktif' : '') + dr + '" data-sinav-git="' + i + '">' + (i + 1) + '</button>';
        }).join('') +
      '</div>' +
      tekSinavKartiHtml(sorular[calismaDurum.sinavAktifIdx], calismaDurum.sinavAktifIdx, sorular.length, yanitlar, alanlar, tum, true);
    } else {
      h += '<div class="pr-sinav-liste">' +
        sorular.map(function (s, idx) {
          return tekSinavKartiHtml(s, idx, sorular.length, yanitlar, alanlar, tum, false);
        }).join('') +
      '</div>';
    }
    return h;
  }

  function calismalariCiz() {
    var alan = document.getElementById('prCalismaListeAlan');
    if (!alan) return;
    var alanlar = window.CALISMA_ALANLAR || {};

    if (calismaDurum.gorunum === 'karisik') {
      alan.innerHTML = karistirilanlarHtml();
    } else if (calismaDurum.gorunum === 'ezber') {
      alan.innerHTML = ezberKartlariHtml();
    } else if (calismaDurum.gorunum === 'soru') {
      alan.innerHTML = klinikSoruRehberiHtml();
    } else if (calismaDurum.gorunum === 'sinav') {
      alan.innerHTML = sinavModuHtml();
    } else {
      var liste = calismaFiltrele();
      if (!liste.length) {
        alan.innerHTML = '<div class="kart bos">Seçilen asistan seviyesi, arama veya ilaç süzgeciyle eşleşen köşe taşı çalışma bulunamadı.</div>';
        return;
      }

      var h = '<div class="pr-secici-ozet-bar">' +
        '<span>Gösterilen: <b>' + liste.length + '</b> / ' + (window.KOSE_TASI_CALISMALAR || []).length + ' köşe taşı çalışma' + (calismaDurum.seviye > 0 ? ' · <b>' + esc((SEVIYE_ROZET[calismaDurum.seviye] || {}).kisa || '') + '</b>' : '') + '</span>' +
        '<span class="kucuk" id="prCalismaKopyaDurum">' + (calismaDurum.yogunluk === 'vizit' ? '⚡ Vizit Özeti modu etkin (10 sn okuma) · Sağ üstten Tam Kart moduna geçebilirsiniz.' : '📖 Tam Akademik Kart modu etkin.') + '</span>' +
      '</div>';

      if (calismaDurum.gorunum === 'tablo') {
        h += '<div class="pr-tablo-altmod-bar">' +
          '<button type="button" class="cip' + (calismaDurum.tabloAltMod === 'tablo' ? ' aktif' : '') + '" data-taltmod="tablo">📊 Hızlı Karşılaştırma Matrisi</button>' +
          '<button type="button" class="cip' + (calismaDurum.tabloAltMod === 'zaman' ? ' aktif' : '') + '" data-taltmod="zaman">⏳ 4 Dönemli Kronolojik Evrim (1992 → 2023)</button>' +
        '</div>';

        if (calismaDurum.tabloAltMod === 'zaman') {
          var donemler = window.CALISMA_DONEMLER || [];
          var basilanDonemler = {};
          h += '<div class="pr-zaman-cizelgesi">' +
            liste.map(function (c) {
              var donemHtml = '';
              var d = donemler.find(function (dn) { return c.yil >= dn.min && c.yil <= dn.max; });
              if (d && !basilanDonemler[d.baslik]) {
                basilanDonemler[d.baslik] = true;
                donemHtml = '<div class="kart pr-donem-baslik"><h3>' + esc(d.baslik) + '</h3><p>' + esc(d.aciklama) + '</p></div>';
              }
              var aBilgi = alanlar[c.alan] || { kisa: c.alan, renk: 'var(--vurgu)' };
              return donemHtml + '<div class="pr-zaman-adim" style="--sinif:' + aBilgi.renk + '">' +
                '<div class="pr-zaman-yil"><b>' + c.yil + '</b><span>' + esc(aBilgi.kisa) + '</span></div>' +
                '<div class="pr-zaman-icerik">' + calismaKartHtml(c) + '</div>' +
              '</div>';
            }).join('') +
          '</div>';
        } else {
          h += '<section class="kart bolum" style="padding:14px 16px">' +
            '<div class="pr-tablo-ust-arac">' +
              '<div class="pr-tablo-sirala"><span>Sıralama:</span>' +
                [['alan', 'Klinik alana göre'], ['yilEski', 'Kronolojik (1992 → 2023)'], ['yilYeni', 'En yeniden eskiye']].map(function (sr) {
                  return '<button type="button" class="cip' + (calismaDurum.tabloSirala === sr[0] ? ' aktif' : '') + '" data-tsirala="' + sr[0] + '">' + esc(sr[1]) + '</button>';
                }).join('') +
              '</div>' +
              '<button type="button" class="pr-eylem-btn kucuk-btn" id="prTabloKopyaBtn">📋 Vizit Tablosunu Kopyala</button>' +
            '</div>' +
            '<div class="matris-sar"><table class="matris pr-calisma-tablo">' +
            '<thead><tr><th style="text-align:left">Çalışma (Yıl)</th><th style="text-align:left">Seviye & Etki</th><th style="text-align:left">İlgili İlaçlar</th><th style="text-align:left">Vizitte 1 Cümlede Mesaj</th><th style="text-align:left">Kaynak</th></tr></thead><tbody>' +
            liste.map(function (c) {
              var aBilgi = alanlar[c.alan] || { kisa: c.alan, renk: 'var(--vurgu)' };
              var sevB = SEVIYE_ROZET[c.seviye] || SEVIYE_ROZET[2];
              var ilacAdlar = (c.ilaclar || []).map(function (id) {
                var il = ilacBul(id);
                return il ? '<a href="#/ilac/' + esc(id) + '">' + esc(il.ad) + '</a>' : '';
              }).filter(Boolean).join(', ');
              return '<tr style="--sinif:' + aBilgi.renk + '">' +
                '<td style="text-align:left;white-space:nowrap"><button type="button" class="pr-tablo-calisma-link" data-calisma-ac="' + esc(c.id) + '">' + esc(c.kisaAd) + '</button> <span class="kucuk">(' + c.yil + ')</span><br><span class="etiket" style="margin-top:3px"><i class="nokta"></i>' + esc(aBilgi.kisa) + '</span></td>' +
                '<td style="text-align:left"><span class="pr-seviye-rozet ' + sevB.sinif + '">' + esc(sevB.kisa) + '</span><br><span class="pr-ck-etki-rozet" style="margin-top:3px;display:inline-block">' + esc(c.etkiOzeti || '') + '</span></td>' +
                '<td style="text-align:left">' + ilacAdlar + '</td>' +
                '<td style="text-align:left;max-width:410px">' + esc(c.vizitCumlesi || '') + '</td>' +
                '<td style="text-align:left;white-space:nowrap"><a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + (c.pmid ? 'PMID ' + esc(c.pmid) : 'DOI') + ' ↗</a></td>' +
              '</tr>';
            }).join('') +
            '</tbody></table></div></section>';
        }
      } else {
        h += '<div class="pr-calisma-izgara">' + liste.map(calismaKartHtml).join('') + '</div>';
      }

      alan.innerHTML = h;
    }

    alan.onclick = function (e) {
      var okBtn = e.target.closest && e.target.closest('[data-calisma-okundu]');
      if (okBtn) {
        var yeniOkundu = calisilanDegistir(okBtn.dataset.calismaOkundu);
        okBtn.classList.toggle('aktif', yeniOkundu);
        okBtn.textContent = yeniOkundu ? '✓ Çalışıldı' : '☆ İşaretle';
        ilerlemeRozetGuncelle();
        if (calismaDurum.tur === 'calisilmayan') calismalariCiz();
        return;
      }
      var acBtn = e.target.closest && e.target.closest('[data-calisma-ac]');
      if (acBtn) {
        var hedefId = acBtn.dataset.calismaAc;
        location.hash = '#/calismalar/' + hedefId;
        sayfaCalismalar(hedefId);
        return;
      }
      var picoBtn = e.target.closest && e.target.closest('[data-pico-kopya]');
      if (picoBtn) {
        var pc = (window.KOSE_TASI_CALISMALAR || []).find(function (x) { return x.id === picoBtn.dataset.picoKopya; });
        if (pc) kopyalaMetin(picoMetniUret(pc), document.getElementById('prCalismaKopyaDurum'), '✓ ' + pc.kisaAd + ' Makale Saati (PICO) şablonu kopyalandı.');
        return;
      }
      var tAlt = e.target.closest && e.target.closest('[data-taltmod]');
      if (tAlt) {
        calismaDurum.tabloAltMod = tAlt.dataset.taltmod;
        calismalariCiz();
        return;
      }
      var tsBtn = e.target.closest && e.target.closest('[data-tsirala]');
      if (tsBtn) {
        calismaDurum.tabloSirala = tsBtn.dataset.tsirala;
        calismalariCiz();
        return;
      }
      if (e.target.id === 'prTabloKopyaBtn') {
        var l = calismaFiltrele();
        var tMetin = l.map(function (c) {
          return '• ' + c.kisaAd + ' (' + c.yil + ', ' + (c.etkiOzeti || '') + '): ' + (c.vizitCumlesi || duzYildizsiz(c.klinikIlke));
        }).join('\n');
        kopyalaMetin(tMetin, document.getElementById('prCalismaKopyaDurum'), '✓ ' + l.length + ' çalışmalık vizit özeti panoya kopyalandı.');
        return;
      }

      /* Ezber kartı (Flashcard) etkileşimleri */
      var ezDesteBtn = e.target.closest && e.target.closest('[data-ezdeste]');
      if (ezDesteBtn) {
        calismaDurum.ezberDeste = ezDesteBtn.dataset.ezdeste;
        calismaDurum.ezberIdx = 0;
        calismaDurum.ezberArka = false;
        calismalariCiz();
        return;
      }
      if (e.target.id === 'prEzberCevir' || (e.target.closest && e.target.closest('#prEzberKart') && !e.target.closest('a'))) {
        calismaDurum.ezberArka = !calismaDurum.ezberArka;
        calismalariCiz();
        return;
      }
      if (e.target.id === 'prEzberOnceki') {
        calismaDurum.ezberIdx--;
        calismaDurum.ezberArka = false;
        calismalariCiz();
        return;
      }
      if (e.target.id === 'prEzberSonraki') {
        calismaDurum.ezberIdx++;
        calismaDurum.ezberArka = false;
        calismalariCiz();
        return;
      }
      if (e.target.id === 'prEzberOgrendim') {
        var dL = ezberDesteListe();
        var akKart = dL[calismaDurum.ezberIdx];
        if (akKart) {
          calisilanIsaretle(akKart.id);
          ilerlemeRozetGuncelle();
        }
        if (calismaDurum.ezberDeste !== 'kalan') calismaDurum.ezberIdx++;
        calismaDurum.ezberArka = false;
        calismalariCiz();
        return;
      }

      /* Vaka Sınavı etkileşimleri */
      var ipBtn = e.target.closest && e.target.closest('[data-sinav-ipucu]');
      if (ipBtn) {
        var sid = ipBtn.dataset.sinavIpucu;
        calismaDurum.sinavIpucuAcik[sid] = !calismaDurum.sinavIpucuAcik[sid];
        calismalariCiz();
        return;
      }
      var gitBtn = e.target.closest && e.target.closest('[data-sinav-git]');
      if (gitBtn) {
        calismaDurum.sinavAktifIdx = +gitBtn.dataset.sinavGit;
        calismalariCiz();
        return;
      }
      if (e.target.id === 'prSinavModDegistir') {
        calismaDurum.sinavTekMod = !calismaDurum.sinavTekMod;
        calismalariCiz();
        return;
      }
      var sSec = e.target.closest && e.target.closest('[data-sinav-soru]');
      if (sSec) {
        var yObj = sinavYanitOku();
        yObj[sSec.dataset.sinavSoru] = +sSec.dataset.sinavSec;
        sinavYanitKaydet(yObj);
        calismalariCiz();
        return;
      }
      if (e.target.id === 'prSinavSifirla') {
        sinavYanitKaydet({});
        calismaDurum.sinavIpucuAcik = {};
        calismaDurum.sinavAktifIdx = 0;
        calismalariCiz();
        return;
      }
      var kb = e.target.closest && e.target.closest('[data-calisma-kopya]');
      if (kb) {
        var c = (window.KOSE_TASI_CALISMALAR || []).find(function (x) { return x.id === kb.dataset.calismaKopya; });
        if (!c) return;
        var ozet = c.kisaAd + ' (' + c.yil + ') — ' + c.tamAd + '\n' +
          '• Vizitte 1 cümle: ' + (c.vizitCumlesi || '') + '\n' +
          '• Örneklem: ' + c.orneklem + ' (' + (c.etkiOzeti || '') + ')\n' +
          '• Güvenlilik: ' + duzYildizsiz(c.guvenlikNotu) + '\n' +
          '• Kaynak: ' + c.kaynak + ' (' + c.url + ')';
        kopyalaMetin(ozet, document.getElementById('prCalismaKopyaDurum'), '✓ ' + c.kisaAd + ' çalışma özeti panoya kopyalandı.');
      }
    };
  }

  /* Ezber kartları için klavye kısayolları (Boşluk: çevir, Sol/Sağ ok: önceki/sonraki) */
  if (!window._prEzberKeyBagli) {
    window._prEzberKeyBagli = true;
    document.addEventListener('keydown', function (e) {
      if (location.hash.indexOf('#/calismalar') !== 0 || calismaDurum.gorunum !== 'ezber') return;
      var t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
      var modalAcik = document.querySelector('.pr-modal-arka:not([hidden])');
      if (modalAcik) return;
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        calismaDurum.ezberArka = !calismaDurum.ezberArka;
        calismalariCiz();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        calismaDurum.ezberIdx++;
        calismaDurum.ezberArka = false;
        calismalariCiz();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        calismaDurum.ezberIdx--;
        calismaDurum.ezberArka = false;
        calismalariCiz();
      }
    });
  }

  /* İlaç sayfasına (#/ilac/:id) ilgili köşe taşı çalışmaları bağla */
  function ilacCalismaKanitiEkle(id) {
    var ilac = ilacBul(id);
    if (!ilac || document.getElementById('kanit')) return;
    var calismalar = ilacinCalismalari(id);
    if (!calismalar.length) return;

    var gecisSec = document.getElementById('gecis');
    var yolNav = document.querySelector('#icerik nav.yol');
    var ustSatir = document.querySelector('#icerik .ilac-bas .ust-satir');
    var sRenk = (window.SINIFLAR && window.SINIFLAR[ilac.sinif]) ? window.SINIFLAR[ilac.sinif].renk : 'var(--vurgu)';

    // 1. Üst satıra hızlı rozet
    if (ustSatir && !document.getElementById('prIlacKanitRozet')) {
      var roz = document.createElement('a');
      roz.id = 'prIlacKanitRozet';
      roz.href = '#kanit';
      roz.className = 'etiket pr-kanit-ust-rozet';
      roz.textContent = '📚 ' + calismalar.length + ' pediatrik köşe taşı çalışma';
      roz.onclick = function (e) {
        e.preventDefault();
        var kEl = document.getElementById('kanit');
        if (kEl) kEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      var favBtn = document.getElementById('favDetayDugme');
      if (favBtn) ustSatir.insertBefore(roz, favBtn);
      else ustSatir.appendChild(roz);
    }

    // 2. Yapışkan .yol çubuğuna 8. adım ekle
    if (yolNav && !yolNav.querySelector('[data-kaydir="kanit"]')) {
      var a8 = document.createElement('a');
      a8.href = '#kanit';
      a8.dataset.kaydir = 'kanit';
      a8.innerHTML = '<span class="no">8</span>Kanıt (' + calismalar.length + ')';
      a8.onclick = function (e) {
        e.preventDefault();
        var kEl = document.getElementById('kanit');
        if (kEl) kEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      yolNav.appendChild(a8);
    }

    // 3. 8. Bölüm olarak Pediatrik Köşe Taşı Çalışmalar kartı ekle
    if (gecisSec && gecisSec.parentNode) {
      var sec = document.createElement('section');
      sec.className = 'kart bolum';
      sec.id = 'kanit';
      sec.style.setProperty('--sinif', sRenk);
      sec.innerHTML =
        '<div class="pr-secici-baslik-satir">' +
          '<div>' +
            '<h2><span class="no">8</span>Pediatrik köşe taşı çalışmalar (' + esc(ilac.ad) + ')</h2>' +
            '<div class="alt-baslik">Çocuk ve ergen psikofarmakolojisinde ' + esc(ilac.ad) + ' kullanım ilkelerini şekillendiren temel klinik araştırmalar.</div>' +
          '</div>' +
          '<a class="pr-eylem-btn kucuk-btn" href="#/calismalar/' + esc(id) + '">Tüm çalışmaları gör →</a>' +
        '</div>' +
        '<div class="pr-ilac-kanit-izgara">' +
          calismalar.slice().sort(function (a, b) { return (a.seviye || 2) - (b.seviye || 2) || a.yil - b.yil; }).map(function (c) {
            var sv = SEVIYE_ROZET[c.seviye] || SEVIYE_ROZET[2];
            return '<div class="pr-ilac-kanit-kart">' +
              '<div class="pr-ikk-ust">' +
                '<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap"><span class="pr-ck-akronim">' + esc(c.kisaAd) + '</span><span class="pr-ck-yil">' + c.yil + '</span><span class="pr-seviye-rozet ' + sv.sinif + '">' + esc(sv.kisa) + '</span></div>' +
                '<span class="kucuk"><a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + (c.pmid ? 'PMID ' + esc(c.pmid) : 'Kaynak') + ' ↗</a>' + (c.doi ? ' · <a href="https://doi.org/' + esc(c.doi) + '" target="_blank" rel="noopener">DOI ↗</a>' : '') + '</span>' +
              '</div>' +
              '<b>' + esc(c.altBaslik || c.tamAd) + '</b>' +
              '<span class="kucuk" style="color:var(--soluk)">' + esc(c.orneklem) + '</span>' +
              '<p><b>💬 Vizitte:</b> ' + esc(c.vizitCumlesi || duzYildizsiz(c.klinikIlke)) + '</p>' +
              '<a class="kucuk" style="font-weight:650" href="#/calismalar/' + esc(c.id) + '">Yanıt grafiği, PICO ve tam çalışma kartı →</a>' +
            '</div>';
          }).join('') +
        '</div>';
      gecisSec.parentNode.insertBefore(sec, gecisSec.nextSibling);
    }
  }

  /* ═════════════════════════════════════════════════════════════════════════
     6. KULLANICI DOSTU DENEYİM (UX) KATMANI:
        - Son İncelenen İlaçlar Şeridi (#/)
        - Ana Sayfa Anlık Hızlı Filtreler + Arama Temizleme (✕) + Canlı Sayaç
        - İlaç Sayfası Aktif Bölüm Takipçisi (Scroll-Spy) + Sınıf İçi Önceki/Sonraki İlaç
     ═════════════════════════════════════════════════════════════════════════ */
  var SON_ILAC_KEY = 'pr-son-ilaclar';
  function sonIlaclariOku() {
    try {
      var d = JSON.parse(localStorage.getItem(SON_ILAC_KEY) || '[]');
      return Array.isArray(d) ? d.filter(function (id) { return !!ilacBul(id); }).slice(0, 6) : [];
    } catch (e) { return []; }
  }
  function sonIlacKaydet(id) {
    if (!ilacBul(id)) return;
    var liste = sonIlaclariOku().filter(function (x) { return x !== id; });
    liste.unshift(id);
    try { localStorage.setItem(SON_ILAC_KEY, JSON.stringify(liste.slice(0, 6))); } catch (e) {}
  }

  var anaHizliFiltre = { sivi: false, kilo: false, qt: false, cyp: false, trPed: false, kanit: false };

  function anaSayfaKullaniciDostuEkler() {
    var aracCubugu = document.querySelector('#icerik .arac-cubugu');
    var aramaInp = document.getElementById('arama');
    var ilacListe = document.getElementById('ilacListe');
    if (!aracCubugu || !aramaInp || !ilacListe) return;

    // 1. Arama kutusuna tek tık ✕ temizle düğmesi (son incelenenler şeridi sade giriş ekranında yer alır)
    var aramaKap = aramaInp.parentNode;
    if (aramaKap && !document.getElementById('prAramaTemizle')) {
      aramaKap.style.position = 'relative';
      var temBtn = document.createElement('button');
      temBtn.type = 'button';
      temBtn.id = 'prAramaTemizle';
      temBtn.className = 'pr-arama-temizle';
      temBtn.setAttribute('aria-label', 'Aramayı temizle');
      temBtn.textContent = '✕';
      temBtn.hidden = !aramaInp.value;
      aramaKap.appendChild(temBtn);
      temBtn.onclick = function () {
        aramaInp.value = '';
        temBtn.hidden = true;
        aramaInp.dispatchEvent(new Event('input'));
        aramaInp.focus();
      };
      aramaInp.addEventListener('input', function () {
        temBtn.hidden = !aramaInp.value;
      });
    }

    // 3. Ana sayfa hızlı klinik özellik yongaları + canlı ilaç sayacı
    if (!document.getElementById('prAnaHizliFiltreBar')) {
      var fBar = document.createElement('div');
      fBar.id = 'prAnaHizliFiltreBar';
      fBar.className = 'pr-ana-hizli-bar';
      fBar.innerHTML =
        '<div class="pr-ahb-cipler" id="prAhbCipler">' +
          '<span class="pr-son-etiket">Daralt:</span>' +
          [
            ['sivi', 'Sıvı / ODT'],
            ['kilo', 'Kilo dostu'],
            ['qt', 'QT = 0'],
            ['cyp', 'Düşük CYP'],
            ['trPed', 'TR Pediatrik KÜB'],
            ['kanit', 'Köşe taşı çalışmalı']
          ].map(function (x) {
            var ak = !!anaHizliFiltre[x[0]];
            return '<button type="button" class="pr-ahb-cip' + (ak ? ' aktif' : '') + '" data-ahf="' + x[0] + '" aria-pressed="' + (ak ? 'true' : 'false') + '">' + esc(x[1]) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="pr-ahb-sayac"><span id="prAnaSayacMetin"></span><button type="button" class="pr-son-temizle" id="prAhbSifirla" hidden>Filtreyi kaldır</button></div>';
      aracCubugu.parentNode.insertBefore(fBar, aracCubugu.nextSibling);

      document.getElementById('prAhbCipler').onclick = function (e) {
        var b = e.target.closest && e.target.closest('[data-ahf]');
        if (!b) return;
        var k = b.dataset.ahf;
        anaHizliFiltre[k] = !anaHizliFiltre[k];
        b.classList.toggle('aktif', anaHizliFiltre[k]);
        b.setAttribute('aria-pressed', anaHizliFiltre[k] ? 'true' : 'false');
        anaHizliFiltreUygula();
      };
      document.getElementById('prAhbSifirla').onclick = function () {
        Object.keys(anaHizliFiltre).forEach(function (k) { anaHizliFiltre[k] = false; });
        Array.prototype.forEach.call(document.querySelectorAll('#prAhbCipler .pr-ahb-cip'), function (c) {
          c.classList.remove('aktif'); c.setAttribute('aria-pressed', 'false');
        });
        anaHizliFiltreUygula();
      };
    }

    function anaHizliFiltreUygula() {
      var aktifVar = Object.keys(anaHizliFiltre).some(function (k) { return anaHizliFiltre[k]; });
      var toplamGorunen = 0;
      var izgaralar = ilacListe.querySelectorAll('.ilac-izgara');
      Array.prototype.forEach.call(izgaralar, function (izg) {
        var baslik = izg.previousElementSibling;
        var grupSay = 0;
        Array.prototype.forEach.call(izg.querySelectorAll('.ilac-kart'), function (kart) {
          var id = (kart.getAttribute('href') || '').replace(/^#\/ilac\//, '');
          var il = ilacBul(id);
          if (!il) return;
          var uygun = true;
          if (aktifVar) {
            if (anaHizliFiltre.sivi && !ilacFormOzellikleri(il).kolayYutma) uygun = false;
            if (uygun && anaHizliFiltre.kilo && ((il.profil && il.profil.kilo) || 0) > 1) uygun = false;
            if (uygun && anaHizliFiltre.qt && ((il.profil && il.profil.qt) || 0) > 0) uygun = false;
            if (uygun && anaHizliFiltre.cyp && !dusukCypRiskiMi(il)) uygun = false;
            if (uygun && anaHizliFiltre.trPed) {
              var kub = (window.TR_KUB || {})[id] || {};
              if (!(kub.pediatrik && kub.pediatrik.length)) uygun = false;
            }
            if (uygun && anaHizliFiltre.kanit && ilacinCalismalari(id).length === 0) uygun = false;
          }
          kart.hidden = !uygun;
          if (uygun) { grupSay++; toplamGorunen++; }
        });
        izg.hidden = grupSay === 0;
        if (baslik && baslik.classList.contains('grup-baslik')) {
          baslik.hidden = grupSay === 0;
          var sayiEl = baslik.querySelector('.sayi');
          if (sayiEl) sayiEl.textContent = String(grupSay);
        }
      });

      var sayEl = document.getElementById('prAnaSayacMetin');
      if (sayEl) sayEl.innerHTML = 'Gösterilen: <b>' + toplamGorunen + '</b> / ' + (window.ILACLAR || []).length + ' ilaç';
      var sifEl = document.getElementById('prAhbSifirla');
      if (sifEl) sifEl.hidden = !aktifVar;
    }

    anaHizliFiltreUygula();
    if (!ilacListe._prAhfObs) {
      ilacListe._prAhfObs = new MutationObserver(function () { anaHizliFiltreUygula(); });
      ilacListe._prAhfObs.observe(ilacListe, { childList: true });
    }
  }

  var aktifScrollObs = null;
  function ilacKullaniciDostuEkler(id) {
    var ilac = ilacBul(id);
    if (!ilac) return;
    sonIlacKaydet(id);

    // 1. Yapışkan .yol çubuğunda aktif bölümü vurgula (Scroll-Spy)
    if (aktifScrollObs) { try { aktifScrollObs.disconnect(); } catch (e) {} aktifScrollObs = null; }
    var yolBaglar = document.querySelectorAll('#icerik nav.yol a[data-kaydir]');
    if (yolBaglar.length && window.IntersectionObserver) {
      aktifScrollObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (ent) {
          if (!ent.isIntersecting) return;
          var hedefId = ent.target.id;
          Array.prototype.forEach.call(yolBaglar, function (a) {
            a.classList.toggle('aktif-bolum', a.dataset.kaydir === hedefId);
          });
        });
      }, { rootMargin: '-18% 0px -68% 0px', threshold: 0 });

      Array.prototype.forEach.call(yolBaglar, function (a) {
        var sec = document.getElementById(a.dataset.kaydir);
        if (sec) aktifScrollObs.observe(sec);
      });
    }

    // 2. Sayfa sonuna Sınıf İçi Önceki / Sonraki İlaç hızlı geçiş çubuğu ekle
    var icerik = document.getElementById('icerik');
    if (icerik && !document.getElementById('prSinifGezinti')) {
      var ayniSinif = (window.ILACLAR || []).filter(function (x) { return x.sinif === ilac.sinif; });
      var idx = ayniSinif.findIndex(function (x) { return x.id === id; });
      if (ayniSinif.length > 1 && idx >= 0) {
        var onceki = ayniSinif[(idx - 1 + ayniSinif.length) % ayniSinif.length];
        var sonraki = ayniSinif[(idx + 1) % ayniSinif.length];
        var sBilgi = (window.SINIFLAR || {})[ilac.sinif] || { ad: ilac.sinif, renk: 'var(--vurgu)' };
        var navAlt = document.createElement('nav');
        navAlt.id = 'prSinifGezinti';
        navAlt.className = 'kart pr-sinif-gezinti';
        navAlt.setAttribute('aria-label', sBilgi.ad + ' sınıfı içinde hızlı geçiş');
        navAlt.style.setProperty('--sinif', sBilgi.renk);
        navAlt.innerHTML =
          '<a class="pr-sg-btn sol" href="#/ilac/' + esc(onceki.id) + '"><small>← Önceki (' + esc(sBilgi.ad) + ')</small><b>' + esc(onceki.ad) + '</b></a>' +
          '<div class="pr-sg-orta"><small>' + esc(sBilgi.ad) + '</small><span>' + (idx + 1) + ' / ' + ayniSinif.length + '</span></div>' +
          '<a class="pr-sg-btn sag" href="#/ilac/' + esc(sonraki.id) + '"><small>Sonraki (' + esc(sBilgi.ad) + ') →</small><b>' + esc(sonraki.ad) + '</b></a>';
        icerik.appendChild(navAlt);
      }
    }
  }

  /* ─────────────────────────────────────────────────────────────────────────
     YAŞAM DÖNGÜSÜ KANCASI (pr:render & #yasSekme)
     ───────────────────────────────────────────────────────────────────────── */
  function calistir(detail) {
    var sayfa = detail && detail.sayfa;
    var id = detail && detail.id;
    if (sayfa === 'ilaclar' && location.hash.indexOf('#/ilac/') !== 0) {
      anaSayfaKullaniciDostuEkler();
    }
    if (location.hash.indexOf('#/ilac/') === 0 && id) {
      ilacHesaplayiciEkle(id);
      ilacFarmakokinetikEkle(id);
      ilacCalismaKanitiEkle(id);
      ilacKullaniciDostuEkler(id);
    }
    if (sayfa === 'degisim') {
      tarihliGecisTakvimiBagla();
    }
    if (sayfa === 'izlem') {
      izlemHesaplayicilariEkle();
    }
    if (sayfa === 'onay') {
      onayRegulasyonZenginlestir();
    }
  }

  window.PR_ARACLAR = {
    sayfaSecici: sayfaSecici,
    sayfaCalismalar: sayfaCalismalar,
    ilacinCalismalari: ilacinCalismalari,
    KILO_KURALLARI: KILO_KURALLARI,
    SIVI_FORMLAR: SIVI_FORMLAR,
    pkSvgCiz: pkSvgCiz,
    gecisTakvimSatirlariUret: gecisTakvimSatirlariUret
  };

  window.addEventListener('pr:render', function (e) { calistir(e.detail || {}); });
  window.addEventListener('pr:kars', function () {
    if (location.hash.indexOf('#/secici') === 0) seciciSonuclariCiz();
  });

  // İlk yükleme (app.js zaten pr:render tetiklemişse yakala)
  var p0 = location.hash.replace(/^#\/?/, '').split('/');
  if (document.getElementById('icerik') && document.getElementById('icerik').children.length) {
    calistir({ sayfa: p0[0] || 'giris', id: p0[1] || '' });
  }
})();
