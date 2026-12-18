import sharp from 'sharp';

// The upper-left cell contains the upright gold cards and pointing glove.
const sheet = sharp('assets/source/ui-icons/raw/harbor-variety.png');
const { width, height } = await sheet.metadata();
await sheet
  .extract({ left: 0, top: 0, width: Math.round(width / 2), height: Math.round(height / 2) })
  .resize(96, 96, { fit: 'contain', background: '#00000000' })
  .webp({ quality: 70, alphaQuality: 100 })
  .toFile('public/ui-icons/harbor-variety.webp');
