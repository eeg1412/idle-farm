import sharp from 'sharp'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

const art = 'docs/Pixel-Characters-Complete-Pack/立绘/17_房屋管理/'
const expressions = ['不高兴', '高兴', '生气']
const sha = data => createHash('sha256').update(data).digest('hex')

for (const [gender, sheet, top, cx, cy, rx, ry] of [
  ['女', 'female.png', 76, 518, 262, 166, 146],
  ['男', 'male.png', 12, 503, 265, 125, 141]
]) {
  const prefix = art + '房屋管理_' + gender + '_'
  const original = await sharp(prefix + '微笑.png').ensureAlpha().raw().toBuffer()
  const faces = await sharp(fileURLToPath(new URL(sheet, import.meta.url)))
    .removeAlpha().resize(512, 768, { kernel: 'nearest' }).raw().toBuffer()
  const alpha = original.filter((_, k) => k % 4 === 3)
  console.log(gender, '微笑 alpha', sha(alpha), '全透明像素', alpha.filter(a => a === 0).length)
  for (const [index, name] of expressions.entries()) {
    const pixels = Buffer.from(original)
    // 每行对应微笑图左上角 (256, top) 起的 512 × 256 裁片。只合成脸内 RGB。
    for (let y = 0; y < 256; y++) {
      for (let x = 0; x < 512; x++) {
        const r = Math.hypot((2*x - cx)/rx, (2*y - cy)/ry)
        if (r >= 1) continue
        const dest = ((top+y)*1024 + 256+x)*4
        if (pixels[dest+3] < 240) continue
        const src = ((index*256+y)*512+x)*3
        const weight = Math.min(1, (1-r)*9)
        for (let c = 0; c < 3; c++) {
          pixels[dest+c] = Math.round(pixels[dest+c]*(1-weight) + faces[src+c]*weight)
        }
      }
    }
    const png = sharp(pixels, { raw: {width:1024, height:1536, channels:4} }).png()
    await png.toFile(prefix + name + '.png')
    console.log(gender, name, sha(pixels.filter((_,k) => k%4 === 3)))
  }
}
