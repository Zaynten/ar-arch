// Richer renders of the four completed projects (main + detail view each).
// Run: node scripts/gen-projects.mjs   (writes to public/images)
import { writeFileSync } from 'node:fs'
const W = 1920, H = 1280
let seed = 5
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
const R = (x, y, w, h, f, o = 1, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" opacity="${o}" ${extra}/>`
const P = (pts, f, o = 1, extra = '') => `<polygon points="${pts}" fill="${f}" opacity="${o}" ${extra}/>`

const defs = (k, sky, glow) => `<defs>
<linearGradient id="sky${k}" x1="0" y1="0" x2="0" y2="1">${sky.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>
<radialGradient id="glo${k}" cx="${glow.x}" cy="${glow.y}" r="${glow.r}"><stop offset="0" stop-color="${glow.c}" stop-opacity="${glow.o}"/><stop offset="1" stop-color="${glow.c}" stop-opacity="0"/></radialGradient>
<linearGradient id="wall${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
<linearGradient id="vig${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
<linearGradient id="gl${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3b0"/><stop offset="1" stop-color="#d6954f"/></linearGradient>
<linearGradient id="gref${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="grain${k}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .5 0"/></filter>
<filter id="b${k}"><feGaussianBlur stdDeviation="3"/></filter><filter id="bb${k}"><feGaussianBlur stdDeviation="14"/></filter><filter id="bf${k}"><feGaussianBlur stdDeviation="26"/></filter>
</defs>`

const wrap = (k, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${body}
${R(0, 0, W, H, `url(#vig${k})`)}${R(0, 0, W, H, '#fff', .55, `filter="url(#grain${k})" style="mix-blend-mode:overlay"`)}</svg>`

/* lit glazing with furniture silhouettes, pendant lights and sky reflection */
function glazing(k, x, y, w, h, n = 4, warm = 1) {
  let o = R(x, y, w, h, `url(#gl${k})`, warm)
  o += R(x, y + h * .62, w, h * .38, '#7a4d27', .55)             // floor shade
  const seg = w / n
  for (let i = 0; i < n; i++) {
    const cx = x + seg * i + seg / 2, t = rnd()
    if (t < .4) o += R(cx - 44, y + h * .62, 88, h * .16, '#4a2f1b', .85) + R(cx - 52, y + h * .55, 104, h * .1, '#5b3a22', .85)   // sofa
    else if (t < .75) o += R(cx - 30, y + h * .64, 60, h * .05, '#3a2616', .9) + R(cx - 26, y + h * .69, 5, h * .1, '#3a2616') + R(cx + 21, y + h * .69, 5, h * .1, '#3a2616') // table
    else o += R(cx - 2, y + h * .2, 3, h * .2, '#3a2616', .8) + `<circle cx="${cx}" cy="${y + h * .42}" r="16" fill="#fff6d6"/>`      // pendant
    o += `<circle cx="${cx + 30}" cy="${y + h * .2}" r="22" fill="#fff4cc" opacity=".55" filter="url(#b${k})"/>`
  }
  for (let i = 0; i <= n; i++) o += R(x + seg * i - 2.5, y, 5, h, '#17130e', .88)
  o += R(x, y + h * .3, w, 3.5, '#17130e', .7)
  o += P(`${x},${y} ${x + w * .55},${y} ${x + w * .2},${y + h} ${x},${y + h}`, `url(#gref${k})`, .9)
  return o
}

function foliage(x, y, s, a, b, n = 12) {
  let o = ''
  for (let i = 0; i < n; i++) {
    const cx = x + (rnd() - .5) * 150 * s, cy = y - rnd() * 130 * s, r = (22 + rnd() * 40) * s
    o += `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .8}" fill="${a}"/><ellipse cx="${cx - r * .25}" cy="${cy - r * .25}" rx="${r * .55}" ry="${r * .42}" fill="${b}" opacity=".8"/>`
  }
  return o
}
const tree = (x, base, s, trunk, a, b) => R(x - 4 * s, base - 160 * s, 8 * s, 160 * s, trunk) + foliage(x, base - 150 * s, s * 1.4, a, b, 14)
const palm = (x, base, s, c) => {
  let o = `<path d="M${x} ${base} Q${x + 18 * s} ${base - 160 * s} ${x + 6 * s} ${base - 320 * s}" stroke="${c}" stroke-width="${8 * s}" fill="none"/>`
  const tx = x + 6 * s, ty = base - 320 * s
  for (let i = 0; i < 11; i++) { const a = (-175 + i * 18) * Math.PI / 180, l = (110 + rnd() * 50) * s
    o += `<path d="M${tx} ${ty} Q${tx + Math.cos(a) * l * .6} ${ty + Math.sin(a) * l * .6 - 36 * s} ${tx + Math.cos(a) * l} ${ty + Math.sin(a) * l + 30 * s}" stroke="${c}" stroke-width="${5 * s}" fill="none" stroke-linecap="round"/>` }
  return o
}
const fg = (k, col) => `<g filter="url(#bf${k})" opacity=".9">${foliage(40, 1290, 2.4, col, col, 9)}${foliage(1880, 1290, 2.6, col, col, 9)}</g>`
const lamp = (k, x, y) => `<circle cx="${x}" cy="${y}" r="46" fill="#ffd493" opacity=".5" filter="url(#bb${k})"/><circle cx="${x}" cy="${y}" r="7" fill="#fff3d0"/>`

/* ================= 1. COURTYARD HOUSE (late afternoon, brick + limestone) ================= */
function courtyard() {
  seed = 21; const k = 'a'
  let s = defs(k, [[0, '#9fb7c9'], [.55, '#e5ddcb'], [1, '#f5e6c8']], { x: .25, y: .15, r: .8, c: '#fff4d2', o: .8 })
  s += R(0, 0, W, H, `url(#ska)`.replace('ska', 'sky' + k)) + R(0, 0, W, H, `url(#glo${k})`)
  s += `<g opacity=".7" filter="url(#bb${k})"><ellipse cx="400" cy="170" rx="260" ry="34" fill="#fff"/><ellipse cx="1500" cy="260" rx="320" ry="30" fill="#fff"/></g>`
  s += R(0, 940, W, 340, '#a89a7c')                                              // forecourt paving
  for (let i = 0; i < 14; i++) s += P(`${960 - 12},940 ${960 + 12},940 ${960 + 12 + (i - 7) * 150},1280 ${960 - 12 + (i - 7) * 150},1280`, '#8d7f62', .35)
  s += R(0, 1000, W, 3, '#8d7f62', .5) + R(0, 1090, W, 4, '#8d7f62', .5)
  // brick wings
  const wing = (x) => {
    let o = R(x, 400, 560, 540, '#bb7c58')
    for (let r = 0; r < 27; r++) { o += R(x, 400 + r * 20, 560, 1.6, '#8b573a', .55); for (let c = (r % 2) * 22; c < 560; c += 44) o += R(x + c, 400 + r * 20, 1.4, 20, '#8b573a', .35) }
    return o + R(x, 400, 560, 540, `url(#wall${k})`) + R(x - 30, 356, 620, 46, '#ece5d4') + R(x - 30, 396, 620, 8, '#6f6a5f', .6)
  }
  s += wing(120) + wing(1240)
  s += glazing(k, 230, 560, 340, 300, 2) + glazing(k, 1350, 560, 340, 300, 2)
  // central limestone block + jaali
  s += R(680, 470, 560, 470, '#e9e1cf') + R(680, 470, 560, 470, `url(#wall${k})`) + R(650, 428, 620, 44, '#f1ead9') + R(650, 466, 620, 8, '#7a7468', .5)
  for (let y = 0; y < 9; y++) for (let x = 0; x < 14; x++) s += `<circle cx="${712 + x * 38}" cy="${510 + y * 38}" r="${9 + (x + y) % 2}" fill="#2a2620" opacity=".72"/>`
  s += R(740, 720, 440, 220, '#1f1d19') + `<g opacity=".95">${tree(960, 940, 1.15, '#2c241b', '#4d6a3d', '#7a9a58')}</g>`
  s += P('1240,400 1840,400 1560,1000 1000,1000', '#fff1c4', .12, `filter="url(#bb${k})"`)
  // brass lamps, steps, planters
  s += lamp(k, 700, 700) + lamp(k, 1220, 700)
  s += R(600, 940, 720, 16, '#ddd2ba') + R(540, 956, 840, 16, '#cdc0a6') + R(480, 972, 960, 16, '#bcae93')
  s += R(180, 900, 90, 46, '#6a5d4a') + foliage(225, 900, .8, '#3d5a33', '#6c8a4a', 6) + R(1650, 900, 90, 46, '#6a5d4a') + foliage(1695, 900, .8, '#3d5a33', '#6c8a4a', 6)
  s += tree(60, 940, 1.3, '#2c241b', '#3b5330', '#648146') + tree(1870, 940, 1.3, '#2c241b', '#3b5330', '#648146')
  s += fg(k, '#1c2a1b')
  return wrap(k, s)
}

/* ================= 2. HOUSE OF LIGHT (board-formed concrete, dusk) ================= */
function light() {
  seed = 31; const k = 'b'
  let s = defs(k, [[0, '#1c2733'], [.5, '#5b6572'], [1, '#d6a47a']], { x: .75, y: .75, r: .7, c: '#ffbe7a', o: .6 })
  s += R(0, 0, W, H, `url(#sky${k})`) + R(0, 0, W, H, `url(#glo${k})`)
  s += `<path d="M0 760 Q500 700 1000 740 T1920 720 V900 H0Z" fill="#1c2024" opacity=".8"/>`
  s += R(0, 960, W, 320, '#26282b')
  // main concrete mass
  s += R(420, 250, 1080, 710, '#8c8c88') + R(420, 250, 1080, 710, `url(#wall${k})`)
  for (let i = 0; i < 22; i++) s += R(420, 250 + i * 32, 1080, 1.6, '#4f4f4b', .5) + R(420 + ((i * 197) % 1080), 250 + i * 32, 1.4, 32, '#555550', .35)
  s += R(380, 214, 1160, 42, '#b3b1a9') + R(380, 252, 1160, 8, '#3d3d3a', .6)    // roof slab
  // vertical slits glowing
  ;[520, 700, 880, 1060, 1240].forEach((x, i) => { s += R(x, 330, 46, 560, '#ffe9b8') + R(x - 14, 330, 74, 560, '#ffcf80', .35, `filter="url(#b${k})"`) })
  s += glazing(k, 440, 330, 60, 560, 1)
  // timber door + entry
  s += R(1360, 560, 112, 400, '#6b4a2e') + Array.from({ length: 9 }, (_, i) => R(1360 + i * 12.4, 560, 2, 400, '#3a2616', .6)).join('')
  s += R(1330, 540, 172, 14, '#2a2a28')
  // floor reflection of glow
  s += P('520,960 1260,960 1520,1280 300,1280', '#ffcf80', .2, `filter="url(#bb${k})"`)
  s += R(0, 960, W, 5, '#0e0f10', .7)
  s += R(360, 940, 1200, 22, '#4a4a47') + R(320, 962, 1280, 20, '#3d3d3a')
  s += tree(250, 960, 1.5, '#14120f', '#1c2a20', '#2b4030') + tree(1700, 960, 1.6, '#14120f', '#1a261d', '#29392a')
  s += lamp(k, 1330, 620) + `<g>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${430 + i * 220}" cy="935" r="30" fill="#ffd493" opacity=".55" filter="url(#bb${k})"/>`).join('')}</g>`
  s += fg(k, '#0c1410')
  return wrap(k, s)
}

/* ================= 3. TERRA RESIDENCE (rammed earth, golden hour, wide) ================= */
function terra() {
  seed = 41; const k = 'c'
  let s = defs(k, [[0, '#88aacb'], [.5, '#f0d6b0'], [1, '#f7c88b']], { x: .82, y: .42, r: .65, c: '#ffd9a0', o: .9 })
  s += R(0, 0, W, H, `url(#sky${k})`) + R(0, 0, W, H, `url(#glo${k})`)
  s += `<circle cx="1560" cy="470" r="64" fill="#fff4d6" opacity=".95" filter="url(#b${k})"/>`
  s += `<path d="M0 700 Q400 640 860 690 T1920 660 V900 H0Z" fill="#a79d7e" opacity=".7"/><path d="M0 760 Q500 720 1000 760 T1920 740 V920 H0Z" fill="#8b8466" opacity=".8"/>`
  s += R(0, 930, W, 350, '#a97f55')
  const blk = [[230, 600, 520, 330, '#b5694a'], [610, 440, 580, 490, '#c7794f'], [1110, 580, 560, 350, '#a85c3d']]
  blk.forEach(([x, y, w, h, c]) => {
    s += R(x, y, w, h, c)
    for (let i = 0; i < h / 22; i++) s += R(x, y + i * 22, w, 1.3, '#6f3e26', .38 + (i % 3) * .06)   // rammed-earth strata
    s += R(x, y, w, h, `url(#wall${k})`) + R(x - 22, y - 24, w + 44, 26, '#efe6d2') + R(x - 22, y, w + 44, 6, '#000', .25)
  })
  s += glazing(k, 700, 560, 340, 260, 3) + glazing(k, 1180, 700, 260, 200, 2)
  s += R(260, 720, 150, 210, '#7a5136') + Array.from({ length: 8 }, (_, i) => R(264 + i * 18, 720, 3, 210, '#3a2616', .5)).join('')
  // pool in foreground
  s += R(520, 960, 900, 150, '#6ea2a4') + R(520, 960, 900, 150, '#fff', .12) + `<g transform="translate(0 1920) scale(1 -1)" opacity=".35" filter="url(#b${k})">${R(610, 440, 580, 490, '#c7794f')}</g>`
  s += R(500, 954, 940, 10, '#e9dcc2') + R(500, 1110, 940, 10, '#d9c9a8')
  s += tree(170, 940, 1.6, '#3a2a1c', '#56743e', '#86a655') + tree(1830, 940, 1.7, '#3a2a1c', '#4f6b3a', '#7e9d52') + palm(1700, 960, 1.1, '#3f4a30')
  s += P('610,440 1190,440 1480,1000 700,1000', '#fff0c6', .1, `filter="url(#bb${k})"`)
  s += fg(k, '#2d3d22')
  return wrap(k, s)
}

/* ================= 4. STILLNESS VILLA (backwater pavilion, blue hour) ================= */
function stillness() {
  seed = 51; const k = 'd'
  let s = defs(k, [[0, '#35476a'], [.45, '#9a91a6'], [1, '#f1b98f']], { x: .5, y: .62, r: .7, c: '#ffc99a', o: .7 })
  s += R(0, 0, W, H, `url(#sky${k})`) + R(0, 0, W, H, `url(#glo${k})`)
  s += `<path d="M0 640 Q500 560 1000 620 T1920 600 V830 H0Z" fill="#33424a" opacity=".85"/>`
  const villa = `
    ${R(230, 590, 1460, 46, '#d7cfbe')}${R(230, 632, 1460, 9, '#43403a', .7)}
    ${R(300, 641, 1320, 180, '#bfb6a4')}
    ${glazing(k, 360, 654, 1000, 154, 8)}
    ${R(1380, 641, 240, 180, '#7a5a3c')}${Array.from({ length: 14 }, (_, i) => R(1386 + i * 17, 641, 6, 180, '#3f2f1d', .6)).join('')}
    ${R(270, 821, 1380, 20, '#a89f8c')}${R(250, 841, 1420, 14, '#8d8472')}`
  s += villa
  s += palm(120, 850, 1.6, '#14201a') + palm(330, 850, 1.1, '#1b2a21') + palm(1830, 850, 1.8, '#101a15') + palm(1640, 850, 1, '#1b2a21')
  s += R(0, 850, W, 430, '#3a4c58') + R(0, 850, W, 430, '#6b6f87', .3)
  s += `<g transform="translate(0 1700) scale(1 -1)" opacity=".55" filter="url(#b${k})">${villa}</g>`
  for (let i = 0; i < 22; i++) s += R(rnd() * W, 860 + rnd() * 400, 120 + rnd() * 340, 2, '#fff', .13)
  // deck + lanterns
  s += R(200, 850, 1520, 16, '#7a5a3c') + [260, 560, 860, 1160, 1460, 1660].map((x) => lamp(k, x, 842)).join('')
  s += `<rect x="0" y="560" width="${W}" height="180" fill="#f4dfcf" opacity=".22" filter="url(#bf${k})"/>`
  s += fg(k, '#0d1612')
  return wrap(k, s)
}

/* ================= detail views (4:3) ================= */
function courtyard2() {   // jaali shadows across a warm corridor
  seed = 22; const k = 'e'
  let s = defs(k, [[0, '#e8dfcb'], [1, '#d3c4a4']], { x: .5, y: .3, r: .8, c: '#fff4d2', o: .6 })
  s += R(0, 0, W, H, '#d9ccb0') + R(0, 0, W, H, `url(#glo${k})`)
  s += R(0, 860, W, 420, '#b09b78')
  s += R(0, 0, 360, 860, '#bb7c58') + R(1560, 0, 360, 860, '#bb7c58')
  for (let r = 0; r < 43; r++) { s += R(0, r * 20, 360, 1.5, '#8b573a', .5) + R(1560, r * 20, 360, 1.5, '#8b573a', .5) }
  // light through jaali onto floor + wall
  for (let y = 0; y < 9; y++) for (let x = 0; x < 13; x++) {
    s += `<circle cx="${480 + x * 74 + y * 38}" cy="${920 + y * 38}" rx="1" r="${15 - y}" fill="#fff4c8" opacity=".6"/>`
    s += `<circle cx="${480 + x * 74}" cy="${150 + y * 78}" r="19" fill="#fff4c8" opacity=".55"/>`
  }
  s += R(360, 0, 1200, 120, '#a88c64', .5) + tree(960, 860, 1.5, '#2c241b', '#4d6a3d', '#7a9a58')
  s += R(360, 860, 1200, 6, '#8a7650', .6)
  return wrap(k, s)
}
function light2() {       // concrete stair and a single beam
  seed = 32; const k = 'f'
  let s = defs(k, [[0, '#2e2f31'], [1, '#55534e']], { x: .7, y: .1, r: .6, c: '#ffeabc', o: .6 })
  s += R(0, 0, W, H, '#5c5b56') + R(0, 0, W, H, `url(#glo${k})`)
  for (let i = 0; i < 40; i++) s += R(0, i * 32, W, 1.4, '#35342f', .5)
  for (let i = 0; i < 9; i++) s += R(300 + i * 130, 1000 - i * 100, 900 - i * 40, 100, '#8b8a84') + R(300 + i * 130, 1000 - i * 100, 900 - i * 40, 10, '#b8b6ad')
  s += R(1500, 0, 90, 700, '#fff0c4') + P('1500,700 1590,700 1000,1280 700,1280', '#ffe9b0', .3, `filter="url(#bb${k})"`)
  s += `<g fill="#111"><circle cx="720" cy="660" r="20"/><path d="M696 684 h48 l9 130 h-22 l-5 -60 -5 60 h-28z"/></g>`
  return wrap(k, s)
}
function terra2() {       // rammed-earth close-up + window + planting
  seed = 42; const k = 'g'
  let s = defs(k, [[0, '#d8a479'], [1, '#b0653f']], { x: .2, y: .2, r: .9, c: '#ffe3b4', o: .75 })
  s += R(0, 0, W, H, '#c0703f') + R(0, 0, W, H, `url(#glo${k})`)
  for (let i = 0; i < 46; i++) s += R(0, i * 28, W, 2 + (i % 4), i % 3 ? '#8a4a2a' : '#d99a6b', .4)
  s += R(620, 280, 640, 560, '#1d1b18') + glazing(k, 640, 300, 600, 520, 3) + R(590, 250, 700, 36, '#efe6d2') + R(590, 840, 700, 30, '#efe6d2')
  s += R(1380, 760, 280, 220, '#6a4a30') + foliage(1520, 770, 1.4, '#3d5a33', '#7a9a52', 12)
  s += R(0, 980, W, 300, '#8f6a45') + P('0,980 1920,980 1920,1010 0,1010', '#000', .25)
  return wrap(k, s)
}
function stillness2() {   // timber deck toward the lit pavilion
  seed = 52; const k = 'h'
  let s = defs(k, [[0, '#2b3a58'], [.6, '#8c8aa3'], [1, '#efb48a']], { x: .5, y: .5, r: .7, c: '#ffc79a', o: .6 })
  s += R(0, 0, W, H, `url(#sky${k})`) + R(0, 0, W, H, `url(#glo${k})`)
  s += R(0, 520, W, 140, '#26333a') + palm(300, 620, 1.3, '#0f1914') + palm(1620, 620, 1.5, '#0f1914')
  s += R(560, 380, 800, 240, '#cfc6b3') + glazing(k, 600, 420, 720, 180, 5) + R(530, 350, 860, 32, '#d7cfbe')
  for (let i = 0; i < 16; i++) s += P(`${760 + i * 26},660 ${786 + i * 26},660 ${(i - 7.5) * 160 + 986},1280 ${(i - 7.5) * 160 + 826},1280`, i % 2 ? '#8a6a44' : '#7a5a3c')
  s += R(0, 650, W, 12, '#5d452c') + R(560, 640, 800, 30, '#ffd493', .25, `filter="url(#bb${k})"`)
  return wrap(k, s)
}

const out = { courtyard: courtyard(), light: light(), terra: terra(), stillness: stillness(),
  'courtyard-2': courtyard2(), 'light-2': light2(), 'terra-2': terra2(), 'stillness-2': stillness2() }
for (const [n, v] of Object.entries(out)) writeFileSync(`public/images/${n}.svg`, v)
console.log('wrote', Object.keys(out).join(', '))
