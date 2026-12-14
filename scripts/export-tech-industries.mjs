import { mkdir, readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const directory = 'assets/source/ui-icons/raw'
const draft = 'assets/source/ui-icons/reviews/2026-12-14-tech-industries/draft'
await mkdir(draft, { recursive: true })
for (const industry of ['crop', 'livestock', 'fish']) {
  const registration = JSON.parse(await readFile(`${directory}/tech-industries-${industry}.json`, 'utf8'))
  const sheet = sharp(`${directory}/${registration.source}`)
  for (const { key, crop: [left, top, width, height] } of registration.cells) {
    const { data, info } = await sheet.clone()
      .extract({ left, top, width, height })
      .raw().toBuffer({ resolveWithObject: true })
    // 清除原稿透明区的低 Alpha 残色，保留同一格内所有分离的水滴、鱼与标记。
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] < registration.alphaThreshold) data[i] = 0
    }
    const webp = await sharp(data, { raw: { width, height, channels: info.channels } })
      .resize(92, 92, { fit: 'contain', background: '#00000000' })
      .extend({ top: 2, bottom: 2, left: 2, right: 2, background: '#00000000' })
      .webp({ quality: 70, alphaQuality: 100 })
      .toBuffer()
    await writeFile(`${draft}/${key}.webp`, webp, { flag: 'wx' })
  }
}
