#!/usr/bin/env node
/**
 * Psikofarmakoloji Rehberi — Klinik veri ve geçiş motoru doğrulayıcısı (sıfır bağımlılık).
 *
 * Kullanım:
 *   node tools/dogrula.mjs [repo_koku]
 *
 * Kontroller:
 *   1. Tüm veri-*.js ve degisim.js dosyalarının hatasız yürütülmesi.
 *   2. 71 ilaçta benzersiz id, geçerli sınıf (SINIFLAR), geçerli izlem şablonu (IZLEM), zorunlu alanlar.
 *   3. METAB (71 ilaç) birebir eşleşmesi ve tüm CYP enzim adlarının CYP_SIRA içinde yer alması.
 *   4. TR_KUB anahtarlarının ILACLAR içinde var olması; eksik KÜB kayıtlarının uyarılması.
 *   5. DEPOLAR (8 depo form) şema bütünlüğü.
 *   6. Degisim.planla(a, b) geçiş motorunun tüm uygun ilaç çiftlerinde hatasız çalışması.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(process.argv[2] || path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..'));
const jsDir = path.join(root, 'js');

const VERI_DOSYALARI = [
  'veri-temel.js',
  'veri-antidepresan.js',
  'veri-dehb.js',
  'veri-antipsikotik.js',
  'veri-diger.js',
  'veri-yardimci.js',
  'veri-metabolizma.js',
  'veri-ek.js',
  'veri-depo.js',
  'veri-turkiye.js',
  'degisim.js',
  'veri-calismalar.js',
];

const errors = [];
const warnings = [];
const ctx = { console };
ctx.window = ctx;

for (const f of VERI_DOSYALARI) {
  const full = path.join(jsDir, f);
  if (!fs.existsSync(full)) {
    errors.push(`Eksik dosya: js/${f}`);
    continue;
  }
  try {
    vm.runInNewContext(fs.readFileSync(full, 'utf8'), ctx, { filename: f });
  } catch (e) {
    errors.push(`Yürütme/sözdizimi hatası (js/${f}): ${e.message}`);
  }
}

if (errors.length) {
  console.error('HATALAR:\n- ' + errors.join('\n- '));
  process.exit(1);
}

const {
  ILACLAR, SINIFLAR, PROFIL_ETIKET, IZLEM, CYP_SIRA, METAB, DEPOLAR, TR_KUB, Degisim,
  CALISMA_ALANLAR, KOSE_TASI_CALISMALAR, KLINIK_SORU_REHBERI, KOSE_TASI_SINAV, KARISTIRILAN_CALISMALAR,
} = ctx;
if (!Array.isArray(ILACLAR) || ILACLAR.length < 1) errors.push('ILACLAR boş veya dizi değil');

const idSet = new Set();
const cypSet = new Set(CYP_SIRA || []);
const profilSet = new Set(Object.keys(PROFIL_ETIKET || {}));

for (const ilac of ILACLAR) {
  if (!ilac.id || !ilac.ad) {
    errors.push(`Eksik id/ad: ${JSON.stringify(ilac).slice(0, 80)}`);
    continue;
  }
  if (idSet.has(ilac.id)) errors.push(`Yinelenen ilaç kimliği: ${ilac.id}`);
  idSet.add(ilac.id);

  if (!(ilac.sinif in SINIFLAR)) errors.push(`${ilac.id}: geçersiz sınıf '${ilac.sinif}'`);
  if (ilac.izlem && !(ilac.izlem in IZLEM)) errors.push(`${ilac.id}: bilinmeyen izlem şablonu '${ilac.izlem}'`);
  if (!ilac.mek) errors.push(`${ilac.id}: 'mek' alanı boş`);
  if (ilac.profil && typeof ilac.profil === 'object') {
    for (const pk of Object.keys(ilac.profil)) {
      if (!profilSet.has(pk)) errors.push(`${ilac.id}: bilinmeyen profil anahtarı '${pk}'`);
    }
  }
  if (!(ilac.id in METAB)) errors.push(`${ilac.id}: METAB kaydı eksik`);
}

// METAB enzim doğrulaması
for (const [id, m] of Object.entries(METAB || {})) {
  if (!idSet.has(id)) errors.push(`METAB içinde sahipsiz anahtar: ${id}`);
  for (const rol of ['sub', 'inh', 'ind']) {
    if (!m[rol]) continue;
    for (const enz of Object.keys(m[rol])) {
      if (!cypSet.has(enz)) errors.push(`METAB.${id}.${rol}: bilinmeyen enzim '${enz}'`);
    }
  }
}

// TR_KUB doğrulaması
for (const id of Object.keys(TR_KUB || {})) {
  if (!idSet.has(id)) errors.push(`TR_KUB içinde ILACLAR'da bulunmayan anahtar: ${id}`);
}
const kubEksik = [...idSet].filter(id => !(id in (TR_KUB || {})));
if (kubEksik.length) {
  warnings.push(`TR_KUB kaydı bulunmayan ${kubEksik.length} ilaç: ${kubEksik.join(', ')}`);
}

// DEPOLAR doğrulaması
if (!Array.isArray(DEPOLAR) || DEPOLAR.length < 1) {
  errors.push('DEPOLAR boş veya dizi değil');
} else {
  for (const d of DEPOLAR) {
    if (!d.id || !d.ad) errors.push(`DEPO eksik id/ad: ${JSON.stringify(d).slice(0, 80)}`);
  }
}

// İlaç değişim motoru (Degisim.planla) tüm uygun çiftlerde sınanır
const degisebilir = ILACLAR.filter(x => x.sinif !== 'diger');
let ciftSayisi = 0;
for (const a of degisebilir) {
  for (const b of degisebilir) {
    if (a.id === b.id || a.sinif !== b.sinif) continue;
    try {
      const sonuc = Degisim.planla(a, b, 'ped');
      const sonucEri = Degisim.planla(a, b, 'eri');
      if (!sonuc || !sonucEri) errors.push(`Degisim.planla(${a.id} -> ${b.id}) boş sonuç döndü`);
      ciftSayisi++;
    } catch (e) {
      errors.push(`Degisim.planla(${a.id} -> ${b.id}) hata verdi: ${e.message}`);
    }
  }
}

// Köşe taşı çalışmalar (veri-calismalar.js) şema, PMID/DOI ve referans bütünlüğü doğrulaması
const calismaIdSet = new Set();
const alanSet = new Set(Object.keys(CALISMA_ALANLAR || {}));
if (!Array.isArray(KOSE_TASI_CALISMALAR) || KOSE_TASI_CALISMALAR.length < 35) {
  errors.push('KOSE_TASI_CALISMALAR eksik veya beklenenden az kayıt içeriyor');
} else {
  for (const c of KOSE_TASI_CALISMALAR) {
    if (!c.id || !c.kisaAd || !c.tamAd || !c.kaynak) {
      errors.push(`Çalışma temel kimlik alanı eksik: ${JSON.stringify(c).slice(0, 80)}`);
      continue;
    }
    if (calismaIdSet.has(c.id)) errors.push(`Yinelenen çalışma kimliği: ${c.id}`);
    calismaIdSet.add(c.id);
    if (!alanSet.has(c.alan)) errors.push(`Çalışma (${c.id}): geçersiz alan '${c.alan}'`);
    if (typeof c.yil !== 'number' || c.yil < 1980 || c.yil > 2030) errors.push(`Çalışma (${c.id}): geçersiz yıl '${c.yil}'`);
    if (!/^\d{6,9}$/.test(String(c.pmid || ''))) errors.push(`Çalışma (${c.id}): geçersiz PMID '${c.pmid}'`);
    if (c.url !== `https://pubmed.ncbi.nlm.nih.gov/${c.pmid}/`) {
      errors.push(`Çalışma (${c.id}): PubMed URL uyumsuz '${c.url}'`);
    }
    if (!c.doi || !/^10\.\d{4,9}\/\S+$/.test(String(c.doi))) {
      errors.push(`Çalışma (${c.id}): geçersiz DOI '${c.doi}'`);
    }
    if (!Array.isArray(c.ilaclar)) {
      errors.push(`Çalışma (${c.id}): ilaclar dizi değil`);
    } else {
      for (const iid of c.ilaclar) {
        if (!idSet.has(iid)) errors.push(`Çalışma (${c.id}): ILACLAR'da bulunmayan ilaç '${iid}'`);
      }
    }
    if (!Array.isArray(c.kollar) || c.kollar.length < 2) {
      errors.push(`Çalışma (${c.id}): kollar en az 2 öğeli olmalıdır`);
    } else {
      for (const kol of c.kollar) {
        if (!Array.isArray(kol) || !kol[0] || typeof kol[1] !== 'number' || !Number.isFinite(kol[1])) {
          errors.push(`Çalışma (${c.id}): geçersiz kol kaydı ${JSON.stringify(kol)}`);
        }
      }
    }
    for (const zorunlu of ['orneklem', 'tasarim', 'bulgu', 'klinikIlke', 'guvenlikNotu', 'vizitCumlesi', 'ezberIpucu']) {
      if (!c[zorunlu] || typeof c[zorunlu] !== 'string') errors.push(`Çalışma (${c.id}): '${zorunlu}' alanı boş`);
    }
    if (![1, 2, 3].includes(c.seviye)) errors.push(`Çalışma (${c.id}): geçersiz seviye '${c.seviye}'`);
  }
}

for (const sr of KLINIK_SORU_REHBERI || []) {
  if (!sr.soru || !sr.yanit) errors.push('KLINIK_SORU_REHBERI boş soru/yanıt içeriyor');
  for (const cid of sr.calismalar || []) {
    if (!calismaIdSet.has(cid)) errors.push(`KLINIK_SORU_REHBERI bilinmeyen çalışma referansı: '${cid}'`);
  }
  for (const iid of sr.ilaclar || []) {
    if (!idSet.has(iid)) errors.push(`KLINIK_SORU_REHBERI bilinmeyen ilaç referansı: '${iid}'`);
  }
}

const sinavIdSet = new Set();
for (const s of KOSE_TASI_SINAV || []) {
  if (!s.id || sinavIdSet.has(s.id)) errors.push(`KOSE_TASI_SINAV geçersiz/yinelenen id: '${s.id}'`);
  sinavIdSet.add(s.id);
  if (!alanSet.has(s.alan)) errors.push(`KOSE_TASI_SINAV (${s.id}): geçersiz alan '${s.alan}'`);
  if (!calismaIdSet.has(s.calismaId)) errors.push(`KOSE_TASI_SINAV (${s.id}): bilinmeyen calismaId '${s.calismaId}'`);
  if (!Array.isArray(s.secenekler) || s.secenekler.length !== 4 || typeof s.dogru !== 'number' || s.dogru < 0 || s.dogru > 3) {
    errors.push(`KOSE_TASI_SINAV (${s.id}): seçenek/doğru indeks hatası`);
  }
  if (!s.aciklama || !s.ipucu) errors.push(`KOSE_TASI_SINAV (${s.id}): açıklama veya ipucu boş`);
}

for (const g of KARISTIRILAN_CALISMALAR || []) {
  if (!g.baslik || !Array.isArray(g.ogeler) || g.ogeler.length < 2) {
    errors.push('KARISTIRILAN_CALISMALAR geçersiz grup kaydı');
    continue;
  }
  for (const o of g.ogeler) {
    if (!calismaIdSet.has(o.id)) errors.push(`KARISTIRILAN_CALISMALAR bilinmeyen çalışma id: '${o.id}'`);
  }
}

if (warnings.length) {
  for (const w of warnings) console.warn('[UYARI] ' + w);
}

if (errors.length) {
  console.error('DOĞRULAMA HATALARI:\n- ' + errors.slice(0, 30).join('\n- '));
  process.exit(1);
}

console.log(`[OK] Psikofarmakoloji Rehberi doğrulandı: ${ILACLAR.length} ilaç, ${Object.keys(METAB).length} METAB, ${Object.keys(TR_KUB).length} TR_KUB, ${DEPOLAR.length} depo, ${KOSE_TASI_CALISMALAR.length} köşe taşı çalışma (${(KLINIK_SORU_REHBERI || []).length} soru, ${(KOSE_TASI_SINAV || []).length} sınav vakası), ${ciftSayisi} ilaç değişim çifti (ped+eri).`);
