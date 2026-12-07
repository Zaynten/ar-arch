// Generates original architectural scene renders as SVG into /public/images.
// Replace any of these files with real photography (same filename base, .jpg/.webp)
// and update src/data.js — nothing else needs to change.
import { writeFileSync, mkdirSync } from 'node:fs'

const W = 1920, H = 1280
mkdirSync('public/images', { recursive: true })

let seed = 7
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

const defs = (id, sky, glow) => `
<defs>
  <linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1">${sky.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>
  <radialGradient id="glo${id}" cx="${glow.x}" cy="${glow.y}" r="${glow.r}"><stop offset="0" stop-color="${glow.c}" stop-opacity="${glow.o}"/><stop offset="1" stop-color="${glow.c}" stop-opacity="0"/></radialGradient>
  <linearGradient id="shade${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".08"/></linearGradient>
  <linearGradient id="fade${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
  <filter id="grain${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .5 0"/></filter>
  <filter id="soft${id}"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="soft2${id}"><feGaussianBlur stdDeviation="4"/></filter>
</defs>`

const r = (x, y, w, h, f, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" opacity="${o}"/>`

function tree(x, base, s, col, o = 1) {
  let out = `<g opacity="${o}">` + `<rect x="${x - 3 * s}" y="${base - 90 * s}" width="${6 * s}" height="${90 * s}" fill="#1a1a17"/>`
  for (let i = 0; i < 9; i++) {
    const cx = x + (rnd() - .5) * 120 * s, cy = base - 150 * s - rnd() * 90 * s, rr = (34 + rnd() * 44) * s
    out += `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${col}"/>`
  }
  return out + '</g>'
}

function palm(x, base, s, col) {
  let out = `<path d="M${x} ${base} Q${x + 16 * s} ${base - 150 * s} ${x + 6 * s} ${base - 300 * s}" stroke="${col}" stroke-width="${7 * s}" fill="none"/>`
  const tx = x + 6 * s, ty = base - 300 * s
  for (let i = 0; i < 9; i++) {
    const a = (-170 + i * 22) * Math.PI / 180, l = (90 + rnd() * 40) * s
    out += `<path d="M${tx} ${ty} Q${tx + Math.cos(a) * l * .6} ${ty + Math.sin(a) * l * .6 - 30 * s} ${tx + Math.cos(a) * l} ${ty + Math.sin(a) * l + 24 * s}" stroke="${col}" stroke-width="${4 * s}" fill="none"/>`
  }
  return out
}

function mullions(x, y, w, h, n, col = '#14130f') {
  let o = ''
  for (let i = 0; i <= n; i++) o += r(x + (w / n) * i - 2, y, 4, h, col, .85)
  return o + r(x, y + h * .32, w, 3, col, .7)
}

function wrap(id, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${body}
<rect width="${W}" height="${H}" fill="url(#shade${id})"/>
<rect width="${W}" height="${H}" filter="url(#grain${id})" opacity=".55" style="mix-blend-mode:overlay"/>
<rect width="${W}" height="${H}" fill="url(#fade${id})" opacity=".35"/></svg>`
}

// ---------- 1. hero : dusk residence over a still pool ----------
function hero() {
  seed = 11
  let s = defs('a', [[0, '#1f2024'], [.45, '#6b5a57'], [.72, '#d49a72'], [1, '#f1cfa0']], { x: .55, y: .6, r: .6, c: '#ffd7a0', o: .55 })
  s += r(0, 0, W, H, 'url(#skya)') + `<rect width="${W}" height="${H}" fill="url(#gloa)"/>`
  s += r(0, 790, W, 490, '#17161a')
  // far hills
  s += `<path d="M0 760 Q300 700 640 740 T1300 720 T1920 750 V800 H0Z" fill="#2d2a2b" opacity=".8"/>`
  const house = (flip) => `
    ${r(380, 630, 1180, 170, '#3b3836')}
    ${r(300, 520, 1330, 52, '#cfc7ba')}${r(300, 572, 1330, 10, '#7d776e')}
    ${r(470, 584, 760, 216, '#ffd9a1')}${r(470, 584, 760, 216, '#ffb86b', .35)}
    ${mullions(470, 584, 760, 216, 8)}
    ${r(1230, 584, 330, 216, '#8a6a4a')}
    ${Array.from({ length: 20 }, (_, i) => r(1236 + i * 16.5, 584, 5, 216, '#5a412b', .7)).join('')}
    ${r(380, 600, 90, 200, '#a9a196')}
    ${r(640, 380, 620, 140, '#c9c1b4')}${r(640, 506, 620, 14, '#6e685f')}
    ${r(690, 400, 360, 100, '#ffcf8f', .9)}${mullions(690, 400, 360, 100, 5)}
  `
  s += house()
  s += tree(250, 800, 1.5, '#1d241f') + tree(1700, 800, 1.7, '#161d19') + tree(1560, 800, 1.1, '#202a22')
  // pool + reflection
  s += `<rect x="0" y="800" width="${W}" height="480" fill="#2a2a2e"/>`
  s += `<g transform="translate(0 1600) scale(1 -1)" opacity=".42" filter="url(#soft2a)">${house()}</g>`
  s += r(0, 800, W, 6, '#0d0c0e', .6)
  s += r(0, 800, W, 480, 'url(#fadea)', .0)
  s += `<rect x="0" y="800" width="${W}" height="480" fill="#17161a" opacity=".35"/>`
  s += `<ellipse cx="860" cy="760" rx="520" ry="60" fill="#ffc47a" opacity=".18" filter="url(#softa)"/>`
  return wrap('a', s)
}

// ---------- 2. courtyard house : frontal elevation in warm brick/stone ----------
function courtyard() {
  seed = 21
  let s = defs('b', [[0, '#b9c4c6'], [.6, '#e6dfd1'], [1, '#f3e9d6']], { x: .3, y: .1, r: .7, c: '#fff6e0', o: .6 })
  s += r(0, 0, W, H, 'url(#skyb)') + `<rect width="${W}" height="${H}" fill="url(#glob)"/>`
  s += r(0, 900, W, 380, '#bfae94')
  s += r(0, 900, W, 6, '#8a7a62')
  // building masses
  s += r(160, 380, 520, 520, '#c8946b') + r(1240, 380, 520, 520, '#c8946b')
  for (let i = 0; i < 26; i++) s += r(160, 380 + i * 20, 520, 1.5, '#a67550', .55) + r(1240, 380 + i * 20, 520, 1.5, '#a67550', .55)
  s += r(120, 340, 600, 44, '#e9e3d6') + r(1200, 340, 600, 44, '#e9e3d6')
  s += r(680, 460, 560, 440, '#e6ddc9')
  // jaali screen
  for (let y = 0; y < 8; y++) for (let x = 0; x < 14; x++) s += `<circle cx="${708 + x * 38}" cy="${490 + y * 38}" r="9" fill="#2e2a24" opacity=".75"/>`
  s += r(680, 420, 560, 40, '#dfd6c2')
  // courtyard void & tree
  s += r(740, 700, 440, 200, '#2b2a25')
  s += tree(960, 900, 1.4, '#46583d')
  s += r(740, 700, 440, 200, 'url(#glob)', .15)
  // sun shafts
  s += `<polygon points="1240,380 1760,380 1500,900 1000,900" fill="#fff3cf" opacity=".10" filter="url(#softb)"/>`
  // plinth steps
  s += r(620, 900, 680, 14, '#d8cdb6') + r(560, 914, 800, 14, '#c9bda3') + r(500, 928, 920, 14, '#b9ac92')
  s += tree(70, 900, 1.2, '#3b4d33') + tree(1860, 900, 1.2, '#3b4d33')
  return wrap('b', s)
}

// ---------- 3. house of light : concrete with slit shafts ----------
function light() {
  seed = 31
  let s = defs('c', [[0, '#2a2b2d'], [1, '#4a4a49']], { x: .75, y: .2, r: .5, c: '#fff4d6', o: .4 })
  s += r(0, 0, W, H, '#5a5955')
  s += `<rect width="${W}" height="${H}" fill="url(#gloc)"/>`
  // board-formed concrete texture
  for (let i = 0; i < 40; i++) s += r(0, i * 32, W, 1.2, '#2f2e2b', .5)
  // slits
  const slits = [220, 520, 820, 1120, 1420, 1720]
  slits.forEach((x, i) => {
    s += r(x, 120, 56, 900, '#fff1c9')
    s += `<polygon points="${x},1020 ${x + 56},1020 ${x + 56 + 420},1280 ${x + 300},1280" fill="#ffe6a8" opacity="${.22 - i * .02}" filter="url(#softc)"/>`
  })
  s += r(0, 1020, W, 260, '#3d3b37')
  for (let i = 0; i < 30; i++) s += r(i * 70, 1020, 2, 260, '#2c2a27', .5)
  // figure silhouette for scale
  s += `<g fill="#111"><circle cx="1010" cy="905" r="17"/><path d="M990 925 h40 l8 110 h-18 l-4 -50 -4 50 h-24z"/></g>`
  s += r(0, 1010, W, 10, '#232220')
  return wrap('c', s)
}

// ---------- 4. terra residence : earthy stepped volumes ----------
function terra() {
  seed = 41
  let s = defs('d', [[0, '#c9d3d3'], [.55, '#efe3cf'], [1, '#f6e4c4']], { x: .8, y: .15, r: .6, c: '#fff1c4', o: .7 })
  s += r(0, 0, W, H, 'url(#skyd)') + `<rect width="${W}" height="${H}" fill="url(#glod)"/>`
  s += `<circle cx="1500" cy="220" r="70" fill="#fff6dc" opacity=".9" filter="url(#soft2d)"/>`
  s += `<path d="M0 760 Q420 690 900 740 T1920 720 V1000 H0Z" fill="#c4b79d" opacity=".7"/>`
  s += r(0, 930, W, 350, '#b79468')
  const blocks = [[260, 560, 520, 370, '#b86f4a'], [640, 430, 560, 500, '#c58058'], [1100, 600, 560, 330, '#a95f3f']]
  blocks.forEach(([x, y, w, h, c]) => {
    s += r(x, y, w, h, c)
    for (let i = 0; i < h / 26; i++) s += r(x, y + i * 26, w, 1.4, '#7c4529', .35)
    s += r(x - 20, y - 22, w + 40, 24, '#ece3d2')
    s += r(x + w, y, 70, h, '#000', .22)
  })
  s += r(760, 560, 300, 260, '#2d2a26') + mullions(760, 560, 300, 260, 5, '#c9bda2')
  s += r(300, 700, 170, 230, '#8a5a3a') + r(1180, 700, 200, 230, '#2d2a26') + mullions(1180, 700, 200, 230, 3, '#c9bda2')
  s += r(0, 930, W, 8, '#8c6c48')
  s += tree(180, 940, 1.3, '#667a4c') + tree(1790, 940, 1.5, '#5b6f45') + palm(1640, 960, 1.1, '#3f4a30')
  s += `<polygon points="640,430 1200,430 1100,930 520,930" fill="#fff0c9" opacity=".08" filter="url(#softd)"/>`
  return wrap('d', s)
}

// ---------- 5. stillness villa : low pavilion, water, mist, palms ----------
function stillness() {
  seed = 51
  let s = defs('e', [[0, '#a9b8b5'], [.5, '#d4d9cf'], [1, '#eee9db']], { x: .5, y: .55, r: .7, c: '#ffffff', o: .6 })
  s += r(0, 0, W, H, 'url(#skye)') + `<rect width="${W}" height="${H}" fill="url(#gloe)"/>`
  s += `<path d="M0 640 Q500 560 1000 620 T1920 600 V820 H0Z" fill="#8a9d8a" opacity=".55" filter="url(#soft2e)"/>`
  const villa = `
    ${r(240, 590, 1440, 40, '#e6e0d3')}${r(240, 630, 1440, 8, '#8e887c')}
    ${r(300, 638, 1320, 170, '#cfc7b6')}
    ${r(380, 650, 1160, 150, '#9fb1ad', .85)}${mullions(380, 650, 1160, 150, 12, '#2a2c29')}
    ${r(1380, 638, 240, 170, '#6e5a44')}
    ${Array.from({ length: 14 }, (_, i) => r(1386 + i * 17, 638, 6, 170, '#40321f', .6)).join('')}
    ${r(280, 808, 1360, 16, '#b3ab9b')}
  `
  s += villa
  s += palm(130, 830, 1.5, '#2e3b2f') + palm(1820, 830, 1.7, '#2a362b') + palm(330, 830, 1, '#3a4a3a') + palm(1650, 830, .9, '#3a4a3a')
  s += r(0, 824, W, 456, '#8ea09d')
  s += `<g transform="translate(0 1650) scale(1 -1)" opacity=".5" filter="url(#soft2e)">${villa}</g>`
  s += r(0, 824, W, 456, '#9fb1ad', .4)
  s += `<rect x="0" y="560" width="${W}" height="200" fill="#f1ede2" opacity=".35" filter="url(#softe)"/>`
  for (let i = 0; i < 18; i++) s += `<rect x="${rnd() * W}" y="${830 + rnd() * 420}" width="${120 + rnd() * 300}" height="2" fill="#fff" opacity=".18"/>`
  return wrap('e', s)
}

// ---------- 6. studio : interior of columns and stair ----------
function studio() {
  seed = 61
  let s = defs('f', [[0, '#d9d2c3'], [1, '#c6bdab']], { x: .2, y: .3, r: .8, c: '#fff4dc', o: .7 })
  s += r(0, 0, W, H, '#d6cebd') + `<rect width="${W}" height="${H}" fill="url(#glof)"/>`
  s += r(0, 960, W, 320, '#a89c86') // floor
  for (let i = 0; i < 12; i++) s += r(0, 960 + i * 28, W, 1.2, '#7d725e', .45)
  const cols = [260, 760, 1260, 1760]
  cols.forEach((x) => { s += r(x - 60, 0, 120, 960, '#e7e1d3') + r(x + 60, 0, 40, 960, '#000', .18) })
  s += r(0, 0, W, 90, '#efe9dc')
  // tall window
  s += r(900, 160, 280, 780, '#f9f4e6') + mullions(900, 160, 280, 780, 3, '#8d8470')
  s += `<polygon points="900,940 1180,940 560,1280 -100,1280" fill="#fff6dd" opacity=".35" filter="url(#softf)"/>`
  // stair
  for (let i = 0; i < 9; i++) s += r(1320 + i * 46, 900 - i * 62, 300, 20, '#8c6b49') + r(1320 + i * 46, 920 - i * 62, 300, 42, '#6e4f32', .6)
  s += r(540, 760, 280, 200, '#6e5a44') + r(520, 740, 320, 26, '#4e3f2f')
  return wrap('f', s)
}

// ---------- 7. full-bleed : monolithic concrete form at golden hour ----------
function monolith() {
  seed = 71
  let s = defs('g', [[0, '#3a3b44'], [.5, '#b98568'], [1, '#f2c795']], { x: .7, y: .62, r: .55, c: '#ffd9a0', o: .8 })
  s += r(0, 0, W, 1280, 'url(#skyg)') + `<rect width="${W}" height="${H}" fill="url(#glog)"/>`
  s += `<path d="M0 840 Q500 780 1000 830 T1920 800 V1000 H0Z" fill="#2c2a2c" opacity=".7"/>`
  s += r(0, 900, W, 380, '#1c1b1d')
  s += r(520, 330, 880, 570, '#a8a094') + r(520, 330, 880, 570, 'url(#shadeg)')
  for (let i = 0; i < 18; i++) s += r(520, 330 + i * 32, 880, 1.4, '#5d5850', .5)
  s += r(1180, 330, 220, 570, '#000', .28)
  s += r(430, 300, 1060, 40, '#d7cfc1')
  s += r(700, 520, 360, 380, '#2a2420') + r(700, 520, 360, 380, '#ffc47a', .45) + mullions(700, 520, 360, 380, 4, '#17130f')
  s += tree(260, 900, 1.6, '#151a16') + tree(1700, 900, 1.8, '#101511')
  s += `<rect x="0" y="900" width="${W}" height="380" fill="#27262a" opacity=".6"/>`
  s += `<g transform="translate(0 1800) scale(1 -1)" opacity=".28" filter="url(#soft2g)"><rect x="520" y="330" width="880" height="570" fill="#a8a094"/></g>`
  return wrap('g', s)
}

const out = { hero: hero(), courtyard: courtyard(), light: light(), terra: terra(), stillness: stillness(), studio: studio(), monolith: monolith() }
for (const [k, v] of Object.entries(out)) writeFileSync(`public/images/${k}.svg`, v)
console.log('generated', Object.keys(out).join(', '))
