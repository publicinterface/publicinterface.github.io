// Generates 30 abstract grayscale placeholder images and 30 event YAML files.
// Usage: pnpm placeholders
import { mkdir, writeFile, rm } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const imgDir = join(root, 'public/images/events')
const eventDir = join(root, 'content/events')
const COUNT = 30
const W = 1200
const H = 1500

// Deterministic PRNG (mulberry32)
function rng(seed) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const pick = (r, arr) => arr[Math.floor(r() * arr.length)]
const gray = (v) => {
  const c = Math.round(Math.max(0, Math.min(1, v)) * 255)
  return `rgb(${c},${c},${c})`
}

const variants = {
  stripes(r) {
    const n = 6 + Math.floor(r() * 30)
    const angle = Math.floor(r() * 180)
    let s = ''
    for (let i = 0; i < n * 2; i++) {
      const w = (W * 2) / n
      if (i % 2 === 0) s += `<rect x="${i * (w / 2) - W / 2}" y="${-H}" width="${w / 2 * (0.3 + r() * 0.7)}" height="${H * 3}" fill="#000"/>`
    }
    return `<rect width="100%" height="100%" fill="#fff"/><g transform="rotate(${angle} ${W / 2} ${H / 2})">${s}</g>`
  },
  circles(r) {
    let s = `<rect width="100%" height="100%" fill="${gray(r() > 0.5 ? 1 : 0.05)}"/>`
    const n = 1 + Math.floor(r() * 12)
    for (let i = 0; i < n; i++) {
      s += `<circle cx="${r() * W}" cy="${r() * H}" r="${60 + r() * 500}" fill="${gray(r())}" opacity="${0.5 + r() * 0.5}"/>`
    }
    return s
  },
  rects(r) {
    let s = `<rect width="100%" height="100%" fill="${gray(0.9 + r() * 0.1)}"/>`
    const n = 3 + Math.floor(r() * 10)
    for (let i = 0; i < n; i++) {
      s += `<rect x="${r() * W * 0.8}" y="${r() * H * 0.8}" width="${50 + r() * 600}" height="${50 + r() * 800}" fill="${gray(r() * 0.8)}" opacity="${0.6 + r() * 0.4}"/>`
    }
    return s
  },
  linear(r) {
    const a = r(), b = r()
    return `<defs><linearGradient id="g" x1="0" y1="0" x2="${r()}" y2="1">
      <stop offset="0" stop-color="${gray(a)}"/><stop offset="${0.3 + r() * 0.4}" stop-color="${gray(1 - a)}"/><stop offset="1" stop-color="${gray(b)}"/>
    </linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/>`
  },
  radial(r) {
    return `<defs><radialGradient id="g" cx="${r()}" cy="${r()}" r="${0.4 + r() * 0.8}">
      <stop offset="0" stop-color="${gray(r() > 0.5 ? 1 : 0)}"/><stop offset="1" stop-color="${gray(r() * 0.5)}"/>
    </radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/>`
  },
  grid(r) {
    const step = 20 + Math.floor(r() * 120)
    let s = `<rect width="100%" height="100%" fill="#fff"/>`
    for (let x = 0; x < W; x += step)
      for (let y = 0; y < H; y += step)
        if (r() > 0.5) s += `<rect x="${x}" y="${y}" width="${step}" height="${step}" fill="${gray(r() * 0.3)}"/>`
    return s
  },
  noise(r) {
    const freq = (0.002 + r() * 0.05).toFixed(4)
    return `<filter id="n"><feTurbulence type="${r() > 0.5 ? 'fractalNoise' : 'turbulence'}" baseFrequency="${freq}" numOctaves="${2 + Math.floor(r() * 4)}" seed="${Math.floor(r() * 1000)}"/><feColorMatrix type="saturate" values="0"/></filter>
      <rect width="100%" height="100%" filter="url(#n)"/>`
  },
}

const titlesA = ['Signal', 'Surface', 'Interval', 'Threshold', 'Field', 'Archive', 'Public', 'Common', 'Open', 'Silent', 'Parallel', 'Civic', 'Static', 'Margin', 'Index']
const titlesB = ['Study', 'Session', 'Reading', 'Assembly', 'Screening', 'Exchange', 'Workshop', 'Forum', 'Listening', 'Exhibition', 'Performance', 'Talk']
const subtitles = ['Surfaces', 'Notes on Distance', 'Shared Rooms', 'After Hours', 'Small Gestures', 'Long Form', 'Second Draft', 'Ground Truth', 'Night Edition', 'Loose Ends']
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
const locations = ['VAN', 'VAN', 'VAN', 'ONLINE', 'VIC', 'TOR']
const sentences = [
  'An evening of new work by member artists.',
  'Presented in partnership with local collectives.',
  'Free and open to the public.',
  'Doors open at 7pm; program begins at 7:30pm.',
  'A conversation on art, infrastructure and public life.',
  'Works on paper, sound and moving image.',
  'Light refreshments will be served.',
  'All ages welcome. Accessible venue.',
]

function makeTitle(r) {
  const base = `${pick(r, titlesA)} ${pick(r, titlesB)}`
  const mode = r()
  if (mode < 0.33) return `${base} ${pick(r, roman)}`
  if (mode < 0.66) return `${base}: ${pick(r, subtitles)}`
  return base
}

const yamlStr = (s) => JSON.stringify(s) // JSON strings are valid YAML

await rm(imgDir, { recursive: true, force: true })
await rm(eventDir, { recursive: true, force: true })
await mkdir(imgDir, { recursive: true })
await mkdir(eventDir, { recursive: true })

const names = Object.keys(variants)
const start = new Date(Date.UTC(2026, 0, 15))
const span = 500 // days

for (let i = 1; i <= COUNT; i++) {
  const r = rng(i * 7919)
  const id = String(i).padStart(2, '0')
  const variant = names[(i - 1) % names.length]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${variants[variant](r)}</svg>`
  await sharp(Buffer.from(svg)).grayscale().jpeg({ quality: 82 }).toFile(join(imgDir, `event-${id}.jpg`))

  const date = new Date(start.getTime() + Math.floor(((i - 1) / COUNT) * span + r() * 10) * 86400000)
  const desc = Array.from({ length: 2 + Math.floor(r() * 2) }, () => pick(r, sentences))
  const yaml = [
    `title: ${yamlStr(makeTitle(r))}`,
    `date: ${yamlStr(date.toISOString().slice(0, 10))}`,
    `location: ${yamlStr(pick(r, locations))}`,
    `image: ${yamlStr(`/images/events/event-${id}.jpg`)}`,
    `description: ${yamlStr([...new Set(desc)].join(' '))}`,
    '',
  ].join('\n')
  await writeFile(join(eventDir, `event-${id}.yml`), yaml)
}

console.log(`Generated ${COUNT} images in public/images/events and ${COUNT} events in content/events`)
