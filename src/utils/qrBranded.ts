import QRCode from 'qrcode'
import { contact } from '@/data/contact'
import { images } from '@/data/images'

const BURGUNDY = '#550F0A'
const BURGUNDY_DEEP = '#290D0E'
const IVORY = '#F3E8DC'
const CREAM = '#FAF6F0'
const CHAMPAGNE = '#C9A46A'

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

/** QR for the current page URL with ALARA mark centred. */
export async function createLogoQrDataUrl(pageUrl: string): Promise<string> {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size

  await QRCode.toCanvas(canvas, pageUrl, {
    errorCorrectionLevel: 'H',
    margin: 2,
    width: size,
    color: {
      dark: BURGUNDY_DEEP,
      light: CREAM,
    },
  })

  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas.toDataURL('image/png')

  try {
    const logo = await loadImage(images.logoMark)
    const logoBox = Math.round(size * 0.24)
    const inner = Math.round(logoBox * 0.72)
    const cx = size / 2
    const cy = size / 2
    const radius = logoBox / 2

    // Round cream background disc
    ctx.save()
    ctx.beginPath()
    ctx.arc(cx, cy, radius, 0, Math.PI * 2)
    ctx.closePath()
    ctx.fillStyle = CREAM
    ctx.fill()
    ctx.strokeStyle = CHAMPAGNE
    ctx.lineWidth = 3
    ctx.stroke()
    ctx.clip()

    // Strip solid black square so only the mark shows inside the circle
    const cutout = document.createElement('canvas')
    cutout.width = logo.naturalWidth || logo.width
    cutout.height = logo.naturalHeight || logo.height
    const cctx = cutout.getContext('2d')
    const lx = (size - inner) / 2
    const ly = (size - inner) / 2
    if (cctx) {
      cctx.drawImage(logo, 0, 0)
      const imageData = cctx.getImageData(0, 0, cutout.width, cutout.height)
      const data = imageData.data
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i]
        const g = data[i + 1]
        const b = data[i + 2]
        if (r < 28 && g < 28 && b < 28) {
          data[i + 3] = 0
        }
      }
      cctx.putImageData(imageData, 0, 0)
      ctx.drawImage(cutout, lx, ly, inner, inner)
    } else {
      ctx.drawImage(logo, lx, ly, inner, inner)
    }
    ctx.restore()
  } catch {
    // Logo optional if asset fails to load
  }

  return canvas.toDataURL('image/png')
}

/** Branded share card: theme colours, name, tagline, logo QR. */
export async function createBrandedQrCardDataUrl(pageUrl: string): Promise<string> {
  const W = 900
  const H = 1200
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unavailable')

  // Background cream → soft ivory gradient
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, CREAM)
  bg.addColorStop(1, IVORY)
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Top burgundy band
  ctx.fillStyle = BURGUNDY_DEEP
  ctx.fillRect(0, 0, W, 160)

  // Champagne accent line
  ctx.fillStyle = CHAMPAGNE
  ctx.fillRect(0, 160, W, 4)

  // Wordmark / name
  ctx.fillStyle = IVORY
  ctx.font = '600 54px "Cormorant Garamond", Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText(contact.shortName, W / 2, 78)

  ctx.font = '400 18px Manrope, system-ui, sans-serif'
  ctx.fillStyle = CHAMPAGNE
  ctx.fillText('Hair · Skin · Makeup · Wellness', W / 2, 118)

  // Tagline
  ctx.fillStyle = BURGUNDY
  ctx.font = 'italic 28px "Cormorant Garamond", Georgia, serif'
  ctx.fillText(contact.tagline, W / 2, 230)

  ctx.fillStyle = 'rgba(36, 22, 21, 0.55)'
  ctx.font = '400 16px Manrope, system-ui, sans-serif'
  ctx.fillText(contact.positioning, W / 2, 268)

  // QR with logo
  const qrDataUrl = await createLogoQrDataUrl(pageUrl)
  const qrImg = await loadImage(qrDataUrl)
  const qrSize = 520
  const qrX = (W - qrSize) / 2
  const qrY = 320

  // Soft frame
  ctx.fillStyle = '#fff'
  ctx.shadowColor = 'rgba(41, 13, 14, 0.12)'
  ctx.shadowBlur = 24
  ctx.shadowOffsetY = 8
  roundRect(ctx, qrX - 24, qrY - 24, qrSize + 48, qrSize + 48, 20)
  ctx.fill()
  ctx.shadowColor = 'transparent'

  ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize)

  // Footer
  ctx.fillStyle = BURGUNDY_DEEP
  ctx.fillRect(0, H - 140, W, 140)
  ctx.fillStyle = CHAMPAGNE
  ctx.fillRect(0, H - 140, W, 3)

  ctx.fillStyle = IVORY
  ctx.font = '500 20px Manrope, system-ui, sans-serif'
  ctx.fillText(contact.businessName, W / 2, H - 88)

  ctx.font = '400 15px Manrope, system-ui, sans-serif'
  ctx.fillStyle = 'rgba(243, 232, 220, 0.75)'
  ctx.fillText('MG Road, Kasaragod · Scan to open this page', W / 2, H - 52)

  return canvas.toDataURL('image/png')
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = filename
  a.click()
}
