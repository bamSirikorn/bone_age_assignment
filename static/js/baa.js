// ===== [EDIT HERE] ใส่ลิงก์ไฟล์เอกสาร/รูปภาพของคุณที่นี่ =====
const CONFIG = {
  image: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/X-ray_of_a_hand_before_automatic_bone_age_calculation.jpg', // หรือเปลี่ยนเป็น '/static/images/hand_xray.jpg'
  paper: '',  // เช่น '/static/docs/paper.pdf'
  code: '',   // เช่น 'https://github.com/your-username/your-repo'
  poster: ''  // เช่น '/static/docs/poster.pdf'
};

const colors = { wrist: '#72e5ed', thumb: '#f4d275', middle: '#8ce2a6', little: '#e8a6f0' };

// [id, name, group, x, y, w, h, thaiDescription]
const bones = [
  ['R', 'Radius', 'wrist', 315, 863, 151, 132, 'กระดูกปลายแขนท่อนนอก (Radius) ใช้ประเมินการเจริญของแผ่นกระดูกส่วนปลาย'],
  ['U', 'Ulna', 'wrist', 225, 899, 95, 96, 'กระดูกปลายแขนท่อนใน (Ulna) มักเริ่มเห็นการเจริญเติบโตชัดในระยะโตขึ้น'],
  ['MC1', 'First metacarpal', 'thumb', 463, 595, 154, 204, 'กระดูกฝ่ามือนิ้วหัวแม่มือ (Metacarpal I)'],
  ['PP1', 'Thumb proximal phalanx', 'thumb', 573, 468, 111, 129, 'กระดูกนิ้วหัวแม่มือท่อนต้น (Proximal Phalanx I)'],
  ['DP1', 'Thumb distal phalanx', 'thumb', 647, 382, 101, 96, 'กระดูกนิ้วหัวแม่มือท่อนปลาย (Distal Phalanx I)'],
  ['MC3', 'Third metacarpal', 'middle', 330, 438, 88, 315, 'กระดูกฝ่ามือนิ้วกลาง (Metacarpal III)'],
  ['PP3', 'Middle finger proximal phalanx', 'middle', 336, 235, 80, 202, 'กระดูกนิ้วกลางท่อนต้น (Proximal Phalanx III)'],
  ['MP3', 'Middle finger middle phalanx', 'middle', 340, 112, 65, 122, 'กระดูกนิ้วกลางท่อนกลาง (Middle Phalanx III)'],
  ['DP3', 'Middle finger distal phalanx', 'middle', 340, 20, 58, 92, 'กระดูกนิ้วกลางท่อนปลาย (Distal Phalanx III)'],
  ['MC5', 'Fifth metacarpal', 'little', 176, 511, 113, 253, 'กระดูกฝ่ามือนิ้วก้อย (Metacarpal V)'],
  ['PP5', 'Little finger proximal phalanx', 'little', 112, 368, 113, 152, 'กระดูกนิ้วก้อยท่อนต้น (Proximal Phalanx V)'],
  ['MP5', 'Little finger middle phalanx', 'little', 77, 291, 83, 89, 'กระดูกนิ้วก้อยท่อนกลาง (Middle Phalanx V)'],
  ['DP5', 'Little finger distal phalanx', 'little', 55, 212, 66, 86, 'กระดูกนิ้วก้อยท่อนปลาย (Distal Phalanx V)']
];

const groups = [['all', 'All bones'], ['wrist', 'Wrist'], ['thumb', 'Thumb'], ['middle', 'Middle'], ['little', 'Little']];

const fallback = `<svg class="fallback" viewBox="0 0 765 1000" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schematic hand skeleton"><defs><radialGradient id="bg"><stop stop-color="#35444a"/><stop offset="1" stop-color="#111d25"/></radialGradient></defs><rect width="765" height="1000" fill="url(#bg)"/><path d="M232 1000L194 767 156 542 72 350Q36 247 58 224Q90 188 121 240L220 428 218 145Q207 63 248 56Q292 49 300 120L332 401 331 60Q328 12 369 10Q409 10 414 65L420 389 484 132Q502 73 535 84Q569 96 552 168L528 448 630 430Q680 359 722 374Q769 389 734 442L626 620 535 762 474 1000Z" fill="#78919b" opacity=".14"/><g fill="#a7bdc1" stroke="#d1e1df" stroke-width="2" opacity=".88">${bones.map(([id, n, g, x, y, w, h]) => { const cx = x + w / 2, cy = y + h / 2, bw = Math.min(w * .56, 65), bh = h * .85; let rot = ({ MC1: 36, PP1: 33, DP1: 36, MC5: -13, PP5: -25, MP5: -24, DP5: -23 }[id] || 0); return `<rect x="${cx - bw / 2}" y="${cy - bh / 2}" width="${bw}" height="${bh}" rx="${Math.min(bw / 2, 24)}" transform="rotate(${rot} ${cx} ${cy})"/>` }).join('')}</g><text x="24" y="970" font-size="17" font-family="monospace" fill="#d4e6e9">SCHEMATIC / FALLBACK</text></svg>`;

function makeFilm(id) {
  const box = document.getElementById(id);
  box.innerHTML = fallback;
  const img = document.createElement('img');
  img.alt = 'Reference left-hand and wrist radiograph';
  img.addEventListener('error', () => {
    img.remove();
    if (id === 'explorerFilm') document.getElementById('imageMode').textContent = 'Schematic fallback';
  });
  img.src = CONFIG.image;
  box.append(img);
  const overlay = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  overlay.setAttribute('class', 'overlay');
  overlay.setAttribute('viewBox', '0 0 765 1000');
  overlay.setAttribute('aria-hidden', 'true');
  box.append(overlay);
  return overlay;
}

const heroOverlay = makeFilm('heroFilm');
const explorerOverlay = makeFilm('explorerFilm');
let group = 'all', selected = null;

function draw(el, filter = 'all', active = null, labels = true) {
  el.innerHTML = bones.map(([id, name, g, x, y, w, h]) => {
    const color = colors[g];
    const state = filter !== 'all' && g !== filter ? 'hidden' : active && active !== id ? 'muted' : active === id ? 'selected' : '';
    return `<rect class="region ${state}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4" stroke="${color}"/>${labels ? `<text class="${state}" x="${x + 5}" y="${y + 23}" fill="${color}">${id}</text>` : ''}`;
  }).join('');
}
draw(heroOverlay, 'all', null, false);

function refresh() {
  draw(explorerOverlay, group, selected);
  document.querySelectorAll('.tab').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.group === group)));
  document.querySelectorAll('.bone').forEach(b => {
    b.hidden = group !== 'all' && b.dataset.group !== group;
    b.setAttribute('aria-pressed', String(b.dataset.id === selected));
  });
  const entry = bones.find(b => b[0] === selected);
  const count = bones.filter(b => group === 'all' || b[2] === group).length;
  document.getElementById('viewStatus').textContent = entry ? entry[0] + ' / SELECTED' : count + ' REGIONS';
  document.getElementById('boneTitle').textContent = entry ? `${entry[0]} · ${entry[1]}` : group === 'all' ? 'All 13 bones' : `${groups.find(g => g[0] === group)[1]} · ${count} bones`;
  document.getElementById('boneDesc').textContent = entry ? entry[7] : 'คลิกเลือกชื่อกระดูกเพื่อไฮไลต์ตำแหน่งสำคัญบนภาพรังสีมือ (กดซ้ำเพื่อยกเลิก)';
}

for (const [id, name] of groups) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'tab'; b.dataset.group = id; b.textContent = name;
  b.onclick = () => { group = id; selected = null; refresh(); };
  document.getElementById('tabs').append(b);
}
for (const [id, name, g] of bones) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'bone'; b.dataset.id = id; b.dataset.group = g;
  b.style.setProperty('--dot', colors[g]);
  b.innerHTML = '<span class="dot"></span>' + id;
  b.onclick = () => { selected = selected === id ? null : id; refresh(); };
  document.getElementById('boneGrid').append(b);
}
refresh();

// ลูกเล่นสลับฟิลเตอร์ภาพ X-ray (Normal / High Contrast / Invert)
const explorerFilm = document.getElementById('explorerFilm');
document.querySelectorAll('.x-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.x-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    explorerFilm.classList.remove('filter-contrast', 'filter-invert');
    if (btn.dataset.filter === 'contrast') explorerFilm.classList.add('filter-contrast');
    if (btn.dataset.filter === 'invert') explorerFilm.classList.add('filter-invert');
  });
});

// Resource Links
for (const k of ['paper', 'code', 'poster']) {
  if (CONFIG[k]) {
    const el = document.querySelector(`[data-resource="${k}"]`);
    const a = document.createElement('a');
    a.href = CONFIG[k]; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open ' + k + ' ↗';
    el.replaceWith(a);
  }
}

// Copy BibTeX
const copy = document.getElementById('copy');
copy.addEventListener('click', async () => {
  const value = document.getElementById('bibtex').textContent;
  try {
    await navigator.clipboard.writeText(value);
    copy.textContent = 'Copied!';
  } catch {
    copy.textContent = 'Select text to copy';
  }
  setTimeout(() => copy.textContent = 'Copy', 2000);
});

// Mobile Menu
const menu = document.getElementById('menu'), nav = document.getElementById('navlinks');
menu.onclick = () => {
  const isOpen = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
};
nav.querySelectorAll('a').forEach(a => a.onclick = () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
});