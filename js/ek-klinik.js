/* Psikofarmakoloji Rehberi v35 — 3 Tema, Ctrl+K Hızlı Arama, Sık Kullanılanlar ve Çoklu CYP450 Kontrolörü */
(function () {
  'use strict';
  var kok = document.documentElement;
  var FAV_KEY = 'pr-favoriler';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  }
  var SADE = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u' };
  function sade(s) {
    return String(s || '').toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, function (c) { return SADE[c]; }).replace(/\u0307/g, '');
  }

  /* ── 1. Sık Kullanılanlar (Favoriler) ── */
  function favOku() {
    try {
      var d = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      return Array.isArray(d) ? d : [];
    } catch (e) { return []; }
  }
  function favKaydet(dizi) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(dizi)); } catch (e) {}
  }
  var favListe = favOku();
  window.PR_FAV = {
    liste: function () { return favListe.slice(); },
    varMi: function (id) { return favListe.indexOf(id) >= 0; },
    sayisi: function () { return favListe.length; },
    degistir: function (id) {
      var idx = favListe.indexOf(id);
      if (idx >= 0) favListe.splice(idx, 1);
      else favListe.push(id);
      favKaydet(favListe);
      return idx < 0;
    }
  };

  /* ── 2. Üç Okuma Teması (Açık → Sepya → Karanlık) ── */
  var TEMA_SIMGE = {
    light: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    sepia: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
    dark: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z" fill="currentColor"/></svg>'
  };
  var TEMA_AD = { light: 'Açık tema', sepia: 'Sepya tema', dark: 'Karanlık tema' };
  var TEMA_RENK = { light: '#f6f6f3', sepia: '#f4efe4', dark: '#0d0d0d' };

  function aktifTema() {
    var t = kok.getAttribute('data-theme');
    if (t === 'light' || t === 'sepia' || t === 'dark') return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function temaGuncelle(t) {
    kok.setAttribute('data-theme', t);
    try { localStorage.setItem('pr-tema', t); } catch (e) {}
    var btn = document.getElementById('temaDugme');
    if (btn) {
      btn.innerHTML = TEMA_SIMGE[t];
      btn.title = TEMA_AD[t] + ' (değiştirmek için tıklayın: Açık → Sepya → Karanlık)';
      btn.setAttribute('aria-label', TEMA_AD[t] + ', temayı değiştir');
    }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', TEMA_RENK[t]);
  }
  var temaBtn = document.getElementById('temaDugme');
  if (temaBtn) {
    temaGuncelle(aktifTema());
    temaBtn.onclick = function () {
      var sira = ['light', 'sepia', 'dark'];
      var mevcut = aktifTema();
      temaGuncelle(sira[(sira.indexOf(mevcut) + 1) % sira.length]);
    };
  }

  /* ── 3. Global Ctrl+K / / Hızlı Arama Modalı ── */
  var modal = document.getElementById('hizliAraModal');
  var girdi = document.getElementById('hizliAraGirdi');
  var listeEl = document.getElementById('hizliAraListe');
  var seciliIdx = 0;
  var sonSonuclar = [];

  function indeksKur() {
    var o = [];
    (window.ILACLAR || []).forEach(function (i) {
      var tr = (window.TR_KUB || {})[i.id] || {};
      var m = (window.METAB || {})[i.id] || {};
      var cyp = ['sub', 'inh', 'ind'].map(function (r) {
        return Object.keys(m[r] || {}).map(function (e) { return 'CYP' + e + ' ' + e; }).join(' ');
      }).join(' ');
      var sinifAd = (window.SINIFLAR && window.SINIFLAR[i.sinif]) ? window.SINIFLAR[i.sinif].ad : i.sinif;
      var pedOnay = (i.onay || []).map(function (x) { return x[0] + ' ' + (x[1] || ''); }).join(' · ');
      o.push({
        tur: sinifAd,
        baslik: i.ad,
        alt: [i.altSinif, pedOnay || (tr.urun ? 'TR: ' + tr.urun : '')].filter(Boolean).join(' · '),
        href: '#/ilac/' + i.id,
        metin: sade([i.ad, i.altSinif, sinifAd, pedOnay, (i.onayEri || []).map(function (x) { return x[0]; }).join(' '), tr.urun || '', (tr.pediatrik || []).join(' '), (tr.eriskin || []).join(' '), cyp].join(' '))
      });
    });
    (window.DEPOLAR || []).forEach(function (d) {
      o.push({
        tur: 'Depo Form',
        baslik: d.ad,
        alt: [d.aralik, d.ortusme].filter(Boolean).join(' · ') || 'Uzun etkili enjektabl antipsikotik',
        href: '#/depo/' + d.id,
        metin: sade([d.ad, d.id, d.aralik, d.ortusme, 'depo uzun etkili enjektabl'].join(' '))
      });
    });
    (window.CYP_SIRA || []).forEach(function (e) {
      var b = (window.CYP_BILGI || {})[e] || {};
      var ad = window.CYP_AD ? window.CYP_AD(e) : ('CYP' + e);
      o.push({
        tur: 'CYP Enzimi',
        baslik: ad,
        alt: b.not || 'Metabolizma ve etkileşim haritası',
        href: '#/cyp/' + e,
        metin: sade([ad, e, b.not || '', (b.disInh || []).join(' '), (b.disInd || []).join(' ')].join(' '))
      });
    });
    [
      ['İlaç Değişimi Planlayıcı', '788 ilaç çifti için çapraz titrasyon, arınma ve geçiş zaman çizelgesi', '#/degisim'],
      ['Onay Yaşları Çizelgesi', '0–18 yaş ekseninde FDA ve Türkiye KÜB pediatrik onay yaşları', '#/onay'],
      ['Tetkik ve İzlem Çizelgeleri', 'Başlangıç ve takip EKG, metabolik, büyüme, lityum/valproat/klozapin izlemi', '#/izlem'],
      ['Genel İlkeler', 'Başlama akışı, doz artışı, kesme ve özel durumlar', '#/ilkeler']
    ].forEach(function (s) {
      o.push({ tur: 'Bölüm', baslik: s[0], alt: s[1], href: s[2], metin: sade(s[0] + ' ' + s[1]) });
    });
    return o;
  }
  var INDEKS = null;

  function modalCiz() {
    if (!INDEKS) INDEKS = indeksKur();
    var q = sade((girdi.value || '').trim());
    if (!q) {
      var favlar = window.PR_FAV.liste().map(function (id) {
        return INDEKS.find(function (x) { return x.href === '#/ilac/' + id; });
      }).filter(Boolean);
      var hizli = ['fluoksetin', 'sertralin', 'metilfenidat', 'atomoksetin', 'risperidon', 'aripiprazol', 'lityum', 'valproat']
        .map(function (id) { return INDEKS.find(function (x) { return x.href === '#/ilac/' + id; }); })
        .filter(function (x) { return x && favlar.indexOf(x) < 0; });
      sonSonuclar = favlar.concat(hizli).slice(0, 12);
    } else {
      var parcalar = q.split(/\s+/);
      sonSonuclar = INDEKS.filter(function (x) {
        return parcalar.every(function (p) { return x.metin.indexOf(p) >= 0; });
      }).sort(function (a, b) {
        var ab = sade(a.baslik).indexOf(q) === 0 ? 0 : 1;
        var bb = sade(b.baslik).indexOf(q) === 0 ? 0 : 1;
        return ab - bb;
      }).slice(0, 18);
    }
    seciliIdx = 0;
    if (!sonSonuclar.length) {
      listeEl.innerHTML = '<div style="padding:18px;text-align:center;color:var(--soluk);font-size:14px">Eşleşen ilaç, enzim veya bölüm bulunamadı.</div>';
      return;
    }
    listeEl.innerHTML = sonSonuclar.map(function (x, i) {
      return '<button type="button" class="pr-ara-oge' + (i === 0 ? ' secili' : '') + '" data-idx="' + i + '">' +
        '<div><b>' + esc(x.baslik) + '</b><small>' + esc(x.alt) + '</small></div>' +
        '<span class="pr-ara-tur">' + esc(x.tur) + '</span></button>';
    }).join('');
  }
  function modalAc() {
    if (!modal) return;
    modal.hidden = false;
    girdi.value = '';
    modalCiz();
    setTimeout(function () { girdi.focus(); }, 10);
  }
  function modalKapat() {
    if (!modal) return;
    modal.hidden = true;
  }
  function seciliGit(idx) {
    var o = sonSonuclar[idx];
    if (!o) return;
    modalKapat();
    location.hash = o.href;
  }
  var araBtn = document.getElementById('hizliAraDugme');
  if (araBtn) araBtn.onclick = modalAc;
  var kapatBtn = document.getElementById('hizliAraKapat');
  if (kapatBtn) kapatBtn.onclick = modalKapat;
  if (modal) {
    modal.onclick = function (e) {
      if (e.target === modal) modalKapat();
      var btn = e.target.closest && e.target.closest('.pr-ara-oge');
      if (btn) seciliGit(+btn.dataset.idx);
    };
  }
  if (girdi) {
    girdi.addEventListener('input', modalCiz);
    girdi.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); modalKapat(); return; }
      if (!sonSonuclar.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        seciliIdx = (seciliIdx + (e.key === 'ArrowDown' ? 1 : sonSonuclar.length - 1)) % sonSonuclar.length;
        Array.prototype.forEach.call(listeEl.querySelectorAll('.pr-ara-oge'), function (el, i) {
          el.classList.toggle('secili', i === seciliIdx);
          if (i === seciliIdx) el.scrollIntoView({ block: 'nearest' });
        });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        seciliGit(seciliIdx);
      }
    });
  }
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    var yaziyor = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal && modal.hidden) modalAc(); else modalKapat();
    } else if (e.key === '/' && !yaziyor && modal && modal.hidden) {
      e.preventDefault();
      modalAc();
    } else if (e.key === 'Escape' && modal && !modal.hidden) {
      e.preventDefault();
      modalKapat();
    }
  });

  /* ── 4. Çoklu İlaç CYP450 Etkileşim Kontrolörü (#/cyp) ── */
  var cypSecilen = ['fluoksetin', 'risperidon'];
  var CYP_GUC_AD = { 1: 'Zayıf', 2: 'Orta', 3: 'Güçlü' };
  var CYP_PRESET = [
    ['Fluoksetin + Risperidon', ['fluoksetin', 'risperidon']],
    ['Fluvoksamin + Klozapin', ['fluvoksamin', 'klozapin']],
    ['Karbamazepin + Aripiprazol', ['karbamazepin', 'aripiprazol']],
    ['Sertralin + Metilfenidat', ['sertralin', 'metilfenidat']]
  ];

  function cypEtkilesimHesapla(idler) {
    var ilacMap = {};
    (window.ILACLAR || []).forEach(function (i) { ilacMap[i.id] = i; });
    var sonuclar = [];
    var CYP_KONTROL = (window.CYP_SIRA || []).filter(function (e) { return e !== 'UGT'; });
    for (var a = 0; a < idler.length; a++) {
      for (var b = a + 1; b < idler.length; b++) {
        var ia = ilacMap[idler[a]], ib = ilacMap[idler[b]];
        if (!ia || !ib || !ia.metab || !ib.metab) continue;
        [[ia, ib], [ib, ia]].forEach(function (cift) {
          var etkileyen = cift[0], etkilenen = cift[1];
          CYP_KONTROL.forEach(function (e) {
            var sub = etkilenen.metab.sub[e] || 0;
            if (!sub) return;
            var inh = etkileyen.metab.inh[e] || 0;
            var ind = etkileyen.metab.ind[e] || 0;
            var enzAd = window.CYP_AD ? window.CYP_AD(e) : ('CYP' + e);
            if (inh >= 2 || (inh === 1 && sub === 2)) {
              var yuksek = (inh === 3 && sub === 2) || (inh === 3 && sub === 1) || (inh === 2 && sub === 2);
              sonuclar.push({
                siddet: yuksek ? 'yuksek' : 'orta',
                sira: yuksek ? 0 : 1,
                baslik: etkileyen.ad + ' → ' + etkilenen.ad + ' (' + enzAd + ' inhibisyonu)',
                rozet: (yuksek ? 'Yüksek risk · Düzey ↑' : 'Orta · İzlem'),
                metin: etkileyen.ad + ' ' + CYP_GUC_AD[inh].toLocaleLowerCase('tr') + ' ' + enzAd + ' inhibitörüdür; ' +
                  etkilenen.ad + ' bu enzimin ' + (sub === 2 ? 'ana substratıdır' : 'küçük yol substratıdır') +
                  '. ' + etkilenen.ad + ' plazma düzeyi ve yan etki riski artabilir; düşük başlangıç dozu veya yakın klinik/düzey izlemi düşünün.'
              });
            }
            if (ind >= 2 || (ind === 1 && sub === 2)) {
              var yuksekInd = (ind === 3) || (ind === 2 && sub === 2);
              sonuclar.push({
                siddet: yuksekInd ? 'yuksek' : 'orta',
                sira: yuksekInd ? 0 : 1,
                baslik: etkileyen.ad + ' → ' + etkilenen.ad + ' (' + enzAd + ' indüksiyonu)',
                rozet: (yuksekInd ? 'Yüksek risk · Düzey ↓' : 'Orta · Etki ↓'),
                metin: etkileyen.ad + ' ' + CYP_GUC_AD[ind].toLocaleLowerCase('tr') + ' ' + enzAd + ' indükleyicisidir; ' +
                  etkilenen.ad + ' klirensini artırıp 1–2 hafta içinde etkinliğini azaltabilir (indükleyici kesilirse toksisite riski doğar).'
              });
            }
          });
        });
      }
    }
    return sonuclar.sort(function (x, y) { return x.sira - y.sira; });
  }

  function cypKontrolCiz() {
    var slot = document.getElementById('cypKontrolSlot');
    if (!slot) return;
    var ilacMap = {};
    (window.ILACLAR || []).forEach(function (i) { ilacMap[i.id] = i; });
    var sirali = (window.ILACLAR || []).slice().sort(function (a, b) { return a.ad.localeCompare(b.ad, 'tr'); });
    var secenekler = '<option value="">Rehberden ilaç ekleyin…</option>' +
      sirali.filter(function (i) { return cypSecilen.indexOf(i.id) < 0; }).map(function (i) {
        return '<option value="' + esc(i.id) + '">' + esc(i.ad) + ' (' + esc(i.altSinif) + ')</option>';
      }).join('');

    var cipler = cypSecilen.map(function (id) {
      var i = ilacMap[id];
      return i ? '<span class="cyp-secilen-cip">' + esc(i.ad) + '<button type="button" data-cyp-sil="' + esc(id) + '" aria-label="' + esc(i.ad) + ' kaldır">×</button></span>' : '';
    }).join('');

    var etkHtml = '';
    if (cypSecilen.length < 2) {
      etkHtml = '<div class="cyp-etk-kart"><p>Etkileşim denetimi için en az <b>2 ilaç</b> seçin.</p></div>';
    } else {
      var bulgular = cypEtkilesimHesapla(cypSecilen);
      if (!bulgular.length) {
        etkHtml = '<div class="cyp-etk-kart temiz"><div class="cyp-etk-bas"><span>Seçili ilaçlar arasında belirgin CYP450 etkileşimi saptanmadı</span><span class="cyp-etk-rozet">CYP Temiz</span></div>' +
          '<p>Not: Bu kontrol yalnızca rehberdeki <code>METAB</code> CYP450 matrisine dayanır; farmakodinamik etkileşimler (ör. QT uzaması, serotonin sendromu, sedasyon) için her ilacın Güvenlik bölümünü ayrıca kontrol edin.</p></div>';
      } else {
        etkHtml = bulgular.map(function (b) {
          return '<div class="cyp-etk-kart ' + b.siddet + '"><div class="cyp-etk-bas"><span>' + esc(b.baslik) + '</span><span class="cyp-etk-rozet">' + esc(b.rozet) + '</span></div><p>' + esc(b.metin) + '</p></div>';
        }).join('');
      }
    }

    slot.innerHTML = '<section class="kart bolum cyp-kontrol-kart">' +
      '<h2>Çoklu ilaç CYP450 etkileşim kontrolörü</h2>' +
      '<div class="alt-baslik">Polifarmasi durumunda 2–6 ilacı yan yana seçin; rehberin 71 ilaçlık <code>METAB</code> matrisinden olası CYP inhibisyon ve indüksiyon çiftleri anında çıkarılır.</div>' +
      '<div class="cyp-secici-satir"><select id="cypIlacSec" aria-label="Etkileşim kontrolüne ilaç ekle">' + secenekler + '</select>' +
      '<button type="button" class="cip" id="cypTemizle">Temizle</button></div>' +
      '<div class="cyp-presetler"><span class="cyp-preset-lbl">Hazır örnekler:</span>' +
      CYP_PRESET.map(function (p, idx) {
        return '<button type="button" class="cip" data-cyp-preset="' + idx + '">' + esc(p[0]) + '</button>';
      }).join('') + '</div>' +
      '<div class="cyp-secilenler">' + (cipler || '<span class="kucuk">Henüz ilaç seçilmedi.</span>') + '</div>' +
      '<div class="cyp-sonuc-liste">' + etkHtml + '</div></section>';

    var sel = document.getElementById('cypIlacSec');
    if (sel) {
      sel.onchange = function () {
        if (sel.value && cypSecilen.length < 6 && cypSecilen.indexOf(sel.value) < 0) {
          cypSecilen.push(sel.value);
          cypKontrolCiz();
        }
      };
    }
    var tem = document.getElementById('cypTemizle');
    if (tem) tem.onclick = function () { cypSecilen = []; cypKontrolCiz(); };
    slot.onclick = function (e) {
      var sil = e.target.closest && e.target.closest('[data-cyp-sil]');
      if (sil) {
        cypSecilen = cypSecilen.filter(function (x) { return x !== sil.dataset.cypSil; });
        cypKontrolCiz();
        return;
      }
      var pre = e.target.closest && e.target.closest('[data-cyp-preset]');
      if (pre) {
        cypSecilen = CYP_PRESET[+pre.dataset.cypPreset][1].slice();
        cypKontrolCiz();
      }
    };
  }

  /* ── 6. v36 İlaç Detay Görsel Özet (0–18 Yaş SVG + CYP + Hızlı Eylemler) ── */
  function yasSayiCikar(txt) {
    var m = String(txt || '').match(/(\d+)\s*(?:–|-|yaş|\+)/i);
    return m ? Math.max(0, Math.min(18, parseInt(m[1], 10))) : null;
  }

  function ilacGorselOzetEkle(id) {
    if (!id || document.getElementById('prIlacGorselKart')) return;
    var ilac = (window.ILACLAR || []).find(function (x) { return x.id === id; });
    var bas = document.querySelector('.ilac-bas');
    if (!ilac || !bas) return;

    // 0–18 yaş pediatrik onay SVG zaman çizelgesi (yalnızca ILAC.onay verisinden)
    var onaylar = (ilac.onay || []).map(function (o) {
      return { ad: o[0], yasTxt: o[1] || '', yas: yasSayiCikar(o[1]) };
    }).filter(function (o) { return o.yas !== null; });

    var svgHtml = '';
    if (onaylar.length) {
      var W = 440, x0 = 134, barW = 286, rowH = 24, topY = 24;
      var H = topY + onaylar.length * rowH + 12;
      var ticks = [0, 3, 6, 9, 12, 15, 18].map(function (y) {
        var tx = x0 + (y / 18) * barW;
        return '<line x1="' + tx.toFixed(1) + '" y1="18" x2="' + tx.toFixed(1) + '" y2="' + (H - 8) + '" stroke="var(--cizgi)" stroke-dasharray="2,2"/>' +
          '<text x="' + tx.toFixed(1) + '" y="13" text-anchor="middle" font-size="10" font-weight="600" fill="var(--soluk)">' + y + 'y</text>';
      }).join('');
      var rows = onaylar.slice(0, 6).map(function (o, idx) {
        var y = topY + idx * rowH;
        var sx = x0 + (o.yas / 18) * barW;
        var rw = Math.max(12, x0 + barW - sx);
        var kisa = o.ad.length > 18 ? o.ad.slice(0, 17) + '…' : o.ad;
        return '<text x="' + (x0 - 7) + '" y="' + (y + 13) + '" text-anchor="end" font-size="11" font-weight="600" fill="var(--murekkep)">' + esc(kisa) + '</text>' +
          '<rect x="' + x0 + '" y="' + (y + 4) + '" width="' + barW + '" height="11" rx="5.5" fill="var(--yuzey-2)"/>' +
          '<rect x="' + sx.toFixed(1) + '" y="' + (y + 4) + '" width="' + rw.toFixed(1) + '" height="11" rx="5.5" fill="var(--vurgu)" opacity="0.86"/>' +
          '<text x="' + (sx + 5).toFixed(1) + '" y="' + (y + 12.5) + '" font-size="9.5" font-weight="700" fill="#fff">' + o.yas + '+ yaş</text>';
      }).join('');
      svgHtml = '<svg class="pr-svg-eksen" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="0–18 yaş pediatrik onay çizelgesi">' + ticks + rows + '</svg>';
    } else {
      svgHtml = '<p class="kucuk" style="margin:4px 0 0">Bu ilaç için tanımlı 0–18 yaş FDA pediatrik onayı yoktur; erişkin ve Türkiye KÜB bölümünü inceleyin.</p>';
    }

    // CYP450 mini rozetleri (yalnızca METAB verisinden)
    var m = (window.METAB || {})[id] || { sub: {}, inh: {}, ind: {} };
    var cypEtiket = [];
    (window.CYP_SIRA || []).forEach(function (e) {
      var ad = window.CYP_AD ? window.CYP_AD(e) : ('CYP' + e);
      if (m.sub && m.sub[e]) cypEtiket.push('<span class="pr-cyp-mini sub">' + esc(ad) + ' · Substrat ' + (m.sub[e] === 2 ? '●●' : '●') + '</span>');
      if (m.inh && m.inh[e]) cypEtiket.push('<span class="pr-cyp-mini inh">' + esc(ad) + ' · İnhibitör ' + '●'.repeat(m.inh[e]) + '</span>');
      if (m.ind && m.ind[e]) cypEtiket.push('<span class="pr-cyp-mini ind">' + esc(ad) + ' · İndükleyici ' + '●'.repeat(m.ind[e]) + '</span>');
    });

    var kart = document.createElement('section');
    kart.id = 'prIlacGorselKart';
    kart.className = 'kart bolum pr-ilac-gorsel-kart';
    kart.innerHTML =
      '<div class="pr-gorsel-blok"><h3>Pediatrik Onay Ekseni (0–18 Yaş)</h3>' + svgHtml + '</div>' +
      '<div class="pr-gorsel-blok"><h3>CYP450 Metabolik Profil &amp; Hızlı Eylemler</h3>' +
        '<div class="pr-cyp-mini-grid">' + (cypEtiket.length ? cypEtiket.join('') : '<span class="pr-cyp-mini">Belirgin CYP450 yükü yok</span>') + '</div>' +
        '<div class="pr-ilac-eylemler">' +
          '<button type="button" class="pr-eylem-btn ana" id="prCypEkleBtn">CYP Kontrolörüne Ekle →</button>' +
          '<a class="pr-eylem-btn" href="#/degisim/' + esc(id) + '">⇄ Bu İlaçtan Geçiş Planla</a>' +
        '</div></div>';

    bas.parentNode.insertBefore(kart, bas.nextSibling);
    var cypBtn = document.getElementById('prCypEkleBtn');
    if (cypBtn) {
      cypBtn.onclick = function () {
        if (cypSecilen.indexOf(id) < 0) {
          if (cypSecilen.length >= 6) cypSecilen.pop();
          cypSecilen.unshift(id);
        }
        location.hash = '#/cyp';
      };
    }
  }

  /* ── 7. v36 İlaç Değişimi Görsel Levha, Hazır Poliklinik Çiftleri & Takvim Kopyala ── */
  var DEGISIM_PRESET = [
    ['Fluoksetin → Sertralin', 'fluoksetin', 'sertralin'],
    ['Risperidon → Aripiprazol', 'risperidon', 'aripiprazol'],
    ['Sertralin → Essitalopram', 'sertralin', 'essitalopram'],
    ['Olanzapin → Aripiprazol', 'olanzapin', 'aripiprazol'],
    ['Ketiapin → Risperidon', 'ketiapin', 'risperidon'],
    ['Fluoksetin → Fluvoksamin', 'fluoksetin', 'fluvoksamin']
  ];

  function degisimZenginlestir() {
    var secici = document.querySelector('#icerik .secici');
    if (secici && !document.getElementById('prDegisimLevha')) {
      var fig = document.createElement('figure');
      fig.id = 'prDegisimLevha';
      fig.className = 'pr-ek-levha';
      fig.innerHTML = '<img src="assets/img/degisim-levha.jpg" width="1200" height="675" alt="İlaç değişimi çapraz titrasyon eğrisi ve izlem levhası" loading="eager" decoding="async">' +
        '<figcaption>788 ilaç çifti için çapraz titrasyon, doğrudan geçiş ve arınma zaman çizelgeleri · Her vizitte tek değişiklik</figcaption>';
      secici.parentNode.insertBefore(fig, secici);

      var bar = document.createElement('div');
      bar.className = 'pr-hizli-ciftler';
      bar.innerHTML = '<span class="cyp-preset-lbl">Sık poliklinik geçişleri:</span>' +
        DEGISIM_PRESET.map(function (p, i) {
          return '<button type="button" class="cip" data-deg-pre="' + i + '">' + esc(p[0]) + '</button>';
        }).join('');
      secici.parentNode.appendChild(bar);
      bar.onclick = function (e) {
        var b = e.target.closest && e.target.closest('[data-deg-pre]');
        if (!b) return;
        var p = DEGISIM_PRESET[+b.dataset.degPre];
        location.hash = '#/degisim/' + p[1] + '/' + p[2];
      };
      ['ilacA', 'ilacB'].forEach(function (sid) {
        var s = document.getElementById(sid);
        if (s) s.addEventListener('change', function () { setTimeout(degisimZenginlestir, 0); });
      });
    }

    var sonuc = document.getElementById('degisimSonuc');
    if (sonuc && sonuc.querySelector('.adimlar') && !document.getElementById('prDegisimKopya')) {
      var adimlar = Array.prototype.map.call(sonuc.querySelectorAll('.adimlar li'), function (li, i) {
        return (i + 1) + '. ' + li.textContent.trim();
      });
      var baslik = (sonuc.querySelector('.strateji-bas h2') || {}).textContent || 'İlaç Değişimi';
      var alt = (sonuc.querySelector('.alt-baslik') || {}).textContent || '';
      var kbar = document.createElement('div');
      kbar.className = 'pr-kopya-bar';
      kbar.innerHTML = '<button type="button" class="pr-eylem-btn ana" id="prDegisimKopya">📋 Geçiş Takvimini Kopyala</button>' +
        '<button type="button" class="pr-eylem-btn" id="prDegisimYazdir">🖨 Yazdır / PDF</button><span class="kucuk" id="prDegisimNot"></span>';
      sonuc.firstElementChild.appendChild(kbar);
      document.getElementById('prDegisimKopya').onclick = function () {
        var metin = baslik + ' — ' + alt + '\n\n' + adimlar.join('\n') + '\n\nNot: Eğitim ve planlama taslağıdır; hekim takibiyle bireyselleştirilir.';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(metin).then(function () {
            document.getElementById('prDegisimNot').textContent = 'Panoya kopyalandı.';
          }).catch(function () {});
        }
      };
      document.getElementById('prDegisimYazdir').onclick = function () { window.print(); };
    }
  }

  /* ── 8. v36 Etkileşimli Poliklinik İzlem Kontrol Listesi (#/izlem) ── */
  var izlemVizitIdx = 0;
  var izlemSecili = {};
  var VIZIT_AD = ['Başlangıç', '1. Ay', '3. Ay', '6. Ay', 'Yıllık'];

  function izlemKontrolCiz() {
    var alan = document.getElementById('izlemAlan');
    if (!alan || !window.izlemSablon) return;
    var aktifCip = document.querySelector('#izlemCip .cip.aktif');
    var k = aktifCip ? aktifCip.dataset.k : 'ap';
    var kitle = kok.getAttribute('data-kitle') === 'eri' ? 'eri' : 'ped';
    var satirlar = window.izlemSablon(k, kitle) || [];

    var host = document.getElementById('prIzlemKontrol');
    if (!host) {
      host = document.createElement('section');
      host.id = 'prIzlemKontrol';
      host.className = 'kart bolum pr-izlem-kart';
      alan.parentNode.parentNode.insertBefore(host, alan.parentNode.nextSibling);
    }

    var gereken = satirlar.filter(function (s) {
      var v = s[1] && s[1][izlemVizitIdx];
      return v === 1 || (typeof v === 'string' && v.trim().length > 0);
    });
    var keyBase = k + ':' + izlemVizitIdx + ':';
    var tamam = gereken.filter(function (s, idx) { return !!izlemSecili[keyBase + idx]; }).length;
    var pct = gereken.length ? Math.round((tamam / gereken.length) * 100) : 100;

    host.innerHTML =
      '<h2>Etkileşimli Poliklinik İzlem Kontrol Listesi</h2>' +
      '<div class="alt-baslik"><b>' + esc((window.IZLEM[k] || {}).ad || k) + '</b> için vizit zamanını seçin, tamamlanan tetkikleri işaretleyin ve epikriz notunu tek tıkla kopyalayın.</div>' +
      '<div class="pr-vizit-bar">' +
      VIZIT_AD.map(function (ad, idx) {
        return '<button type="button" class="cip ' + (idx === izlemVizitIdx ? 'aktif' : '') + '" data-vidx="' + idx + '">' + esc(ad) + '</button>';
      }).join('') + '</div>' +
      '<div class="kucuk" style="margin-bottom:6px"><b>' + tamam + ' / ' + gereken.length + '</b> tetkik tamamlandı (' + pct + '%)</div>' +
      '<div class="pr-izlem-prog"><i style="width:' + pct + '%"></i></div>' +
      (gereken.length
        ? '<div class="pr-izlem-liste">' + gereken.map(function (s, idx) {
            var ck = !!izlemSecili[keyBase + idx];
            var not = typeof s[1][izlemVizitIdx] === 'string' ? ' (' + s[1][izlemVizitIdx] + ')' : '';
            return '<label class="pr-izlem-oge ' + (ck ? 'tamam' : '') + '"><input type="checkbox" data-iidx="' + idx + '" ' + (ck ? 'checked' : '') + '><span>' + esc(s[0] + not) + '</span></label>';
          }).join('') + '</div>'
        : '<p class="kucuk">Bu vizit dönemi için zorunlu rutin tetkik satırı tanımlı değil; klinik gereksinime göre izleyin.</p>') +
      '<div class="pr-kopya-bar"><button type="button" class="pr-eylem-btn ana" id="prIzlemKopya">📋 İzlem Notunu Kopyala</button>' +
      '<button type="button" class="pr-eylem-btn" id="prIzlemSifirla">İşaretleri Sıfırla</button><span class="kucuk" id="prIzlemDurum"></span></div>';

    host.onclick = function (e) {
      var vb = e.target.closest && e.target.closest('[data-vidx]');
      if (vb) { izlemVizitIdx = +vb.dataset.vidx; izlemKontrolCiz(); return; }
      if (e.target.id === 'prIzlemSifirla') {
        gereken.forEach(function (_, idx) { delete izlemSecili[keyBase + idx]; });
        izlemKontrolCiz();
        return;
      }
      if (e.target.id === 'prIzlemKopya') {
        var sat = gereken.map(function (s, idx) {
          var not = typeof s[1][izlemVizitIdx] === 'string' ? ' (' + s[1][izlemVizitIdx] + ')' : '';
          return (izlemSecili[keyBase + idx] ? '[✓] ' : '[ ] ') + s[0] + not;
        });
        var metin = ((window.IZLEM[k] || {}).ad || k) + ' — ' + VIZIT_AD[izlemVizitIdx] + ' İzlem Kontrolü (' + (kitle === 'eri' ? 'Erişkin' : 'Çocuk-Ergen') + '):\n' + sat.join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(metin).then(function () {
            document.getElementById('prIzlemDurum').textContent = 'İzlem notu panoya kopyalandı.';
          }).catch(function () {});
        }
      }
    };
    host.onchange = function (e) {
      if (e.target && e.target.dataset && e.target.dataset.iidx !== undefined) {
        izlemSecili[keyBase + e.target.dataset.iidx] = e.target.checked;
        izlemKontrolCiz();
      }
    };
  }

  /* ── 5. Mobil Tablo Kaydırma İpucu + Yukarı Çık ── */
  function tabloIpuclariEkle() {
    Array.prototype.forEach.call(document.querySelectorAll('.matris-sar'), function (el) {
      if (el.previousElementSibling && el.previousElementSibling.classList.contains('pr-kaydir-ipucu')) return;
      var p = document.createElement('span');
      p.className = 'pr-kaydir-ipucu';
      p.textContent = '↔ Tabloyu yatay kaydırarak inceleyin';
      el.parentNode.insertBefore(p, el);
    });
  }

  var yukBtn = document.getElementById('yukariCik');
  if (yukBtn) {
    yukBtn.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };
    window.addEventListener('scroll', function () {
      yukBtn.hidden = window.scrollY < 420;
    }, { passive: true });
  }

  function sayfaEkleriniCalistir(detail) {
    var sayfa = detail && detail.sayfa;
    var id = detail && detail.id;
    if (sayfa === 'cyp') cypKontrolCiz();
    if (sayfa === 'degisim') degisimZenginlestir();
    if (sayfa === 'izlem') {
      izlemKontrolCiz();
      var ic = document.getElementById('izlemCip');
      if (ic && !ic._ekBagli) {
        ic._ekBagli = true;
        ic.addEventListener('click', function () { setTimeout(izlemKontrolCiz, 0); });
      }
    }
    if (location.hash.indexOf('#/ilac/') === 0 && id) ilacGorselOzetEkle(id);
    tabloIpuclariEkle();
  }

  window.addEventListener('pr:render', function (e) {
    sayfaEkleriniCalistir(e.detail || {});
  });

  // İlk yükleme sonrası
  var ilkP = location.hash.replace(/^#\/?/, '').split('/');
  sayfaEkleriniCalistir({ sayfa: ilkP[0] || 'ilaclar', id: ilkP[1] || '' });
})();
