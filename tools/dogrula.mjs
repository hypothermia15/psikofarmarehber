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
  'ilac-okumalari.js',
  'veri-calismalar.js',
  'degisim.js',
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

const { ILACLAR, SINIFLAR, PROFIL_ETIKET, IZLEM, CYP_SIRA, METAB, DEPOLAR, TR_KUB, Degisim } = ctx;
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

// Bir makale farklı ilaçlarda yer alabilir, okuma adresi tek bir yayını göstermelidir.
const makaleler = ctx.MAKALE_KULUBU;
const makaleIds = new Set();
const kaynakliIlaclar = new Set();
const pmidler = new Set();
const kisaOkumalar = new Set(ctx.ILAC_OKUMALARI || []);
if (!kisaOkumalar.size) errors.push('Kısa ilaç okumaları eksik');
if (!Array.isArray(makaleler) || !makaleler.length) {
  errors.push('Makale Kulübü kaynakları eksik');
} else {
  for (const m of makaleler) {
    if (!/^[a-z0-9-]+$/.test(m.id || '') || makaleIds.has(m.id)) errors.push('Geçersiz veya yinelenen makale kimliği: ' + m.id);
    makaleIds.add(m.id);
    if (pmidler.has(m.pmid)) errors.push('Yinelenen PMID: ' + m.pmid);
    pmidler.add(m.pmid);
    for (const doi of [m.duzeltme, m.ekDuzeltme]) {
      if (doi && !/^10\.\d+\/\S+$/.test(doi)) errors.push(m.id + ': düzeltme DOI geçersiz');
    }
    if (kisaOkumalar.has(m)) {
      if (m.id !== 'ilac-' + m.pmid) errors.push(m.id + ': kalıcı adres PMID ile uyuşmuyor');
      for (const alan of ['baslik', 'tartisma']) {
        if (!m[alan]?.trim()) errors.push(m.id + ': eksik ' + alan);
      }
    }
    if (!/^10\.\d+\/\S+$/.test(m.doi) || !/^\d+$/.test(m.pmid)) errors.push(m.id + ': DOI veya PMID geçersiz');
    for (const alan of ['kitle', 'kaynak', 'soru', 'tur', 'bulgu', 'sinir']) {
      if (!m[alan]?.trim()) errors.push(m.id + ': eksik ' + alan);
    }
    if (!Array.isArray(m.ilaclar) || !m.ilaclar.length) {
      errors.push(m.id + ': ilaç eşleştirmesi eksik');
      continue;
    }
    if (new Set(m.ilaclar).size !== m.ilaclar.length) errors.push(m.id + ': yinelenen ilaç');
    for (const id of m.ilaclar) {
      if (!idSet.has(id)) errors.push(m.id + ': bilinmeyen ilaç ' + id);
      kaynakliIlaclar.add(id);
    }
  }
}
for (const ilac of ILACLAR) {
  if (!kaynakliIlaclar.has(ilac.id)) errors.push(ilac.id + ': araştırma kaynağı eksik');
  if (ctx.OKUMA_ILAC_ADLARI?.[ilac.id] !== ilac.ad) errors.push(ilac.id + ': okuma dizininde ilaç adı uyuşmuyor');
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

if (warnings.length) {
  for (const w of warnings) console.warn('[UYARI] ' + w);
}

if (errors.length) {
  console.error('DOĞRULAMA HATALARI:\n- ' + errors.slice(0, 30).join('\n- '));
  process.exit(1);
}

console.log(`[OK] Psikofarmakoloji Rehberi doğrulandı: ${ILACLAR.length} ilaç, ${Object.keys(METAB).length} METAB, ${Object.keys(TR_KUB).length} TR_KUB, ${DEPOLAR.length} depo, ${ciftSayisi} ilaç değişim çifti (ped+eri).`);
