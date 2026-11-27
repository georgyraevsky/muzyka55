import sharp from 'sharp';

// Берём самый край кадра (2 px) — там точно фон
for (const f of ['shots/roland/fr-8x-bk_angle_gal.jpg', 'shots/roland/crop.png']) {
  const meta = await sharp(f).metadata();
  const W = meta.width, H = meta.height;
  const ring = [];
  for (let x = 0; x < W; x += Math.floor(W / 12)) {
    const top = await sharp(f).extract({ left: x, top: 0, width: 2, height: 2 }).raw().toBuffer();
    const bot = await sharp(f).extract({ left: x, top: H - 2, width: 2, height: 2 }).raw().toBuffer();
    ring.push(`${top[0]}/${bot[0]}`);
  }
  console.log(f, W + 'x' + H);
  console.log('  край (сверху/снизу):', ring.join('  '));
}