// Draws a simple floor-plan sheet for each project -> public/images/<slug>-plan.svg
import { writeFileSync } from 'node:fs'
const U = 40 // px per unit (1 unit = 0.5 m)
const plans = {
  courtyard: { title: 'The Courtyard House', sub: 'Ground floor plan', rooms: [
    ['Living', 0, 0, 10, 9], ['Courtyard', 10, 0, 8, 9, 'court'], ['Dining', 18, 0, 8, 9],
    ['Kitchen', 0, 9, 7, 6], ['Pooja', 7, 9, 4, 6], ['Bedroom 1', 11, 9, 8, 6], ['Bedroom 2', 19, 9, 7, 6]] },
  light: { title: 'House of Light', sub: 'Ground floor plan', rooms: [
    ['Entry', 0, 0, 6, 8], ['Living', 6, 0, 12, 8], ['Stair', 18, 0, 4, 8],
    ['Kitchen', 0, 8, 8, 7], ['Dining', 8, 8, 8, 7], ['Study', 16, 8, 6, 7]] },
  terra: { title: 'Terra Residence', sub: 'Ground floor plan', rooms: [
    ['Living', 0, 0, 12, 8], ['Pool', 12, 0, 10, 5, 'water'], ['Kitchen', 0, 8, 6, 6], ['Dining', 6, 8, 8, 6],
    ['Master suite', 14, 5, 8, 9], ['Garage', 22, 5, 4, 9]] },
  stillness: { title: 'Stillness Villa', sub: 'Site plan', rooms: [
    ['Lobby', 0, 0, 6, 6], ['Lounge', 6, 0, 12, 6], ['Suite 1', 0, 6, 9, 7], ['Suite 2', 9, 6, 9, 7],
    ['Deck', 18, 0, 6, 13], ['Pond', 24, 0, 6, 13, 'water']] },
}
for (const [slug, p] of Object.entries(plans)) {
  const maxX = Math.max(...p.rooms.map((r) => r[1] + r[3])), maxY = Math.max(...p.rooms.map((r) => r[2] + r[4]))
  const ox = (1600 - maxX * U) / 2, oy = 170 + (780 - maxY * U) / 2
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1200" preserveAspectRatio="xMidYMid slice">
<defs><pattern id="h" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="14" stroke="#6d7d5a" stroke-width="2" opacity=".5"/></pattern>
<pattern id="w" width="26" height="12" patternUnits="userSpaceOnUse"><path d="M0 6 q6.5 -6 13 0 t13 0" fill="none" stroke="#7f9fa4" stroke-width="1.6" opacity=".7"/></pattern></defs>
<rect width="1600" height="1200" fill="#f1ebdd"/>
<g stroke="#d8cfba" stroke-width="1">${Array.from({ length: 41 }, (_, i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="1200"/>`).join('')}${Array.from({ length: 31 }, (_, i) => `<line x1="0" y1="${i * 40}" x2="1600" y2="${i * 40}"/>`).join('')}</g>
<text x="80" y="96" font-family="Georgia,serif" font-size="46" fill="#1d1c1a">${p.title}</text>
<text x="80" y="136" font-family="Arial,sans-serif" font-size="18" letter-spacing="4" fill="#6f6b64">${p.sub.toUpperCase()}</text>`
  for (const [name, x, y, w, h, kind] of p.rooms) {
    const fill = kind === 'water' ? '#cfe0e0' : kind === 'court' ? '#dfe5cf' : '#faf6ec'
    s += `<rect x="${ox + x * U}" y="${oy + y * U}" width="${w * U}" height="${h * U}" fill="${fill}" stroke="#1d1c1a" stroke-width="7"/>`
    if (kind === 'water') s += `<rect x="${ox + x * U + 4}" y="${oy + y * U + 4}" width="${w * U - 8}" height="${h * U - 8}" fill="url(#w)"/>`
    if (kind === 'court') s += `<rect x="${ox + x * U + 4}" y="${oy + y * U + 4}" width="${w * U - 8}" height="${h * U - 8}" fill="url(#h)"/><circle cx="${ox + (x + w / 2) * U}" cy="${oy + (y + h / 2) * U}" r="44" fill="#7d9360" opacity=".85"/>`
    s += `<text x="${ox + (x + w / 2) * U}" y="${oy + (y + h / 2) * U + (kind === 'court' ? 90 : 7)}" text-anchor="middle" font-family="Georgia,serif" font-size="26" fill="#1d1c1a">${name}</text>`
    s += `<text x="${ox + (x + w / 2) * U}" y="${oy + (y + h / 2) * U + (kind === 'court' ? 116 : 34)}" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#6f6b64">${(w * 0.5).toFixed(1)} × ${(h * 0.5).toFixed(1)} m</text>`
  }
  // north arrow + scale bar
  s += `<g transform="translate(1480 140)" fill="none" stroke="#1d1c1a" stroke-width="3"><circle r="34"/><path d="M0 -26 L10 14 L0 6 L-10 14Z" fill="#1d1c1a"/></g><text x="1480" y="206" text-anchor="middle" font-family="Arial" font-size="16" fill="#1d1c1a">N</text>
<g transform="translate(80 1080)"><rect width="200" height="10" fill="#1d1c1a"/><rect x="100" width="100" height="10" fill="#f1ebdd" stroke="#1d1c1a" stroke-width="2"/><text y="38" font-family="Arial" font-size="15" fill="#1d1c1a">0</text><text x="100" y="38" font-family="Arial" font-size="15" fill="#1d1c1a">5 m</text><text x="200" y="38" font-family="Arial" font-size="15" fill="#1d1c1a">10 m</text></g></svg>`
  writeFileSync(`public/images/${slug}-plan.svg`, s)
}
console.log('plans written')
