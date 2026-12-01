/** Denetim örneği hash manifestini yeniler. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'sample_data/denetim/2026-214');
function walk(dir, base = dir) {
  const out = [];
  for (const n of fs.readdirSync(dir)) {
    const p = path.join(dir, n);
    const st = fs.statSync(p);
    if (st.isDirectory()) out.push(...walk(p, base));
    else out.push(path.relative(base, p).replace(/\\/g, '/'));
  }
  return out;
}
const files = {};
for (const rel of walk(OUT)) {
  if (rel === 'hash_manifest.json') continue;
  const p = path.join(OUT, rel);
  files[rel] = { size: fs.statSync(p).size, sha256: crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex') };
}
fs.writeFileSync(path.join(OUT, 'hash_manifest.json'), JSON.stringify({ generatedAt: new Date().toISOString(), files }, null, 2));
console.log('hash_manifest.json yenilendi:', Object.keys(files).length, 'dosya');
