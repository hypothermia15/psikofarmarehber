/* Psikofarmakoloji Rehberi v37 — Görsel Evrim:
   - 6 editoryal levha, 3 tema, Aa tipografi, Ctrl+K arama, Sık Kullanılanlar
   - Görsel İlaç Karşılaştırıcı (üst üste bindirilmiş çoklu ilaç SVG Yan Etki Radarı, en fazla 3 ilaç)
   - İlaç detayda SVG Yan Etki Radarı + 0–18 Pediatrik Onay Çizelgesi + 5×t½ Kararlı Durum Göstergesi
   - #/cyp Canlı SVG CYP450 Etkileşim Ağı Diyagramı
   - #/depo 8 Depo 12 Haftalık Karşılaştırmalı Ritim & Oral Örtüşme SVG Matrisi
   - #/onay Etkileşimli 0–18 Yaş Onay Yoğunluğu Histogramı SVG
   - #/izlem Görsel QTc Risk Spektrumu SVG + Hızlı QT Süzgeci + Vizit Bazlı İzlem Kontrol Listesi */
(function () {
  'use strict';
  var kok = document.documentElement;
  var FAV_KEY = 'pr-favoriler';
  var KARS_KEY = 'pr-karsilastir';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  }
  var SADE = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u' };
  function sade(s) {
    return String(s || '').toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, function (c) { return SADE[c]; }).replace(/\u0307/g, '');
  }
  function ilacBul(id) {
    return (window.ILACLAR || []).find(function (x) { return x.id === id; }) || null;
  }

  /* ── 1. Sık Kullanılanlar (Favoriler) ── */
  function favOku() {
    try { var d = JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); return Array.isArray(d) ? d : []; } catch (e) { return []; }
  }
  function favKaydet(dizi) { try { localStorage.setItem(FAV_KEY, JSON.stringify(dizi)); } catch (e) {} }
  var favListe = favOku();
  window.PR_FAV = {
    liste: function () { return favListe.slice(); },
    varMi: function (id) { return favListe.indexOf(id) >= 0; },
    sayisi: function () { return favListe.length; },
    degistir: function (id) {
      var idx = favListe.indexOf(id);
      if (idx >= 0) favListe.splice(idx, 1); else favListe.push(id);
      favKaydet(favListe);
      return idx < 0;
    }
  };

  /* ── 2. Üç Okuma Teması (Açık → Sepya → Karanlık) & Aa Tipografi ── */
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
      temaGuncelle(sira[(sira.indexOf(aktifTema()) + 1) % sira.length]);
    };
  }

  var YAZI_ETIKET = { kucuk: 'A−', orta: 'Aa', buyuk: 'A+' };
  var YAZI_AD = { kucuk: 'Kompakt yazı', orta: 'Normal yazı', buyuk: 'Büyük yazı' };
  function aktifYazi() {
    var y = kok.getAttribute('data-yazi');
    return (y === 'kucuk' || y === 'orta' || y === 'buyuk') ? y : 'orta';
  }
  function yaziGuncelle(y) {
    kok.setAttribute('data-yazi', y);
    try { localStorage.setItem('pr-yazi', y); } catch (e) {}
    var b = document.getElementById('yaziDugme');
    if (b) {
      b.textContent = YAZI_ETIKET[y];
      b.title = YAZI_AD[y] + ' (değiştirmek için tıklayın: Normal → Büyük → Kompakt)';
      b.classList.toggle('aktif', y !== 'orta');
    }
  }
  var yaziBtn = document.getElementById('yaziDugme');
  if (yaziBtn) {
    yaziGuncelle(aktifYazi());
    yaziBtn.onclick = function () {
      var sira = ['orta', 'buyuk', 'kucuk'];
      yaziGuncelle(sira[(sira.indexOf(aktifYazi()) + 1) % sira.length]);
    };
  }

  /* ── 3. Görsel Yan Etki Radar SVG Üretici (Tek İlaç & Çoklu Karşılaştırma) ── */
  var PROFIL_KISA = {
    sed: 'Sedasyon', kilo: 'Kilo', gis: 'GİS', akt: 'Aktivasyon',
    eps: 'EPS/Akat.', prl: 'Prolaktin', qt: 'QT', ach: 'Antikolin.',
    kv: 'KB/Nabız', istah: 'İştah ↓', kes: 'Kesilme'
  };
  var KARS_RENKLER = ['#1d5d8c', '#c0392b', '#1d7a46'];

  function radarSvgUret(ilaclar, renkler, opts) {
    opts = opts || {};
    var W = opts.w || 420, H = opts.h || 295;
    var cx = W / 2, cy = H / 2 + 2;
    var R = Math.min(W, H) * 0.34;

    // Eksen birleşimi (en az 5 eksen; seçili ilaçların tanımlı profil anahtarları)
    var anahtarSet = [];
    var tumKeys = Object.keys(window.PROFIL_ETIKET || {});
    ilaclar.forEach(function (il) {
      if (!il || !il.profil) return;
      Object.keys(il.profil).forEach(function (k) {
        if (anahtarSet.indexOf(k) < 0) anahtarSet.push(k);
      });
    });
    if (anahtarSet.length < 5) {
      tumKeys.forEach(function (k) { if (anahtarSet.length < 6 && anahtarSet.indexOf(k) < 0) anahtarSet.push(k); });
    }
    var n = anahtarSet.length;
    if (!n) return '';

    var h = '<svg class="pr-radar-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Yan etki profili radar grafiği">';
    // Eş merkezli çokgen halkalar (1, 2, 3)
    [1, 2, 3].forEach(function (lvl) {
      var rr = (lvl / 3) * R;
      var pts = [];
      for (var k = 0; k < n; k++) {
        var a = (Math.PI * 2 * k / n) - Math.PI / 2;
        pts.push((cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1));
      }
      h += '<polygon points="' + pts.join(' ') + '" fill="' + (lvl === 3 ? 'var(--yuzey-2)' : 'none') + '" fill-opacity="' + (lvl === 3 ? '0.45' : '0') + '" stroke="var(--cizgi)" stroke-width="' + (lvl === 3 ? '1.3' : '0.9') + '"' + (lvl < 3 ? ' stroke-dasharray="3 3"' : '') + '/>';
    });

    // Eksen çizgileri ve etiketler
    for (var k = 0; k < n; k++) {
      var key = anahtarSet[k];
      var ang = (Math.PI * 2 * k / n) - Math.PI / 2;
      var x2 = cx + Math.cos(ang) * R;
      var y2 = cy + Math.sin(ang) * R;
      h += '<line x1="' + cx.toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="var(--cizgi)" stroke-width="0.9"/>';
      var lx = cx + Math.cos(ang) * (R + 18);
      var ly = cy + Math.sin(ang) * (R + 16) + 3.5;
      var anchor = Math.cos(ang) > 0.22 ? 'start' : (Math.cos(ang) < -0.22 ? 'end' : 'middle');
      h += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + anchor + '" font-size="11" font-weight="650" fill="var(--murekkep-2)">' + esc(PROFIL_KISA[key] || key) + '</text>';
    }
    // Düzey göstergeleri (1, 2, 3)
    [1, 2, 3].forEach(function (lvl) {
      var yy = cy - (lvl / 3) * R - 2;
      h += '<text x="' + (cx + 4).toFixed(1) + '" y="' + yy.toFixed(1) + '" font-size="9" font-weight="700" fill="var(--soluk)">' + lvl + '</text>';
    });

    // İlaç poligonları
    ilaclar.forEach(function (il, idx) {
      var col = renkler[idx] || 'var(--vurgu)';
      var pts = [], dots = [];
      for (var k = 0; k < n; k++) {
        var key = anahtarSet[k];
        var v = (il.profil && typeof il.profil[key] === 'number') ? il.profil[key] : 0;
        var rr = (Math.max(0.14, v) / 3) * R;
        var a = (Math.PI * 2 * k / n) - Math.PI / 2;
        var px = cx + Math.cos(a) * rr;
        var py = cy + Math.sin(a) * rr;
        pts.push(px.toFixed(1) + ',' + py.toFixed(1));
        var seviyeAd = ['Yok / ihmal edilebilir', 'Hafif (1/3)', 'Orta (2/3)', 'Belirgin (3/3)'][v] || String(v);
        dots.push('<circle class="pr-radar-nokta" data-pk="' + esc(key) + '" cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + (v > 0 ? 4.2 : 2.4) + '" fill="' + (v > 0 ? col : 'var(--cizgi)') + '" stroke="var(--yuzey)" stroke-width="1.6" data-ipucu="' + esc('<b>' + il.ad + ' · ' + (window.PROFIL_ETIKET[key] || key) + '</b>' + seviyeAd) + '"/>');
      }
      h += '<polygon points="' + pts.join(' ') + '" fill="' + col + '" fill-opacity="' + (ilaclar.length > 1 ? '0.16' : '0.24') + '" stroke="' + col + '" stroke-width="2.2" stroke-linejoin="round"/>';
      h += dots.join('');
    });

    h += '</svg>';
    return h;
  }

  /* ── 4. Çoklu İlaç Görsel Karşılaştırıcı (PR_KARS · en fazla 3 ilaç) ── */
  function karsOku() {
    try {
      var d = JSON.parse(localStorage.getItem(KARS_KEY) || '[]');
      return Array.isArray(d) ? d.slice(0, 3) : [];
    } catch (e) { return []; }
  }
  function karsKaydet(dizi) { try { localStorage.setItem(KARS_KEY, JSON.stringify(dizi)); } catch (e) {} }
  var karsListe = karsOku();
  var KARS_PRESET = [
    ['Risperidon · Aripiprazol · Olanzapin', ['risperidon', 'aripiprazol', 'olanzapin']],
    ['Fluoksetin · Sertralin · Fluvoksamin', ['fluoksetin', 'sertralin', 'fluvoksamin']],
    ['Metilfenidat · Atomoksetin · Guanfasin', ['metilfenidat', 'atomoksetin', 'guanfasin']]
  ];

  function karsUstGuncelle() {
    var b = document.getElementById('karsUstSayi');
    if (b) { b.textContent = String(karsListe.length); b.hidden = karsListe.length === 0; }
    var tepsi = document.getElementById('karsilastirTepsi');
    if (!tepsi) return;
    if (!karsListe.length) { tepsi.hidden = true; return; }
    tepsi.hidden = false;
    var cipler = karsListe.map(function (id, idx) {
      var il = ilacBul(id);
      return il ? '<span class="pr-kt-cip" style="--kc:' + KARS_RENKLER[idx] + '"><i></i>' + esc(il.ad) + '<button type="button" data-ksil="' + esc(id) + '" aria-label="' + esc(il.ad) + ' çıkar">×</button></span>' : '';
    }).join('');
    tepsi.innerHTML = '<div class="pr-kt-ic"><div class="pr-kt-liste">' + cipler + '</div>' +
      '<div class="pr-kt-eylem"><button type="button" class="pr-eylem-btn ana" id="prKtAc">⚖ Karşılaştır (' + karsListe.length + ')</button>' +
      '<button type="button" class="pr-eylem-btn" id="prKtTemizle">Temizle</button></div></div>';

    tepsi.onclick = function (e) {
      var sil = e.target.closest && e.target.closest('[data-ksil]');
      if (sil) { karsDegistir(sil.dataset.ksil); return; }
      if (e.target.id === 'prKtAc') karsModalAc();
      if (e.target.id === 'prKtTemizle') { karsListe = []; karsKaydet(karsListe); karsUstGuncelle(); kartlariZenginlestir(); try { window.dispatchEvent(new CustomEvent('pr:kars')); } catch (er) {} }
    };
  }

  function karsDegistir(id) {
    var idx = karsListe.indexOf(id);
    if (idx >= 0) karsListe.splice(idx, 1);
    else {
      if (karsListe.length >= 3) karsListe.shift();
      karsListe.push(id);
    }
    karsKaydet(karsListe);
    karsUstGuncelle();
    kartlariZenginlestir();
    try { window.dispatchEvent(new CustomEvent('pr:kars')); } catch (er) {}
    var detBtn = document.getElementById('prKarsDetayBtn');
    if (detBtn && detBtn.dataset.id === id) {
      var on = karsListe.indexOf(id) >= 0;
      detBtn.textContent = on ? '⚖ Karşılaştırmada ✓' : '⚖ Karşılaştırmaya Ekle';
      detBtn.classList.toggle('aktif', on);
    }
    var m = document.getElementById('karsilastirModal');
    if (m && !m.hidden) karsModalCiz();
  }

  function karsModalCiz() {
    var kap = document.getElementById('karsilastirIcerik');
    if (!kap) return;
    var ilaclar = karsListe.map(ilacBul).filter(Boolean);
    var sirali = (window.ILACLAR || []).slice().sort(function (a, b) { return a.ad.localeCompare(b.ad, 'tr'); });
    var secOpts = '<option value="">+ Karşılaştırmaya ilaç ekle (en fazla 3)…</option>' +
      sirali.filter(function (i) { return karsListe.indexOf(i.id) < 0; }).map(function (i) {
        return '<option value="' + esc(i.id) + '">' + esc(i.ad) + ' (' + esc(i.altSinif) + ')</option>';
      }).join('');

    var h = '<div class="pr-kars-ust-bar">' +
      '<select id="prKarsSec" aria-label="Karşılaştırmaya ilaç ekle"' + (karsListe.length >= 3 ? ' disabled' : '') + '>' + secOpts + '</select>' +
      '<div class="pr-kars-presetler"><span class="cyp-preset-lbl">Hazır üçlüler:</span>' +
      KARS_PRESET.map(function (p, i) { return '<button type="button" class="cip" data-kpre="' + i + '">' + esc(p[0]) + '</button>'; }).join('') +
      '</div></div>';

    if (!ilaclar.length) {
      h += '<div class="pr-kars-bos">Karşılaştırmak için yukarıdan 2 veya 3 ilaç seçin ya da hazır üçlülerden birine dokunun.</div>';
    } else {
      var lejant = '<div class="pr-kars-lejant">' + ilaclar.map(function (il, idx) {
        return '<span class="pr-kl-oge" style="--kc:' + KARS_RENKLER[idx] + '"><i></i><b>' + esc(il.ad) + '</b> <small>' + esc(il.altSinif) + '</small><button type="button" data-kmsil="' + esc(il.id) + '" aria-label="' + esc(il.ad) + ' çıkar">×</button></span>';
      }).join('') + '</div>';

      var radar = radarSvgUret(ilaclar, KARS_RENKLER, { w: 460, h: 310 });
      var cypOzet = function (il) {
        var m = (window.METAB || {})[il.id] || { sub: {}, inh: {}, ind: {} };
        var p = [];
        Object.keys(m.sub || {}).forEach(function (e) { if (m.sub[e] >= 2) p.push('Sub: ' + (window.CYP_AD ? window.CYP_AD(e) : e)); });
        Object.keys(m.inh || {}).forEach(function (e) { if (m.inh[e] >= 2) p.push('İnh: ' + (window.CYP_AD ? window.CYP_AD(e) : e)); });
        Object.keys(m.ind || {}).forEach(function (e) { if (m.ind[e] >= 2) p.push('İnd: ' + (window.CYP_AD ? window.CYP_AD(e) : e)); });
        return p.length ? p.join(' · ') : 'Belirgin CYP yükü yok';
      };

      var tablo = '<div class="matris-sar"><table class="matris pr-kars-tablo"><thead><tr><th>Özellik</th>' +
        ilaclar.map(function (il, idx) { return '<th style="border-top:3px solid ' + KARS_RENKLER[idx] + '"><a href="#/ilac/' + esc(il.id) + '" data-kgit="1">' + esc(il.ad) + '</a></th>'; }).join('') +
        '</tr></thead><tbody>' +
        '<tr><td><b>Çocuk-ergen başlangıç</b></td>' + ilaclar.map(function (il) { return '<td>' + esc((il.ped && (il.ped.kart || il.ped.bas)) || '—') + '</td>'; }).join('') + '</tr>' +
        '<tr><td><b>Erişkin başlangıç</b></td>' + ilaclar.map(function (il) { return '<td>' + esc((il.eri && (il.eri.kart || il.eri.bas)) || '—') + '</td>'; }).join('') + '</tr>' +
        '<tr><td><b>Yarı ömür (t½)</b></td>' + ilaclar.map(function (il) { return '<td>' + esc(il.t12 || '—') + '</td>'; }).join('') + '</tr>' +
        '<tr><td><b>Pediatrik onay (FDA)</b></td>' + ilaclar.map(function (il) { return '<td>' + esc((il.onay && il.onay.length) ? il.onay.map(function (o) { return o[0] + ' (' + o[1] + ')'; }).slice(0, 3).join('; ') : 'Pediatrik FDA onayı yok') + '</td>'; }).join('') + '</tr>' +
        '<tr><td><b>QT uzaması (0–3)</b></td>' + ilaclar.map(function (il) { var q = (il.profil && il.profil.qt) || 0; return '<td>' + ['0 · İhmal edilebilir', '1 · Düşük', '2 · Orta', '3 · Yüksek'][q] + '</td>'; }).join('') + '</tr>' +
        '<tr><td><b>Kesilme riski</b></td>' + ilaclar.map(function (il) { return '<td>' + esc((il.kesme && il.kesme.sure) || '—') + '</td>'; }).join('') + '</tr>' +
        '<tr><td><b>Başlıca CYP450</b></td>' + ilaclar.map(function (il) { return '<td>' + esc(cypOzet(il)) + '</td>'; }).join('') + '</tr>' +
        '</tbody></table></div>';

      h += '<div class="pr-kars-izgara"><div class="pr-kars-radar-kutu">' + lejant + radar + '</div><div>' + tablo + '</div></div>';
    }

    kap.innerHTML = h;
    var sel = document.getElementById('prKarsSec');
    if (sel) {
      sel.onchange = function () { if (sel.value) karsDegistir(sel.value); };
    }
    kap.onclick = function (e) {
      var pre = e.target.closest && e.target.closest('[data-kpre]');
      if (pre) {
        karsListe = KARS_PRESET[+pre.dataset.kpre][1].slice();
        karsKaydet(karsListe); karsUstGuncelle(); kartlariZenginlestir(); karsModalCiz();
        return;
      }
      var sil = e.target.closest && e.target.closest('[data-kmsil]');
      if (sil) { karsDegistir(sil.dataset.kmsil); return; }
      if (e.target.closest && e.target.closest('[data-kgit]')) karsModalKapat();
    };
  }
  function karsModalAc() {
    var m = document.getElementById('karsilastirModal');
    if (!m) return;
    if (!karsListe.length) {
      karsListe = KARS_PRESET[0][1].slice();
      karsKaydet(karsListe);
      karsUstGuncelle();
    }
    m.hidden = false;
    karsModalCiz();
  }
  function karsModalKapat() {
    var m = document.getElementById('karsilastirModal');
    if (m) m.hidden = true;
  }
  var karsUstBtn = document.getElementById('karsUstDugme');
  if (karsUstBtn) karsUstBtn.onclick = karsModalAc;
  var karsKapatBtn = document.getElementById('karsilastirKapat');
  if (karsKapatBtn) karsKapatBtn.onclick = karsModalKapat;
  var karsModal = document.getElementById('karsilastirModal');
  if (karsModal) karsModal.onclick = function (e) { if (e.target === karsModal) karsModalKapat(); };
  window.PR_KARS = {
    degistir: karsDegistir,
    liste: function () { return karsListe.slice(); },
    ac: karsModalAc
  };

  /* ── 5. Global Ctrl+K / / Hızlı Arama Modalı ── */
  var modal = document.getElementById('hizliAraModal');
  var girdi = document.getElementById('hizliAraGirdi');
  var listeEl = document.getElementById('hizliAraListe');
  var seciliIdx = 0, sonSonuclar = [], INDEKS = null;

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
        tur: sinifAd, baslik: i.ad,
        alt: [i.altSinif, pedOnay || (tr.urun ? 'TR: ' + tr.urun : '')].filter(Boolean).join(' · '),
        href: '#/ilac/' + i.id,
        metin: sade([i.ad, i.altSinif, sinifAd, pedOnay, (i.onayEri || []).map(function (x) { return x[0]; }).join(' '), tr.urun || '', (tr.pediatrik || []).join(' '), (tr.eriskin || []).join(' '), cyp].join(' '))
      });
    });
    (window.DEPOLAR || []).forEach(function (d) {
      o.push({
        tur: 'Depo Form', baslik: d.ad,
        alt: [d.aralik, d.ortusme].filter(Boolean).join(' · ') || 'Uzun etkili enjektabl antipsikotik',
        href: '#/depo/' + d.id,
        metin: sade([d.ad, d.id, d.aralik, d.ortusme, 'depo uzun etkili enjektabl'].join(' '))
      });
    });
    (window.CYP_SIRA || []).forEach(function (e) {
      var b = (window.CYP_BILGI || {})[e] || {};
      var ad = window.CYP_AD ? window.CYP_AD(e) : ('CYP' + e);
      o.push({
        tur: 'CYP Enzimi', baslik: ad,
        alt: b.not || 'Metabolizma ve etkileşim haritası',
        href: '#/cyp/' + e,
        metin: sade([ad, e, b.not || '', (b.disInh || []).join(' '), (b.disInd || []).join(' ')].join(' '))
      });
    });
    (window.KOSE_TASI_CALISMALAR || []).forEach(function (c) {
      var ilacAdlari = (c.ilaclar || []).map(function (id) { var il = ilacBul(id); return il ? il.ad : id; }).join(', ');
      o.push({
        tur: 'Köşe Taşı Çalışma',
        baslik: c.kisaAd + ' (' + c.yil + ') · ' + c.tamAd,
        alt: c.orneklem + (ilacAdlari ? ' · ' + ilacAdlari : ''),
        href: '#/calismalar/' + c.id,
        metin: sade([c.kisaAd, c.yil, c.tamAd, c.altBaslik, c.kaynak, ilacAdlari, 'kose tasi cornerstone calisma rkc'].join(' '))
      });
    });
    [
      ['İlaç Katalogu (71 İlaç)', 'Tüm farmakolojik sınıflarda başlangıç dozu, yarı ömür, onay yaşı ve hızlı filtreler', '#/ilaclar'],
      ['Klinik İlaç Seçici & Yan Etkiden Kaçınma Matrisi', 'Kilo dostu, QTc güvenli, şurup/damla/ODT form, düşük CYP ve onay yaşına göre ilaç süzgeci', '#/secici'],
      ['Köşe Taşı Çalışmalar (Çocuk-Ergen)', 'MTA, PATS, TADS, TORDIA, CAMS, POTS, RUPP, TEOSS, SATIETY, TEAM ve TOSCA özetleri', '#/calismalar'],
      ['İlaç Değişimi Planlayıcı', '788 ilaç çifti için çapraz titrasyon, arınma ve tarihli geçiş takvimi', '#/degisim'],
      ['Onay Yaşları Çizelgesi', '0–18 yaş ekseninde FDA ve Türkiye KÜB pediatrik onay yaşları', '#/onay'],
      ['Tetkik ve İzlem Çizelgeleri', 'Başlangıç ve takip EKG QTc, klozapin MNS, metabolik ve düzey izlemi', '#/izlem'],
      ['Genel İlkeler', 'Başlama akışı, doz artışı, kesme ve özel durumlar', '#/ilkeler'],
      ['Giriş Ekranı', 'Sade giriş, hızlı ilaç arama ve 6 farmakolojik sınıf özeti', '#/']
    ].forEach(function (s) { o.push({ tur: 'Bölüm', baslik: s[0], alt: s[1], href: s[2], metin: sade(s[0] + ' ' + s[1]) }); });
    return o;
  }

  function modalCiz() {
    if (!INDEKS) INDEKS = indeksKur();
    var q = sade((girdi.value || '').trim());
    if (!q) {
      var favlar = window.PR_FAV.liste().map(function (id) { return INDEKS.find(function (x) { return x.href === '#/ilac/' + id; }); }).filter(Boolean);
      var hizli = ['fluoksetin', 'sertralin', 'metilfenidat', 'atomoksetin', 'risperidon', 'aripiprazol', 'lityum', 'valproat']
        .map(function (id) { return INDEKS.find(function (x) { return x.href === '#/ilac/' + id; }); })
        .filter(function (x) { return x && favlar.indexOf(x) < 0; });
      sonSonuclar = favlar.concat(hizli).slice(0, 12);
    } else {
      var parcalar = q.split(/\s+/);
      sonSonuclar = INDEKS.filter(function (x) { return parcalar.every(function (p) { return x.metin.indexOf(p) >= 0; }); })
        .sort(function (a, b) { return (sade(a.baslik).indexOf(q) === 0 ? 0 : 1) - (sade(b.baslik).indexOf(q) === 0 ? 0 : 1); }).slice(0, 18);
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
    modal.hidden = false; girdi.value = ''; modalCiz();
    requestAnimationFrame(function () { girdi.focus(); });
  }
  function modalKapat() { if (modal) modal.hidden = true; }
  function seciliGit(idx) { var o = sonSonuclar[idx]; if (!o) return; modalKapat(); location.hash = o.href; }

  var araBtn = document.getElementById('hizliAraDugme');
  if (araBtn) araBtn.onclick = modalAc;
  var kapatBtn = document.getElementById('hizliAraKapat');
  if (kapatBtn) kapatBtn.onclick = modalKapat;
  if (modal) modal.onclick = function (e) {
    if (e.target === modal) modalKapat();
    var btn = e.target.closest && e.target.closest('.pr-ara-oge');
    if (btn) seciliGit(+btn.dataset.idx);
  };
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
      } else if (e.key === 'Enter') { e.preventDefault(); seciliGit(seciliIdx); }
    });
  }
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    var yaziyor = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal && modal.hidden) modalAc(); else modalKapat();
    } else if (e.key === '/' && !yaziyor && modal && modal.hidden) {
      e.preventDefault(); modalAc();
    } else if (e.key === 'Escape') {
      if (modal && !modal.hidden) { e.preventDefault(); modalKapat(); }
      else if (karsModal && !karsModal.hidden) { e.preventDefault(); karsModalKapat(); }
    }
  });

  /* ── 6. Ana Sayfa (#/) Sınıf Görsel Kartları & İlaç Kartı Mikro Göstergeleri ── */
  var SINIF_IKON = {
    ad: '<path d="M12 3a6 6 0 0 1 6 6c0 4-6 11-6 11S6 13 6 9a6 6 0 0 1 6-6z"/><circle cx="12" cy="9" r="2"/>',
    dehb: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    ap: '<polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5"/><circle cx="12" cy="12" r="2.6"/>',
    dd: '<path d="M3 12c3-5 6 5 9 0s6 5 9 0"/><line x1="3" y1="12" x2="21" y2="12" stroke-dasharray="2 3"/>',
    anks: '<path d="M18 12.8A7 7 0 1 1 11.2 6a5.5 5.5 0 0 0 6.8 6.8z"/>',
    diger: '<rect x="4" y="8" width="16" height="8" rx="4"/><line x1="12" y1="8" x2="12" y2="16"/>'
  };

  function anaSayfaZenginlestir() {
    var kahraman = document.querySelector('#icerik .kahraman');
    if (kahraman && !document.getElementById('prSinifBant')) {
      var bant = document.createElement('section');
      bant.id = 'prSinifBant';
      bant.className = 'pr-sinif-bant';
      bant.setAttribute('aria-label', 'Farmakolojik sınıf dağılımı');
      var siniflar = Object.keys(window.SINIFLAR || {});
      bant.innerHTML = siniflar.map(function (sk) {
        var s = window.SINIFLAR[sk];
        var liste = (window.ILACLAR || []).filter(function (i) { return i.sinif === sk; });
        var pedSay = liste.filter(function (i) { return i.onay && i.onay.length; }).length;
        var oran = liste.length ? Math.round((pedSay / liste.length) * 100) : 0;
        return '<button type="button" class="pr-sinif-kart" data-sinif-git="' + esc(sk) + '" style="--sinif:' + s.renk + '">' +
          '<div class="pr-sk-ust"><span class="pr-sk-ikon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (SINIF_IKON[sk] || SINIF_IKON.diger) + '</svg></span>' +
          '<strong class="pr-sk-sayi">' + liste.length + '</strong></div>' +
          '<span class="pr-sk-ad">' + esc(s.ad) + '</span>' +
          '<span class="pr-sk-bar" title="Pediatrik FDA onaylı oranı: ' + pedSay + '/' + liste.length + '"><i style="width:' + oran + '%"></i></span>' +
          '<small>' + pedSay + ' pediatrik onaylı</small></button>';
      }).join('');
      kahraman.parentNode.insertBefore(bant, kahraman.nextSibling);

      bant.onclick = function (e) {
        var b = e.target.closest && e.target.closest('[data-sinif-git]');
        if (!b) return;
        var cip = document.querySelector('#cipler .cip[data-sinif="' + b.dataset.sinifGit + '"]');
        if (cip) {
          cip.click();
          var arac = document.querySelector('.arac-cubugu');
          if (arac) arac.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
    }

    var listeKap = document.getElementById('ilacListe');
    if (listeKap && !listeKap._prObs) {
      listeKap._prObs = new MutationObserver(function () { kartlariZenginlestir(); });
      listeKap._prObs.observe(listeKap, { childList: true });
    }
    kartlariZenginlestir();
  }

  function kartlariZenginlestir() {
    var kartlar = document.querySelectorAll('#ilacListe .ilac-kart');
    Array.prototype.forEach.call(kartlar, function (kart) {
      var href = kart.getAttribute('href') || '';
      var id = href.replace(/^#\/ilac\//, '');
      var il = ilacBul(id);
      if (!il) return;

      // Karşılaştır düğmesi
      var kBtn = kart.querySelector('.kars-kart-btn');
      var kOn = karsListe.indexOf(id) >= 0;
      if (!kBtn) {
        kBtn = document.createElement('button');
        kBtn.type = 'button';
        kBtn.className = 'fav-dugme kars-kart-btn';
        kBtn.dataset.karsId = id;
        kBtn.title = 'Yan yana karşılaştırmaya ekle/çıkar';
        kBtn.setAttribute('aria-label', il.ad + ' karşılaştırmaya ekle/çıkar');
        kBtn.textContent = '⚖';
        kBtn.addEventListener('click', function (ev) {
          ev.preventDefault(); ev.stopPropagation();
          karsDegistir(id);
        });
        kart.appendChild(kBtn);
      }
      kBtn.classList.toggle('aktif', kOn);
      kBtn.setAttribute('aria-pressed', kOn ? 'true' : 'false');

      // Klinik hızlı bakış mikro göstergeleri (QT, güçlü CYP, TR reçete)
      if (!kart.querySelector('.pr-kart-mini')) {
        var rozetler = [];
        var qt = (il.profil && il.profil.qt) || 0;
        if (qt >= 2) rozetler.push('<span class="pr-mini-hap ' + (qt === 3 ? 'kritik' : 'uyari') + '">QT ' + '●'.repeat(qt) + '</span>');
        var m = (window.METAB || {})[id];
        if (m) {
          var gucluInh = Object.keys(m.inh || {}).some(function (e) { return m.inh[e] === 3; });
          var gucluInd = Object.keys(m.ind || {}).some(function (e) { return m.ind[e] === 3; });
          if (gucluInh) rozetler.push('<span class="pr-mini-hap kritik">Güçlü CYP İnh.</span>');
          else if (gucluInd) rozetler.push('<span class="pr-mini-hap uyari">Güçlü CYP İnd.</span>');
        }
        var rec = (window.RECETE || {})[id];
        if (rec && window.RECETE_LISTE && window.RECETE_LISTE[rec.tur]) {
          var rAd = window.RECETE_LISTE[rec.tur].ad;
          if (rec.tur === 'kirmizi') rozetler.push('<span class="pr-mini-hap kirmizi">' + esc(rAd) + '</span>');
          else if (rec.tur === 'yesil') rozetler.push('<span class="pr-mini-hap yesil">' + esc(rAd) + '</span>');
        }
        if (rozetler.length) {
          var div = document.createElement('div');
          div.className = 'pr-kart-mini';
          div.innerHTML = rozetler.join('');
          kart.appendChild(div);
        }
      }
    });
  }

  /* ── 7. Çoklu İlaç CYP450 Kontrolörü + CANLI SVG Etkileşim Ağı (#/cyp) ── */
  var cypSecilen = ['fluoksetin', 'risperidon'];
  window.PR_CYP = {
    ekleAc: function (id) {
      if (id && cypSecilen.indexOf(id) < 0) {
        if (cypSecilen.length >= 6) cypSecilen.shift();
        cypSecilen.push(id);
      }
      location.hash = '#/cyp';
    }
  };
  var CYP_GUC_AD = { 1: 'Zayıf', 2: 'Orta', 3: 'Güçlü' };
  var CYP_PRESET = [
    ['Fluoksetin + Risperidon', ['fluoksetin', 'risperidon']],
    ['Fluvoksamin + Klozapin', ['fluvoksamin', 'klozapin']],
    ['Karbamazepin + Aripiprazol', ['karbamazepin', 'aripiprazol']],
    ['Sertralin + Metilfenidat', ['sertralin', 'metilfenidat']]
  ];

  function cypEtkilesimHesapla(idler) {
    var sonuclar = [];
    var CYP_KONTROL = (window.CYP_SIRA || []).filter(function (e) { return e !== 'UGT'; });
    for (var a = 0; a < idler.length; a++) {
      for (var b = a + 1; b < idler.length; b++) {
        var ia = ilacBul(idler[a]), ib = ilacBul(idler[b]);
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
                tur: 'inh', kaynak: etkileyen.id, hedef: etkilenen.id, enzim: enzAd,
                siddet: yuksek ? 'yuksek' : 'orta', sira: yuksek ? 0 : 1,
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
                tur: 'ind', kaynak: etkileyen.id, hedef: etkilenen.id, enzim: enzAd,
                siddet: yuksekInd ? 'yuksek' : 'orta', sira: yuksekInd ? 0 : 1,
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

  function cypAgSvgUret(idler, bulgular) {
    if (idler.length < 2) return '';
    var n = idler.length;
    var W = 620, H = n === 2 ? 128 : 220, cx = W / 2, cy = H / 2;
    var dugumler = {};
    idler.forEach(function (id, idx) {
      var il = ilacBul(id);
      if (!il) return;
      var x, y;
      if (n === 2) { x = idx === 0 ? 136 : 484; y = cy; }
      else {
        var ang = (Math.PI * 2 * idx / n) - Math.PI / 2;
        x = cx + Math.cos(ang) * 215;
        y = cy + Math.sin(ang) * 76;
      }
      dugumler[id] = { x: x, y: y, ad: il.ad, renk: (window.SINIFLAR && window.SINIFLAR[il.sinif]) ? window.SINIFLAR[il.sinif].renk : 'var(--vurgu)' };
    });

    // Aynı kaynak-hedef çiftindeki etkileşimleri grupla
    var kenarMap = {};
    bulgular.forEach(function (b) {
      var k = b.kaynak + '>' + b.hedef + ':' + b.tur;
      if (!kenarMap[k]) kenarMap[k] = { kaynak: b.kaynak, hedef: b.hedef, tur: b.tur, siddet: b.siddet, enzimler: [] };
      if (kenarMap[k].enzimler.indexOf(b.enzim) < 0) kenarMap[k].enzimler.push(b.enzim);
      if (b.siddet === 'yuksek') kenarMap[k].siddet = 'yuksek';
    });

    var h = '<div class="pr-cyp-ag-kutu"><svg class="pr-cyp-ag-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Seçili ilaçlar arası canlı CYP450 etkileşim ağı">' +
      '<defs>' +
      '<marker id="prOkInh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="var(--kritik)"/></marker>' +
      '<marker id="prOkInd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="var(--uyari)"/></marker>' +
      '</defs>';

    var kenarKeys = Object.keys(kenarMap);
    if (!kenarKeys.length) {
      // Temiz etkileşim halkası
      for (var i = 0; i < idler.length - 1; i++) {
        var da = dugumler[idler[i]], db = dugumler[idler[i + 1]];
        if (da && db) h += '<line x1="' + da.x.toFixed(1) + '" y1="' + da.y.toFixed(1) + '" x2="' + db.x.toFixed(1) + '" y2="' + db.y.toFixed(1) + '" stroke="var(--iyi)" stroke-width="2" stroke-dasharray="5 5" stroke-opacity="0.65"/>';
      }
      h += '<rect x="' + (cx - 102) + '" y="' + (cy - 14) + '" width="204" height="28" rx="14" fill="var(--iyi-zemin)" stroke="var(--iyi)" stroke-width="1.3"/>' +
        '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--iyi)">✓ CYP450 etkileşimi saptanmadı</text>';
    } else {
      kenarKeys.forEach(function (k, eidx) {
        var ed = kenarMap[k], a = dugumler[ed.kaynak], b = dugumler[ed.hedef];
        if (!a || !b) return;
        var dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy) || 1;
        var ux = dx / dist, uy = dy / dist;
        var sx = a.x + ux * 64, sy = a.y + uy * 24;
        var ex = b.x - ux * 68, ey = b.y - uy * 26;
        var curve = (eidx % 2 === 0 ? -1 : 1) * (n === 2 ? (kenarKeys.length > 1 ? 30 : -22) : 26);
        var mx = (sx + ex) / 2 - uy * curve;
        var my = (sy + ey) / 2 + ux * curve;
        var col = ed.tur === 'inh' ? 'var(--kritik)' : 'var(--uyari)';
        var marker = ed.tur === 'inh' ? 'url(#prOkInh)' : 'url(#prOkInd)';
        h += '<path d="M' + sx.toFixed(1) + ',' + sy.toFixed(1) + ' Q' + mx.toFixed(1) + ',' + my.toFixed(1) + ' ' + ex.toFixed(1) + ',' + ey.toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="' + (ed.siddet === 'yuksek' ? '2.8' : '2') + '"' + (ed.tur === 'ind' ? ' stroke-dasharray="6 4"' : '') + ' marker-end="' + marker + '"/>';
        // Etiket hapı
        var tx = (sx + 2 * mx + ex) / 4, ty = (sy + 2 * my + ey) / 4;
        var lbl = ed.enzimler.slice(0, 2).join(' · ') + (ed.tur === 'inh' ? ' ↑' : ' ↓');
        var bw = Math.max(84, lbl.length * 7.2 + 16);
        h += '<rect x="' + (tx - bw / 2).toFixed(1) + '" y="' + (ty - 11).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="22" rx="11" fill="var(--yuzey)" stroke="' + col + '" stroke-width="1.4"/>' +
          '<text x="' + tx.toFixed(1) + '" y="' + (ty + 3.5).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + col + '">' + esc(lbl) + '</text>';
      });
    }

    // Düğümler
    Object.keys(dugumler).forEach(function (id) {
      var d = dugumler[id];
      var pw = Math.max(106, d.ad.length * 7.8 + 26);
      h += '<g><rect x="' + (d.x - pw / 2).toFixed(1) + '" y="' + (d.y - 19).toFixed(1) + '" width="' + pw.toFixed(1) + '" height="38" rx="19" fill="var(--yuzey)" stroke="' + d.renk + '" stroke-width="2.2"/>' +
        '<circle cx="' + (d.x - pw / 2 + 13).toFixed(1) + '" cy="' + d.y.toFixed(1) + '" r="4.5" fill="' + d.renk + '"/>' +
        '<text x="' + (d.x + 5).toFixed(1) + '" y="' + (d.y + 4).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--murekkep)">' + esc(d.ad) + '</text></g>';
    });

    h += '</svg><div class="pr-cyp-ag-lejant"><span><i class="inh"></i>İnhibisyon (düzey ↑)</span><span><i class="ind"></i>İndüksiyon (düzey ↓)</span></div></div>';
    return h;
  }

  function cypKontrolCiz() {
    var slot = document.getElementById('cypKontrolSlot');
    if (!slot) return;
    var sirali = (window.ILACLAR || []).slice().sort(function (a, b) { return a.ad.localeCompare(b.ad, 'tr'); });
    var secenekler = '<option value="">Rehberden ilaç ekleyin…</option>' +
      sirali.filter(function (i) { return cypSecilen.indexOf(i.id) < 0; }).map(function (i) {
        return '<option value="' + esc(i.id) + '">' + esc(i.ad) + ' (' + esc(i.altSinif) + ')</option>';
      }).join('');
    var cipler = cypSecilen.map(function (id) {
      var i = ilacBul(id);
      return i ? '<span class="cyp-secilen-cip">' + esc(i.ad) + '<button type="button" data-cyp-sil="' + esc(id) + '" aria-label="' + esc(i.ad) + ' kaldır">×</button></span>' : '';
    }).join('');

    var bulgular = cypSecilen.length >= 2 ? cypEtkilesimHesapla(cypSecilen) : [];
    var fdBulgular = cypSecilen.length >= 2 ? farmakodinamikYukHesapla(cypSecilen) : [];
    var agSvg = cypSecilen.length >= 2 ? cypAgSvgUret(cypSecilen, bulgular) : '';
    var etkHtml = '';
    if (cypSecilen.length < 2) {
      etkHtml = '<div class="cyp-etk-kart"><p>CYP450 ağı ve kümülatif farmakodinamik güvenlik kontrolü için en az <b>2 ilaç</b> seçin.</p></div>';
    } else if (!bulgular.length) {
      etkHtml = '<div class="cyp-etk-kart temiz"><div class="cyp-etk-bas"><span>Seçili ilaçlar arasında belirgin CYP450 metabolik etkileşimi saptanmadı</span><span class="cyp-etk-rozet">CYP Temiz</span></div>' +
        '<p>Karaciğer CYP450 substrat/inhibitör/indükleyici matrisinde doğrudan çakışma görülmedi; aşağıdaki kümülatif farmakodinamik yük tablosunu da inceleyin.</p></div>';
    } else {
      etkHtml = bulgular.map(function (b) {
        return '<div class="cyp-etk-kart ' + b.siddet + '"><div class="cyp-etk-bas"><span>' + esc(b.baslik) + '</span><span class="cyp-etk-rozet">' + esc(b.rozet) + '</span></div><p>' + esc(b.metin) + '</p></div>';
      }).join('');
    }

    var fdHtml = '';
    if (cypSecilen.length >= 2) {
      fdHtml = '<div class="pr-fd-bolum"><h3>Kümülatif Farmakodinamik Güvenlik Özeti (QTc · Serotonin · Sedasyon · Antikolinerjik · Metabolik)</h3>' +
        '<div class="pr-fd-izgara">' + fdBulgular.map(function (f) {
          return '<div class="pr-fd-kart ' + f.duzey + '"><div class="pr-fd-ust"><b>' + esc(f.baslik) + '</b><span class="pr-fd-rozet">' + esc(f.etiket) + '</span></div>' +
            '<p>' + esc(f.aciklama) + '</p>' +
            (f.katki ? '<small class="pr-fd-katki">Katkı: ' + esc(f.katki) + '</small>' : '') + '</div>';
        }).join('') + '</div>' +
        '<div class="pr-kopya-bar" style="margin-top:10px"><button type="button" class="pr-eylem-btn ana" id="prPoliRaporKopya">📋 Polifarmasi Etkileşim &amp; Güvenlik Notunu Kopyala</button><span class="kucuk" id="prPoliRaporDurum"></span></div></div>';
    }

    slot.innerHTML = '<figure class="pr-ek-levha"><img src="assets/img/cyp-levha.jpg?v=37" width="1200" height="675" alt="Sitokrom P450 hepatik biyotransformasyon ve enzim etkileşim levhası" loading="eager" decoding="async">' +
      '<figcaption>Karaciğer CYP450 enzim ailesi ve kümülatif farmakodinamik güvenlik: 71 ilacın polifarmasi etkileşim haritası</figcaption></figure>' +
      '<section class="kart bolum cyp-kontrol-kart">' +
      '<h2>Çoklu İlaç Polifarmasi (CYP450 + Farmakodinamik Yük) Kontrolörü</h2>' +
      '<div class="alt-baslik">Polifarmasi durumunda 2–6 ilacı yan yana seçin; CYP450 etkileşim ağı ile kümülatif QTc, serotonerjik, sedatif, antikolinerjik ve metabolik yük anında hesaplanır.</div>' +
      '<div class="cyp-secici-satir"><select id="cypIlacSec" aria-label="Etkileşim kontrolüne ilaç ekle">' + secenekler + '</select>' +
      '<button type="button" class="cip" id="cypTemizle">Temizle</button></div>' +
      '<div class="cyp-presetler"><span class="cyp-preset-lbl">Hazır örnekler:</span>' +
      CYP_PRESET.map(function (p, idx) { return '<button type="button" class="cip" data-cyp-preset="' + idx + '">' + esc(p[0]) + '</button>'; }).join('') + '</div>' +
      '<div class="cyp-secilenler">' + (cipler || '<span class="kucuk">Henüz ilaç seçilmedi.</span>') + '</div>' +
      agSvg +
      '<div class="cyp-sonuc-liste">' + etkHtml + '</div>' +
      fdHtml + '</section>';

    var sel = document.getElementById('cypIlacSec');
    if (sel) sel.onchange = function () { if (sel.value && cypSecilen.length < 6 && cypSecilen.indexOf(sel.value) < 0) { cypSecilen.push(sel.value); cypKontrolCiz(); } };
    var tem = document.getElementById('cypTemizle');
    if (tem) tem.onclick = function () { cypSecilen = []; cypKontrolCiz(); };
    slot.onclick = function (e) {
      if (e.target && e.target.id === 'prPoliRaporKopya') {
        var adlar = cypSecilen.map(function (id) { var x = ilacBul(id); return x ? x.ad : id; }).join(' + ');
        var cypSat = bulgular.length ? bulgular.map(function (b) { return '• [CYP] ' + b.baslik + ' (' + b.rozet + '): ' + b.metin; }).join('\n') : '• [CYP] Belirgin CYP450 metabolik etkileşimi saptanmadı.';
        var fdSat = fdBulgular.map(function (f) { return '• [' + f.baslik + ' — ' + f.etiket + '] ' + f.aciklama + (f.katki ? ' (' + f.katki + ')' : ''); }).join('\n');
        var rapor = 'Polifarmasi Etkileşim & Güvenlik Değerlendirmesi (' + adlar + ')\n' + cypSat + '\n' + fdSat;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(rapor).then(function () {
            var d = document.getElementById('prPoliRaporDurum');
            if (d) { d.textContent = '✓ Polifarmasi değerlendirme notu panoya kopyalandı.'; setTimeout(function () { d.textContent = ''; }, 2600); }
          }).catch(function () {});
        }
        return;
      }
      var sil = e.target.closest && e.target.closest('[data-cyp-sil]');
      if (sil) { cypSecilen = cypSecilen.filter(function (x) { return x !== sil.dataset.cypSil; }); cypKontrolCiz(); return; }
      var pre = e.target.closest && e.target.closest('[data-cyp-preset]');
      if (pre) { cypSecilen = CYP_PRESET[+pre.dataset.cypPreset][1].slice(); cypKontrolCiz(); }
    };
  }

  /* ── 8. İlaç Detay Görsel Özet (0–18 SVG + 5×t½ Bar + CYP) & Yan Etki Radarı ── */
  function yasSayiCikar(txt) {
    var m = String(txt || '').match(/(\d+)\s*(?:–|-|yaş|\+)/i);
    return m ? Math.max(0, Math.min(18, parseInt(m[1], 10))) : null;
  }
  function kararliDurumYazi(t12s) {
    if (!t12s || isNaN(t12s)) return null;
    var ssSaat = t12s * 5;
    if (ssSaat < 48) return '~' + Math.round(ssSaat) + ' saat';
    var gun = ssSaat / 24;
    if (gun < 14) return '~' + gun.toFixed(1).replace('.', ',') + ' gün';
    return '~' + Math.round(gun / 7) + ' hafta';
  }

  function ilacCrsPano(ilac) {
    var s = (ilac && ilac.sinif) || '';
    if (s === 'dehb') return { ad: 'ÇRS Soru Bankası · DEHB Farmakoterapi', url: 'https://hypothermia15.github.io/crs-soru-bankasi/#pano/dehb-8' };
    if (s === 'ap') return { ad: 'ÇRS Soru Bankası · Antipsikotikler', url: 'https://hypothermia15.github.io/crs-soru-bankasi/#pano/psikoz-8' };
    if (s === 'dd') return { ad: 'ÇRS Soru Bankası · Duygudurum Düzenleyiciler', url: 'https://hypothermia15.github.io/crs-soru-bankasi/#pano/bp-11' };
    if (s === 'ad') return { ad: 'ÇRS Soru Bankası · Antidepresanlar', url: 'https://hypothermia15.github.io/crs-soru-bankasi/#pano/dep-8' };
    return { ad: 'ÇRS Soru Bankası · Uyku & K-L Farmakoterapi', url: 'https://hypothermia15.github.io/crs-soru-bankasi/#pano/kl_uyku-8' };
  }

  function ilacGorselOzetEkle(id) {
    var ilac = ilacBul(id);
    if (!ilac) return;
    var bas = document.querySelector('.ilac-bas');
    if (bas && !document.getElementById('prIlacGorselKart')) {
      var onaylar = (ilac.onay || []).map(function (o) {
        return { ad: o[0], yasTxt: o[1] || '', yas: yasSayiCikar(o[1]) };
      }).filter(function (o) { return o.yas !== null; });

      var svgHtml = '';
      if (onaylar.length) {
        var W = 440, x0 = 134, barW = 286, rowH = 24, topY = 24;
        var H = topY + Math.min(6, onaylar.length) * rowH + 12;
        var ticks = [0, 3, 6, 9, 12, 15, 18].map(function (y) {
          var tx = x0 + (y / 18) * barW;
          return '<line x1="' + tx.toFixed(1) + '" y1="18" x2="' + tx.toFixed(1) + '" y2="' + (H - 8) + '" stroke="var(--cizgi)" stroke-dasharray="2,2"/>' +
            '<text x="' + tx.toFixed(1) + '" y="13" text-anchor="middle" font-size="10" font-weight="600" fill="var(--soluk)">' + y + 'y</text>';
        }).join('');
        var rows = onaylar.slice(0, 6).map(function (o, idx) {
          var y = topY + idx * rowH, sx = x0 + (o.yas / 18) * barW, rw = Math.max(12, x0 + barW - sx);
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

      var ssYazi = kararliDurumYazi(ilac.t12s);
      var ssBar = ssYazi ? '<div class="pr-ss-bar"><span>Kararlı durum tahmini (≈ 5 × t½)</span><b>' + esc(ssYazi) + '</b></div>' : '';

      var m = (window.METAB || {})[id] || { sub: {}, inh: {}, ind: {} };
      var cypEtiket = [];
      (window.CYP_SIRA || []).forEach(function (e) {
        var ad = window.CYP_AD ? window.CYP_AD(e) : ('CYP' + e);
        if (m.sub && m.sub[e]) cypEtiket.push('<span class="pr-cyp-mini sub">' + esc(ad) + ' · Substrat ' + (m.sub[e] === 2 ? '●●' : '●') + '</span>');
        if (m.inh && m.inh[e]) cypEtiket.push('<span class="pr-cyp-mini inh">' + esc(ad) + ' · İnhibitör ' + '●'.repeat(m.inh[e]) + '</span>');
        if (m.ind && m.ind[e]) cypEtiket.push('<span class="pr-cyp-mini ind">' + esc(ad) + ' · İndükleyici ' + '●'.repeat(m.ind[e]) + '</span>');
      });

      var kOn = karsListe.indexOf(id) >= 0;
      var crsBr = ilacCrsPano(ilac);
      var kart = document.createElement('section');
      kart.id = 'prIlacGorselKart';
      kart.className = 'kart bolum pr-ilac-gorsel-kart';
      kart.innerHTML =
        '<div class="pr-gorsel-blok"><h3>Pediatrik Onay Ekseni (0–18 Yaş)</h3>' + svgHtml + ssBar + '</div>' +
        '<div class="pr-gorsel-blok"><h3>CYP450 Metabolik Profil &amp; Hızlı Eylemler</h3>' +
          '<div class="pr-cyp-mini-grid">' + (cypEtiket.length ? cypEtiket.join('') : '<span class="pr-cyp-mini">Belirgin CYP450 yükü yok</span>') + '</div>' +
          '<div class="pr-ilac-eylemler">' +
            '<button type="button" class="pr-eylem-btn ana" id="prCypEkleBtn">CYP Ağına Ekle →</button>' +
            '<a class="pr-eylem-btn" href="#/degisim/' + esc(id) + '">⇄ Geçiş Planla</a>' +
            '<button type="button" class="pr-eylem-btn' + (kOn ? ' aktif' : '') + '" id="prKarsDetayBtn" data-id="' + esc(id) + '">' + (kOn ? '⚖ Karşılaştırmada ✓' : '⚖ Karşılaştır') + '</button>' +
            '<button type="button" class="pr-eylem-btn" id="prHastaBilgiBtn">📄 Hasta Bilgi Kartı</button>' +
            '<button type="button" class="pr-eylem-btn" id="prKisaOzetBtn">📋 Kısa Özet Kopyala</button>' +
          '</div>' +
          '<div class="pr-ilac-eylemler" style="margin-top:8px">' +
            '<a class="pr-eylem-btn" href="https://hypothermia15.github.io/ameliyat-sabahi/#sema" target="_blank" rel="noopener">🩺 Perioperatif Yönetim ↗</a>' +
            '<a class="pr-eylem-btn" href="' + esc(crsBr.url) + '" target="_blank" rel="noopener">🧠 ' + esc(crsBr.ad) + ' ↗</a>' +
          '</div><span class="kucuk" id="prOzetKopyaDurum" style="display:block;margin-top:4px"></span></div>';

      bas.parentNode.insertBefore(kart, bas.nextSibling);
      var cypBtn = document.getElementById('prCypEkleBtn');
      if (cypBtn) cypBtn.onclick = function () {
        if (cypSecilen.indexOf(id) < 0) { if (cypSecilen.length >= 6) cypSecilen.pop(); cypSecilen.unshift(id); }
        location.hash = '#/cyp';
      };
      var kdBtn = document.getElementById('prKarsDetayBtn');
      if (kdBtn) kdBtn.onclick = function () { karsDegistir(id); };
      var hbBtn = document.getElementById('prHastaBilgiBtn');
      if (hbBtn) hbBtn.onclick = function () { hastaBilgiModalAc(ilac); };
      var ozBtn = document.getElementById('prKisaOzetBtn');
      if (ozBtn) ozBtn.onclick = function () {
        var onayMetin = onaylar.length ? onaylar.map(function (o) { return o.ad + ' (' + o.yasTxt + ')'; }).join('; ') : '0–18 yaş FDA onayı yok';
        var cypDuz = (window.CYP_SIRA || []).map(function (e) {
          var ad = window.CYP_AD ? window.CYP_AD(e) : ('CYP' + e);
          var par = [];
          if (m.sub && m.sub[e]) par.push('Substrat');
          if (m.inh && m.inh[e]) par.push('İnhibitör');
          if (m.ind && m.ind[e]) par.push('İndükleyici');
          return par.length ? (ad + ': ' + par.join('/')) : '';
        }).filter(Boolean).join(', ') || 'Belirgin CYP450 yükü yok';
        var metin = ilac.ad + ' (' + (ilac.altSinif || '') + ')\n' +
          '• Kararlı durum (5×t½): ' + (ssYazi || 'belirtilmemiş') + '\n' +
          '• Pediatrik onaylar: ' + onayMetin + '\n' +
          '• CYP450: ' + cypDuz;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(metin).then(function () {
            var dEl = document.getElementById('prOzetKopyaDurum');
            if (dEl) { dEl.textContent = '✓ Klinik özet panoya kopyalandı.'; setTimeout(function () { dEl.textContent = ''; }, 2600); }
          }).catch(function () {});
        }
      };
    }

    // #guvenlik içine Görsel Yan Etki Radarı ekle
    var guv = document.getElementById('guvenlik');
    var prof = guv && guv.querySelector('.profil');
    if (guv && prof && ilac.profil && Object.keys(ilac.profil).length >= 3 && !document.getElementById('prProfilRadar')) {
      var sinifRenk = (window.SINIFLAR && window.SINIFLAR[ilac.sinif]) ? window.SINIFLAR[ilac.sinif].renk : 'var(--vurgu)';
      var sarmal = document.createElement('div');
      sarmal.className = 'pr-profil-izgara';
      var radarKutu = document.createElement('div');
      radarKutu.id = 'prProfilRadar';
      radarKutu.className = 'pr-radar-kutu';
      radarKutu.innerHTML = '<div class="pr-radar-baslik">Yan Etki Parmak İzi (0–3)</div>' +
        radarSvgUret([ilac], [sinifRenk], { w: 390, h: 270 }) +
        '<div class="pr-radar-alt">0: ihmal edilebilir · 1: hafif · 2: orta · 3: belirgin</div>';
      prof.parentNode.insertBefore(sarmal, prof);
      sarmal.appendChild(radarKutu);
      sarmal.appendChild(prof);
    }
  }

  /* ── 9. İlaç Değişimi (#/degisim) Levha + Hazır Çiftler + Kopyala ── */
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
      fig.id = 'prDegisimLevha'; fig.className = 'pr-ek-levha';
      fig.innerHTML = '<img src="assets/img/degisim-levha.jpg?v=37" width="1200" height="675" alt="İlaç değişimi çapraz titrasyon eğrisi ve izlem levhası" loading="eager" decoding="async">' +
        '<figcaption>788 ilaç çifti için çapraz titrasyon, doğrudan geçiş ve arınma zaman çizelgeleri · Her vizitte tek değişiklik</figcaption>';
      secici.parentNode.insertBefore(fig, secici);
      var bar = document.createElement('div'); bar.className = 'pr-hizli-ciftler';
      bar.innerHTML = '<span class="cyp-preset-lbl">Sık poliklinik geçişleri:</span>' +
        DEGISIM_PRESET.map(function (p, i) { return '<button type="button" class="cip" data-deg-pre="' + i + '">' + esc(p[0]) + '</button>'; }).join('');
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
      var adimlar = Array.prototype.map.call(sonuc.querySelectorAll('.adimlar li'), function (li, i) { return (i + 1) + '. ' + li.textContent.trim(); });
      var baslik = (sonuc.querySelector('.strateji-bas h2') || {}).textContent || 'İlaç Değişimi';
      var alt = (sonuc.querySelector('.alt-baslik') || {}).textContent || '';
      var kbar = document.createElement('div'); kbar.className = 'pr-kopya-bar';
      kbar.innerHTML = '<button type="button" class="pr-eylem-btn ana" id="prDegisimKopya">📋 Geçiş Takvimini Kopyala</button>' +
        '<button type="button" class="pr-eylem-btn" id="prDegisimYazdir">🖨 Yazdır / PDF</button><span class="kucuk" id="prDegisimNot"></span>';
      sonuc.firstElementChild.appendChild(kbar);
      document.getElementById('prDegisimKopya').onclick = function () {
        var metin = baslik + ' — ' + alt + '\n\n' + adimlar.join('\n') + '\n\nNot: Eğitim ve planlama taslağıdır; hekim takibiyle bireyselleştirilir.';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(metin).then(function () { document.getElementById('prDegisimNot').textContent = 'Panoya kopyalandı.'; }).catch(function () {});
        }
      };
      document.getElementById('prDegisimYazdir').onclick = function () { window.print(); };
    }
  }

  /* ── 10. Uzun Etkili Depo (#/depo): Editoryal Levha + 8 Depo 12 Haftalık Ritim SVG ── */
  function depoZenginlestir() {
    var icerik = document.getElementById('icerik');
    var ilkKart = icerik && icerik.firstElementChild;
    if (!ilkKart || document.getElementById('prDepoLevha')) return;

    var fig = document.createElement('figure');
    fig.id = 'prDepoLevha'; fig.className = 'pr-ek-levha';
    fig.innerHTML = '<img src="assets/img/depo-levha.jpg?v=37" width="1200" height="675" alt="Uzun etkili enjektabl depo mikroküre salımı ve kararlı durum farmakokinetik eğrisi levhası" loading="eager" decoding="async">' +
      '<figcaption>8 uzun etkili enjektabl antipsikotik · Mikroküre salımı, oral örtüşme pencereleri ve kararlı durum ritmi</figcaption>';
    icerik.insertBefore(fig, ilkKart);

    // 12 haftalık (0–84 gün) 8-depo karşılaştırmalı ritim matrisi SVG
    var D = window.DEPOLAR || [];
    var W = 680, x0 = 205, barW = 452, rowH = 30, topY = 28;
    var H = topY + D.length * rowH + 18;
    var haftalar = [0, 14, 28, 42, 56, 70, 84];
    var grid = haftalar.map(function (gun) {
      var gx = x0 + (gun / 84) * barW;
      return '<line x1="' + gx.toFixed(1) + '" y1="20" x2="' + gx.toFixed(1) + '" y2="' + (H - 12) + '" stroke="var(--cizgi)" stroke-dasharray="2 3"/>' +
        '<text x="' + gx.toFixed(1) + '" y="14" text-anchor="middle" font-size="10" font-weight="700" fill="var(--soluk)">' + (gun === 0 ? '0. gün' : (gun / 7) + '. hf') + '</text>';
    }).join('');

    var satirlar = D.map(function (d, idx) {
      var y = topY + idx * rowH;
      var kisa = d.ad.length > 26 ? d.ad.slice(0, 25) + '…' : d.ad;
      var oralW = d.oralGun ? Math.min(barW, (d.oralGun / 84) * barW) : 0;
      var enjler = (d.enj || []).filter(function (e) { return e[0] <= 84; }).map(function (e) {
        var ex = x0 + (e[0] / 84) * barW;
        return '<circle cx="' + ex.toFixed(1) + '" cy="' + (y + 13) + '" r="5.5" fill="var(--s-ap)" stroke="var(--yuzey)" stroke-width="1.6" data-ipucu="' + esc('<b>' + d.ad + ' · ' + e[0] + '. gün</b>' + (e[1] || d.surdurum)) + '"/>';
      }).join('');
      return '<g class="pr-depo-satir" data-depo-git="' + esc(d.id) + '">' +
        '<text x="' + (x0 - 10) + '" y="' + (y + 17) + '" text-anchor="end" font-size="11.5" font-weight="650" fill="var(--murekkep)">' + esc(kisa) + '</text>' +
        '<line x1="' + x0 + '" y1="' + (y + 13) + '" x2="' + (x0 + barW) + '" y2="' + (y + 13) + '" stroke="var(--cizgi)" stroke-width="2" stroke-linecap="round"/>' +
        (oralW ? '<rect x="' + x0 + '" y="' + (y + 6) + '" width="' + oralW.toFixed(1) + '" height="14" rx="7" fill="var(--uyari)" fill-opacity="0.34" stroke="var(--uyari)" stroke-width="1"/>' : '') +
        enjler + '</g>';
    }).join('');

    var ritimKart = document.createElement('section');
    ritimKart.id = 'prDepoRitim';
    ritimKart.className = 'kart bolum pr-depo-ritim-kart';
    ritimKart.innerHTML = '<h2>12 Haftalık Karşılaştırmalı Enjeksiyon &amp; Oral Örtüşme Haritası</h2>' +
      '<div class="alt-baslik">Sekiz depo formun ilk 12 haftadaki (0–84 gün) enjeksiyon sıklığı ve oral ek tedavi pencereleri yan yana. Bir satıra tıklayarak ayrıntısına inebilirsiniz.</div>' +
      '<div class="pr-svg-sar"><svg class="pr-depo-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="8 depo antipsikotik için 12 haftalık enjeksiyon ve oral örtüşme haritası">' + grid + satirlar + '</svg></div>' +
      '<div class="pr-cyp-ag-lejant"><span><i style="background:var(--s-ap)"></i>IM Enjeksiyon günü</span><span><i style="background:var(--uyari);opacity:.55"></i>Oral ek tedavi (örtüşme) süresi</span></div>';
    ilkKart.parentNode.insertBefore(ritimKart, ilkKart.nextSibling);
    ritimKart.onclick = function (e) {
      var g = e.target.closest && e.target.closest('[data-depo-git]');
      if (!g) return;
      var hedef = document.getElementById('depo-' + g.dataset.depoGit);
      if (hedef) hedef.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }

  /* ── 11. Onay Yaşları (#/onay): Editoryal Levha + Etkileşimli 0–18 Yoğunluk Histogramı SVG ── */
  function yasAralikBasit(t) {
    t = String(t || '');
    if (/tüm yaşlar|yenidoğandan/i.test(t)) return [0, 18];
    var m = t.match(/(\d+)\s*[–-]\s*(\d+)\s*yaş/);
    if (m) return [+m[1], Math.min(18, +m[2])];
    m = t.match(/[≥>]\s*(\d+)\s*(yaş|ay)/);
    if (m) return [m[2] === 'ay' ? +m[1] / 12 : +m[1], 18];
    m = t.match(/(\d+)\s*yaş(ından büyük| ve üstü)/);
    if (m) return [+m[1], 18];
    if (/^ergen/i.test(t)) return [12, 18];
    return null;
  }

  function onayZenginlestir() {
    var icerik = document.getElementById('icerik');
    var ilkKart = icerik && icerik.firstElementChild;
    if (!ilkKart || document.getElementById('prOnayLevha')) return;

    var fig = document.createElement('figure');
    fig.id = 'prOnayLevha'; fig.className = 'pr-ek-levha';
    fig.innerHTML = '<img src="assets/img/onay-levha.jpg?v=37" width="1200" height="675" alt="0–18 yaş gelişimsel psikofarmakoloji onay katmanları levhası" loading="eager" decoding="async">' +
      '<figcaption>0–18 yaş pediatrik ruhsat ve onay katmanları · FDA / Avrupa ve Türkiye KÜB karşılaştırmalı görünümü</figcaption>';
    icerik.insertBefore(fig, ilkKart);

    var yasSec = ilkKart.querySelector('.onay-yas-sec');
    if (!yasSec) return;

    // 0..18 her yaş için onaylı/endikasyonlu ilaç sayısı
    var sayilar = [];
    var maxS = 1;
    for (var y = 0; y <= 18; y++) {
      var n = 0;
      (window.ILACLAR || []).forEach(function (il) {
        var tr = (window.TR_KUB || {})[il.id];
        var araliklar = (il.onay || []).map(function (o) { return yasAralikBasit(o[1]); })
          .concat(((tr && tr.pediatrik) || []).map(function (x) { var b = String(x).indexOf(' · '); return b >= 0 ? yasAralikBasit(x.slice(b + 3)) : null; }))
          .filter(Boolean);
        if (araliklar.some(function (a) { return a[0] <= y && y <= a[1]; })) n++;
      });
      sayilar.push(n);
      if (n > maxS) maxS = n;
    }

    var hist = document.createElement('div');
    hist.id = 'prOnayHistogram';
    hist.className = 'pr-onay-hist';

    function histCiz() {
      var kay = document.getElementById('onayYas');
      var secYas = kay ? +kay.value : -1;
      var W = 620, H = 132, padL = 24, padR = 14, topY = 22, botY = 104;
      var plotW = W - padL - padR, barStep = plotW / 19, bw = barStep * 0.68;
      var bars = sayilar.map(function (n, y) {
        var bh = Math.max(4, (n / maxS) * (botY - topY));
        var bx = padL + y * barStep + (barStep - bw) / 2;
        var by = botY - bh;
        var aktif = secYas === y;
        return '<g class="pr-hist-bar' + (aktif ? ' aktif' : '') + '" data-hyas="' + y + '">' +
          '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="4" fill="' + (aktif ? 'var(--kritik)' : 'var(--vurgu)') + '" fill-opacity="' + (aktif ? '0.95' : '0.72') + '"/>' +
          '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (by - 4).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="' + (aktif ? 'var(--kritik)' : 'var(--soluk)') + '">' + n + '</text>' +
          '<text x="' + (bx + bw / 2).toFixed(1) + '" y="' + (botY + 15) + '" text-anchor="middle" font-size="10" font-weight="' + (aktif ? '800' : '600') + '" fill="' + (aktif ? 'var(--kritik)' : 'var(--murekkep-2)') + '">' + y + 'y</text></g>';
      }).join('');
      hist.innerHTML = '<div class="pr-hist-bas"><b>Yaşa göre pediatrik onay / endikasyon yoğunluğu (0–18 yaş)</b><span>Bir yaş çubuğuna tıklayarak süzün</span></div>' +
        '<svg class="pr-hist-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="0 ile 18 yaş arasında her yaşta pediatrik onayı olan ilaç sayısı grafiği">' +
        '<line x1="' + padL + '" y1="' + botY + '" x2="' + (W - padR) + '" y2="' + botY + '" stroke="var(--cizgi)" stroke-width="1.2"/>' + bars + '</svg>';
    }

    yasSec.parentNode.insertBefore(hist, yasSec);
    histCiz();
    hist.onclick = function (e) {
      var g = e.target.closest && e.target.closest('[data-hyas]');
      var kay = document.getElementById('onayYas');
      if (!g || !kay) return;
      var y = +g.dataset.hyas;
      kay.value = (+kay.value === y) ? -1 : y;
      kay.dispatchEvent(new Event('input'));
      histCiz();
    };
    var kay = document.getElementById('onayYas');
    if (kay) kay.addEventListener('input', histCiz);
    var sil = document.getElementById('onayYasSil');
    if (sil) sil.addEventListener('click', function () { setTimeout(histCiz, 0); });
  }

  /* ── 12. Tetkik ve İzlem (#/izlem): Editoryal Levha + Vizit Kontrol Listesi + QTc Spektrumu ── */
  var izlemVizitIdx = 0, izlemSecili = {};
  var VIZIT_AD = ['Başlangıç', '1. Ay', '3. Ay', '6. Ay', 'Yıllık'];

  function izlemGorselEkle() {
    var icerik = document.getElementById('icerik');
    var ilkKart = icerik && icerik.firstElementChild;
    if (ilkKart && !document.getElementById('prIzlemLevha')) {
      var fig = document.createElement('figure');
      fig.id = 'prIzlemLevha'; fig.className = 'pr-ek-levha';
      fig.innerHTML = '<img src="assets/img/izlem-levha.jpg?v=37" width="1200" height="675" alt="Pediatrik büyüme persentilleri, EKG QTc dalgası ve terapötik düzey izlem levhası" loading="eager" decoding="async">' +
        '<figcaption>Büyüme persentilleri, kardiyometabolik güvenlik, QTc eşikleri ve terapötik ilaç düzeyi izlemi</figcaption>';
      icerik.insertBefore(fig, ilkKart);
    }

    var qtSec = document.getElementById('qt');
    if (qtSec && !document.getElementById('prQtSpektrum')) {
      var sp = document.createElement('div');
      sp.id = 'prQtSpektrum';
      sp.className = 'pr-qt-spektrum';
      sp.innerHTML = '<svg class="pr-qt-svg" viewBox="0 0 460 66" role="img" aria-label="QTc risk eşikleri: 450 milisaniye altı normal, 450-500 sınırda, 500 üstü yüksek risk">' +
        '<rect x="6" y="12" width="166" height="20" rx="10" fill="var(--iyi)" fill-opacity="0.78"/>' +
        '<rect x="176" y="12" width="134" height="20" rx="4" fill="var(--uyari)" fill-opacity="0.85"/>' +
        '<rect x="314" y="12" width="140" height="20" rx="10" fill="var(--kritik)" fill-opacity="0.86"/>' +
        '<text x="89" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">Normal (&lt;450)</text>' +
        '<text x="243" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">Sınır (450–500)</text>' +
        '<text x="384" y="26" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">&gt;500 ms / +60</text>' +
        '<text x="174" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="var(--soluk)">450 ms</text>' +
        '<text x="312" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="var(--kritik)">500 ms</text>' +
        '</svg>' +
        '<div class="pr-qt-filtre" id="prQtFiltre">' +
        '<button type="button" class="cip aktif" data-qtf="hepsi">Tüm QT grupları</button>' +
        '<button type="button" class="cip" data-qtf="3">Yüksek (3/3)</button>' +
        '<button type="button" class="cip" data-qtf="2">Orta (2/3)</button>' +
        '<button type="button" class="cip" data-qtf="1">Düşük (1/3)</button></div>';
      var ilkH3 = qtSec.querySelector('.qt-grup');
      if (ilkH3) qtSec.insertBefore(sp, ilkH3);

      var fbar = document.getElementById('prQtFiltre');
      if (fbar) fbar.onclick = function (e) {
        var b = e.target.closest && e.target.closest('[data-qtf]');
        if (!b) return;
        var val = b.dataset.qtf;
        Array.prototype.forEach.call(fbar.children, function (c) { c.classList.toggle('aktif', c === b); });
        Array.prototype.forEach.call(qtSec.querySelectorAll('.qt-grup'), function (h3) {
          var liste = h3.nextElementSibling;
          var goster = val === 'hepsi' || h3.classList.contains('qt-' + val);
          h3.hidden = !goster;
          if (liste && liste.classList.contains('qt-liste')) liste.hidden = !goster;
        });
      };
    }
  }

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
      VIZIT_AD.map(function (ad, idx) { return '<button type="button" class="cip ' + (idx === izlemVizitIdx ? 'aktif' : '') + '" data-vidx="' + idx + '">' + esc(ad) + '</button>'; }).join('') + '</div>' +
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
      if (e.target.id === 'prIzlemSifirla') { gereken.forEach(function (_, idx) { delete izlemSecili[keyBase + idx]; }); izlemKontrolCiz(); return; }
      if (e.target.id === 'prIzlemKopya') {
        var sat = gereken.map(function (s, idx) {
          var not = typeof s[1][izlemVizitIdx] === 'string' ? ' (' + s[1][izlemVizitIdx] + ')' : '';
          return (izlemSecili[keyBase + idx] ? '[✓] ' : '[ ] ') + s[0] + not;
        });
        var metin = ((window.IZLEM[k] || {}).ad || k) + ' — ' + VIZIT_AD[izlemVizitIdx] + ' İzlem Kontrolü (' + (kitle === 'eri' ? 'Erişkin' : 'Çocuk-Ergen') + '):\n' + sat.join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(metin).then(function () { document.getElementById('prIzlemDurum').textContent = 'İzlem notu panoya kopyalandı.'; }).catch(function () {});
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

  /* ── 13. Farmakodinamik Yük Motoru & Hasta/Aile Bilgi Kartı + Mobil Yardımcılar ── */
  function farmakodinamikYukHesapla(idler) {
    var ilaclar = idler.map(ilacBul).filter(Boolean);
    function eksenOzet(key, baslik, yuksekEsik, ortaEsik, yuksekMesaj, ortaMesaj, dusukMesaj) {
      var katkilar = [];
      var toplam = 0, maks = 0, ortaUstu = 0;
      ilaclar.forEach(function (i) {
        var v = (i.profil && i.profil[key]) || 0;
        if (v > 0) {
          toplam += v;
          if (v > maks) maks = v;
          if (v >= 2) ortaUstu++;
          katkilar.push(i.ad + ' (' + v + '/3)');
        }
      });
      var duzey = 'temiz', etiket = 'Düşük', aciklama = dusukMesaj;
      if (maks >= 3 || ortaUstu >= 2 || toplam >= yuksekEsik) {
        duzey = 'yuksek'; etiket = 'Yüksek Dikkat'; aciklama = yuksekMesaj;
      } else if (toplam >= ortaEsik) {
        duzey = 'orta'; etiket = 'Orta Yük'; aciklama = ortaMesaj;
      }
      return { baslik: baslik, duzey: duzey, etiket: etiket, aciklama: aciklama, katki: katkilar.join(', ') };
    }

    var seroIlaclar = ilaclar.filter(function (i) {
      var oz = i.oz || [];
      return oz.indexOf('sero') >= 0 || i.grup === 'ssri' || i.grup === 'snri' || i.id === 'klomipramin' || i.id === 'lityum' || i.id === 'trazodon' || i.id === 'mirtazapin' || i.id === 'buspiron' || i.id === 'vortioksetin';
    });
    var seroKart = {
      baslik: 'Serotonerjik Çakışma',
      duzey: seroIlaclar.length >= 2 ? (seroIlaclar.length >= 3 ? 'yuksek' : 'orta') : 'temiz',
      etiket: seroIlaclar.length >= 2 ? (seroIlaclar.length + ' ajan') : 'Tek / Yok',
      aciklama: seroIlaclar.length >= 2
        ? 'Birden fazla serotonerjik etkili ilaç bir arada: özellikle başlangıç ve doz artışlarında tremor, hiperrefleksi, terleme, ajitasyon ve miyoklonus açısından serotonin sendromunu izleyin.'
        : 'Serotonerjik aditif çakışma saptanmadı.',
      katki: seroIlaclar.map(function (i) { return i.ad; }).join(', ')
    };

    return [
      eksenOzet('qt', 'QTc Uzaması Yükü', 4, 2,
        'Aditif QTc uzaması riski! Başlangıç/doz artışında EKG (QTc), elektrolit (K⁺, Mg²⁺) ve ailede ani kardiyak ölüm/senkop öyküsünü kontrol edin.',
        'Ilımlı QTc katkısı mevcut; kardiyak risk faktörü veya elektrolit kaybı varsa bazal EKG düşünün.',
        'Seçili kombinasyonda belirgin QTc uzaması yükü görünmüyor.'),
      seroKart,
      eksenOzet('sed', 'Kümülatif Sedasyon', 4, 2,
        'Belirgin aditif sedasyon yükü: gündüz uykululuğu, okul/dikkat performansı düşüşü ve baş dönmesi açısından akşam dozlaması veya sadeleştirme değerlendirin.',
        'Orta düzeyde sedatif katkı; ilk haftalarda dikkat gerektiren işlerde uyanıklığı izleyin.',
        'Belirgin kümülatif sedasyon yükü yok.'),
      eksenOzet('ach', 'Antikolinerjik Yük', 3, 2,
        'Yüksek antikolinerjik yük: kabızlık, ağız kuruluğu, bulanık görme, taşikardi, idrar retansiyonu ve bilişsel yavaşlama açısından izleyin.',
        'Hafif-orta antikolinerjik katkı; ağız kuruluğu ve kabızlık sorgulanmalıdır.',
        'Anlamlı antikolinerjik yük saptanmadı.'),
      eksenOzet('kilo', 'Metabolik / Kilo Yükü', 4, 2,
        'Yüksek kümülatif kilo/metabolik risk: başlangıç, 1. ay ve 3. ayda BKİ persentili, bel çevresi, açlık glukoz/HbA1c ve lipid izlemi planlayın.',
        'Orta düzeyde kilo/iştah artışı eğilimi; düzenli tartı ve beslenme/hareket danışmanlığı önerilir.',
        'Düşük kilo artışı profili.'),
      eksenOzet('eps', 'EPS / Akatizi Yükü', 4, 2,
        'Aditif D2 blokajı / akatizi riski: içsel huzursuzluk (ajitasyonla karıştırılmamalı!), distoni ve parkinsonizm açısından yakın izleyin.',
        'Düşük-orta EPS/akatizi riski; doz artışlarında yerinde duramama yakınmasını sorgulayın.',
        'Belirgin EPS/akatizi yükü beklenmez.')
    ];
  }

  function hastaBilgiMetniUret(ilac) {
    var pedMi = kok.getAttribute('data-kitle') !== 'eri';
    var p = ilac.profil || {};
    var sinifAmac = {
      ad: pedMi ? 'duygudurum, kaygı (anksiyete) veya takıntı-zorlantı (OKB) belirtilerini düzenlemek' : 'depresyon, kaygı bozuklukları veya takıntı-zorlantı belirtilerini düzenlemek',
      dehb: 'dikkat süresini, odaklanmayı ve dürtü kontrolünü desteklemek',
      ap: 'duygusal/davranışsal taşmaları dengelemek, tikleri azaltmak veya düşünce-algı düzenini korumak',
      dd: 'duygudurum dalgalanmalarını dengelemek ve atakları önlemek',
      anks: 'akut kaygı, gerginlik veya uykuya geçiş güçlüğünü yatıştırmak',
      diger: 'hedef psikiyatrik belirtileri ve eşlik eden uyku/otonomik yakınmaları düzenlemek'
    }[ilac.sinif] || 'hedef belirtileri düzenlemek';

    var zamanIpucu = (p.sed >= 2 && (p.akt || 0) <= 1)
      ? 'Uyku hali yapabildiği için hekiminiz aksini belirtmedikçe genellikle akşam saatlerinde tercih edilir.'
      : ((p.akt >= 2) ? 'Canlandırıcı/uyku kaçırıcı olabildiği için genellikle sabah saatlerinde alınması önerilir.' : 'Hekiminizin önerdiği sabit saat(ler)de, her gün düzenli olarak kullanılmalıdır.');

    var sikYan = [];
    if (p.gis >= 2) sikYan.push('hafif mide bulantısı veya karın rahatsızlığı (tok karnına almak çoğunlukla azaltır)');
    if (p.sed >= 2) sikYan.push('ilk günlerde uyku hali veya hafif sersemlik');
    if (p.akt >= 2) sikYan.push('ilk günlerde hafif huzursuzluk veya uykuya dalmada gecikme');
    if (p.istah >= 2) sikYan.push('öğünlerde iştah azalması (kahvaltıyı ilaçtan önce güçlü yapmak yardımcı olur)');
    if (p.kilo >= 2) sikYan.push('iştah artışı eğilimi (düzenli öğün ve hareketle dengelenmesi önerilir)');
    if (p.ach >= 2) sikYan.push('ağız kuruluğu veya kabızlık');
    if (!sikYan.length) sikYan.push('genellikle hafif ve ilk 1–2 haftada azalan baş ağrısı veya mide hassasiyeti');

    var acilUyari = [
      'Yaygın deri döküntüsü, yüz/dudak şişmesi veya nefes darlığı',
      'Yüksek ateş, belirgin kas sertliği, titreme veya bilinç bulanıklığı',
      'Bayılma hissi, şiddetli çarpıntı veya açıklanamayan göğüs rahatsızlığı'
    ];
    if (ilac.sinif === 'ad') {
      acilUyari.unshift('Özellikle ilk haftalarda veya doz değişimlerinde ani huzursuzluk artışı, alışılmadık taşkınlık ya da kendine zarar verme düşünceleri');
    } else if (ilac.sinif === 'ap') {
      acilUyari.unshift('Boyun/çene/göz kaslarında ani istemsiz kasılma (akut distoni) veya yerinde duramama hissi');
    } else if (ilac.sinif === 'dehb') {
      acilUyari.unshift('Göğüs ağrısı, egzersizle bayılma, aşırı içe kapanma veya belirgin tik/uykusuzluk artışı');
    }

    var kesmeNotu = (ilac.kesme && ilac.kesme.risk >= 2)
      ? 'Bu ilaç aniden kesildiğinde baş dönmesi, huzursuzluk veya kesilme belirtileri yapabilir; kendinizi/çocuğunuzu iyi hissetseniz bile hekime danışmadan asla birden bırakmayın.'
      : 'Tedavi süresi tamamlanmadan ilacı kendi başınıza kesmeyin veya dozunu değiştirmeyin.';

    return {
      baslik: ilac.ad + ' (' + (ilac.altSinif || '') + ') — ' + (pedMi ? 'Aile ve Genç Bilgilendirme Özeti' : 'Hasta Bilgilendirme Özeti'),
      amac: 'Bu ilaç, ' + sinifAmac + ' amacıyla hekiminiz tarafından reçete edilmiştir.',
      etki: (ilac.etki ? 'Beklenen etki süresi: ' + ilac.etki + '. ' : '') + zamanIpucu,
      form: ilac.form || 'Hekiminizin reçete ettiği form ve dozda kullanınız.',
      sikYan: sikYan,
      acilUyari: acilUyari,
      altinKural: kesmeNotu + ' Başka bir doktorun verdiği ilaçları, ağrı kesicileri veya bitkisel takviyeleri eklemeden önce hekiminize danışın.'
    };
  }

  function hastaBilgiModalAc(ilac) {
    var modal = document.getElementById('hastaBilgiModal');
    var icerik = document.getElementById('hastaBilgiIcerik');
    var bas = document.getElementById('hastaBilgiBaslik');
    if (!modal || !icerik) return;
    var b = hastaBilgiMetniUret(ilac);
    if (bas) bas.textContent = b.baslik;
    icerik.innerHTML =
      '<div class="pr-hasta-kart" id="prHastaYazdirAlan">' +
        '<div class="pr-hasta-bolum"><h4>1. Ne Amaçla ve Nasıl Kullanılır?</h4><p>' + esc(b.amac) + '</p><p style="margin-top:6px">' + esc(b.etki) + '</p><p class="kucuk" style="margin-top:4px"><b>Mevcut formlar:</b> ' + esc(b.form) + '</p></div>' +
        '<div class="pr-hasta-bolum"><h4>2. İlk Günlerde Görülebilen Geçici Etkiler</h4><ul>' + b.sikYan.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="pr-hasta-bolum uyari"><h4>3. Hekiminize Beklemeden Bildirmeniz Gereken Durumlar</h4><ul>' + b.acilUyari.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
        '<div class="pr-hasta-bolum"><h4>4. Güvenli Kullanım Kuralları</h4><p>' + esc(b.altinKural) + '</p></div>' +
        '<p class="kucuk" style="margin:8px 0 0;color:var(--soluk)">Not: Bu bilgilendirme kartı poliklinik görüşmesini desteklemek içindir; reçetenizin ve güncel kullanma talimatının yerini tutmaz.</p>' +
      '</div>' +
      '<div class="pr-kopya-bar" style="margin-top:12px">' +
        '<button type="button" class="pr-eylem-btn ana" id="prHastaKopyaBtn">📋 Bilgilendirme Metnini Kopyala</button>' +
        '<button type="button" class="pr-eylem-btn" id="prHastaYazdirBtn">🖨️ Yazdır / PDF</button>' +
        '<span class="kucuk" id="prHastaKopyaDurum"></span>' +
      '</div>';
    modal.hidden = false;
    var kap = document.getElementById('hastaBilgiKapat');
    if (kap) kap.onclick = function () { modal.hidden = true; };
    modal.onclick = function (e) { if (e.target === modal) modal.hidden = true; };
    var kBtn = document.getElementById('prHastaKopyaBtn');
    if (kBtn) kBtn.onclick = function () {
      var duz = b.baslik + '\n\n' +
        '1. Amaç ve Kullanım:\n' + b.amac + ' ' + b.etki + '\nFormlar: ' + b.form + '\n\n' +
        '2. İlk Günlerde Olası Geçici Etkiler:\n' + b.sikYan.map(function (x) { return '• ' + x; }).join('\n') + '\n\n' +
        '3. Hekime Hemen Bildirilmesi Gereken Durumlar:\n' + b.acilUyari.map(function (x) { return '• ' + x; }).join('\n') + '\n\n' +
        '4. Güvenli Kullanım:\n' + b.altinKural;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(duz).then(function () {
          var d = document.getElementById('prHastaKopyaDurum');
          if (d) { d.textContent = '✓ Hasta bilgilendirme metni panoya kopyalandı.'; setTimeout(function () { d.textContent = ''; }, 2600); }
        }).catch(function () {});
      }
    };
    var yBtn = document.getElementById('prHastaYazdirBtn');
    if (yBtn) yBtn.onclick = function () {
      document.body.classList.add('pr-hasta-yazdir-modu');
      window.print();
      setTimeout(function () { document.body.classList.remove('pr-hasta-yazdir-modu'); }, 400);
    };
  }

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
    window.addEventListener('scroll', function () { yukBtn.hidden = window.scrollY < 420; }, { passive: true });
  }

  function sayfaEkleriniCalistir(detail) {
    var sayfa = detail && detail.sayfa;
    var id = detail && detail.id;
    karsUstGuncelle();
    if (sayfa === 'ilaclar' && location.hash.indexOf('#/ilac/') !== 0) anaSayfaZenginlestir();
    if (sayfa === 'cyp') cypKontrolCiz();
    if (sayfa === 'degisim') degisimZenginlestir();
    if (sayfa === 'depo') depoZenginlestir();
    if (sayfa === 'onay') onayZenginlestir();
    if (sayfa === 'izlem') {
      izlemGorselEkle();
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

  window.addEventListener('pr:render', function (e) { sayfaEkleriniCalistir(e.detail || {}); });
  var ilkP = location.hash.replace(/^#\/?/, '').split('/');
  sayfaEkleriniCalistir({ sayfa: ilkP[0] || 'giris', id: ilkP[1] || '' });
})();
