// Genera y optimiza todos los assets de marca, favicons y Open Graph a partir de src/assets/brand/logo-source.png.
// Uso: node scripts/icons.ts
import { Buffer } from "node:buffer"
import { mkdir, writeFile } from "node:fs/promises"
import sharp from "sharp"

interface IcoFrame {
  size: number
  data: Buffer
}

interface RgbaColor {
  r: number
  g: number
  b: number
  alpha: number
}

const SOURCE = "src/assets/brand/logo-source.png"

/** Empaqueta buffers PNG en un archivo .ico valido con multiples tamanos. */
function buildIco(pngBuffers: IcoFrame[]): Buffer {
  const count = pngBuffers.length
  const headerSize = 6
  const entrySize = 16
  let offset = headerSize + count * entrySize

  const header = Buffer.alloc(headerSize)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(count, 4)

  const entries = pngBuffers.map(({ size, data }) => {
    const entry = Buffer.alloc(entrySize)
    entry.writeUInt8(size >= 256 ? 0 : size, 0)
    entry.writeUInt8(size >= 256 ? 0 : size, 1)
    entry.writeUInt8(0, 2)
    entry.writeUInt8(0, 3)
    entry.writeUInt16LE(1, 4)
    entry.writeUInt16LE(32, 6)
    entry.writeUInt32LE(data.length, 8)
    entry.writeUInt32LE(offset, 12)
    offset += data.length
    return entry
  })

  return Buffer.concat([header, ...entries, ...pngBuffers.map((p) => p.data)])
}

/** Recorta el emblema al bounding box real y devuelve un lienzo cuadrado centrado. */
async function extractCenteredEmblem(
  size: number,
  paddingRatio: number,
  background: RgbaColor
): Promise<Buffer> {
  const { data, info } = await sharp(SOURCE)
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width, height, channels } = info
  let minX = width
  let minY = height
  let maxX = 0
  let maxY = 0

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * channels
      if (data[i] > 15 || data[i + 1] > 15 || data[i + 2] > 15) {
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
    }
  }

  const cropWidth = maxX - minX + 1
  const cropHeight = maxY - minY + 1
  const innerSize = Math.round(size * (1 - paddingRatio * 2))

  const cropped = await sharp(SOURCE)
    .extract({ left: minX, top: minY, width: cropWidth, height: cropHeight })
    .resize(innerSize, innerSize, {
      fit: "contain",
      background
    })
    .toBuffer()

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background
    }
  })
    .composite([{ input: cropped, gravity: "centre" }])
    .png()
    .toBuffer()
}

/** Aplica mascara con esquinas redondeadas al icono cuadrado. */
async function applyRoundedMask(
  squareBuffer: Buffer,
  size: number,
  radiusRatio = 0.2
): Promise<Buffer> {
  const rx = Math.round(size * radiusRatio)
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><rect width="${size}" height="${size}" rx="${rx}" ry="${rx}" fill="#fff"/></svg>`
  )

  return sharp(squareBuffer)
    .ensureAlpha()
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer()
}

/** Elimina solo el fondo negro exterior conectado a los bordes (flood fill). */
async function removeOuterBlack(squareBuffer: Buffer): Promise<Buffer> {
  const { data, info } = await sharp(squareBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width, height } = info
  const visited = new Uint8Array(width * height)
  const queue: number[] = []

  const isNearBlack = (idx: number): boolean => {
    const o = idx * 4
    return data[o] <= 18 && data[o + 1] <= 18 && data[o + 2] <= 18
  }

  const enqueue = (x: number, y: number): void => {
    const idx = y * width + x
    if (!visited[idx] && isNearBlack(idx)) {
      visited[idx] = 1
      queue.push(idx)
    }
  }

  for (let x = 0; x < width; x++) {
    enqueue(x, 0)
    enqueue(x, height - 1)
  }
  for (let y = 0; y < height; y++) {
    enqueue(0, y)
    enqueue(width - 1, y)
  }

  let head = 0
  while (head < queue.length) {
    const idx = queue[head++]
    const x = idx % width
    const y = (idx - x) / width
    data[idx * 4 + 3] = 0

    if (x > 0) enqueue(x - 1, y)
    if (x < width - 1) enqueue(x + 1, y)
    if (y > 0) enqueue(x, y - 1)
    if (y < height - 1) enqueue(x, y + 1)
  }

  return sharp(data, { raw: { width, height, channels: 4 } })
    .png()
    .toBuffer()
}

const BLACK: RgbaColor = { r: 0, g: 0, b: 0, alpha: 1 }

await mkdir("public/brand", { recursive: true })

// 1. Base cuadrada centrada (margen ~11%)
const base512 = await extractCenteredEmblem(512, 0.11, BLACK)
const rounded512 = await applyRoundedMask(base512, 512, 0.2)
const transparentMark512 = await removeOuterBlack(base512)

// 2. Logos en public/brand/ (WebP principal + marca transparente + PNG fallback)
await sharp(rounded512)
  .webp({ quality: 92, effort: 6 })
  .toFile("public/brand/logo.webp")

await sharp(transparentMark512)
  .webp({ quality: 92, effort: 6 })
  .toFile("public/brand/logo-mark.webp")

await sharp(rounded512)
  .png({ compressionLevel: 9, palette: true })
  .toFile("public/brand/logo.png")

// 3. Favicons (WebP + ICO multi-tamano) e icono iOS (PNG opaco)
const favicon64 = await applyRoundedMask(
  await extractCenteredEmblem(64, 0.08, BLACK),
  64,
  0.22
)
await sharp(favicon64)
  .webp({ quality: 92, effort: 6 })
  .toFile("public/favicon.webp")

const icoSizes = [16, 32]
const icoFrames: IcoFrame[] = await Promise.all(
  icoSizes.map(async (size) => {
    const frame = await applyRoundedMask(
      await extractCenteredEmblem(size, 0.06, BLACK),
      size,
      0.22
    )
    return { size, data: frame }
  })
)
await writeFile("public/favicon.ico", buildIco(icoFrames))

const apple180 = await extractCenteredEmblem(180, 0.11, BLACK)
await sharp(apple180)
  .flatten({ background: "#000000" })
  .png({ compressionLevel: 9, palette: true })
  .toFile("public/apple-touch-icon.png")

// 4. Tarjeta Open Graph (1200x630) con la paleta #000000, #b49cff, blanco y gris
const ogLogo = await sharp(rounded512).resize(180, 180).png().toBuffer()
const ogBackdrop = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <clipPath id="card-clip">
        <rect x="64" y="64" width="1072" height="502" rx="28"/>
      </clipPath>
    </defs>
    <rect width="1200" height="630" fill="#000000"/>
    <g clip-path="url(#card-clip)">
      <rect x="64" y="64" width="1072" height="502" fill="#0A0A0A"/>
      <rect x="64" y="64" width="1072" height="6" fill="#B49CFF"/>
    </g>
    <rect x="64" y="64" width="1072" height="502" rx="28" fill="none" stroke="#27272A" stroke-width="2"/>
    <text x="336" y="290" font-family="Segoe UI, Arial, sans-serif" font-size="84" font-weight="700" fill="#FFFFFF" letter-spacing="-2">Englify</text>
    <text x="336" y="352" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#A1A1AA">Aprende inglés de manera nativa</text>
    <rect x="336" y="388" width="160" height="6" rx="3" fill="#B49CFF"/>
    <text x="120" y="514" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#71717A">englify.vercel.app</text>
  </svg>`
)

await sharp(ogBackdrop)
  .composite([{ input: ogLogo, left: 120, top: 225 }])
  .png({ compressionLevel: 9 })
  .toFile("public/opengraph-image.png")
