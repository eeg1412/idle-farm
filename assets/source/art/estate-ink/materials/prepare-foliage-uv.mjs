import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Consolidate the generated grayscale paint to five native pigment and relief levels.
const size = 64;
const source = new URL('./foliage-uv-source.png', import.meta.url);
const output = new URL('./foliage-uv-tones.txt', import.meta.url);
const pixels = await sharp(fileURLToPath(source))
  .resize(size, size, { fit: 'fill', kernel: sharp.kernel.lanczos3 })
  .greyscale()
  .raw()
  .toBuffer();
const thresholds = [95, 132, 169, 209];
const rows = [];
for (let y = 0; y < size; y++) {
  const row = pixels.subarray(y * size, (y + 1) * size);
  rows.push(Array.from(row, value => thresholds.filter(threshold => value >= threshold).length).join(''));
}
await writeFile(output, `${rows.join('\n')}\n`);
