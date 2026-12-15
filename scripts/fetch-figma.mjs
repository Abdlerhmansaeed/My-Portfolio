import fs from 'fs/promises';
import path from 'path';

const KEY = process.env.FIGMA_KEY || 'ZivpF5pkwG6tuA2vhiFASP';
const TOKEN = process.env.FIGMA_TOKEN;
const OUT = process.env.FIGMA_OUT || './portfolio-assets';
const SCALE = Number(process.env.FIGMA_SCALE || 2); // 1 أو 2 أو 3
const DEPTH = Number(process.env.FIGMA_DEPTH || 2);

if (!TOKEN) throw new Error('Set FIGMA_TOKEN first');

const api = async (p) => {
  const r = await fetch('https://api.figma.com' + p, { headers: { 'X-Figma-Token': TOKEN } });
  if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
  return r.json();
};
const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9\u0600-\u06FF]+/g, '-').replace(/^-|-$/g, '') || 'untitled';
const pad = (n) => String(n).padStart(2, '0');

const file = await api(`/v1/files/${KEY}?depth=${DEPTH}`);
const groups = []; // { label, x, y, frames: [] }

for (const page of file.document.children) {
  const nodes = (page.children || []).filter(n => n.visible !== false && n.absoluteBoundingBox);

  // 1) لو في Sections حقيقية في Figma نستخدمها
  const sections = nodes.filter(n => n.type === 'SECTION');
  for (const s of sections) {
    groups.push({
      label: s.name, x: s.absoluteBoundingBox.x, y: s.absoluteBoundingBox.y,
      frames: (s.children || []).filter(c => c.absoluteBoundingBox && c.visible !== false),
    });
  }

  // 2) الباقي: الشرائط الرمادية (عريضة وقصيرة) = عناوين، والباقي شاشات
  const rest = nodes.filter(n => n.type !== 'SECTION');
  const isLabel = (n) => { const b = n.absoluteBoundingBox; return b.width > b.height * 3 && b.height < 150; };
  const labels = rest.filter(isLabel).map(n => ({ label: n.name, ...n.absoluteBoundingBox, id: n.id }));
  // اسم الشريط ممكن يبقى جوه text node، نجيبه لو الاسم عام
  const labelNames = new Map();
  for (const l of labels) {
    const node = rest.find(n => n.id === l.id);
    const txt = (node.children || []).find(c => c.type === 'TEXT');
    labelNames.set(l.id, txt?.characters || node.name);
  }
  const byLabel = new Map(labels.map(l => [l.id, { label: labelNames.get(l.id), x: l.x, y: l.y, frames: [] }]));
  const orphan = { label: 'Other', x: 1e9, y: 1e9, frames: [] };

  for (const n of rest.filter(n => !isLabel(n))) {
    const b = n.absoluteBoundingBox, cx = b.x + b.width / 2;
    // أقرب شريط فوق الشاشة وأفقياً فوقها
    const cands = labels.filter(l => l.y <= b.y && cx >= l.x - 20 && cx <= l.x + l.width + 20);
    cands.sort((a, c) => (b.y - a.y) - (b.y - c.y));
    (cands[0] ? byLabel.get(cands[0].id) : orphan).frames.push(n);
  }
  groups.push(...byLabel.values());
  if (orphan.frames.length) groups.push(orphan);
}

// ترتيب الأقسام والشاشات (صفوف ثم يسار لليمين)
groups.sort((a, b) => a.y - b.y || a.x - b.x);
const manifest = { figmaFile: KEY, scale: SCALE, sections: [] };
const jobs = [];

groups.filter(g => g.frames.length).forEach((g, gi) => {
  const folder = `${pad(gi + 1)}-${slug(g.label)}`;
  const sorted = [...g.frames].sort((a, b) => a.absoluteBoundingBox.y - b.absoluteBoundingBox.y);
  const rows = []; // تجميع الصفوف بتسامح 150px
  for (const f of sorted) {
    const row = rows.find(r => Math.abs(r.y - f.absoluteBoundingBox.y) < 150);
    row ? row.items.push(f) : rows.push({ y: f.absoluteBoundingBox.y, items: [f] });
  }
  const ordered = rows.flatMap(r => r.items.sort((a, b) => a.absoluteBoundingBox.x - b.absoluteBoundingBox.x));
  const section = { folder, title: g.label, screens: [] };
  ordered.forEach((f, i) => {
    const filename = `${pad(i + 1)}-${slug(f.name)}.png`;
    section.screens.push({
      order: i + 1, file: `${folder}/${filename}`, figmaName: f.name, nodeId: f.id,
      width: Math.round(f.absoluteBoundingBox.width), height: Math.round(f.absoluteBoundingBox.height),
    });
    jobs.push({ id: f.id, dir: path.join(OUT, folder), filename });
  });
  manifest.sections.push(section);
});

console.log(`Sections: ${manifest.sections.length}, screens: ${jobs.length}`);

// جلب روابط الصور (batch) وتحميلها بالتوازي
for (let i = 0; i < jobs.length; i += 40) {
  const chunk = jobs.slice(i, i + 40);
  const ids = chunk.map(j => j.id).join(',');
  const { images, err } = await api(`/v1/images/${KEY}?ids=${encodeURIComponent(ids)}&format=png&scale=${SCALE}`);
  if (err) throw new Error(err);
  await Promise.all(chunk.map(async (j) => {
    const url = images[j.id];
    if (!url) return console.warn('No image for', j.filename);
    await fs.mkdir(j.dir, { recursive: true });
    const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
    await fs.writeFile(path.join(j.dir, j.filename), buf);
    console.log('✓', path.join(path.basename(j.dir), j.filename));
  }));
}

await fs.writeFile(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log('Done ✅ ->', OUT);
