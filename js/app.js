/* Psikofarmakoloji Rehberi — uygulama */
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); };
  var icerik = $('#icerik');

  /* Veri dosyalarından biri yüklenemediyse (ağ kesintisi, yarım kalmış güncelleme) sessizce eksik göstermek yerine uyar */
  var eksik = [];
  if (!window.ILACLAR || !window.SINIFLAR || !window.IZLEM) eksik.push('temel veri');
  else Object.keys(window.SINIFLAR).forEach(function (k) {
    if (!window.ILACLAR.some(function (i) { return i.sinif === k; })) eksik.push(window.SINIFLAR[k].ad);
  });
  if (!window.METAB) eksik.push('metabolizma verisi');
  if (!window.DEPOLAR) eksik.push('uzun etkili ilaç verisi');
  if (!window.Grafik || !window.Degisim) eksik.push('grafik ve değişim bileşenleri');
  if (eksik.length) {
    icerik.innerHTML = '<div class="kart bolum" style="max-width:640px;margin:40px auto;text-align:center"><h2 style="justify-content:center">Sayfa eksik yüklendi</h2>' +
      '<p style="margin:10px 0 16px">Şu bölümler yüklenemedi: <b>' + eksik.join(', ') + '</b>. Bağlantı kesintisi ya da güncelleme sırasında açılmış bir sayfa buna yol açabilir.</p>' +
      '<button class="cip aktif" id="yenidenYukle" style="margin:0 auto">Yeniden yükle</button></div>';
    document.getElementById('yenidenYukle').onclick = function () { location.reload(); };
    return;
  }

  var ILAC = {};
  window.ILACLAR.forEach(function (i) { ILAC[i.id] = i; });
  var SINIF_SIRA = ['ad', 'dehb', 'ap', 'dd', 'anks', 'diger'];
  var DEGISIM_DISI = { diger: true }; // bağımlılık ve antikolinerjik ilaçlar için sınıflar arası geçiş planı anlamlı değil
  var G = window.Grafik;

  var durum = { arama: '', sinif: 'hepsi', onayli: false, fav: false, yas: 'ped', izlem: 'antipsikotik' };

  /* Hasta grubu (kitle): 'ped' çocuk-ergen, 'eri' erişkin. Varsayılan görünümü, onay bilgisini, izlem satırlarını ve ilkeleri belirler. */
  var kok = document.documentElement;
  var ilkSecim = !kok.hasAttribute('data-kitle');
  var kitle = kok.getAttribute('data-kitle') === 'eri' ? 'eri' : 'ped';
  durum.yas = kitle;
  function eri() { return kitle === 'eri'; }
  function kt(x) { return window.kitleSec(x, kitle); }

  /* arama için sadeleştirme: Türkçe karakterler olmadan yazılan sorgular da eşleşsin (amisulpirid → Amisülpirid) */
  var SADE = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u' };
  function sade(s) { return String(s || '').toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, function (c) { return SADE[c]; }).replace(/\u0307/g, ''); }
  function trKub(i) { return (window.TR_KUB || {})[i.id] || null; }

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function renk(i) { return window.SINIFLAR[i.sinif].renk; }
  /* Uyarlama: kontrendikasyon satırları başa alınıp etiketlenir; ruhsat etiketiyle karşılaştırma notları sona alınıp işaretlenir. */
  var ETIKET_NOT = /(FDA|ABD) etiket|etiketi,? \(?\d{1,2}\/\d{4}|Türkiye KÜB/;
  function liste(d) {
    var a = window.kitleDizi(d, kitle), kon = [], duz = [], eti = [];
    a.forEach(function (x) {
      var t = String(x);
      if (/^Kontrendikasyon/.test(t)) kon.push(t); else if (ETIKET_NOT.test(t)) eti.push(t); else duz.push(t);
    });
    return '<ul class="notlar">' +
      kon.map(function (x) { var k = x.indexOf(':'); return '<li class="not-kon"><b>' + esc(x.slice(0, k)) + '</b>' + esc(x.slice(k)) + '</li>'; }).join('') +
      duz.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') +
      eti.map(function (x) { return '<li class="not-eti"><span class="not-rozet">Etiket</span>' + esc(x) + '</li>'; }).join('') + '</ul>';
  }

  var SIMGE = {
    ara: '<svg viewBox="0 0 24 24" width="17" height="17"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16.5 16.5 21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    uyari: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 3 2 20h20L12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10v5M12 17.5v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    bilgi: '<svg viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    ok: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    geri: '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    basla: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    artir: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 19h5v-5h5V9h5V4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    surdur: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 12h18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="7" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="17" cy="12" r="2" fill="currentColor"/></svg>',
    azalt: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 5h5v5h5v5h5v5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cocuk: '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="7" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 21v-3a6 6 0 0 1 12 0v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    terazi: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 4v16M6 20h12M5 8h14M5 8l-3 6a3 3 0 0 0 6 0L5 8zM19 8l-3 6a3 3 0 0 0 6 0l-3-6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    kalp: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.500-7 10-7 10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    belge: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6M9 16h6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    tek: '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.500 9 12.500 8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    olc: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 19V5M4 19h16M8 15l4-5 3 3 4-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    saat: '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    el: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 21a8 8 0 0 0 8-8V7M4 13a8 8 0 0 0 8 8M4 13V9M8 12V5M12 12V4M16 12V5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    eriskin: '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="5" r="2.8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 22v-8.5A3.5 3.5 0 0 1 10.5 10h3a3.5 3.5 0 0 1 3.5 3.5V22M10 22v-6M14 22v-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    aile: '<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="8" cy="5" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="10" r="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 22v-7.5A3.5 3.5 0 0 1 7 11h2a3.5 3.5 0 0 1 3.5 3.5V22M14 22v-4.5a3 3 0 0 1 6 0V22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* ───────────── izlem matrisi ───────────── */
  function hucre(v) {
    if (typeof v === 'string') return '<span class="hucre-yazi">' + esc(v) + '</span>';
    if (v === 1) return '<span class="isaret dolu" title="Önerilir"></span>';
    if (v === 2) return '<span class="isaret halka" title="Risk / belirti varsa"></span>';
    return '<span class="isaret yok"></span>';
  }
  function matris(satirlar, r) {
    var h = '<div class="matris-sar" style="--sinif:' + r + '"><table class="matris"><thead><tr><th>Parametre</th>';
    window.IZLEM_SUTUN.forEach(function (s) { h += '<th>' + s + '</th>'; });
    h += '<th style="text-align:left">Açıklama</th></tr></thead><tbody>';
    satirlar.forEach(function (s) {
      h += '<tr><td>' + esc(s[0]) + '</td>' + s[1].map(function (v) { return '<td>' + hucre(v) + '</td>'; }).join('') + '<td class="aciklama">' + esc(s[2] || '') + '</td></tr>';
    });
    h += '</tbody></table></div>';
    h += '<div class="matris-lejant" style="--sinif:' + r + '"><span><i class="isaret dolu"></i> Önerilir</span><span><i class="isaret halka"></i> Risk veya belirti varsa</span><span><i class="isaret yok"></i> Rutin gerekmez</span></div>';
    return h;
  }

  function olcer(risk) {
    var ad = ['Yok / çok düşük', 'Düşük', 'Orta', 'Yüksek'][risk];
    var r = risk >= 3 ? 'var(--kritik)' : risk === 2 ? 'var(--uyari)' : 'var(--iyi)';
    var h = '<div class="olcer" style="--renk:' + r + '">';
    for (var i = 1; i <= 3; i++) h += '<i class="' + (i <= risk ? 'dolu' : '') + '"></i>';
    return h + '</div><div class="deger">' + ad + '</div>';
  }

  /* Onay rozetleri: çocuk-ergende [endikasyon, yaş], erişkinde [endikasyon, kaynak notu (ör. Avrupa)] */
  function onayRozet(i, kisa) {
    var o = eri() ? i.onayEri : i.onay;
    var yaz = function (x) { return '✓ ' + esc(x[0]) + (x[1] ? ' · ' + esc(x[1]) : ''); };
    if (o && o.length) {
      if (kisa) return '<span class="etiket onay">' + yaz(o[0]) + (o.length > 1 ? ' +' + (o.length - 1) : '') + '</span>';
      return o.map(function (x) { return '<span class="etiket onay">' + yaz(x) + '</span>'; }).join('');
    }
    return '<span class="etiket onaysiz">' + esc(eri() ? (i.onayEriNot || 'Psikiyatrik endikasyonda onay yok') : (i.onayNot || 'Pediatrik onay yok · endikasyon dışı')) + '</span>';
  }
  /* Türkiye ruhsatı (KÜB): FDA bilgisine ek. Seçili hasta grubu öne alınır; doz, organ yetmezliği ve FDA farkları açılır bölümdedir. */
  /* Uyarlama: reçete türü. Veri js/veri-ek.js içindeki RECETE'dedir; yalnızca okunan resmî listelerdeki ilaçlar işaretlenir. */
  function receteSatiri(i) {
    var r = (window.RECETE || {})[i.id];
    if (!r) return '';
    var L = window.RECETE_LISTE[r.tur];
    return '<div class="recete recete-' + r.tur + '"><b>' + esc(L.ad) + '</b> ' + esc(r.urun) +
      (r.not ? '<span class="recete-not">' + esc(r.not) + '</span>' : '') +
      (r.kurallar ? '<ul class="recete-kural">' + r.kurallar.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul>' : '') +
      '<small>' + esc(L.kural) + ' Kaynak: ' + esc(L.kaynak) + '. ' + esc(L.uyari) + '</small></div>';
  }
  function receteRozet(i) {
    var r = (window.RECETE || {})[i.id];
    return r ? ' <span class="recete-rozet recete-' + r.tur + '">' + esc(window.RECETE_LISTE[r.tur].ad) + '</span>' : '';
  }
  /* Uyarlama: TİTCK ek izleme listesi (▼). Veri js/veri-ek.js içindeki EK_IZLEM'dedir. */
  function ekIzlemSatiri(i) {
    var e = (window.EK_IZLEM || {})[i.id];
    if (!e) return '';
    return '<div class="ek-izlem"><b>▼ Ek izlemeye tabi</b> ' + esc(e.kapsam) + ' · listeye giriş ' + esc(e.tarih) +
      '<small>TİTCK ek izleme listesi, ' + esc(window.EK_IZLEM_TARIH) + '. Şüpheli advers reaksiyonları TÜFAM\'a bildirin.</small></div>';
  }
  function trKutusu(i) {
    var t = trKub(i);
    if (!t) return '';
    var bas = '<div class="tr-kub"><div class="alt-b">Türkiye ruhsatı <span class="tr-kaynak">KÜB</span></div>';
    if (t.ruhsatsiz) return bas + '<div class="onaylar"><span class="etiket onaysiz">Türkiye\'de ruhsatlı ürün yok · TİTCK KÜB kaydı bulunmuyor</span></div></div>';
    var rozet = function (d) { return d.map(function (x) { return '<span class="etiket tr">' + esc(x) + '</span>'; }).join(''); };
    var h = bas + '<div class="onaylar">';
    if (eri()) h += t.eriskin.length ? rozet(t.eriskin) : '<span class="etiket onaysiz">Erişkinde ruhsatlı endikasyon yok</span>';
    else h += t.pediatrik.length ? rozet(t.pediatrik) : '<span class="etiket onaysiz">' + esc(t.pedNot || 'Çocuk-ergende ruhsatlı endikasyon yok') + '</span>';
    h += '</div>';
    if (eri()) h += '<p class="kucuk tr-satir"><b>Çocuk-ergen:</b> ' + esc(t.pediatrik.length ? t.pediatrik.join(' · ') + (t.pedNot ? ' — ' + t.pedNot : '') : (t.pedNot || 'ruhsatlı endikasyon yok')) + '</p>';
    else h += (t.pediatrik.length && t.pedNot ? '<p class="kucuk tr-satir">' + esc(t.pedNot) + '</p>' : '') +
      '<p class="kucuk tr-satir"><b>Erişkin:</b> ' + esc(t.eriskin.join(' · ') || 'ruhsatlı endikasyon yok') + '</p>';

    var fark = (t.fark[kitle] || []).concat(t.fark[kitle === 'eri' ? 'ped' : 'eri'] || []);
    var kutu = function (ad, deger) { return deger ? '<div class="kutu"><div class="ad">' + ad + '</div><div class="deger">' + esc(deger) + '</div></div>' : ''; };
    var doz = function (d) { return d ? [d.bas && 'Başlangıç: ' + d.bas, d.maks && 'Maksimum: ' + d.maks].filter(Boolean).join(' · ') : ''; };
    var dozlar = eri() ? [['KÜB dozu · erişkin', doz(t.doz.eri)], ['KÜB dozu · çocuk-ergen', doz(t.doz.ped)]] : [['KÜB dozu · çocuk-ergen', doz(t.doz.ped)], ['KÜB dozu · erişkin', doz(t.doz.eri)]];
    h += '<details class="tr-detay"><summary>KÜB dozu, organ yetmezliği' + (fark.length ? ' ve ' + fark.length + ' önemli fark' : '') + '</summary>' +
      (fark.length ? '<div class="alt-b">Türkiye KÜB\'ünde farklı olanlar</div><ul class="notlar tr-fark">' + fark.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="kutular metin-kutular">' + dozlar.map(function (d) { return kutu(d[0], d[1]); }).join('') +
      kutu('Böbrek yetmezliği (KÜB)', t.organ.bobrek) + kutu('Karaciğer yetmezliği (KÜB)', t.organ.karaciger) + '</div>' +
      (t.kaynaklar && t.kaynaklar.length
        ? '<p class="kucuk tr-satir">Kaynak KÜB\'ler (her form için en güncel): ' + t.kaynaklar.map(function (k) {
            return esc(k.form) + ': <a href="' + esc(k.url) + '" target="_blank" rel="noopener">' + esc(k.urun) + '</a> (' + esc(k.tarih) + ')';
          }).join(' · ') + '. Aynı formun diğer ürünlerinde de ifadeler farklı olabilir; reçeteden önce ürünün güncel KÜB\'üne bakın.</p>'
        : '<p class="kucuk tr-satir">Kaynak: <a href="' + esc(t.url) + '" target="_blank" rel="noopener">' + esc(t.urun) + ' KÜB\'ü</a> · ' + esc(t.firma) + ' · KÜB onay tarihi ' + esc(t.tarih) +
          '. Aynı etkin maddenin diğer ürünlerinde endikasyon ve formlar farklı olabilir; reçeteden önce güncel KÜB\'e bakın.</p>') +
      (t.ek && t.ek.length ? '<p class="kucuk tr-satir">Kombinasyon ürünlerinin KÜB\'leri: ' + t.ek.map(function (e) {
        return '<a href="' + esc(e.url) + '" target="_blank" rel="noopener">' + esc(e.urun) + '</a> (' + esc(e.tarih) + ')';
      }).join(' · ') + '</p>' : '') + '</details>';
    return h + '</div>';
  }

  function pedOzet(i) {
    return i.onay && i.onay.length ? i.onay.map(function (o) { return esc(o[0]) + ' ' + esc(o[1]); }).join(' · ') : esc(i.onayNot || 'Pediatrik onay yok');
  }

  /* ───────────── metabolizma / CYP ───────────── */
  var CYP = window.CYP_SIRA, cypAd = window.CYP_AD;
  var CYP_INH = CYP.filter(function (e) { return e !== 'UGT'; }); // UGT inhibisyonu izoforma özgü: otomatik eşleştirilmez
  var GUC = ['', 'Zayıf', 'Orta', 'Güçlü'];
  var ROL = {
    sub: { ad: 'Substrat', kisa: 'S', renk: 'var(--rol-sub)' },
    inh: { ad: 'İnhibitör', kisa: 'İnh', renk: 'var(--rol-inh)' },
    ind: { ad: 'İndükleyici', kisa: 'İnd', renk: 'var(--rol-ind)' }
  };
  function rolYazi(rol, v) { return rol === 'sub' ? (v === 2 ? 'Ana yol' : 'Küçük yol') : GUC[v]; }
  function rolAciklama(rol, v) { return rol === 'sub' ? (v === 2 ? 'Substrat · ana yıkım yolu' : 'Substrat · küçük yol') : GUC[v] + ' ' + ROL[rol].ad.toLocaleLowerCase('tr'); }
  function rz(rol, v, yazi, ek, etiket) {
    var g = rol === 'sub' ? (v === 2 ? 3 : 1) : v;
    return '<' + (etiket || 'span') + ' class="rz g' + g + '" style="--rol:' + ROL[rol].renk + '"' + (ek || '') + '>' + yazi + '</' + (etiket || 'span') + '>';
  }
  var ROL_LEJANT = '<div class="matris-lejant">' +
    '<span>' + rz('sub', 2, 'S') + ' Substrat, ana yol</span><span>' + rz('sub', 1, 'S') + ' Substrat, küçük yol</span>' +
    '<span>' + rz('inh', 3, 'İnh') + rz('inh', 2, 'İnh') + rz('inh', 1, 'İnh') + ' İnhibitör: güçlü, orta, zayıf</span>' +
    '<span>' + rz('ind', 3, 'İnd') + rz('ind', 2, 'İnd') + rz('ind', 1, 'İnd') + ' İndükleyici: güçlü, orta, zayıf</span></div>';

  function atilimGorsel(m) {
    var h = '';
    if (m.atilim) {
      var id = m.atilim[0], di = m.atilim[1], bos = Math.max(0, 100 - id - di);
      h += '<div class="atilim-cubuk">' +
        '<i class="idrar" style="flex:' + id + '" data-ipucu="' + esc('<b>İdrar</b>Yaklaşık %' + id) + '"></i>' +
        (di ? '<i class="diski" style="flex:' + di + '" data-ipucu="' + esc('<b>Dışkı</b>Yaklaşık %' + di) + '"></i>' : '') +
        (bos ? '<i class="bos" style="flex:' + bos + '"></i>' : '') + '</div>' +
        '<div class="atilim-lejant"><span><i class="idrar"></i>İdrar ~%' + id + '</span>' + (di ? '<span><i class="diski"></i>Dışkı ~%' + di + '</span>' : '') + '</div>' +
        '<div class="kucuk" style="margin-top:3px">Toplam geri kazanım; çoğu metabolit olarak.</div>';
    } else h += '<p class="metin">' + esc(m.atilimYazi) + '</p>';
    h += '<div class="fe">Değişmeden idrarla atılan: <b>' + esc(m.feYazi || 'yaklaşık %' + G.fmt(m.fe)) + '</b><div class="fe-ray"><i style="width:' + Math.min(100, m.fe) + '%"></i></div></div>';
    return h;
  }

  /* Rehberdeki diğer ilaçlarla, ana yıkım enzimi üzerinden otomatik eşleştirme */
  function cypKomsular(i) {
    var m = i.metab, s = { artiran: [], dusuren: [], artirdigi: [], dusurdugu: [] };
    window.ILACLAR.forEach(function (o) {
      if (o.id === i.id || !o.metab) return;
      var n = o.metab, a = [], d = [], x = [], y = [];
      CYP_INH.forEach(function (e) {
        if (m.sub[e] === 2 && (n.inh[e] || 0) >= 2) a.push(e);
        if ((m.inh[e] || 0) >= 2 && n.sub[e] === 2) x.push(e);
      });
      CYP.forEach(function (e) {
        if (m.sub[e] === 2 && (n.ind[e] || 0) >= 2) d.push(e);
        if ((m.ind[e] || 0) >= 2 && n.sub[e] === 2) y.push(e);
      });
      if (a.length) s.artiran.push([o, a]);
      if (d.length) s.dusuren.push([o, d]);
      if (x.length) s.artirdigi.push([o, x]);
      if (y.length) s.dusurdugu.push([o, y]);
    });
    return s;
  }
  function komsuSatir(baslik, dizi) {
    if (!dizi.length) return '';
    return '<div class="komsu"><span class="komsu-ad">' + baslik + '</span><div class="komsu-liste">' + dizi.map(function (x) {
      return '<a class="etiket" href="#/ilac/' + x[0].id + '" style="--sinif:' + renk(x[0]) + '"><i class="nokta"></i>' + esc(x[0].ad) + ' <span class="soluk">' + x[1].join(', ') + '</span></a>';
    }).join('') + '</div></div>';
  }

  function metabBolumu(i) {
    var m = i.metab; if (!m) return '';
    var h = '<p class="metab-ozet">' + esc(m.ozet) + '</p>';

    // akış: metabolizma → aktif metabolit → atılım
    var enz = CYP.filter(function (e) { return m.sub[e]; }).sort(function (a, b) { return m.sub[b] - m.sub[a]; });
    h += '<div class="metab-akis"><div class="metab-kutu"><div class="ad">1 · Metabolizma</div><div class="enzler">' +
      enz.map(function (e) { return '<a class="enz ' + (m.sub[e] === 2 ? 'ana' : 'kucuk') + '" href="#/cyp/' + e + '"><b>' + cypAd(e) + '</b><span>' + (m.sub[e] === 2 ? 'ana yol' : 'küçük yol') + '</span></a>'; }).join('') +
      (m.diger ? '<span class="enz diger"><b>' + esc(m.diger) + '</b><span>CYP dışı</span></span>' : '') +
      '</div></div><div class="metab-ok"></div>' +
      '<div class="metab-kutu"><div class="ad">2 · Aktif metabolit</div><p class="metin">' + (m.aktif ? esc(m.aktif) : 'Klinik olarak anlamlı aktif metaboliti yok.') + '</p></div><div class="metab-ok"></div>' +
      '<div class="metab-kutu"><div class="ad">3 · Atılım</div>' + atilimGorsel(m) + '</div></div>';

    // CYP rol çizelgesi
    var rolVar = ['sub', 'inh', 'ind'].some(function (r) { return Object.keys(m[r]).length; });
    h += '<div class="alt-b">Enzimlerle ilişkisi</div>';
    if (rolVar) {
      h += '<div class="matris-sar"><table class="matris cyp-tablo"><thead><tr><th>Rol</th>' + CYP.map(function (e) { return '<th><a href="#/cyp/' + e + '">' + cypAd(e) + '</a></th>'; }).join('') + '</tr></thead><tbody>' +
        [['sub', 'Substrat', 'bu enzimle yıkılır'], ['inh', 'İnhibitör', 'enzimi baskılar'], ['ind', 'İndükleyici', 'enzimi artırır']].map(function (r) {
          return '<tr><td>' + r[1] + '<span class="rol-alt">' + r[2] + '</span></td>' + CYP.map(function (e) {
            var v = m[r[0]][e];
            return '<td>' + (v ? rz(r[0], v, rolYazi(r[0], v), ' data-ipucu="' + esc('<b>' + cypAd(e) + '</b>' + rolAciklama(r[0], v)) + '"') : '<span class="isaret yok"></span>') + '</td>';
          }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
    } else {
      h += '<div class="cagri bilgi">' + SIMGE.bilgi + '<div><b>CYP enzimleriyle klinik olarak anlamlı ilişkisi yok.</b> ' + esc(m.diger || '') + '</div></div>';
    }

    // organ yetmezliği, farmakogenetik, çocuk
    h += '<div class="kutular metin-kutular">' +
      '<div class="kutu"><div class="ad">Böbrek yetmezliği</div><div class="deger">' + esc(m.bobrek) + '</div></div>' +
      '<div class="kutu"><div class="ad">Karaciğer yetmezliği</div><div class="deger">' + esc(m.karaciger) + '</div></div>' +
      (m.gen ? '<div class="kutu"><div class="ad">Farmakogenetik</div><div class="deger">' + esc(m.gen) + '</div></div>' : '') +
      (m.cocuk ? '<div class="kutu vurgulu"><div class="ad">Çocuk ve ergende</div><div class="deger">' + esc(m.cocuk) + '</div></div>' : '') +
      '</div>';

    if ((m.artiran && m.artiran.length) || (m.dusuren && m.dusuren.length)) {
      h += '<div class="iki-sutun"><div><h3>Düzeyini artıranlar</h3>' + (m.artiran && m.artiran.length ? liste(m.artiran) : '<p class="kucuk">Klinik olarak önemli bir etken bildirilmemiştir.</p>') + '</div>' +
        '<div><h3>Düzeyini düşürenler</h3>' + (m.dusuren && m.dusuren.length ? liste(m.dusuren) : '<p class="kucuk">Klinik olarak önemli bir etken bildirilmemiştir.</p>') + '</div></div>';
    }
    if (m.etkiler && m.etkiler.length) h += '<h3 class="alt-b">Diğer ilaçların düzeyine etkisi</h3>' + liste(m.etkiler);
    if (m.not && m.not.length) h += '<h3 class="alt-b">Notlar</h3>' + liste(m.not);

    var k = cypKomsular(i);
    var kh = komsuSatir(esc(i.ad) + ' düzeyini artırabilir', k.artiran) + komsuSatir(esc(i.ad) + ' düzeyini düşürebilir', k.dusuren) +
      komsuSatir(esc(i.ad) + ' şunların düzeyini artırabilir', k.artirdigi) + komsuSatir(esc(i.ad) + ' şunların düzeyini düşürebilir', k.dusurdugu);
    if (kh) h += '<div class="alt-b">Rehberdeki ilaçlarla enzim üzerinden etkileşim</div>' +
      '<div class="kucuk" style="margin-bottom:8px">Ana yıkım enzimi orta veya güçlü düzeyde baskılanan ya da artırılan çiftler otomatik eşleştirilir; ilaç adının yanında ilgili enzim yazar.</div>' + kh;
    return h;
  }

  /* ───────────── SAYFA: metabolizma (CYP) ───────────── */
  function sayfaCyp(enzim) {
    var sec = CYP.indexOf(enzim) >= 0 ? enzim : null;
    var h = '<div id="cypKontrolSlot"></div><section class="kart bolum"><h2>Metabolizma ve CYP etkileşimleri</h2><div class="alt-baslik">Bir ilacın düzeyi, onu yıkan enzimi etkileyen başka bir ilaç, besin ya da genetik özellikle değişir.</div><div class="ilke-izgara">' +
      [
        [rz('sub', 2, 'Substrat') + '<span class="arti">+</span>' + rz('inh', 3, 'İnhibitör'), 'Düzey yükselir', 'İnhibisyon günler içinde başlar; inhibitör kesilince onun yarı ömrüne bağlı olarak günler ya da haftalar içinde kalkar. Yan etki ve toksisite riski doğar; dar terapötik aralıklı ilaçlarda (trisiklikler, klozapin, karbamazepin) en önemlidir.'],
        [rz('sub', 2, 'Substrat') + '<span class="arti">+</span>' + rz('ind', 3, 'İndükleyici'), 'Düzey düşer', 'İndüksiyon yeni enzim sentezi gerektirir: 1–2 haftada oturur, indükleyici kesildikten 2–4 hafta sonra kalkar. Önce etkisizlik ve nüks, indükleyici kesilince bu kez toksisite riski vardır.'],
        ['<span class="rz g2" style="--rol:var(--soluk)">Ön ilaç</span><span class="arti">+</span>' + rz('inh', 3, 'İnhibitör'), 'Etki azalır', 'Enzim ilacı etkinleştiriyorsa sonuç tersine döner: kodein, tramadol ve tamoksifen CYP2D6 inhibitörleriyle etkisizleşir. Aktif metaboliti olan ilaçlarda (risperidon, venlafaksin) toplam aktif madde daha az değişir.'],
        ['<span class="rz g2" style="--rol:var(--soluk)">Genotip</span>', 'Kalıcı fark', 'CYP2D6 ve CYP2C19 genetik çeşitlilik gösterir. Yavaş metabolizör sürekli inhibitör alıyormuş gibi davranır (düzey yüksek, yan etki fazla); ultra hızlı metabolizörde olağan doz yetersiz kalır.']
      ].map(function (x) { return '<div class="ilke"><div class="formul">' + x[0] + '</div><b>' + x[1] + '</b><p>' + x[2] + '</p></div>'; }).join('') + '</div>' +
      (eri() ? '<div class="cagri bilgi">' + SIMGE.bilgi + '<div><b>İleri yaşta ve sigara içenlerde:</b> yaşla karaciğer kan akımı ve CYP3A4 etkinliği azalabilir, böbrek işlevi düşer: düşük başlangıç dozu ve yavaş titrasyon uygulayın. Konjugasyonla (UGT) yıkılan lorazepam yaşlıda görece güvenlidir. Sigara dumanı CYP1A2\'yi indükler: sigara bırakıldığında ya da hastaneye yatışta klozapin ve olanzapin düzeyi belirgin yükselebilir.</div></div></section>'
        : '<div class="cagri bilgi">' + SIMGE.cocuk + '<div><b>Çocuk ve ergende:</b> kg başına karaciğer klirensi çoğu ilaçta erişkinden yüksektir (özellikle CYP1A2 ve CYP3A4 ile yıkılanlarda) ve ergenlikte erişkin değerlerine iner. Buna karşın vücut ağırlığı düşük olduğu için mutlak doz düşüktür. İlaca özgü farklar ilaç sayfalarındaki “Metabolizma” bölümünde yer alır.</div></div></section>');

    // harita
    h += '<section class="kart bolum" id="harita"><h2>CYP haritası</h2><div class="alt-baslik">Rehberdeki ' + window.ILACLAR.length + ' ilacın enzimlerle ilişkisi. Bir enzim seçerek o enzimin substratlarını, inhibitörlerini ve indükleyicilerini görün.</div>' +
      '<div class="cipler" style="margin-bottom:14px"><a class="cip ' + (!sec ? 'aktif' : '') + '" href="#/cyp">Tümü</a>' +
      CYP.map(function (e) { return '<a class="cip ' + (sec === e ? 'aktif' : '') + '" href="#/cyp/' + e + '">' + cypAd(e) + '</a>'; }).join('') + '</div>';

    if (sec) {
      var B = window.CYP_BILGI[sec];
      var kol = function (rol, baslik, dis) {
        var ilaclar = window.ILACLAR.filter(function (i) { return i.metab[rol][sec]; }).sort(function (a, b) { return b.metab[rol][sec] - a.metab[rol][sec]; });
        return '<div class="enzim-kol"><h3>' + baslik + '</h3><div class="komsu-liste">' +
          (ilaclar.length ? ilaclar.map(function (i) { var v = i.metab[rol][sec]; return rz(rol, v, esc(i.ad), ' href="#/ilac/' + i.id + '" data-ipucu="' + esc('<b>' + i.ad + '</b>' + rolAciklama(rol, v)) + '"', 'a'); }).join('') : '<span class="kucuk">Rehberde yok</span>') +
          '</div>' + (dis ? '<div class="dis"><b>Rehber dışı etkenler:</b> ' + esc(dis.join(' · ')) + '</div>' : '') + '</div>';
      };
      h += '<div class="enzim-kart"><div class="enzim-bas"><b>' + cypAd(sec) + '</b><span>' + esc(B.not) + '</span></div><div class="enzim-izgara">' +
        kol('sub', 'Substratlar', null) + kol('inh', 'İnhibitörler · düzeyi artırır', B.disInh) + kol('ind', 'İndükleyiciler · düzeyi düşürür', B.disInd) + '</div></div>';
    }

    h += '<div class="matris-sar"><table class="matris cyp-harita"><thead><tr><th>İlaç</th>' +
      CYP.map(function (e) { return '<th class="' + (sec === e ? 'secili' : '') + '"><a href="#/cyp/' + e + '">' + cypAd(e) + '</a></th>'; }).join('') + '<th style="text-align:left">CYP dışı yol</th></tr></thead><tbody>';
    SINIF_SIRA.forEach(function (k) {
      var hepsi = window.ILACLAR.filter(function (i) { return i.sinif === k; });
      var grup = hepsi.filter(function (i) { return !sec || i.metab.sub[sec] || i.metab.inh[sec] || i.metab.ind[sec]; });
      var iliskisiz = hepsi.filter(function (i) { return grup.indexOf(i) < 0; });
      if (!hepsi.length) return;
      h += '<tr class="grup-satir" style="--sinif:' + window.SINIFLAR[k].renk + '"><td colspan="' + (CYP.length + 2) + '"><i class="nokta"></i>' + window.SINIFLAR[k].ad +
        (sec ? ' <span class="sayi">' + grup.length + ' / ' + hepsi.length + '</span>' : '') + '</td></tr>';
      if (iliskisiz.length) h += '<tr class="iliskisiz"><td colspan="' + (CYP.length + 2) + '"><div class="yapisik"><b>' + cypAd(sec) + ' ile ilişkisi yok:</b> ' +
        iliskisiz.map(function (i) { return '<a href="#/ilac/' + i.id + '">' + esc(i.ad) + '</a>'; }).join(' · ') + '</div></td></tr>';
      grup.forEach(function (i) {
        h += '<tr><td><a href="#/ilac/' + i.id + '">' + esc(i.ad) + '</a></td>' + CYP.map(function (e) {
          var ic = ['sub', 'inh', 'ind'].map(function (r) {
            var v = i.metab[r][e];
            return v ? rz(r, v, ROL[r].kisa, ' data-ipucu="' + esc('<b>' + i.ad + ' · ' + cypAd(e) + '</b>' + rolAciklama(r, v)) + '"') : '';
          }).join('');
          return '<td class="' + (sec === e ? 'secili' : '') + '">' + (ic || '<span class="isaret yok"></span>') + '</td>';
        }).join('') + '<td class="aciklama">' + esc(i.metab.diger || '') + '</td></tr>';
      });
    });
    h += '</tbody></table></div>' + ROL_LEJANT + '</section>';

    // böbrekle atılım
    var bobrek = window.ILACLAR.filter(function (i) { return i.metab.fe >= 5; }).sort(function (a, b) { return b.metab.fe - a.metab.fe; });
    h += '<section class="kart bolum"><h2>Böbrekle değişmeden atılan ilaçlar</h2><div class="alt-baslik">Dozun idrarla değişmeden atılan yaklaşık oranı. Oran yükseldikçe düzeyi karaciğer enzimleri değil böbrek işlevi belirler.</div>' +
      '<div class="yo-liste depo-ozet">' + bobrek.map(function (i) {
        return '<div><a href="#/ilac/' + i.id + '">' + esc(i.ad) + '</a></div><div class="cubuk-ray"><div class="cubuk" style="width:' + i.metab.fe + '%;--sinif:' + renk(i) + '" data-ipucu="' + esc('<b>' + i.ad + '</b>Değişmeden idrarla: ' + (i.metab.feYazi || 'yaklaşık %' + G.fmt(i.metab.fe))) + '"></div></div>' +
          '<div class="deger">' + esc(i.metab.feYazi || 'yaklaşık %' + G.fmt(i.metab.fe)) + '</div>';
      }).join('') + '</div><p class="kucuk" style="margin-top:12px">Diğer ' + (window.ILACLAR.length - bobrek.length) + ' ilaçta bu oran %5\'in altındadır: vücuttan karaciğer metabolizmasıyla temizlenirler, idrarda başlıca metabolitleri bulunur.</p></section>';

    // organ yetmezliği çizelgesi
    h += '<section class="kart bolum"><h2>Böbrek ve karaciğer yetmezliğinde doz</h2><div class="alt-baslik">İlaç bazında özet. Ayrıntı için ilaç sayfasına bakın.</div><div class="matris-sar"><table class="matris metin-tablo"><thead><tr><th>İlaç</th><th>Böbrek yetmezliği</th><th>Karaciğer yetmezliği</th></tr></thead><tbody>';
    SINIF_SIRA.forEach(function (k) {
      h += '<tr class="grup-satir" style="--sinif:' + window.SINIFLAR[k].renk + '"><td colspan="3"><i class="nokta"></i>' + window.SINIFLAR[k].ad + '</td></tr>';
      window.ILACLAR.filter(function (i) { return i.sinif === k; }).forEach(function (i) {
        h += '<tr><td><a href="#/ilac/' + i.id + '">' + esc(i.ad) + '</a></td><td>' + esc(i.metab.bobrek) + '</td><td>' + esc(i.metab.karaciger) + '</td></tr>';
      });
    });
    h += '</tbody></table></div></section>';

    icerik.innerHTML = h;
  }

  /* ───────────── SAYFA: sade giriş ekranı (#/) ve interaktif ilaç katalogu (#/ilaclar) ───────────── */
  var GIRIS_SINIF_IKON = {
    ad: '<path d="M12 3a6 6 0 0 1 6 6c0 4-6 11-6 11S6 13 6 9a6 6 0 0 1 6-6z"/><circle cx="12" cy="9" r="2"/>',
    dehb: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    ap: '<polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5"/><circle cx="12" cy="12" r="2.5"/>',
    dd: '<path d="M3 12c3-5 6 5 9 0s6 5 9 0"/><line x1="3" y1="12" x2="21" y2="12" stroke-dasharray="2 3"/>',
    anks: '<path d="M18 12.8A7 7 0 1 1 11.2 6a5.5 5.5 0 0 0 6.8 6.8z"/>',
    diger: '<rect x="4" y="8" width="16" height="8" rx="4"/><line x1="12" y1="8" x2="12" y2="16"/>'
  };

  function sonBakilanlariOku() {
    try {
      var d = JSON.parse(localStorage.getItem('pr-son-ilaclar') || '[]');
      return Array.isArray(d) ? d.filter(function (id) { return !!ILAC[id]; }).slice(0, 5) : [];
    } catch (e) { return []; }
  }

  function sayfaGiris() {
    var favIdler = (window.PR_FAV && window.PR_FAV.liste) ? window.PR_FAV.liste().filter(function (id) { return !!ILAC[id]; }).slice(0, 6) : [];
    var sonIdler = sonBakilanlariOku();
    var hizliEtiket = 'Sık başvurulanlar:';
    var hizliIdler = ['fluoksetin', 'sertralin', 'metilfenidat', 'atomoksetin', 'risperidon', 'aripiprazol'];
    if (favIdler.length) {
      hizliEtiket = '★ Sık kullanılanlarınız:';
      hizliIdler = favIdler;
    } else if (sonIdler.length) {
      hizliEtiket = '🕘 Son inceledikleriniz:';
      hizliIdler = sonIdler;
    }

    var h = '<div class="pr-giris-sar">' +
      '<section class="kart pr-giris-hero">' +
        '<div class="pr-giris-ust-bar">' +
          '<div class="pr-giris-kitle" role="group" aria-label="Öne çıkan hasta grubu">' +
            '<button type="button" class="' + (!eri() ? 'aktif' : '') + '" data-giris-kitle="ped">🧒 Çocuk-ergen modu</button>' +
            '<button type="button" class="' + (eri() ? 'aktif' : '') + '" data-giris-kitle="eri">🧑 Erişkin modu</button>' +
          '</div>' +
          '<span class="pr-giris-kapsam">' + window.ILACLAR.length + ' ilaç · ' + window.DEPOLAR.length + ' depo · 35 köşe taşı çalışma</span>' +
        '</div>' +

        '<div class="pr-giris-baslik-izgara">' +
          '<div>' +
            '<h1>Psikofarmakoloji Rehberi</h1>' +
            '<p class="pr-giris-aciklama">' +
              (eri()
                ? 'İlaç arayın veya bir sınıf seçerek erişkin doz şemalarına, titrasyon ve geçiş planlarına, CYP450 etkileşimlerine ve Türkiye KÜB özetlerine doğrudan geçin.'
                : 'İlaç arayın veya bir sınıf seçerek çocuk-ergen doz şemalarına, mg/kg hesaplayıcısına, CYP450 etkileşimlerine ve Türkiye KÜB özetlerine doğrudan geçin.') +
            '</p>' +
          '</div>' +
          '<figure class="pr-giris-gorsel"><img src="assets/img/psikofarma-plate.jpg?v=35" alt="Sinaptik iletim, reseptör bağlanması ve CYP450 metabolizması" width="420" height="236" decoding="async"></figure>' +
        '</div>' +

        '<div class="pr-giris-arama-sar">' +
          '<div class="pr-giris-arama">' +
            SIMGE.ara +
            '<input id="girisArama" type="search" placeholder="İlaç adı, ticari ad (Risperdal, Concerta…), endikasyon veya CYP yazın…" autocomplete="off" spellcheck="false" aria-label="İlaç, ticari ad, endikasyon veya CYP ara">' +
            '<button type="button" id="girisAramaTemizle" class="pr-giris-temizle" aria-label="Aramayı temizle" hidden>✕</button>' +
            '<a class="pr-giris-tum-btn" href="#/ilaclar/hepsi">Tüm ' + window.ILACLAR.length + ' İlaç →</a>' +
          '</div>' +
          '<div id="girisCanliSonuc" class="pr-giris-sonuc" hidden role="listbox" aria-label="Anlık ilaç sonuçları"></div>' +
        '</div>' +

        '<div class="pr-giris-hizli">' +
          '<span class="pr-giris-hizli-etiket">' + hizliEtiket + '</span>' +
          '<div class="pr-giris-cipler">' +
            hizliIdler.map(function (id) {
              var il = ILAC[id];
              return il ? '<a class="pr-giris-ilac-cip" href="#/ilac/' + esc(il.id) + '" style="--sinif:' + renk(il) + '"><i class="nokta"></i>' + esc(il.ad) + '</a>' : '';
            }).join('') +
            (favIdler.length ? '<a class="pr-giris-ilac-cip tum-fav" href="#/ilaclar/fav">Tüm sık kullanılanlar →</a>' : '') +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="pr-giris-bolum" aria-labelledby="prGirisSinifBaslik">' +
        '<div class="pr-giris-bolum-bas">' +
          '<h2 id="prGirisSinifBaslik">İlaç Sınıfı Seçerek Başlayın</h2>' +
          '<a href="#/ilaclar/hepsi">Tüm ilaçları tek listede aç →</a>' +
        '</div>' +
        '<div class="pr-giris-sinif-izgara">' +
          SINIF_SIRA.map(function (sk) {
            var S = window.SINIFLAR[sk];
            var liste = window.ILACLAR.filter(function (i) { return i.sinif === sk; });
            var pedSay = liste.filter(function (i) { return i.onay && i.onay.length; }).length;
            var ornekler = liste.slice(0, 4).map(function (i) { return i.ad; }).join(', ') + (liste.length > 4 ? '…' : '');
            return '<a class="kart pr-giris-sinif-kart" href="#/ilaclar/' + esc(sk) + '" style="--sinif:' + S.renk + '">' +
              '<div class="pr-gsk-ust">' +
                '<span class="pr-gsk-ikon"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (GIRIS_SINIF_IKON[sk] || GIRIS_SINIF_IKON.diger) + '</svg></span>' +
                '<span class="pr-gsk-baslik">' + esc(S.ad) + '</span>' +
                '<span class="pr-gsk-sayi">' + liste.length + ' ilaç</span>' +
              '</div>' +
              '<p class="pr-gsk-ornek">' + esc(ornekler) + '</p>' +
              '<div class="pr-gsk-alt">' +
                '<small>' + (eri() ? 'Başlangıç, titrasyon &amp; KÜB' : ('✓ ' + pedSay + ' pediatrik FDA onaylı')) + '</small>' +
                '<span class="pr-gsk-git">İlaçları aç →</span>' +
              '</div>' +
            '</a>';
          }).join('') +
        '</div>' +
      '</section>' +

      '<section class="pr-giris-bolum" aria-labelledby="prGirisAracBaslik">' +
        '<div class="pr-giris-bolum-bas">' +
          '<h2 id="prGirisAracBaslik">Klinik Araçlar ve Eğitim Modülleri</h2>' +
          '<span>Poliklinik karar destek araçları</span>' +
        '</div>' +
        '<div class="pr-giris-arac-izgara">' +
          '<div class="kart pr-giris-arac-kart">' +
            '<a class="pr-gak-ana" href="#/secici">' +
              '<b>🎯 Klinik İlaç Seçici</b>' +
              '<p>Kilo, QTc, sedasyon, sıvı/ODT form ve onay yaşına göre ilaçları daraltın.</p>' +
              '<span class="pr-gsk-git">Seçiciyi aç →</span>' +
            '</a>' +
          '</div>' +
          '<div class="kart pr-giris-arac-kart">' +
            '<a class="pr-gak-ana" href="#/degisim">' +
              '<b>🔄 İlaç Değişimi Planlayıcı</b>' +
              '<p>İki ilaç arasında çapraz titrasyon, arınma ve tarihli geçiş takvimi oluşturun.</p>' +
              '<span class="pr-gsk-git">Geçiş planla →</span>' +
            '</a>' +
            '<div class="pr-gak-ek"><a href="#/depo">💉 8 Uzun Etkili (Depo) Şeması →</a></div>' +
          '</div>' +
          '<div class="kart pr-giris-arac-kart">' +
            '<a class="pr-gak-ana" href="#/cyp">' +
              '<b>🧬 CYP450 ve Güvenlik İzlemi</b>' +
              '<p>Polifarmasi etkileşim ağını, EKG QTc ve klozapin MNS hesaplayıcılarını inceleyin.</p>' +
              '<span class="pr-gsk-git">CYP ağını aç →</span>' +
            '</a>' +
            '<div class="pr-gak-ek"><a href="#/izlem">💓 Tetkik ve İzlem Çizelgeleri →</a></div>' +
          '</div>' +
          '<div class="kart pr-giris-arac-kart">' +
            '<a class="pr-gak-ana" href="#/calismalar">' +
              '<b>📚 35 Köşe Taşı Çalışma</b>' +
              '<p>MTA, TADS, CAMS, RUPP: 10 sn vizit özeti, PICO, ezber kartları ve vaka sınavı.</p>' +
              '<span class="pr-gsk-git">Çalışmalara geç →</span>' +
            '</a>' +
            '<div class="pr-gak-ek"><a href="#/onay">🧒 Onay Yaşları</a> · <a href="#/ilkeler">📘 Genel İlkeler</a></div>' +
          '</div>' +
        '</div>' +
      '</section>' +
    '</div>';

    icerik.innerHTML = h;

    // Hasta grubu (Çocuk-ergen / Erişkin) tek tık geçiş
    Array.prototype.forEach.call(icerik.querySelectorAll('[data-giris-kitle]'), function (btn) {
      btn.onclick = function () {
        if (btn.dataset.girisKitle !== kitle) kitleUygula(btn.dataset.girisKitle);
      };
    });

    // Canlı interaktif ilaç arama kutusu
    var inp = $('#girisArama');
    var panel = $('#girisCanliSonuc');
    var tem = $('#girisAramaTemizle');
    var aktifIdx = -1;
    var eslesenler = [];

    function ilacSorguEslesir(i, parcalar) {
      var enzimler = i.metab ? ['sub', 'inh', 'ind'].map(function (r) { return Object.keys(i.metab[r]).map(function (e) { return window.CYP_AD(e) + ' ' + e; }).join(' '); }).join(' ') : '';
      var tr = trKub(i);
      var metin = sade([i.ad, i.altSinif, window.SINIFLAR[i.sinif].ad, (i.onay || []).concat(i.onayEri || []).map(function (o) { return o[0]; }).join(' '),
        tr && tr.eriskin ? tr.eriskin.concat(tr.pediatrik || []).join(' ') : '', tr && tr.urun ? tr.urun : '', kt(i.mek), enzimler].join(' '));
      return parcalar.every(function (p) { return metin.indexOf(p) >= 0; });
    }

    function katalogdaAc(sorgu) {
      durum.arama = sorgu;
      durum.sinif = 'hepsi';
      durum.fav = false;
      durum.onayli = false;
      location.hash = '#/ilaclar';
    }

    function canliSonucCiz() {
      var ham = (inp.value || '').trim();
      var q = sade(ham);
      tem.hidden = !ham;
      if (!q) {
        panel.hidden = true;
        panel.innerHTML = '';
        eslesenler = [];
        aktifIdx = -1;
        return;
      }
      var parcalar = q.split(/\s+/);
      eslesenler = window.ILACLAR.filter(function (i) { return ilacSorguEslesir(i, parcalar); })
        .sort(function (a, b) {
          var aBas = sade(a.ad).indexOf(q) === 0 ? 0 : 1;
          var bBas = sade(b.ad).indexOf(q) === 0 ? 0 : 1;
          return aBas - bBas || a.ad.localeCompare(b.ad, 'tr');
        });
      aktifIdx = eslesenler.length ? 0 : -1;
      var ilkAlti = eslesenler.slice(0, 6);
      if (!ilkAlti.length) {
        panel.innerHTML = '<div class="pr-gs-bos">“<b>' + esc(ham) + '</b>” ile eşleşen ilaç bulunamadı. <a href="#/secici">Klinik İlaç Seçici</a> ile yan etki ve endikasyona göre süzebilirsiniz.</div>';
        panel.hidden = false;
        return;
      }
      panel.innerHTML = ilkAlti.map(function (il, idx) {
        var doz = esc(il[kitle].kart || il[kitle].bas);
        return '<a class="pr-gs-satir' + (idx === 0 ? ' secili' : '') + '" href="#/ilac/' + esc(il.id) + '" data-gs-idx="' + idx + '" style="--sinif:' + renk(il) + '">' +
          '<div class="pr-gs-sol"><i class="nokta"></i><b>' + esc(il.ad) + '</b><span>' + esc(il.altSinif) + '</span></div>' +
          '<div class="pr-gs-sag"><small>' + (eri() ? 'Erişkin: ' : 'Çocuk/ergen: ') + doz + '</small><span class="pr-gs-ac">Aç →</span></div>' +
        '</a>';
      }).join('') +
      '<button type="button" class="pr-gs-tumu" id="girisSonucTumu">“' + esc(ham) + '” için eşleşen <b>' + eslesenler.length + ' ilacı</b> katalogda filtrele →</button>';
      panel.hidden = false;
      var tumBtn = $('#girisSonucTumu');
      if (tumBtn) tumBtn.onclick = function () { katalogdaAc(ham); };
    }

    inp.addEventListener('input', canliSonucCiz);
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (inp.value) { e.preventDefault(); inp.value = ''; canliSonucCiz(); }
        return;
      }
      var satirlar = panel.querySelectorAll('.pr-gs-satir');
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && satirlar.length) {
        e.preventDefault();
        aktifIdx = (aktifIdx + (e.key === 'ArrowDown' ? 1 : satirlar.length - 1)) % satirlar.length;
        Array.prototype.forEach.call(satirlar, function (el, i) { el.classList.toggle('secili', i === aktifIdx); });
      } else if (e.key === 'Enter') {
        var ham = (inp.value || '').trim();
        if (!ham) { location.hash = '#/ilaclar'; return; }
        e.preventDefault();
        if (aktifIdx >= 0 && eslesenler[aktifIdx]) location.hash = '#/ilac/' + eslesenler[aktifIdx].id;
        else katalogdaAc(ham);
      }
    });
    tem.onclick = function () { inp.value = ''; canliSonucCiz(); inp.focus(); };
  }

  function sayfaIlaclar(altFiltre) {
    if (altFiltre === 'hepsi') {
      durum.sinif = 'hepsi'; durum.fav = false; durum.onayli = false; durum.arama = '';
    } else if (altFiltre === 'fav') {
      durum.sinif = 'hepsi'; durum.fav = true; durum.onayli = false; durum.arama = '';
    } else if (altFiltre === 'onayli') {
      durum.sinif = 'hepsi'; durum.onayli = true; durum.fav = false; durum.arama = '';
    } else if (altFiltre && window.SINIFLAR[altFiltre]) {
      durum.sinif = altFiltre; durum.fav = false; durum.arama = '';
    }

    var h = '<div class="pr-katalog-ust">' +
      '<div class="pr-katalog-sol">' +
        '<a class="geri pr-katalog-geri" href="#/">' + SIMGE.geri + ' Giriş</a>' +
        '<div><h1>İlaç Katalogu</h1><p class="kucuk" style="margin:2px 0 0">' +
          (eri() ? 'Erişkin başlangıç dozları ve onaylı endikasyonlar öne çıkarılır.' : 'Çocuk ve ergen başlangıç dozları ile pediatrik onay yaşları öne çıkarılır.') +
        '</p></div>' +
      '</div>' +
      '<div class="pr-katalog-sag">' +
        '<a class="pr-eylem-btn kucuk-btn" href="#/secici">🎯 Yan Etkiye Göre Klinik Seçici →</a>' +
      '</div>' +
    '</div>';

    h += '<div class="arac-cubugu"><div class="arama">' + SIMGE.ara +
      '<input id="arama" type="search" placeholder="İlaç, ticari ad, sınıf, endikasyon veya CYP ara…" value="' + esc(durum.arama) + '" autocomplete="off"></div>' +
      '<div class="cipler" id="cipler"></div></div><div id="ilacListe"></div>';
    icerik.innerHTML = h;
    cipleriCiz(); listeyiCiz();
    $('#arama').addEventListener('input', function (e) { durum.arama = e.target.value; listeyiCiz(); });
  }
  function cipleriCiz() {
    var favN = window.PR_FAV ? window.PR_FAV.sayisi() : 0;
    var h = '<button class="cip ' + (durum.sinif === 'hepsi' && !durum.fav ? 'aktif' : '') + '" data-sinif="hepsi">Tümü (' + window.ILACLAR.length + ')</button>';
    if (window.PR_FAV) {
      h += '<button class="cip ' + (durum.fav ? 'aktif' : '') + '" data-fav="1">★ Sık kullanılanlar' + (favN ? ' (' + favN + ')' : '') + '</button>';
    }
    SINIF_SIRA.forEach(function (k) {
      h += '<button class="cip ' + (durum.sinif === k ? 'aktif' : '') + '" data-sinif="' + k + '" style="--sinif:' + window.SINIFLAR[k].renk + '"><i class="nokta"></i>' + window.SINIFLAR[k].ad + '</button>';
    });
    if (!eri()) h += '<button class="cip ' + (durum.onayli ? 'aktif' : '') + '" data-onayli="1">✓ Pediatrik onaylı</button>';
    var c = $('#cipler'); c.innerHTML = h;
    c.onclick = function (e) {
      var b = e.target.closest('.cip'); if (!b) return;
      if (b.dataset.onayli) durum.onayli = !durum.onayli;
      else if (b.dataset.fav) durum.fav = !durum.fav;
      else { durum.sinif = b.dataset.sinif; if (b.dataset.sinif === 'hepsi') durum.fav = false; }
      try {
        var hedefHash = durum.fav ? '#/ilaclar/fav' : (durum.sinif !== 'hepsi' ? '#/ilaclar/' + durum.sinif : '#/ilaclar');
        history.replaceState(null, '', hedefHash);
      } catch (er) {}
      cipleriCiz(); listeyiCiz();
    };
  }
  function eslesir(i) {
    if (durum.fav && window.PR_FAV && !window.PR_FAV.varMi(i.id)) return false;
    if (durum.sinif !== 'hepsi' && i.sinif !== durum.sinif) return false;
    if (durum.onayli && !eri() && !(i.onay && i.onay.length)) return false;
    var q = sade(durum.arama.trim());
    if (!q) return true;
    var enzimler = i.metab ? ['sub', 'inh', 'ind'].map(function (r) { return Object.keys(i.metab[r]).map(function (e) { return window.CYP_AD(e) + ' ' + e; }).join(' '); }).join(' ') : '';
    var tr = trKub(i);
    var metin = sade([i.ad, i.altSinif, window.SINIFLAR[i.sinif].ad, (i.onay || []).concat(i.onayEri || []).map(function (o) { return o[0]; }).join(' '),
      tr && tr.eriskin ? tr.eriskin.concat(tr.pediatrik || []).join(' ') : '', tr && tr.urun ? tr.urun : '', kt(i.mek), enzimler].join(' '));
    return q.split(/\s+/).every(function (p) { return metin.indexOf(p) >= 0; });
  }
  function listeyiCiz() {
    var h = '', toplam = 0;
    SINIF_SIRA.forEach(function (k) {
      var grup = window.ILACLAR.filter(function (i) { return i.sinif === k && eslesir(i); });
      if (!grup.length) return;
      toplam += grup.length;
      h += '<div class="grup-baslik" style="--sinif:' + window.SINIFLAR[k].renk + '"><i class="nokta"></i>' + window.SINIFLAR[k].ad + ' <span class="sayi">' + grup.length + '</span></div><div class="ilac-izgara">';
      grup.forEach(function (i) {
        var favOn = window.PR_FAV && window.PR_FAV.varMi(i.id);
        h += '<a class="kart ilac-kart" href="#/ilac/' + i.id + '" style="--sinif:' + renk(i) + '">' +
          '<button type="button" class="fav-dugme fav-kart-btn' + (favOn ? ' aktif' : '') + '" data-fav-id="' + esc(i.id) + '" aria-pressed="' + (favOn ? 'true' : 'false') + '" aria-label="' + esc(i.ad) + ' sık kullanılanlara ekle/çıkar" title="Sık kullanılanlar">' + (favOn ? '★' : '☆') + '</button>' +
          '<h3>' + esc(i.ad) + '</h3><div class="alt-sinif">' + esc(i.altSinif) + '</div>' +
          '<div class="satir"><span>' + (eri() ? 'Erişkin başlangıç' : 'Çocuk/ergen başlangıç') + '</span><span>' + esc(i[kitle].kart || i[kitle].bas) + '</span></div>' +
          '<div class="satir"><span>Yarı ömür</span><span>' + esc(i.t12.split(' (')[0]) + '</span></div>' +
          '<div class="kart-etiketler">' + onayRozet(i, true) + (trKub(i) && trKub(i).ruhsatsiz ? '<span class="etiket onaysiz tr-yok">TR\'de ruhsatsız</span>' : '') + '</div></a>';
      });
      h += '</div>';
    });
    if (!toplam) h = '<div class="kart bos">' + (durum.fav ? 'Henüz sık kullanılan ilaç işaretlemediniz. İlaç kartlarındaki ☆ düğmesine dokunarak ekleyebilirsiniz.' : 'Aramanızla eşleşen ilaç bulunamadı.') + '</div>';
    var listeKap = $('#ilacListe');
    listeKap.innerHTML = h;
    listeKap.onclick = function (e) {
      var fb = e.target.closest && e.target.closest('[data-fav-id]');
      if (!fb || !window.PR_FAV) return;
      e.preventDefault();
      e.stopPropagation();
      window.PR_FAV.degistir(fb.dataset.favId);
      cipleriCiz(); listeyiCiz();
    };
  }

  /* ───────────── SAYFA: ilaç ayrıntısı ───────────── */
  function dozBolumu(i) {
    var d = i[durum.yas], r = renk(i);
    var h = '<div class="izgara-2"><div>' +
      '<div class="doz-kutular">' +
      '<div class="kutu vurgulu"><div class="ad">Başlangıç dozu</div><div class="deger">' + esc(d.bas) + '</div></div>' +
      '<div class="kutu"><div class="ad">Artış hızı</div><div class="deger">' + esc(d.artis) + '</div></div>' +
      '<div class="kutu"><div class="ad">Hedef doz</div><div class="deger">' + esc(d.hedef) + '</div></div>' +
      '<div class="kutu"><div class="ad">Maksimum</div><div class="deger">' + esc(d.maks) + '</div></div>' +
      '</div>' + (d.not && d.not.length ? liste(d.not) : '') + '</div>';
    if (!d.adim || !d.adim.length) { // bu yaş grubunda önerilmeyen ya da titre edilmeyen (acil, gerektiğinde) ilaçlar: şema yerine açıklama
      h += '<div>' + (d.semaNot
        ? '<div class="cagri bilgi">' + SIMGE.bilgi + '<div>' + esc(d.semaNot) + '</div></div>'
        : '<div class="cagri uyari">' + SIMGE.uyari + '<div><b>' + (durum.yas === 'ped' ? 'Çocuk ve ergende' : 'Erişkinde') + ' titrasyon şeması verilmemiştir.</b> ' + esc(d.bas) + '</div></div>') + '</div></div>';
    } else {
    h += '<div><div class="grafik-kutu"><div class="grafik-baslik">Titrasyon şeması · ' + (durum.yas === 'ped' ? 'çocuk / ergen' : 'erişkin') + '</div>' +
      '<div class="grafik-alt">Doz (' + esc(d.birim) + ') · örnek basamaklar; yanıt ve tolerabiliteye göre bireyselleştirilir</div>' +
      G.titrasyon(d, r) +
      '<div class="lejant"><span><i style="--renk:' + r + '"></i>Doz basamakları</span><span><i class="bant" style="--renk:' + r + '"></i>Hedef aralık</span>' +
      '<span><i class="kesik" style="--renk:var(--kritik)"></i>Maksimum doz</span></div></div></div></div>';
    }

    if (durum.yas === 'ped' && i.endikasyon) {
      h += '<div class="alt-b">Endikasyona / duruma göre doz</div><div class="matris-sar"><table class="matris"><thead><tr><th>Durum</th><th>Başlangıç</th><th>Hedef</th><th style="text-align:left">Titrasyon</th></tr></thead><tbody>' +
        i.endikasyon.map(function (e) { return '<tr><td>' + esc(e[0]) + '</td><td>' + esc(e[1]) + '</td><td>' + esc(e[2]) + '</td><td class="aciklama" style="width:36%">' + esc(e[3]) + '</td></tr>'; }).join('') +
        '</tbody></table></div>';
    }
    if (i.sureGrafik) {
      h += '<div class="alt-b">Formülasyona göre etki süresi</div><div class="yo-liste" style="--sinif:' + r + ';grid-template-columns:230px 1fr 250px">';
      i.sureGrafik.forEach(function (s) {
        h += '<div><b>' + esc(s.ad) + '</b></div><div class="cubuk-ray"><div class="cubuk" style="width:' + (s.saat / 12 * 100) + '%" data-ipucu="' + esc('<b>' + s.ad + '</b>Yaklaşık ' + s.saat + ' saat etki') + '"></div></div>' +
          '<div class="deger">~' + s.saat + ' saat · ' + esc(s.not) + '</div>';
      });
      h += '</div>';
    }
    return h;
  }

  /* Özel kullanım paneli: ana endikasyon dışında psikiyatride sık başvurulan kullanım şekli (ör. alkol yoksunluğunda benzodiazepin) */
  function ozelKullanim(i) {
    return (i.ozel || []).map(function (o) {
      var h = '<div class="ozel-kullanim"><div class="alt-b">' + esc(o.baslik) + (o.etiket ? ' <span class="etiket' + (o.onaysiz ? ' onaysiz' : '') + '">' + esc(o.etiket) + '</span>' : '') + '</div>';
      if (kt(o.uyari)) h += '<div class="cagri uyari">' + SIMGE.uyari + '<div>' + esc(kt(o.uyari)) + '</div></div>';
      if (kt(o.giris)) h += '<p class="metin">' + esc(kt(o.giris)) + '</p>';
      if (o.tablo) {
        h += '<div class="matris-sar"><table class="matris"><thead><tr>' + o.tablo.bas.map(function (b, n) { return '<th' + (n === 2 ? ' style="text-align:left"' : '') + '>' + esc(b) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          window.kitleDizi(o.tablo.satir, kitle).map(function (r) {
            return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td><td class="aciklama" style="width:40%">' + esc(r[2]) + '</td></tr>';
          }).join('') + '</tbody></table></div>';
      }
      if (o.not) h += liste(o.not);
      if (o.ilgili) h += '<p class="kucuk">İlgili sayfalar: ' + o.ilgili.filter(function (k) { return ILAC[k]; }).map(function (k) { return '<a href="#/ilac/' + k + '">' + esc(ILAC[k].ad) + '</a>'; }).join(' · ') + '</p>';
      return h + '</div>';
    }).join('');
  }

  function sayfaIlac(id) {
    var i = ILAC[id];
    if (!i) { icerik.innerHTML = '<div class="kart bos">İlaç bulunamadı. <a href="#/ilaclar">İlaç kataloguna dön</a></div>'; return; }
    var r = renk(i), S = window.SINIFLAR[i.sinif];
    var h = '<div class="pr-geri-satir"><a class="geri" href="#/ilaclar">' + SIMGE.geri + ' İlaç katalogu</a><span class="soluk">·</span><a class="geri" href="#/">Giriş ekranı</a></div>';

    var favDetayOn = window.PR_FAV && window.PR_FAV.varMi(i.id);
    h += '<section class="kart ilac-bas" style="--sinif:' + r + '">' +
      '<div class="ust-satir"><h1>' + esc(i.ad) + '</h1><span class="etiket"><i class="nokta"></i>' + S.ad + '</span><span class="etiket">' + esc(i.altSinif) + '</span>' +
      (window.PR_FAV ? '<button type="button" class="fav-dugme fav-detay-btn' + (favDetayOn ? ' aktif' : '') + '" id="favDetayDugme" aria-pressed="' + (favDetayOn ? 'true' : 'false') + '">' + (favDetayOn ? '★ Kayıtlı' : '☆ Sık kullanılanlara ekle') + '</button>' : '') +
      '</div>' +
      '<p class="mek">' + esc(kt(i.mek)) + '</p>' +
      (eri() ? '<div class="alt-b" style="margin-top:0">Erişkinde onaylı endikasyonlar (FDA; aksi belirtilmedikçe)</div><div class="onaylar">' + onayRozet(i, false) + '</div>' +
          '<p class="kucuk ped-ozet"><b>Çocuk-ergen:</b> ' + pedOzet(i) + '</p>'
        : '<div class="alt-b" style="margin-top:0">Çocuk ve ergende onay durumu (FDA)</div><div class="onaylar">' + onayRozet(i, false) + '</div>') +
      trKutusu(i) + receteSatiri(i) + ekIzlemSatiri(i) +
      '<div class="kutular">' +
      '<div class="kutu"><div class="ad">Yarı ömür</div><div class="deger">' + esc(i.t12) + '</div>' + G.cetvel(i.t12s) + '</div>' +
      '<div class="kutu"><div class="ad">Etki başlangıcı</div><div class="deger">' + esc(i.etki) + '</div></div>' +
      '<div class="kutu"><div class="ad">Formlar</div><div class="deger" style="font-size:13.5px;font-weight:550">' + esc(i.form) + '</div></div>' +
      '<div class="kutu"><div class="ad">Kesilme belirtisi riski</div>' + olcer(i.kesme.risk) + '</div>' +
      '</div></section>';

    h += '<nav class="kart yol" style="--sinif:' + r + '">' +
      [['baslama', 'Başlama'], ['surdurum', 'Sürdürüm'], ['kesme', 'Kesme'], ['izlem', 'Tetkik / izlem'], ['guvenlik', 'Güvenlik'], ['metabolizma', 'Metabolizma'], ['gecis', 'Değişim']]
        .map(function (a, n) { return '<a href="#' + a[0] + '" data-kaydir="' + a[0] + '"><span class="no">' + (n + 1) + '</span>' + a[1] + '</a>'; }).join('') + '</nav>';

    // 1 Başlama
    h += '<section class="kart bolum" id="baslama" style="--sinif:' + r + '"><h2><span class="no">1</span>Başlama ve titrasyon</h2>' +
      '<div class="alt-baslik">Başlangıç dozu, artış hızı ve hedef doz. Önce 4. bölümdeki başlangıç tetkiklerini tamamlayın.</div>' +
      '<div class="sekmeler" id="yasSekme">' + (eri() ? ['eri', 'ped'] : ['ped', 'eri']).map(function (y) {
        return '<button data-yas="' + y + '" class="' + (durum.yas === y ? 'aktif' : '') + '">' + (y === 'ped' ? 'Çocuk / ergen' : 'Erişkin') + '</button>';
      }).join('') + '</div>' +
      '<div id="dozAlan">' + dozBolumu(i) + '</div>' + ozelKullanim(i) + '</section>';

    // 2 Sürdürüm
    h += '<section class="kart bolum" id="surdurum" style="--sinif:' + r + '"><h2><span class="no">2</span>Sürdürüm</h2>' +
      '<div class="alt-baslik">Yanıt değerlendirmesi, tedavi süresi ve stabil dönemde dikkat edilecekler.</div>' + liste(i.surdurum) + '</section>';

    // 3 Kesme
    h += '<section class="kart bolum" id="kesme" style="--sinif:' + r + '"><h2><span class="no">3</span>Kesme</h2>' +
      '<div class="alt-baslik">Kademeli azaltım şeması ve kesilme döneminde dikkat edilecekler.</div>' +
      '<div class="izgara-2"><div><div class="doz-kutular">' +
      '<div class="kutu"><div class="ad">Kesilme belirtisi riski</div>' + olcer(i.kesme.risk) + '</div>' +
      '<div class="kutu vurgulu"><div class="ad">Önerilen azaltım süresi</div><div class="deger">' + esc(i.kesme.sure) + '</div></div></div>' + liste(i.kesme.not) + '</div>' +
      '<div><div class="grafik-kutu"><div class="grafik-baslik">Örnek azaltım şeması</div><div class="grafik-alt">Kullanılan dozun yüzdesi · belirti olursa bir önceki basamağa dönüp yavaşlatın</div>' +
      G.kesme(i.kesme, r) + '</div></div></div></section>';

    // 4 İzlem
    h += '<section class="kart bolum" id="izlem" style="--sinif:' + r + '"><h2><span class="no">4</span>Tetkik ve izlem</h2>' +
      '<div class="alt-baslik">Başlangıçta ve takipte yapılacak tetkik, ölçüm ve değerlendirmeler.</div>' + matris(window.izlemSatirlari(i, kitle), r) + '</section>';

    // 5 Güvenlik
    h += '<section class="kart bolum" id="guvenlik" style="--sinif:' + r + '"><h2><span class="no">5</span>Yan etki profili ve uyarılar</h2>' +
      '<div class="alt-baslik">Göreli yan etki yükü (0–3), önemli uyarılar ve ilaç etkileşimleri.</div>';
    if (kt(i.kutu)) h += '<div class="cagri kritik">' + SIMGE.uyari + '<div>' + esc(kt(i.kutu)) + '</div></div>';
    h += '<div class="profil">' + Object.keys(i.profil).map(function (k) {
      var v = i.profil[k], p = '';
      for (var n = 1; n <= 3; n++) p += '<i class="' + (n <= v ? 'd' + v : '') + '"></i>';
      return '<div class="profil-satir" data-ipucu="' + esc('<b>' + window.PROFIL_ETIKET[k] + '</b>' + ['Yok / ihmal edilebilir', 'Hafif', 'Orta', 'Belirgin'][v]) + '"><span>' + window.PROFIL_ETIKET[k] + '</span><span class="pipler">' + p + '</span></div>';
    }).join('') + '</div>';
    h += '<div class="iki-sutun"><div><h3>Önemli yan etkiler ve uyarılar</h3>' + liste(i.uyari) + '</div><div><h3>İlaç etkileşimleri</h3>' + liste(i.etkilesim) + '</div></div></section>';

    // 6 Metabolizma
    h += '<section class="kart bolum" id="metabolizma" style="--sinif:' + r + '"><h2><span class="no">6</span>Metabolizma ve eliminasyon</h2>' +
      '<div class="alt-baslik">Hangi enzimlerle yıkılır, hangi enzimleri etkiler, vücuttan nasıl atılır. Tüm ilaçların karşılaştırması için <a href="#/cyp">CYP haritasına</a> bakın.</div>' +
      metabBolumu(i) + '</section>';

    // 7 Değişim
    h += '<section class="kart bolum" id="gecis" style="--sinif:' + r + '"><h2><span class="no">7</span>Başka ilaca geçiş</h2>' +
      '<div class="alt-baslik">' + esc(i.ad) + ' tedavisinden başka bir ilaca geçiş planı oluşturun.</div>' +
      window.DEPOLAR.filter(function (d) { return d.oral === i.id; }).map(function (d) {
        return '<div class="cagri bilgi">' + SIMGE.bilgi + '<div><b>Uzun etkili enjektabl formu var:</b> <a href="#/depo/' + d.id + '">' + esc(d.ad) + '</a> · ' + esc(d.aralik.toLocaleLowerCase('tr')) + ' · oral formdan geçiş şeması ve doz dönüşümü için tıklayın.</div></div>';
      }).join('') +
      (DEGISIM_DISI[i.sinif]
        ? '<div class="cagri bilgi">' + SIMGE.bilgi + '<div>' + esc(i.gecisNotu || 'Bu ilaç için değişim planlayıcıda geçiş şeması tanımlı değildir; geçişi ilgili kılavuza göre planlayın.') + '</div></div></section>'
        : '<div class="secici" style="grid-template-columns:1fr auto"><div><label for="hedefIlac">Geçilecek ilaç</label>' + ilacSecimi('hedefIlac', '', i.id, i.sinif) + '</div>' +
          '<button class="cip aktif" id="gecisDugme" style="height:44px">Geçiş planını göster →</button></div></section>');

    icerik.innerHTML = h;

    $('#yasSekme').onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      durum.yas = b.dataset.yas;
      Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('aktif', c === b); });
      $('#dozAlan').innerHTML = dozBolumu(i);
    };
    if ($('#favDetayDugme') && window.PR_FAV) {
      $('#favDetayDugme').onclick = function () {
        var acik = window.PR_FAV.degistir(i.id);
        this.classList.toggle('aktif', acik);
        this.setAttribute('aria-pressed', acik ? 'true' : 'false');
        this.textContent = acik ? '★ Kayıtlı' : '☆ Sık kullanılanlara ekle';
      };
    }
    if ($('#gecisDugme')) $('#gecisDugme').onclick = function () { var v = $('#hedefIlac').value; if (v) location.hash = '#/degisim/' + i.id + '/' + v; };
    Array.prototype.forEach.call(icerik.querySelectorAll('[data-kaydir]'), function (a) {
      a.onclick = function (e) { e.preventDefault(); $('#' + a.dataset.kaydir).scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    });
  }

  /* ───────────── SAYFA: ilaç değişimi ───────────── */
  function ilacSecimi(id, secili, haric, onceSinif) {
    var sira = SINIF_SIRA.slice();
    if (onceSinif && !DEGISIM_DISI[onceSinif]) { sira.splice(sira.indexOf(onceSinif), 1); sira.unshift(onceSinif); }
    var h = '<select id="' + id + '"><option value="">Seçiniz…</option>';
    sira.forEach(function (k) {
      if (DEGISIM_DISI[k]) return;
      h += '<optgroup label="' + window.SINIFLAR[k].ad + '">';
      window.ILACLAR.filter(function (i) { return i.sinif === k && i.id !== haric; }).forEach(function (i) {
        h += '<option value="' + i.id + '"' + (i.id === secili ? ' selected' : '') + '>' + esc(i.ad) + '</option>';
      });
      h += '</optgroup>';
    });
    return h + '</select>';
  }

  function sayfaDegisim(aId, bId) {
    var h = '<section class="kart bolum"><h2>İlaç değişimi planlayıcı</h2>' +
      '<div class="alt-baslik">Kullanılan ve geçilecek ilacı seçin; uygun geçiş stratejisi, zaman çizelgesi ve dikkat edilecek noktalar gösterilir.</div>' +
      '<div class="secici"><div><label for="ilacA">Kullanılan ilaç</label>' + ilacSecimi('ilacA', aId) + '</div>' +
      '<div class="ok">' + SIMGE.ok + '</div><div><label for="ilacB">Geçilecek ilaç</label>' + ilacSecimi('ilacB', bId) + '</div></div></section>' +
      '<div id="degisimSonuc"></div>';
    icerik.innerHTML = h;
    function guncelle() {
      var a = $('#ilacA').value, b = $('#ilacB').value;
      history.replaceState(null, '', '#/degisim' + (a ? '/' + a + (b ? '/' + b : '') : ''));
      degisimSonuc(ILAC[a], ILAC[b]);
    }
    $('#ilacA').onchange = guncelle; $('#ilacB').onchange = guncelle;
    degisimSonuc(ILAC[aId], ILAC[bId]);
  }

  function stratejiKartlari(secili) {
    var S = window.Degisim.STRATEJI;
    return '<div class="strateji-izgara">' + Object.keys(S).map(function (k) {
      return '<div class="strateji-mini ' + (k === secili ? 'secili' : '') + '">' + G.stratejiSimge(k) + '<b>' + S[k].ad + '</b><span>' + S[k].acik + '</span></div>';
    }).join('') + '</div>';
  }

  function degisimSonuc(a, b) {
    var el = $('#degisimSonuc');
    if (a && DEGISIM_DISI[a.sinif]) a = null; // seçim kutusunda yer almayan sınıflar adresten de planlanmaz
    if (b && DEGISIM_DISI[b.sinif]) b = null;
    if (!a || !b) {
      el.innerHTML = '<section class="kart bolum"><h2>Dört temel geçiş stratejisi</h2><div class="alt-baslik">Gri çizgi eski ilacı, mavi çizgi yeni ilacı gösterir.</div>' + stratejiKartlari(null) +
        '<div class="cagri bilgi">' + SIMGE.bilgi + '<div>Strateji seçimini belirleyenler: eski ilacın yarı ömrü ve kesilme riski, iki ilacın farmakodinamik/farmakokinetik etkileşimi, hastalığın ağırlığı ve nüks riski. ' + (eri() ? 'İleri yaşta ve eş hastalıkta geçişler daha yavaş yapılır.' : 'Çocuk ve ergende geçişler genellikle daha yavaş yapılır.') + '</div></div></section>';
      return;
    }
    if (a.id === b.id) { el.innerHTML = '<div class="kart bos">Aynı ilacı seçtiniz. Farklı bir ilaç seçin.</div>'; return; }
    var p = window.Degisim.planla(a, b, kitle);
    var bazal = window.izlemSatirlari(b, kitle).filter(function (s) { return s[1][0] === 1 || typeof s[1][0] === 'string'; }).map(function (s) { return s[0]; });

    var h = '<section class="kart bolum"><div class="strateji-bas"><h2>' + p.strateji.ad + '</h2><span class="etiket">Toplam süre: ' + esc(p.sure) + '</span>' +
      (p.genel ? '<span class="etiket onaysiz">Farklı sınıflar · genel kural</span>' : '') + '</div>' +
      '<div class="alt-baslik">' + esc(a.ad) + ' → ' + esc(b.ad) + ' · ' + p.strateji.acik + '</div>' +
      '<div class="grafik-kutu"><div class="grafik-baslik">Geçiş zaman çizelgesi</div><div class="grafik-alt">Her şerit ilgili ilacın dozunu (hedef/kullanılan dozun yüzdesi olarak) gösterir · şematik</div>' +
      G.degisim(p, a.ad, b.ad) + '</div></section>';

    h += '<section class="kart bolum"><div class="izgara-2"><div><h2 style="margin-bottom:14px">Adım adım</h2><ol class="adimlar">' +
      p.adim.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div><div>' +
      '<h2 style="margin-bottom:10px">Dikkat edilecekler</h2>' +
      (p.uyari.length ? p.uyari.map(function (u) { return '<div class="cagri uyari">' + SIMGE.uyari + '<div>' + esc(u) + '</div></div>'; }).join('') : '<div class="cagri bilgi">' + SIMGE.bilgi + '<div>Bu ilaç çifti için özgül bir etkileşim uyarısı tanımlı değil; genel izlem kurallarını uygulayın.</div></div>') +
      (eri() ? '<div class="cagri bilgi">' + SIMGE.bilgi + '<div><b>İleri yaşta ve hassas hastada:</b> geçişi daha yavaş ve düşük dozlarla yapın; ortostatik hipotansiyon, sedasyon, düşme, hiponatremi ve QT uzaması açısından izleyin. Geçiş takvimini hastaya yazılı verin.</div></div>'
        : '<div class="cagri bilgi">' + SIMGE.cocuk + '<div><b>Çocuk ve ergende:</b> geçişi erişkine göre daha yavaş yapın, her vizitte tek değişiklik uygulayın ve aileye yazılı doz takvimi verin. Geçiş döneminde haftalık temas kurun.</div></div>') +
      '</div></div></section>';

    h += '<section class="kart bolum"><h2 style="margin-bottom:14px">İki ilacın özeti</h2><div class="iki-sutun">' +
      '<div><h3 style="margin-top:0">Eski ilaç · ' + esc(a.ad) + '</h3><div class="doz-kutular">' +
      '<div class="kutu"><div class="ad">Kesilme riski</div>' + olcer(a.kesme.risk) + '</div>' +
      '<div class="kutu"><div class="ad">Tek başına kesme süresi</div><div class="deger">' + esc(a.kesme.sure) + '</div></div>' +
      '<div class="kutu" style="grid-column:1/-1"><div class="ad">Yarı ömür</div><div class="deger">' + esc(a.t12) + '</div></div></div>' +
      '<p class="kucuk" style="margin-top:8px"><a href="#/ilac/' + a.id + '">' + esc(a.ad) + ' sayfasını aç →</a></p></div>' +
      '<div><h3 style="margin-top:0">Yeni ilaç · ' + esc(b.ad) + '</h3><div class="doz-kutular">' +
      '<div class="kutu vurgulu" style="--sinif:' + renk(b) + '"><div class="ad">' + (eri() ? 'Erişkin başlangıç' : 'Çocuk/ergen başlangıç') + '</div><div class="deger">' + esc(b[kitle].bas) + '</div></div>' +
      '<div class="kutu"><div class="ad">Artış hızı</div><div class="deger">' + esc(b[kitle].artis) + '</div></div>' +
      '<div class="kutu" style="grid-column:1/-1"><div class="ad">Başlamadan önce</div><div class="deger" style="font-size:13.5px;font-weight:550">' + esc(bazal.join(' · ')) + '</div></div></div>' +
      '<p class="kucuk" style="margin-top:8px"><a href="#/ilac/' + b.id + '">' + esc(b.ad) + ' sayfasını aç →</a></p></div></div></section>';

    h += '<section class="kart bolum"><h2 style="margin-bottom:12px">Diğer stratejilerle karşılaştırma</h2>' + stratejiKartlari(p.tur) + '</section>';
    el.innerHTML = h;
  }

  /* ───────────── SAYFA: uzun etkili enjektabl (depo) ───────────── */
  function sayfaDepo() {
    var r = 'var(--s-ap)', D = window.DEPOLAR;
    var h = '<section class="kart bolum" style="--sinif:' + r + '"><h2>Uzun etkili enjektabl (depo) antipsikotikler</h2>' +
      '<div class="alt-baslik">Oral tedaviden depo forma geçiş: tolerabilite testi, başlama şeması, oral örtüşme süresi ve doz dönüşümü.</div>' +
      (eri() ? '<div class="cagri bilgi">' + SIMGE.bilgi + '<div><b>Kimlere önerilir:</b> uzun etkili enjektabller yalnızca uyumsuzlukta “son çare” değildir; hasta tercih ediyorsa, uyum öyküsü zayıf ya da belirsizse ve ilk epizot dahil şizofreninin her evresinde seçenek olarak sunulabilir. ' +
          'Depo formlar 18 yaş altında onaylı değildir.</div></div>'
        : '<div class="cagri uyari">' + SIMGE.cocuk + '<div><b>Çocuk ve ergende:</b> depo antipsikotiklerin hiçbiri 18 yaş altında onaylı değildir; veriler olgu serileriyle sınırlıdır. ' +
      'Yalnızca psikotik bozukluk veya bipolar bozukluğu olan, tedavi uyumsuzluğu nedeniyle yineleyen nüksleri bulunan büyük ergenlerde, oral formla etkinlik ve tolerabilite gösterildikten sonra, ' +
      'endikasyon dışı kullanım onamıyla ve erişkin aralığının alt dozlarıyla düşünülmelidir.</div></div>');

    // karşılaştırma: oral örtüşme süresi
    h += '<div class="alt-b">Oral ek tedavi (örtüşme) süresi ve uygulama aralığı</div><div class="yo-liste depo-ozet" style="--sinif:' + r + '">';
    D.forEach(function (d) {
      h += '<div><a href="#/depo/' + d.id + '" data-depo="' + d.id + '">' + esc(d.ad) + '</a></div><div class="cubuk-ray">' +
        (d.oralGun ? '<div class="cubuk" style="width:' + (d.oralGun / 28 * 100) + '%" data-ipucu="' + esc('<b>' + d.ad + '</b>' + d.oralEtiket) + '"></div>' : '') +
        '</div><div class="deger">' + (d.oralGun ? d.oralGun + ' gün oral' : 'Oral gerekmez') + ' · ' + esc(d.aralik.toLocaleLowerCase('tr')) + '</div>';
    });
    h += '</div><p class="kucuk" style="margin-top:8px">Çubuk: ilk enjeksiyondan sonra oral antipsikotiğin sürdürülmesi gereken süre (0–4 hafta ölçeği).</p></section>';

    // genel akış
    h += '<section class="kart bolum"><h2>Oral tedaviden depoya geçiş akışı</h2><div class="alt-baslik">Tüm depo antipsikotikler için ortak basamaklar.</div><div class="akis">' +
      dugum('Endikasyon ve hasta tercihi', 'Uyumsuzluk öyküsü, yineleyen nüks, hastanın/ailenin isteği; depo "son çare" olarak sunulmamalı') + OK +
      dugum('Aynı etkin maddenin oral formuyla tolerabilite', 'Hiç kullanmamışsa önce oral form (genellikle en az 1–2 hafta) veya test dozu') + OK +
      dugum('Başlangıç değerlendirmesi', 'Kilo/BKİ, bel çevresi, KB, açlık glukoz ve lipid, prolaktin, EKG, hareket bozukluğu muayenesi') + OK +
      dugum('Depo dozunu belirle', 'Stabil olunan oral doza göre dönüşüm tablosu; ergende, yaşlıda ve antipsikotiğe yeni hastada alt doz') + OK +
      dugum('Oral ek tedavi gerekiyor mu?', 'Preparata göre 0–4 hafta', 'karar') +
      '<div class="akis-dal"><div class="akis-kol"><span class="dal-etiket">Gerekmez</span>' +
      dugum('İlk enjeksiyon günü oral ilacı kes', 'Paliperidon palmitat, olanzapin pamoat', 'son') + '</div>' +
      '<div class="akis-kol"><span class="dal-etiket">Gerekir</span>' +
      dugum('Oral ilacı belirtilen süre sürdür, sonra kes', 'Risperidon 3 hafta · aripiprazol 14 gün · dekanoatlar azaltarak', 'dikkat') + '</div></div>' + OK +
      dugum('İzlem', 'Her enjeksiyonda yan etki ve belirti değerlendirmesi; metabolik izlem oral form ile aynı; kararlı duruma dek doz değiştirmeyin', 'son') +
      '</div></section>';

    // her preparat
    D.forEach(function (d) {
      var oralAd = d.oral && ILAC[d.oral] ? ILAC[d.oral].ad : null;
      h += '<section class="kart bolum" id="depo-' + d.id + '" style="--sinif:' + r + '">' +
        '<div class="strateji-bas"><h2>' + esc(d.ad) + '</h2><span class="etiket"><i class="nokta"></i>' + esc(d.kusak) + '</span><span class="etiket">' + esc(d.aralik) + '</span>' +
        (oralAd ? '<a class="etiket" href="#/ilac/' + d.oral + '">Oral ' + esc(oralAd) + ' sayfası →</a>' : '') + '</div>' +
        '<div class="alt-baslik">' + esc(d.test) + '</div>' +
        '<div class="kutular" style="margin-bottom:14px">' +
        '<div class="kutu vurgulu"><div class="ad">Başlama</div><div class="deger">' + esc(d.baslama) + '</div></div>' +
        '<div class="kutu"><div class="ad">Sürdürüm dozu</div><div class="deger">' + esc(d.surdurum) + '</div><div class="not">Maksimum: ' + esc(d.maks) + '</div></div>' +
        '<div class="kutu"><div class="ad">Oral ek tedavi</div><div class="deger">' + (d.oralGun ? d.oralGun + ' gün' + (d.oralAzalt ? ' (azaltarak)' : '') : 'Gerekmez') + '</div></div>' +
        '<div class="kutu"><div class="ad">Enjeksiyon yeri</div><div class="deger">' + esc(d.yer) + '</div></div></div>' +
        '<div class="grafik-kutu"><div class="grafik-baslik">Başlama zaman çizelgesi</div><div class="grafik-alt">' + esc(d.kararli) + '</div>' + G.depo(d, r) +
        '<div class="lejant"><span><i style="--renk:' + r + ';height:10px;width:10px;border-radius:50%"></i>Enjeksiyon</span><span><i class="bant" style="--renk:var(--murekkep-2);opacity:.45"></i>Oral ek tedavi</span></div></div>' +
        '<div class="izgara-2" style="margin-top:16px"><div><div class="alt-b" style="margin-top:0">Doz dönüşümü</div><table class="matris" style="min-width:0"><thead><tr><th>Önceki tedavi / durum</th><th style="text-align:left">Depo dozu</th></tr></thead><tbody>' +
        d.donusum.map(function (x) { return '<tr><td style="width:55%">' + esc(x[0]) + '</td><td style="text-align:left;font-weight:650">' + esc(x[1]) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<div><div class="alt-b" style="margin-top:0">Dikkat edilecekler</div>' + liste(d.dikkat) +
        '<div class="cagri bilgi">' + SIMGE.saat + '<div><b>Doz gecikirse:</b> ' + esc(d.kacirma) + '</div></div></div></div></section>';
    });

    // depo → depo, depo → oral
    h += '<section class="kart bolum"><h2>Depodan depoya ve depodan orale geçiş</h2><div class="alt-baslik">Genel kurallar; preparata özgü ayrıntılar için ilgili karta bakın.</div><div class="ilke-izgara">' +
      [
        ['Depo → başka depo', 'Yeni depoyu, eski deponun sıradaki enjeksiyon gününde ve onun yerine uygulayın. Eski depo haftalarca etkin düzey sağladığından yükleme dozu ve oral örtüşme çoğunlukla gerekmez (paliperidon palmitatta yükleme şeması atlanır).'],
        ['Depo → oral', 'Oral ilacı sıradaki enjeksiyonun yapılacağı gün düşük dozla başlayın; depo düzeyi düştükçe (haftalar–aylar) oral dozu kademeli artırın. Erken tam doz vermek additif yan etkiye yol açar.'],
        ['Risperidon depo → paliperidon aylık', 'Sıradaki enjeksiyon yerine: 25 mg / 2 hf → 50 mg / ay · 37,5 mg → 75 mg / ay · 50 mg → 100 mg / ay. Yükleme dozu uygulanmaz.'],
        ['Paliperidon aylık → 3 aylık', 'En az 4 ay stabil aylık tedaviden sonra, sıradaki enjeksiyon yerine aylık dozun 3,5 katı.'],
        ['Depoyu kesme', 'Kademeli azaltım kendiliğinden olur: doz atlanarak kesilebilir. Kesilme diskinezisi ve nüks açısından en az 3–6 ay (3 aylık formda 1 yıla dek) izleyin.'],
        ['Yan etki gelişirse', 'İlaç haftalarca vücuttan atılamaz: EPS için antikolinerjik, akatizi için beta bloker gibi belirtiye yönelik tedavi; sonraki dozu azaltın veya aralığı uzatın.']
      ].map(function (x) { return '<div class="ilke"><b>' + x[0] + '</b><p>' + x[1] + '</p></div>'; }).join('') + '</div></section>';

    icerik.innerHTML = h;
  }

  /* ───────────── SAYFA: tetkik ve izlem ───────────── */
  var IZLEM_SINIF = { ssri: 'ad', snri: 'ad', tca: 'ad', mirtazapin: 'ad', bupropion: 'ad', trazodon: 'ad', stimulan: 'dehb', atomoksetin: 'dehb', alfa2: 'dehb',
    antipsikotik: 'ap', klozapin: 'ap', lityum: 'dd', valproat: 'dd', lamotrijin: 'dd', karbamazepin: 'dd', benzo: 'anks', melatonin: 'anks', hidroksizin: 'anks', buspiron: 'anks',
    naltrekson: 'diger', nalmefen: 'diger', buprenorfin: 'diger', nalokson: 'diger', antikolinerjik: 'diger', propranolol: 'diger', metformin: 'diger', prazosin: 'diger', topiramat: 'dd', gabapentin: 'anks', mianserin: 'ad', tetrabenazin: 'diger' };

  function sayfaIzlem() {
    var h = '<section class="kart bolum"><h2>Tetkik ve izlem çizelgeleri</h2>' +
      '<div class="alt-baslik">İlaç grubunu seçin: başlangıçta ve takipte hangi tetkik ve ölçümlerin ne zaman yapılacağını gösterir.</div>' +
      '<div class="cipler" id="izlemCip" style="margin-bottom:18px">' +
      Object.keys(window.IZLEM).map(function (k) {
        return '<button class="cip ' + (durum.izlem === k ? 'aktif' : '') + '" data-k="' + k + '" style="--sinif:' + window.SINIFLAR[IZLEM_SINIF[k]].renk + '"><i class="nokta"></i>' + window.IZLEM[k].ad + '</button>';
      }).join('') + '</div><div id="izlemAlan"></div></section>';

    h += '<section class="kart bolum"><h2>Eşik değerler ve eylem noktaları</h2><div class="alt-baslik">İzlemde sık kullanılan sınır değerler. Laboratuvar referans aralıklarını ve yaşa göre normları ayrıca dikkate alın.</div><div class="esikler">' +
      [
        eri() ? ['Kilo artışı (antipsikotik)', '≥ %5 (başlangıca göre)', 'Yaşam tarzı müdahalesi; ilaç değişimi veya metformin değerlendirin.']
          : ['Kilo artışı (antipsikotik)', '≥ %7 veya BKİ z-skoru +0,5', 'Yaşam tarzı müdahalesi; ilaç değişimi veya metformin değerlendirin.'],
        ['Açlık glukozu', '100–125 · ≥ 126 mg/dL', 'Bozulmuş açlık glukozu · diyabet. HbA1c: 5,7–6,4 prediyabet, ≥ 6,5 diyabet.'],
        ['QTc', '> 450–460 ms · > 500 ms', 'Sınırda: risk faktörlerini düzelt, tekrar çek. > 500 ms veya başlangıca göre +60 ms: ilacı azalt/kes, kardiyoloji.'],
        ['TCA için EKG sınırları', 'PR > 200 · QRS > 120 ms', 'Veya QTc > 450 ms, istirahat nabzı > 130/dk: doz artırmayın, azaltın.'],
        eri() ? ['Kan basıncı', '≥ 140/90 mmHg', 'İki ayrı ölçümde veya belirgin artış/taşikardide: doz azalt veya ilacı gözden geçir; kardiyovasküler riski değerlendir.']
          : ['Kan basıncı (çocuk)', '≥ 95. persentil', 'Yaş, cinsiyet ve boya göre; iki ayrı ölçümde: doz azalt veya ilacı gözden geçir.'],
        ['Nötrofil (klozapin)', '< 1500/mm³', 'Veya lökosit < 3000/mm³: ilacı derhal kes, günlük hemogram, hematoloji. 1500–2000: haftada iki kez izlem.'],
        ['Lityum düzeyi', '0,6–1,0 · 0,8–1,2 mEq/L', 'Sürdürüm · akut mani. > 1,5: toksik, ilacı durdur. > 2,0–2,5: acil, diyaliz değerlendir.'],
        ['Valproat düzeyi', '50–100 µg/mL', 'Akut manide 125\'e dek. Trombosit < 100.000/mm³: doz azalt.'],
        ['Karbamazepin düzeyi', '4–12 µg/mL', 'Sodyum < 130 mEq/L veya belirtili hiponatremi: ilacı gözden geçir.'],
        ['Karaciğer enzimleri', '> 3 × üst sınır', 'İlacı kesmeyi/azaltmayı değerlendir; belirti (sarılık, kusma, halsizlik) varsa hemen kes.'],
        ['Prolaktin', 'Belirtili artış veya > 100 ng/mL', 'Doz azalt, prolaktin koruyucu ilaca geç (aripiprazol); çok yüksek değerde hipofiz değerlendirmesi.'],
        eri() ? ['Böbrek işlevi (lityum)', 'eGFR < 60 veya belirgin düşüş', 'Lityum düzeyini, dozu ve endikasyonu gözden geçir; eş ilaçları (NSAİİ, ACE inhibitörü, diüretik) kontrol et; nefroloji görüşü.']
          : ['Büyüme (stimulan)', 'Boy persentilinde ≥ 2 ana eğri düşüş', 'Doz azaltımı, ilaç tatili veya ilaç değişimi; gerekirse pediatrik endokrin.']
      ].map(function (e) { return '<div class="esik"><div class="ad">' + e[0] + '</div><div class="deger">' + e[1] + '</div><div class="not">' + e[2] + '</div></div>'; }).join('') +
      '</div></section>';
    h += qtBolumu();
    icerik.innerHTML = h;
    izlemCiz();
    $('#izlemCip').onclick = function (e) {
      var b = e.target.closest('.cip'); if (!b) return;
      durum.izlem = b.dataset.k;
      Array.prototype.forEach.call(this.children, function (c) { c.classList.toggle('aktif', c === b); });
      izlemCiz();
    };
  }
  function izlemCiz() {
    var k = durum.izlem, r = window.SINIFLAR[IZLEM_SINIF[k]].renk;
    var ilaclar = window.ILACLAR.filter(function (i) { return i.izlem === k; });
    $('#izlemAlan').innerHTML = '<p class="kucuk" style="margin-bottom:10px">Bu çizelgeyi kullanan ilaçlar: ' +
      ilaclar.map(function (i) { return '<a href="#/ilac/' + i.id + '">' + esc(i.ad) + '</a>'; }).join(' · ') +
      '. İlaca özgü ek satırlar ilaç sayfasında gösterilir.</p>' + matris(window.izlemSablon(k, kitle), r);
  }

  /* ───────────── SAYFA: genel ilkeler ───────────── */
  function dugum(b, s, tur) { return '<div class="akis-dugum ' + (tur || '') + '"><b>' + b + '</b>' + (s ? '<span>' + s + '</span>' : '') + '</div>'; }
  var OK = '<div class="akis-ok"></div>';

  function sayfaIlkeler() {
    var h;
    if (eri()) {
      h = '<section class="kart bolum"><h2>Erişkinde ilaç başlama akışı</h2><div class="alt-baslik">Tanıdan sürdürüme kadar karar basamakları.</div><div class="akis">' +
        dugum('Tanı, işlev kaybı ve hedef belirtiler', 'Eş tanılar, tıbbi nedenler ve kullanılan ilaçlar, madde kullanımı, önceki tedavilere yanıt') + OK +
        dugum('Tedavi seçeneklerini birlikte değerlendirin', 'Psikoterapi, ilaç ya da ikisi birlikte; hastanın tercihi, önceki yanıtlar, ailede ilaç yanıtı öyküsü') + OK +
        dugum('İlaç gerekli mi?', 'Orta–ağır şiddet, belirgin işlev kaybı, nüks öyküsü, psikoterapiye yetersiz yanıt ya da erişim güçlüğü', 'karar') + OK +
        dugum('Başlangıç değerlendirmesi', 'Kilo, BKİ, bel çevresi, kan basıncı, nabız, ilaca özgü tetkikler (metabolik, EKG, böbrek/karaciğer), gebelik olasılığı, başlangıç ölçeği') + OK +
        dugum('Bilgilendirme ve ortak karar', 'Beklenen yarar, etki başlangıç süresi, yan etkiler, kara kutu uyarıları, araç kullanımı, gebelik planı ve emzirme') + OK +
        dugum('Etkin dozla başla, gerekirse basamaklı artır', 'Yaşlı ve hassas hastada düşük başla, yavaş artır; her vizitte tek değişiklik') + OK +
        dugum('Yeterli doz ve sürede yanıt var mı?', 'Antidepresan 4–8 hf · stimulan 1–2 hf · atomoksetin 6–8 hf · antipsikotik 2–6 hf', 'karar') +
        '<div class="akis-dal"><div class="akis-kol"><span class="dal-etiket">Evet</span>' +
        dugum('Sürdürüm', 'Etkin doz, düzenli izlem; depresyonda remisyondan sonra en az 6–12 ay, yineleyen dönemlerde daha uzun', 'son') + OK + dugum('Kesmeyi planla', 'Stabil dönemde, kademeli azaltım, nüks izlemi', 'son') + '</div>' +
        '<div class="akis-kol"><span class="dal-etiket">Hayır / kısmi</span>' +
        dugum('Yeniden değerlendir', 'Tanı doğru mu? Uyum? Doz ve süre yeterli mi? Eş tanı, madde kullanımı, etkileşim, ilaç düzeyi?', 'dikkat') + OK + dugum('Dozu optimize et → ilacı değiştir → güçlendir / birleştir', 'Değişim planlayıcıyı kullanın', 'dikkat') + '</div></div>' +
        '</div></section>';

      h += '<section class="kart bolum"><h2>Erişkin psikofarmakolojisinin temel ilkeleri</h2><div class="alt-baslik">Doğru tanı, yeterli doz ve süre, ölçerek izlem.</div><div class="ilke-izgara">' +
        [
          ['artir', 'Yeterli doz, yeterli süre', 'Yanıtsızlığın en sık nedenleri yetersiz doz, yetersiz süre ve uyumsuzluktur; ilacı değiştirmeden önce üçünü de doğrulayın.'],
          ['tek', 'Her seferinde tek değişiklik', 'Doz ve ilaç değişikliklerini üst üste bindirmeyin; etkiyi ve yan etkiyi hangi değişikliğe bağlayacağınızı bilin.'],
          ['olc', 'Ölçerek izleyin', 'Ölçüm temelli bakım: başlangıçta ve takipte standart ölçek (PHQ-9, GAD-7, YMRS vb.), metabolik ve yapılandırılmış yan etki izlemi.'],
          ['saat', 'İleri yaş', 'Böbrek ve karaciğer klirensi azalır, ilaç duyarlılığı artar: düşük başlayın, yavaş artırın. Antikolinerjik yük, benzodiazepinler ve düşme riskine dikkat (Beers ölçütleri).'],
          ['kalp', 'Eş hastalık ve çoklu ilaç', 'Kardiyovasküler, metabolik, böbrek ve karaciğer hastalıklarını ve eş ilaçları gözden geçirin; CYP etkileşimleri ve QT uzatan kombinasyonlar için CYP haritasına bakın.'],
          ['belge', 'Gebelik ve emzirme', 'Çocuk doğurma potansiyeli olan her hastada gebelik planını sorun. Valproat ve karbamazepin teratojendir; valproat gebelik önleme programı olmadan önerilmez.'],
          ['el', 'İlaç tek başına değil', 'Çoğu bozuklukta ilaç; psikoterapi, psikoeğitim ve sosyal destekle birlikte en etkilidir.'],
          ['azalt', 'Kesmeyi baştan konuşun', 'Tedavi süresini ve kesme ölçütlerini baştan belirleyin; hastayı ilacı kendi başına aniden kesmemesi konusunda uyarın.']
        ].map(function (x) { return '<div class="ilke"><div class="simge">' + SIMGE[x[0]] + '</div><b>' + x[1] + '</b><p>' + x[2] + '</p></div>'; }).join('') + '</div></section>';
    } else {
      h = '<section class="kart bolum"><h2>Çocuk ve ergende ilaç başlama akışı</h2><div class="alt-baslik">Tanıdan sürdürüme kadar karar basamakları.</div><div class="akis">' +
      dugum('Tanı, işlevsellik kaybı ve hedef belirtiler', 'Eş tanılar, tıbbi nedenler, aile öyküsü, daha önceki tedaviler') + OK +
      dugum('Psikososyal müdahale değerlendirmesi', 'Psikoeğitim, ebeveyn eğitimi, BDT, okul düzenlemeleri: tek başına yeterli mi, ilaçla birlikte mi?') + OK +
      dugum('İlaç gerekli mi?', 'Orta–ağır şiddet, işlev kaybı, psikososyal müdahaleye yetersiz yanıt', 'karar') + OK +
      dugum('Başlangıç değerlendirmesi', 'Boy, kilo, BKİ, kan basıncı, nabız, kardiyak öykü, ilaca özgü tetkikler, başlangıç ölçeği') + OK +
      dugum('Bilgilendirme ve onam', 'Beklenen yarar, etki başlangıç süresi, yan etkiler, kara kutu uyarıları, endikasyon dışı kullanım; çocuğun rızası') + OK +
      dugum('Düşük dozla başla, basamaklı artır', 'Her vizitte tek değişiklik; yan etkiyi ve yanıtı ölçerek ilerle') + OK +
      dugum('Yeterli doz ve sürede yanıt var mı?', 'Antidepresan 4–8 hf · stimulan 1–2 hf · atomoksetin 6–8 hf · antipsikotik 2–6 hf', 'karar') +
      '<div class="akis-dal"><div class="akis-kol"><span class="dal-etiket">Evet</span>' +
      dugum('Sürdürüm', 'Etkin en düşük doz, düzenli izlem, 6–12 ay stabil dönem', 'son') + OK + dugum('Kesmeyi planla', 'Düşük stresli dönemde, kademeli azaltım, nüks izlemi', 'son') + '</div>' +
      '<div class="akis-kol"><span class="dal-etiket">Hayır / kısmi</span>' +
      dugum('Yeniden değerlendir', 'Tanı doğru mu? Uyum? Doz ve süre yeterli mi? Eş tanı, stresör, madde kullanımı?', 'dikkat') + OK + dugum('Dozu optimize et → ilacı değiştir → güçlendir', 'Değişim planlayıcıyı kullanın', 'dikkat') + '</div></div>' +
      '</div></section>';

    h += '<section class="kart bolum"><h2>Pediatrik psikofarmakolojinin temel ilkeleri</h2><div class="alt-baslik">Çocuklar küçük erişkinler değildir.</div><div class="ilke-izgara">' +
      [
        ['artir', 'Düşük başla, yavaş artır, hedefe ulaş', 'Düşük başlangıç tolerabiliteyi artırır; ancak yetersiz dozda kalmak yanıtsızlığın en sık nedenlerindendir.'],
        ['saat', 'Farmakokinetik farklıdır', 'Çocuklarda kg başına karaciğer klirensi yüksek, yarı ömür kısadır: kg başına daha yüksek doz veya bölünmüş doz gerekebilir. Ergenlikte erişkine yaklaşır.'],
        ['el', 'İlaç tek başına değil', 'Çoğu bozuklukta ilaç; psikoeğitim, psikoterapi ve okul/aile müdahaleleriyle birlikte en etkilidir.'],
        ['belge', 'Onay ve endikasyon dışı kullanım', 'Pek çok ilaç çocukta endikasyon dışıdır. Ebeveynin aydınlatılmış onamı ve çocuğun rızası kayıt altına alınmalı; gerekli başvurular yapılmalıdır.'],
        ['tek', 'Her seferinde tek değişiklik', 'Doz ve ilaç değişikliklerini üst üste bindirmeyin; etkiyi ve yan etkiyi hangi değişikliğe bağlayacağınızı bilin.'],
        ['olc', 'Ölçerek izleyin', 'Başlangıçta ve takipte standart ölçek, büyüme eğrisi (boy/kilo persentili) ve yapılandırılmış yan etki sorgusu kullanın.'],
        ['kalp', 'Yan etki duyarlılığı yüksektir', 'SSRI ile aktivasyon, antipsikotikle kilo artışı/metabolik etki ve distoni, benzodiazepinle disinhibisyon çocuklarda daha sıktır.'],
        ['azalt', 'Kesmeyi baştan konuşun', 'Tedavi süresini ve kesme ölçütlerini ilk görüşmede belirleyin; aileyi ilacı kendi başına aniden kesmemesi konusunda uyarın.']
      ].map(function (x) { return '<div class="ilke"><div class="simge">' + SIMGE[x[0]] + '</div><b>' + x[1] + '</b><p>' + x[2] + '</p></div>'; }).join('') + '</div></section>';
    }

    h += '<section class="kart bolum"><h2>Antidepresan tedavisinin evreleri</h2><div class="alt-baslik">Depresyon ve anksiyete bozukluklarında tedavi süresi.</div>' +
      '<div class="zaman-seridi"><div><b>Akut evre</b>6–12 hafta · yanıt ve remisyon</div><div><b>Devam evresi</b>Remisyondan sonra 6–12 ay · aynı dozda</div><div><b>Kesme</b>2–8+ hafta · kademeli</div></div>' +
      '<ul class="notlar"><li>İlk 4 hafta haftalık temas: intihar düşüncesi, aktivasyon ve yan etki sorgusu.</li><li>4. haftada hiç yanıt yoksa dozu artırın; yeterli dozda 8 haftada yanıt yoksa ilacı değiştirin.</li>' +
      (eri() ? '<li>İki yeterli denemeye yanıtsızlıkta güçlendirme (ör. aripiprazol, lityum) veya kombinasyon değerlendirin; psikoterapi eklemek yanıtı artırır.</li><li>Üç ve daha fazla dönem geçirenlerde sürdürüm tedavisini yıllarca, gerekirse süresiz düşünün.</li>'
        : '<li>İkinci SSRI\'a geçerken BDT eklenmesi yanıtı artırır (dirençli ergen depresyonu).</li>') +
      '<li>Kesme sonrası ilk 2–3 ay nüks açısından izleyin.</li></ul></section>';

    h += '<section class="kart bolum"><h2>Kesilme belirtilerini tanıma</h2><div class="alt-baslik">Antidepresan kesilme sendromu: ilacı azalttıktan 1–4 gün sonra başlar, genellikle 1–3 haftada geçer.</div><div class="harf-izgara">' +
      [['G', 'Grip benzeri', 'Halsizlik, kas ağrısı, terleme, baş ağrısı'], ['U', 'Uyku bozukluğu', 'Uykusuzluk, canlı rüyalar, kâbus'], ['B', 'Bulantı', 'Bulantı, kusma, ishal'],
        ['D', 'Denge sorunu', 'Baş dönmesi, sersemlik, vertigo'], ['D', 'Duyusal belirtiler', 'Elektrik çarpması hissi, parestezi'], ['A', 'Aşırı uyarılmışlık', 'Anksiyete, irritabilite, ajitasyon']]
        .map(function (x) { return '<div class="harf"><div class="h">' + x[0] + '</div><b>' + x[1] + '</b><span>' + x[2] + '</span></div>'; }).join('') + '</div>' +
      '<div class="cagri bilgi">' + SIMGE.bilgi + '<div><b>Kesilme mi, nüks mü?</b> Kesilme belirtileri erken başlar, bedensel belirtiler ön plandadır ve ilaç yeniden verildiğinde 24–48 saatte düzelir. Nüks genellikle haftalar sonra, özgün hastalık belirtileriyle ve yavaş gelişir.</div></div></section>';

    h += '<section class="kart bolum"><h2>Yarı ömür karşılaştırması</h2><div class="alt-baslik">Uzun yarı ömür: kesilme belirtisi daha az, ancak arınma ve etkileşim süresi daha uzun. Logaritmik ölçek.</div>' + yariOmurGrafik() + '</section>';

    h += '<section class="kart bolum"><h2>Acil durumları tanıma</h2><div class="alt-baslik">' + (eri() ? 'Hastaya ve yakınlarına öğretilmesi gereken' : 'Aileye ve gence öğretilmesi gereken') + ' alarm belirtileri ve ilk yaklaşım.</div><div class="ilke-izgara">' +
      [
        ['Serotonin sendromu', 'Ajitasyon, tremor, klonus (spontan, uyarılabilir, oküler), hiperrefleksi, terleme, ishal, ateş, midriyazis. Saatler içinde gelişir.', 'Serotonerjik ilaçları kesin; destek tedavisi, benzodiazepin; ağır olguda siproheptadin ve acil servis.'],
        ['Nöroleptik malign sendrom', 'Kas rijiditesi, yüksek ateş, bilinç değişikliği, otonom dengesizlik; CK ve lökosit yüksekliği. Günler içinde gelişir.', 'Antipsikotiği kesin; acil yatış, hidrasyon, soğutma, yoğun bakım değerlendirmesi.'],
        ['Akut distoni', 'Boyun, çene, dil kasılması, okülojirik kriz; nadiren laringospazm. İlk günlerde, genç erkeklerde sık.', eri() ? 'Biperiden 2,5–5 mg IM/IV veya difenhidramin 25–50 mg IM/IV; dakikalar içinde düzelir, sonrasında doz/ilaç gözden geçirilir.' : 'Biperiden 0,04 mg/kg IM/IV veya difenhidramin 1 mg/kg (maks. 50 mg); dakikalar içinde düzelir, sonrasında doz/ilaç gözden geçirilir.'],
        ['Lityum toksisitesi', 'Kusma, ishal, kaba tremor, ataksi, dizartri, uyuşukluk, konfüzyon, nöbet.', 'İlacı durdurun; acil lityum düzeyi, böbrek işlevi, elektrolit; hidrasyon; ağır olguda hemodiyaliz.'],
        ['Ağır deri reaksiyonu', 'Ateş ve halsizlikle birlikte yaygın döküntü, mukoza tutulumu (ağız, göz, genital), deride soyulma, lenfadenopati. Lamotrijin, karbamazepin.', 'İlacı hemen kesin ve yeniden başlamayın; ' + (eri() ? 'acil dermatoloji değerlendirmesi.' : 'acil dermatoloji/pediatri değerlendirmesi.')],
        ['Agranülositoz', 'Ateş, boğaz ağrısı, ağız içi yaralar, enfeksiyon bulguları. Klozapin, karbamazepin; nadiren mirtazapin.', 'Acil hemogram; nötrofil < 1500/mm³ ise ilacı kesin, hematoloji.'],
        ['Aktivasyon ve mani kayması', 'Uykusuzluk, huzursuzluk, dürtüsellik, irritabilite (aktivasyon); uyku gereksiniminde azalma, öfori, hızlı konuşma (mani). SSRI/SNRI başlangıcında.', 'Dozu azaltın veya kesin; intihar riskini değerlendirin; mani bulgularında bipolar bozukluk açısından yeniden değerlendirin.'],
        ['Priapizm', '4 saatten uzun süren ağrılı ereksiyon. Trazodon, antipsikotikler, nadiren atomoksetin ve stimulanlar.', 'Acil üroloji başvurusu; ilacı kesin.']
      ].map(function (x) { return '<div class="ilke acil"><b>' + x[0] + '</b><p>' + x[1] + '</p><div class="ilk-adim"><b style="display:inline">İlk adım:</b> ' + x[2] + '</div></div>'; }).join('') + '</div></section>';

    h += gebelikBolumu();
    icerik.innerHTML = h;
  }

  function yariOmurGrafik() {
    var mn = Math.log(0.5), mx = Math.log(240);
    var p = function (s) { return Math.max(0, Math.min(100, (Math.log(s) - mn) / (mx - mn) * 100)); };
    var sirali = window.ILACLAR.slice().sort(function (a, b) { return b.t12s - a.t12s; });
    var h = '<div class="lejant" style="margin-bottom:10px">' + SINIF_SIRA.map(function (k) { return '<span><i style="--renk:' + window.SINIFLAR[k].renk + ';height:9px;width:9px;border-radius:50%"></i>' + window.SINIFLAR[k].ad + '</span>'; }).join('') + '</div>';
    h += '<div class="yo-liste"><div></div><div class="yo-eksen">' + [[1, '1 sa'], [6, '6 sa'], [24, '1 gün'], [72, '3 gün'], [168, '7 gün']].map(function (t) { return '<span style="left:' + p(t[0]) + '%">' + t[1] + '</span>'; }).join('') + '</div><div></div>';
    sirali.forEach(function (i) {
      var d = i.t12s >= 48 ? G.fmt(Math.round(i.t12s / 24 * 10) / 10) + ' gün' : G.fmt(i.t12s) + ' saat';
      h += '<div><a href="#/ilac/' + i.id + '">' + esc(i.ad) + '</a></div><div class="yo-ray"><i class="yo-nokta" style="left:' + p(i.t12s) + '%;--sinif:' + renk(i) + '" data-ipucu="' + esc('<b>' + i.ad + '</b>' + i.t12) + '"></i></div><div class="deger">~' + d + '</div>';
    });
    return h + '</div>';
  }

  /* ───────────── gebelik, emzirme, kontrasepsiyon (uyarlama eki) ─────────────
     Yalnızca bu uyarlamada okunan ürün bilgilerindeki ifadeleri içerir; liste eksiktir. */
  var GEBELIK = [
    ['valproat', 'Valproat', 'Doğumsal malformasyon yaklaşık %11, nörogelişimsel bozukluk %30–40\'a kadar; gebelik yaşına göre düşük doğum ağırlığı. ABD kutulu uyarısı: nöral tüp defekti ve zekâ puanında düşme. Migren profilaksisinde gebelikte kontrendike.', 'Okunamadı.', 'İngiltere: 55 yaş altı kadın ve kız çocukta yalnızca iki uzman başka seçenek olmadığını belgelerse başlanır. Gebelik önleme programı: tedavi öncesi negatif gebelik testi; kesintisiz etkili kontrasepsiyon (tercihen rahim içi araç ya da implant, ya da bariyer içeren iki yöntem); yılda bir risk onam formu ve uzman değerlendirmesi. Menarşta uzmana yeniden yönlendirme. 55 yaş altı erkekte de yeni başlama iki uzman koşuluna bağlıdır. ABD: folik asit desteği.', 'emc Epilim, 10/2026 (ilk bölüm); FDA Depakote, 3/2026'],
    ['topiramat', 'Topiramat', 'Majör malformasyon (yarık dudak-damak dahil) ve gebelik yaşına göre küçük bebek riski artar. İngiltere: migrende gebelikte kontrendike; epilepside başka uygun seçenek yoksa.', 'Okunamadı.', 'İngiltere gebelik önleme programı: gebelik testi; tedavi boyunca ve kesildikten sonra en az 4 hafta etkili kontrasepsiyon; yılda en az bir gözden geçirme; menarşta uzman değerlendirmesi. 200 mg/gün üzerinde hormonal kontraseptif etkinliği azalabilir.', 'emc Topamax, 6/2024; FDA Topamax, 3/2025'],
    ['lamotrijin', 'Lamotrijin', 'Gebelik bölümü okunmadı.', 'Okunmadı.', 'Östrojenli kontraseptif lamotrijin düzeyini yaklaşık %50 düşürür: sürdürüm dozunu 2 katına kadar artırmak gerekebilir; kontraseptif kesilince doz azaltılır.', 'FDA Lamictal, 10/2025'],
    ['karbamazepin', 'Karbamazepin', 'Etikette "gebelikte kullanım" uyarısı vardır; rehber kaydı nöral tüp defekti riskini anar. Ayrıntı okunamadı.', 'Okunamadı.', 'Rehber kaydı: hormonal kontraseptif düzeyini düşürür; ek yöntem gerekir.', 'FDA Tegretol, 2025 (ilk bölüm)'],
    ['okskarbazepin', 'Okskarbazepin', 'Gebelikte nöbet denetimi için yakın izlem ve doğum sonrası takip önerilir.', 'Okunamadı.', 'Hormonal kontraseptif etkinliği azalabilir: ek yöntem önerin.', 'FDA Trileptal, 9/2025'],
    ['lityum', 'Lityum', 'Başlamadan önce gebelik durumu değerlendirilir. Rehber kaydı kardiyak malformasyon (Ebstein) riskini anar; ayrıntı okunamadı.', 'Okunamadı.', '—', 'FDA lityum, 10/2022 (ilk bölüm)'],
    ['gabapentin', 'Gabapentin', 'İlk üç ayda 1700\'den fazla maruziyeti içeren Nordik çalışmada majör malformasyon riskinde artış gösterilmemiştir. Yenidoğanda kesilme belirtileri bildirilmiştir; opioidle birlikte maruziyette risk artabilir.', 'Süte geçer; yalnızca yarar riski açıkça aşıyorsa.', 'Hormonal kontraseptiflerle etkileşmez.', 'emc Neurontin, 2/2026; FDA Neurontin, 4/2025'],
    ['sertralin', 'Sertralin (SSRI)', 'Yarar riski aşmadıkça önerilmez. Geniş veride doğumsal malformasyon kanıtı yok. Son üç ayda kullanımda yenidoğanı gözleyin: solunum sıkıntısı, apne, nöbet, hipoglisemi, tonus değişikliği, irritabilite, beslenme güçlüğü (çoğu ilk 24 saatte). Yenidoğanın kalıcı pulmoner hipertansiyonu SSRI ile yaklaşık 1000 gebelikte 5 (genel toplumda 1–2). Doğumdan önceki ayda kullanımda doğum sonrası kanama riski artar (2 katın altında).', 'Süte geçer; bebekte düzey çoğunlukla ihmal edilebilir. Yarar riski aşmadıkça önerilmez.', '—', 'emc Sertraline 50 mg, 6/2026'],
    ['fluoksetin', 'Fluoksetin (SSRI)', 'Klinik durum tedaviyi gerektirmedikçe ve fetal riski haklı çıkarmadıkça kullanılmaz; gebelikte ani kesmeyin. İlk üç ayda kullanımda bazı çalışmalar kardiyovasküler defekt riskinde artış düşündürür: yaklaşık 100 gebelikte 2 (genel toplumda 1). Geç gebelikte yenidoğanda irritabilite, tremor, hipotoni, sürekli ağlama, beslenme ve uyku güçlüğü. Kalıcı pulmoner hipertansiyon SSRI ile yaklaşık 1000 gebelikte 5 (genel toplumda 1–2).', 'Okunamadı.', '—', 'emc Fluoxetine 20 mg, 6/2026 (bölümün sonu okunamadı)'],
    ['aripiprazol', 'Aripiprazol', 'Yeterli kontrollü çalışma yok; yalnızca beklenen yarar fetal riski açıkça haklı çıkarıyorsa. Doğumsal anomali bildirilmiş, nedensellik gösterilmemiştir. Son üç ayda maruz kalan yenidoğanda ekstrapiramidal ve kesilme belirtileri: ajitasyon, hipertoni, hipotoni, tremor, uyuklama, solunum sıkıntısı, beslenme bozukluğu; bebeği yakından izleyin.', 'Süte geçer. Emzirmeyi ya da ilacı bırakma kararı yarar tartılarak verilir.', 'Hasta gebelik ya da gebelik planını hekime bildirmelidir.', 'emc Abilify, 4/2026'],
    ['diazepam', 'Benzodiazepinler', 'Gebeliğin geç döneminde kullanımda yenidoğanda sedasyon ve kesilme belirtileri (etiket uyarısı).', 'Diazepam etiketi emzirmeyi önermez.', '—', 'FDA Valium 2023, Ativan 1/2023, Xanax 1/2023, Klonopin 2/2021'],
    ['buprenorfin', 'Buprenorfin / nalokson', 'Yenidoğanda opioid yoksunluk sendromu (etiket uyarısı). Rehber kaydı: tedavi kesilmez, uzmanla planlanır.', 'Okunamadı.', '—', 'FDA Suboxone, 5/2025 (ilk bölüm)'],
    ['sulpirid', 'Sülpirid (antipsikotik sınıf uyarısı)', 'Yarar gerektirmedikçe önerilmez. Gebeliğin son üç ayında maruz kalan yenidoğanda ekstrapiramidal ve kesilme belirtileri: bebeği izleyin.', 'Süte yüksek oranda geçer (anneye göre ayarlanmış dozun %10\'undan fazlası olabilir).', 'Etkili kontrasepsiyon kullanmayan kadında önerilmez.', 'emc Sulpiride, 10/2019'],
    ['mianserin', 'Mianserin', 'Zorlayıcı neden olmadıkça kullanılmaz.', 'Kontrendike.', '—', 'emc Mianserin, 6/2026'],
    ['tetrabenazin', 'Tetrabenazin', 'Gebelikte önerilmez; ABD etiketi hayvan verisine dayanarak fetüse zarar verebileceğini yazar.', 'İngiltere: kontrendike.', 'Kontrasepsiyon kullanmayan çocuk doğurma potansiyeli olan kadında önerilmez.', 'emc Xenazine, 12/2022; FDA Xenazine, 9/2017'],
    ['hidroksizin', 'Hidroksizin', 'Gebeliğin erken döneminde kontrendike (ABD etiketi).', 'Emziren anneye verilmemeli (ABD etiketi).', '—', 'FDA Vistaril, 11/2016'],
    ['biperiden', 'Biperiden', 'Gebelik kategorisi C; yeterli veri yok, yalnızca zorunluysa.', 'Süte geçer: kullanılmamalı ya da emzirmeye ara verilmeli.', 'Çocuk doğurma potansiyeli olan kadında uygun kontrasepsiyon önerilir.', 'Türkiye KÜB\'ü, Akineton 2 mg tablet']
  ];
  function gebelikBolumu() {
    var h = '<section class="kart bolum" id="gebelik"><h2>Gebelik, emzirme ve kontrasepsiyon</h2>' +
      '<div class="alt-baslik">Ergen hastada ilaç seçerken ürün bilgilerinin ne dediği. Yalnızca bu uyarlamada okunan metinlerdeki ifadeler yer alır.</div>' +
      '<div class="cagri uyari">' + SIMGE.uyari + '<div><b>Liste eksiktir.</b> DEHB ilaçları, SSRI\'ların çoğu ve antipsikotiklerin çoğu (risperidon dahil) için gebelik bölümleri okunamadı. Bir ilacın burada bulunmaması güvenli olduğu anlamına gelmez. "Okunamadı" yazan yerlerde ürün bilgisinin ilgili bölümüne bakın. Karar için güncel KÜB ve kadın doğum görüşü esastır.</div></div><div class="geb-liste">';
    GEBELIK.forEach(function (g) {
      var var_ = window.ILACLAR.some(function (i) { return i.id === g[0]; });
      h += '<div class="geb-ilac"><div class="geb-ad">' + (var_ ? '<a href="#/ilac/' + g[0] + '">' + esc(g[1]) + '</a>' : esc(g[1])) + '</div>' +
        '<dl><dt>Gebelik</dt><dd>' + esc(g[2]) + '</dd><dt>Emzirme</dt><dd>' + esc(g[3]) + '</dd><dt>Kontrasepsiyon</dt><dd>' + esc(g[4]) + '</dd></dl>' +
        '<div class="geb-kaynak">Kaynak: ' + esc(g[5]) + '</div></div>';
    });
    return h + '</div></section>';
  }

  /* ───────────── QT özeti (uyarlama eki) ─────────────
     Veri yeni değildir: ilaç kayıtlarındaki göreli QT puanı (profil.qt), uyarı satırları ve notlardan derlenir. */
  function qtBolumu() {
    var duz = function (x) { return typeof x === 'string' ? x : (x && typeof x === 'object' ? (x[kitle] || x.ped || x.eri || '') : ''); };
    var sira = [];
    window.ILACLAR.forEach(function (i) {
      var p = (i.profil && i.profil.qt) || 0;
      var u = (i.uyari || []).map(duz).filter(function (x) { return /QT|torsades|Brugada/i.test(x) && !/^Kontrendikasyon/.test(x); });
      var n = ((i[kitle] && i[kitle].not) || []).map(duz).filter(function (x) { return /EKG|QTc/i.test(x) && !ETIKET_NOT.test(x); });
      if (!p && !u.length) return;
      sira.push({ p: p, i: i, u: u, n: n });
    });
    sira.sort(function (a, b) { return b.p - a.p || a.i.ad.localeCompare(b.i.ad, 'tr'); });
    var baslik = { 3: 'Yüksek', 2: 'Orta', 1: 'Düşük', 0: 'Puan verilmemiş, uyarı var' }, son = null;
    var h = '<section class="kart bolum" id="qt"><h2>QT uzaması: hangi ilaçlarda dikkat</h2>' +
      '<div class="alt-baslik">Rehberdeki göreli QT puanına (0–3) göre sıralı. EKG gerektiren notlar ilaç kayıtlarından alınmıştır.</div>' +
      '<div class="cagri bilgi">' + SIMGE.bilgi + '<div>Puanlar özgün rehberin göreli derecelendirmesidir. Mutlak riski ölçmez ve bu uyarlamada yeniden derecelendirilmemiştir. Risk, iki QT uzatan ilaç birlikte verildiğinde, hipokalemi, hipomagnezemi, bradikardi ve konjenital uzun QT varlığında artar.</div></div>';
    sira.forEach(function (r) {
      if (r.p !== son) { h += (son === null ? '' : '</div>') + '<h3 class="qt-grup qt-' + r.p + '">' + baslik[r.p] + '</h3><div class="qt-liste">'; son = r.p; }
      h += '<div class="qt-ilac" style="--sinif:' + window.SINIFLAR[r.i.sinif].renk + '"><a href="#/ilac/' + r.i.id + '">' + esc(r.i.ad) + '</a>' +
        '<span class="qt-puan" aria-label="QT puanı ' + r.p + ' / 3">' + [1, 2, 3].map(function (k) { return '<i class="' + (k <= r.p ? 'dolu' : '') + '"></i>'; }).join('') + '</span>' +
        (r.u.length ? '<p>' + r.u.map(esc).join(' · ') + '</p>' : '') +
        (r.n.length ? '<p class="qt-ekg"><b>EKG:</b> ' + r.n.map(esc).join(' ') + '</p>' : '') + '</div>';
    });
    return h + (son === null ? '' : '</div>') + '</section>';
  }

  /* ───────────── onay yaşı çizelgesi (uyarlama eki) ─────────────
     Veri yeni değildir: ilaç kayıtlarındaki onay alanı ile TR_KUB.pediatrik listesinden türetilir. */
  var onayDurum = { sinif: 'hepsi', yas: null, fda: true, tr: true };
  function yasAralik(t) {
    t = String(t || '');
    if (/tüm yaşlar|yenidoğandan/i.test(t)) return { min: 0, max: 18 };
    var m = t.match(/(\d+)\s*[–-]\s*(\d+)\s*yaş/);
    if (m) return { min: +m[1], max: Math.min(18, +m[2]) };
    m = t.match(/[≥>]\s*(\d+)\s*(yaş|ay)/);
    if (m) return { min: m[2] === 'ay' ? +m[1] / 12 : +m[1], max: 18 };
    m = t.match(/(\d+)\s*yaş(ından büyük| ve üstü)/);
    if (m) return { min: +m[1], max: 18 };
    if (/^ergen/i.test(t)) return { min: 12, max: 18, yaklasik: true };
    return null;
  }
  function onaySatir(ad, yas) {
    var a = yasAralik(yas), cubuk = '';
    if (a) cubuk = '<span class="yas-ray" aria-hidden="true"><i style="left:' + (a.min / 18 * 100).toFixed(1) + '%;width:' + Math.max(3, (a.max - a.min) / 18 * 100).toFixed(1) + '%"></i></span>';
    var ham = String(yas || 'yaş belirtilmemiş'), ay = ham.search(/ \(|; |, /), kisa = ay > 0 ? ham.slice(0, ay) : ham, ek = ay > 0 ? ham.slice(ay).replace(/^[;, ]+/, '') : '';
    return { a: a, h: '<li><span class="onay-ad">' + esc(ad) + (ek ? '<small class="onay-ek">' + esc(ek) + '</small>' : '') + '</span><span class="onay-yas' + (a ? '' : ' belirsiz') + '">' + esc(kisa) + '</span>' + cubuk + '</li>' };
  }
  function yasUyar(a, y) { return y == null || !a || (a.min <= y && y <= a.max); }
  function onayCiz() {
    var y = onayDurum.yas, grup = {}, sayi = 0, yok = [];
    window.ILACLAR.forEach(function (i) {
      if (onayDurum.sinif !== 'hepsi' && i.sinif !== onayDurum.sinif) return;
      var k = trKub(i);
      var fda = (i.onay || []).map(function (o) { return onaySatir(o[0], o[1]); });
      var tr = ((k && k.pediatrik) || []).map(function (x) { var b = String(x).indexOf(' · '); return b < 0 ? onaySatir(x, '') : onaySatir(x.slice(0, b), x.slice(b + 3)); });
      if (!onayDurum.fda) fda = [];
      if (!onayDurum.tr) tr = [];
      if (!fda.length && !tr.length) { yok.push(i); return; }
      var fdaG = fda.filter(function (r) { return yasUyar(r.a, y); }), trG = tr.filter(function (r) { return yasUyar(r.a, y); });
      if (y != null && !fdaG.length && !trG.length) return;
      sayi++;
      var enAz = Math.min.apply(null, fda.concat(tr).map(function (r) { return r.a ? r.a.min : 99; }));
      var trBos = k && k.ruhsatsiz ? 'Türkiye\'de ruhsatlı ürünü yok' : (y != null && tr.length ? 'Bu yaşta endikasyon yok' : 'Pediatrik endikasyon yok');
      var fdaBos = y != null && fda.length ? 'Bu yaşta onay yok' : 'Pediatrik onay yok';
      (grup[i.sinif] = grup[i.sinif] || []).push({ enAz: enAz, ad: i.ad, h:
        '<div class="onay-ilac"><a class="onay-bas" href="#/ilac/' + i.id + '">' + esc(i.ad) + '</a>' + receteRozet(i) +
        '<div class="onay-iki' + (onayDurum.fda && onayDurum.tr ? '' : ' tek') + '">' +
        (onayDurum.fda ? '<div><div class="onay-kaynak">FDA / Avrupa</div>' + (fdaG.length ? '<ul>' + fdaG.map(function (r) { return r.h; }).join('') + '</ul>' : '<div class="onay-yok">' + fdaBos + '</div>') + '</div>' : '') +
        (onayDurum.tr ? '<div><div class="onay-kaynak">Türkiye KÜB</div>' + (trG.length ? '<ul>' + trG.map(function (r) { return r.h; }).join('') + '</ul>' : '<div class="onay-yok">' + trBos + '</div>') + '</div>' : '') + '</div></div>' });
    });
    if (!onayDurum.fda && !onayDurum.tr) { $('#onayAlan').innerHTML = '<div class="onay-ozet">İki kaynak da kapalı. Yukarıdan FDA / Avrupa ya da Türkiye sekmesini açın.</div>'; return; }
    var kaynakAd = onayDurum.fda && onayDurum.tr ? '' : (onayDurum.fda ? ' (yalnız FDA / Avrupa)' : ' (yalnız Türkiye)');
    var h = '<div class="onay-ozet">' + (y == null ? sayi + ' ilaçta pediatrik onay ya da endikasyon var' + kaynakAd + '.' : y + ' yaşında onayı ya da endikasyonu olan ' + sayi + ' ilaç' + kaynakAd + '.') + '</div>';
    Object.keys(window.SINIFLAR).forEach(function (sk) {
      if (!grup[sk]) return;
      grup[sk].sort(function (a, b) { return a.enAz - b.enAz || a.ad.localeCompare(b.ad, 'tr'); });
      h += '<h3 class="onay-sinif" style="--sinif:' + window.SINIFLAR[sk].renk + '"><i class="nokta"></i>' + window.SINIFLAR[sk].ad + '</h3>' + grup[sk].map(function (g) { return g.h; }).join('');
    });
    if (yok.length) h += '<details class="onay-yoklar"><summary>' + (onayDurum.fda && onayDurum.tr ? 'Pediatrik onayı ve Türkiye\'de pediatrik endikasyonu olmayanlar' : (onayDurum.fda ? 'FDA / Avrupa pediatrik onayı olmayanlar' : 'Türkiye\'de pediatrik endikasyonu olmayanlar')) + ' (' + yok.length + ')</summary><p>' +
      yok.map(function (i) { return '<a href="#/ilac/' + i.id + '">' + esc(i.ad) + '</a>'; }).join(' · ') + '</p></details>';
    $('#onayAlan').innerHTML = h;
  }
  function sayfaOnay() {
    var h = '<section class="kart bolum"><h2>Onay yaşı çizelgesi</h2>' +
      '<div class="alt-baslik">Hangi ilaç, hangi endikasyonda, kaç yaşından itibaren onaylı. Çubuklar 0–18 yaş eksenini gösterir.</div>' +
      '<div class="cagri bilgi">' + SIMGE.bilgi + '<div>Onay yaşı bir kullanım önerisi değildir. Çocuk psikiyatrisinde endikasyon dışı kullanım sıktır. Karar hekimindir. Çizelge bu rehberin ilaç kayıtlarından türetilir, yeni veri içermez. Güncel KÜB\'ü ayrıca kontrol edin.</div></div>' +
      '<div class="cipler" id="onayCip" style="margin:14px 0 12px"><button class="cip aktif" data-k="hepsi">Tümü</button>' +
      Object.keys(window.SINIFLAR).map(function (k) { return '<button class="cip" data-k="' + k + '" style="--sinif:' + window.SINIFLAR[k].renk + '"><i class="nokta"></i>' + window.SINIFLAR[k].ad + '</button>'; }).join('') + '</div>' +
      '<div class="onay-kaynak-sec" id="onayKaynak" role="group" aria-label="Kaynak"><span>Kaynak:</span>' +
      '<button type="button" class="sekme aktif" data-k="fda" aria-pressed="true">FDA / Avrupa</button>' +
      '<button type="button" class="sekme aktif" data-k="tr" aria-pressed="true">Türkiye</button></div>' +
      '<div class="onay-yas-sec"><label for="onayYas">Hastanın yaşı: <b id="onayYasEt">tümü</b></label>' +
      '<input type="range" id="onayYas" min="-1" max="18" step="1" value="-1" aria-describedby="onayYasEt"><button class="cip" id="onayYasSil" type="button">Yaşı temizle</button></div>' +
      '<div id="onayAlan"></div></section>';
    $('#icerik').innerHTML = h;
    onayDurum = { sinif: 'hepsi', yas: null, fda: true, tr: true };
    onayCiz();
    $('#onayKaynak').onclick = function (e) {
      var b = e.target.closest('.sekme'); if (!b) return;
      onayDurum[b.dataset.k] = !onayDurum[b.dataset.k];
      b.classList.toggle('aktif', onayDurum[b.dataset.k]); b.setAttribute('aria-pressed', onayDurum[b.dataset.k]);
      onayCiz();
    };
    $('#onayCip').onclick = function (e) {
      var b = e.target.closest('.cip'); if (!b) return;
      onayDurum.sinif = b.dataset.k;
      Array.prototype.forEach.call(this.querySelectorAll('.cip'), function (c) { c.classList.toggle('aktif', c === b); });
      onayCiz();
    };
    var kay = $('#onayYas');
    kay.oninput = function () { var v = +kay.value; onayDurum.yas = v < 0 ? null : v; $('#onayYasEt').textContent = v < 0 ? 'tümü' : v + ' yaş'; onayCiz(); };
    $('#onayYasSil').onclick = function () { kay.value = -1; kay.oninput(); };
  }

  /* ───────────── yönlendirici ───────────── */
  function yonlendir() {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    var sayfa = 'giris';
    if (p[0] === 'ilac') { sayfa = 'ilaclar'; sayfaIlac(p[1]); }
    else if (p[0] === 'ilaclar') { sayfa = 'ilaclar'; sayfaIlaclar(p[1]); }
    else if (p[0] === 'secici') { sayfa = 'secici'; if (window.PR_ARACLAR && window.PR_ARACLAR.sayfaSecici) window.PR_ARACLAR.sayfaSecici(p[1]); }
    else if (p[0] === 'degisim') { sayfa = 'degisim'; sayfaDegisim(p[1], p[2]); }
    else if (p[0] === 'izlem') { sayfa = 'izlem'; sayfaIzlem(); }
    else if (p[0] === 'ilkeler') { sayfa = 'ilkeler'; sayfaIlkeler(); }
    else if (p[0] === 'depo') { sayfa = 'depo'; sayfaDepo(); }
    else if (p[0] === 'cyp') { sayfa = 'cyp'; sayfaCyp(p[1]); }
    else if (p[0] === 'onay') { sayfa = 'onay'; sayfaOnay(); }
    else if (p[0] === 'calismalar') { sayfa = 'calismalar'; if (window.PR_ARACLAR && window.PR_ARACLAR.sayfaCalismalar) window.PR_ARACLAR.sayfaCalismalar(p[1]); }
    else { sayfa = 'giris'; sayfaGiris(); }
    Array.prototype.forEach.call(document.querySelectorAll('#gezinti a'), function (a) { a.classList.toggle('aktif', a.dataset.sayfa === sayfa); });
    var gz = $('#gezinti'), ak = $('#gezinti a.aktif');
    if (ak && gz.scrollWidth > gz.clientWidth) gz.scrollLeft = ak.offsetLeft - gz.offsetLeft - 16; // yatay kaydırmalı gezintide etkin sayfa görünür kalsın
    var hedef = p[0] === 'depo' && p[1] ? document.getElementById('depo-' + p[1]) : null;
    if (p[0] === 'cyp' && p[1] && document.getElementById('harita')) hedef = document.getElementById('harita');
    if (hedef) hedef.scrollIntoView({ behavior: 'auto', block: 'start' });
    else if (!(sayfa === 'cyp' && oncekiSayfa === 'cyp')) window.scrollTo(0, 0);
    oncekiSayfa = sayfa;
    try { window.dispatchEvent(new CustomEvent('pr:render', { detail: { sayfa: sayfa, id: p[1] || '' } })); } catch (e) {}
  }
  var oncekiSayfa = null;
  window.addEventListener('hashchange', yonlendir);

  /* ───────────── ipucu (tooltip) ───────────── */
  var ipucu = $('#ipucu');
  document.addEventListener('mousemove', function (e) {
    var el = e.target.closest ? e.target.closest('[data-ipucu]') : null;
    if (!el) { ipucu.hidden = true; return; }
    ipucu.innerHTML = el.getAttribute('data-ipucu');
    ipucu.hidden = false;
    var w = ipucu.offsetWidth, x = Math.min(window.innerWidth - w - 8, e.clientX + 14), y = e.clientY + 16;
    if (y + ipucu.offsetHeight > window.innerHeight - 8) y = e.clientY - ipucu.offsetHeight - 10;
    ipucu.style.left = Math.max(8, x) + 'px'; ipucu.style.top = y + 'px';
  });

  /* ───────────── tema (3 tema döngüsü js/ek-klinik.js tarafından yönetilir) ───────────── */
  if (!$('#temaDugme').onclick) {
    $('#temaDugme').onclick = function () {
      var simdi = kok.getAttribute('data-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var yeni = simdi === 'dark' ? 'light' : 'dark';
      kok.setAttribute('data-theme', yeni);
      try { localStorage.setItem('pr-tema', yeni); } catch (e) {}
    };
  }

  /* üst bar yüksekliği (sarma ve tasarıma göre değişir): yapışkan bölüm gezintisi bunun altına oturur */
  var ust = $('.ust');
  function ustOlc() { kok.style.setProperty('--ust-h', ust.getBoundingClientRect().height + 'px'); }
  if (window.ResizeObserver) new ResizeObserver(ustOlc).observe(ust);
  ustOlc();

  /* ───────────── tasarım (klasik / bauhaus / isvicre / farmakope) ───────────── */
  var tDugme = $('#tasarimDugme'), tMenu = $('#tasarimMenu');
  function tasarimIsaretle() {
    var t = kok.getAttribute('data-tasarim') || 'klasik';
    Array.prototype.forEach.call(tMenu.querySelectorAll('[data-tasarim]'), function (b) { b.setAttribute('aria-checked', b.dataset.tasarim === t ? 'true' : 'false'); });
  }
  function menuKapat(odakGeri) {
    tMenu.hidden = true; tDugme.setAttribute('aria-expanded', 'false');
    if (odakGeri) tDugme.focus();
  }
  tDugme.onclick = function (e) {
    e.stopPropagation();
    var ac = tMenu.hidden;
    tMenu.hidden = !ac; tDugme.setAttribute('aria-expanded', ac ? 'true' : 'false');
    if (ac) { tasarimIsaretle(); (tMenu.querySelector('[aria-checked="true"]') || tMenu.querySelector('button')).focus(); }
  };
  tMenu.onclick = function (e) {
    var b = e.target.closest('[data-tasarim]'); if (!b) return;
    var t = b.dataset.tasarim;
    if (t === 'klasik') kok.removeAttribute('data-tasarim'); else kok.setAttribute('data-tasarim', t);
    try { localStorage.setItem('pr-tasarim', t); } catch (er) {}
    tasarimIsaretle(); menuKapat(true);
  };
  tMenu.onkeydown = function (e) {
    var d = Array.prototype.slice.call(tMenu.querySelectorAll('button')), n = d.indexOf(document.activeElement);
    if (e.key === 'Escape') { e.preventDefault(); menuKapat(true); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); d[(n + (e.key === 'ArrowDown' ? 1 : d.length - 1)) % d.length].focus(); }
  };
  document.addEventListener('click', function (e) { if (!tMenu.hidden && !e.target.closest('.tasarim-sec')) menuKapat(false); });

  /* ───────────── hasta grubu (çocuk-ergen / erişkin) ───────────── */
  var kSec = $('#kitleSec');
  function kitleIsaretle() {
    Array.prototype.forEach.call(kSec.querySelectorAll('[data-kitle]'), function (b) { b.setAttribute('aria-checked', b.dataset.kitle === kitle ? 'true' : 'false'); });
  }
  function kitleUygula(k) {
    kitle = k === 'eri' ? 'eri' : 'ped';
    durum.yas = kitle;
    if (kitle === 'eri') durum.onayli = false;
    kok.setAttribute('data-kitle', kitle);
    try { localStorage.setItem('pr-kitle', kitle); } catch (e) {}
    kitleIsaretle();
    var y = window.scrollY;
    yonlendir();
    window.scrollTo(0, y);
  }
  kSec.onclick = function (e) {
    var b = e.target.closest('[data-kitle]');
    if (b && b.dataset.kitle !== kitle) kitleUygula(b.dataset.kitle);
  };
  kSec.onkeydown = function (e) { // radyo grubu: oklarla seçim
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(e.key) < 0) return;
    e.preventDefault();
    var y = kitle === 'ped' ? 'eri' : 'ped';
    kitleUygula(y);
    kSec.querySelector('[data-kitle="' + y + '"]').focus();
  };
  kitleIsaretle();

  /* ───────────── ilk açılış: hasta grubu ve tasarım seçimi ───────────── */
  function karsilama() {
    var secilen = null, onceOdak = document.activeElement;
    var kart = function (k, simge, baslik, metin) {
      return '<button type="button" role="radio" aria-checked="false" class="kitle-kart" data-kitle="' + k + '"><span class="kitle-simge">' + simge + '</span>' +
        '<span><b>' + baslik + '</b><small>' + metin + '</small></span></button>';
    };
    var d = document.createElement('div');
    d.className = 'karsilama';
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'karsilamaBaslik');
    d.innerHTML = '<div class="karsilama-ic kart">' +
      '<div class="karsilama-bas"><h2 id="karsilamaBaslik">Psikofarmakoloji Rehberi</h2>' +
      '<p>Başlamadan önce rehberi kendi pratiğinize göre ayarlayın. Bu seçimleri daha sonra üst bardan değiştirebilirsiniz.</p></div>' +
      '<div class="karsilama-adim"><span class="no">1</span>Hangi hasta grubuyla çalışıyorsunuz?</div>' +
      '<div class="kitle-kartlar" role="radiogroup" aria-label="Hasta grubu">' +
      kart('ped', SIMGE.aile, 'Çocuk ve ergen psikiyatrisi', 'Pediatrik doz şemaları ve FDA onay yaşları, büyüme izlemi, aile ve okul odaklı ilkeler') +
      kart('eri', SIMGE.eriskin, 'Erişkin psikiyatrisi', 'Erişkin doz şemaları ve onaylı endikasyonlar, metabolik ve kardiyak izlem, ileri yaş ve gebelik notları') +
      '</div><p class="kucuk karsilama-not">İki yaş grubunun doz şemaları her ilaç sayfasında yer alır; seçiminiz öne çıkan bilgileri belirler.</p>' +
      '<div class="karsilama-adim"><span class="no">2</span>Görünümü seçin</div>' +
      '<div class="tasarim-kartlar" role="radiogroup" aria-label="Tasarım">' +
      Array.prototype.map.call(tMenu.querySelectorAll('[data-tasarim]'), function (b) {
        return '<button type="button" role="radio" class="tasarim-kart" data-tasarim="' + b.dataset.tasarim + '" aria-checked="false">' + b.innerHTML + '</button>';
      }).join('') + '</div>' +
      '<div class="karsilama-alt"><span class="kucuk" id="karsilamaIpucu">Devam etmek için hasta grubunu seçin.</span>' +
      '<button type="button" class="cip aktif karsilama-tamam" id="karsilamaTamam" disabled>Rehberi aç →</button></div></div>';
    document.body.appendChild(d);
    document.body.classList.add('pencere-acik');

    function isaretle() {
      var t = kok.getAttribute('data-tasarim') || 'klasik';
      Array.prototype.forEach.call(d.querySelectorAll('.tasarim-kart'), function (b) { b.setAttribute('aria-checked', b.dataset.tasarim === t ? 'true' : 'false'); });
      Array.prototype.forEach.call(d.querySelectorAll('.kitle-kart'), function (b) { b.setAttribute('aria-checked', b.dataset.kitle === secilen ? 'true' : 'false'); });
      $('#karsilamaTamam').disabled = !secilen;
      $('#karsilamaIpucu').textContent = secilen ? (secilen === 'eri' ? 'Erişkin' : 'Çocuk ve ergen') + ' görünümüyle açılacak.' : 'Devam etmek için hasta grubunu seçin.';
    }
    function kapat() {
      document.body.classList.remove('pencere-acik');
      d.remove();
      kitleUygula(secilen);
      ilkSecim = false;
      if (onceOdak && onceOdak.focus && onceOdak !== document.body) onceOdak.focus(); else kSec.querySelector('[aria-checked="true"]').focus();
    }
    d.onclick = function (e) {
      var k = e.target.closest('.kitle-kart'), t = e.target.closest('.tasarim-kart');
      if (k) { secilen = k.dataset.kitle; isaretle(); }
      if (t) { // seçilen tasarım arka planda hemen uygulanır (önizleme)
        if (t.dataset.tasarim === 'klasik') kok.removeAttribute('data-tasarim'); else kok.setAttribute('data-tasarim', t.dataset.tasarim);
        try { localStorage.setItem('pr-tasarim', t.dataset.tasarim); } catch (er) {}
        isaretle(); tasarimIsaretle();
      }
      if (e.target.closest('#karsilamaTamam') && secilen) kapat();
    };
    d.onkeydown = function (e) {
      if (e.key === 'Enter' && secilen && e.target.closest('.kitle-kart')) { e.preventDefault(); kapat(); return; }
      if (e.key !== 'Tab') return; // odak pencerenin içinde kalsın
      var o = Array.prototype.filter.call(d.querySelectorAll('button'), function (b) { return !b.disabled; });
      var i = o.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); o[o.length - 1].focus(); }
      else if (!e.shiftKey && i === o.length - 1) { e.preventDefault(); o[0].focus(); }
    };
    isaretle();
    d.querySelector('.kitle-kart').focus();
  }

  yonlendir();
  if (ilkSecim) karsilama();
})();

/* GitHub Pages üzerinde ← Rehberler bağlantısını GitHub giriş vitrinine yönlendir */
(function(){if(typeof location==="undefined"||!location.hostname.endsWith("github.io"))return;var fn=function(){document.querySelectorAll('a[href*="miracbarisusta.com/rehberler"]').forEach(function(a){a.href="https://github.com/hypothermia15#rehberler";});};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn();})();
