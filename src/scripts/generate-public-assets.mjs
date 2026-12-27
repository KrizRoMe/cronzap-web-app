/**
 * Genera los PNG de public/ a partir del SVG del favicon y del icono de la app.
 *
 *   bun run assets
 *
 * Los archivos generados se versionan: el build solo copia public/ tal cual.
 */
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const publicDir = path.join(root, 'public')
const assetsDir = path.join(root, 'src/assets')

const BRAND = '#007a51'

async function faviconPng() {
  const svg = await readFile(path.join(publicDir, 'favicon.svg'))

  await sharp(svg, { density: 384 })
    .resize(48, 48)
    .png()
    .toFile(path.join(publicDir, 'favicon.png'))
}

async function appleTouchIcon() {
  const icon = await readFile(path.join(assetsDir, 'icon.png'))

  await sharp(icon).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'))
}

async function openGraph() {
  const mascot = await readFile(path.join(assetsDir, 'mascot.png'))
  const { width, height } = await sharp(mascot).metadata()
  const targetHeight = 320
  const targetWidth = Math.round((width / height) * targetHeight)

  const background = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <rect width="1200" height="630" fill="${BRAND}" />
      <text x="90" y="300" font-family="Helvetica Neue, Helvetica, Arial, sans-serif"
        font-size="128" font-weight="700" letter-spacing="-4" fill="#ffffff">Cronzap</text>
      <text x="92" y="372" font-family="Helvetica Neue, Helvetica, Arial, sans-serif"
        font-size="38" fill="#ffffff">Los envíos de WhatsApp, a tiempo</text>
    </svg>
  `)

  await sharp(background)
    .composite([
      {
        input: await sharp(mascot).resize(targetWidth, targetHeight).png().toBuffer(),
        top: Math.round((630 - targetHeight) / 2),
        left: 1200 - targetWidth - 50,
      },
    ])
    .png()
    .toFile(path.join(publicDir, 'og.png'))
}

await faviconPng()
await appleTouchIcon()
await openGraph()

console.log('public/favicon.png, public/apple-touch-icon.png y public/og.png generados')
