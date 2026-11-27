import sharp from 'sharp';

// Проверяем результат вырезания: считаем долю непрозрачных пикселей
const f = 'assets/images/roland-fr8x.webp';
const { data, info } = await sharp(f).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;

let opaque = 0, transparent = 0, partial = 0;
for (let i = 0; i < W * H; i++) {
  const a = data[i * 4 + 3];
  if (a === 255) opaque++;
  else if (a === 0) transparent++;
  else partial++;
}
console.log('пикселей всего:', W * H);
console.log('непрозрачных:', (100 * opaque / (W * H)).toFixed(1) + '%');
console.log('прозрачных:', (100 * transparent / (W * H)).toFixed(1) + '%');
console.log('полупрозрачных:', (100 * partial / (W * H)).toFixed(1) + '%');

// смотрим углы — должны быть прозрачными
const corners = [[0,0],[W-1,0],[0,H-1],[W-1,H-1]];
for (const [x,y] of corners) {
  const a = data[(y*W+x)*4+3];
  console.log(`угол ${x},${y}: альфа=${a}`);
}

// карта: где объект
let map = '';
for (let gy = 0; gy < 8; gy++) {
  let row = '';
  for (let gx = 0; gx < 20; gx++) {
    let s = 0, c = 0;
    for (let y = Math.floor(gy*H/8); y < Math.floor((gy+1)*H/8); y += 2)
      for (let x = Math.floor(gx*W/20); x < Math.floor((gx+1)*W/20); x += 2) { s += data[(y*W+x)*4+3]; c++; }
    const v = s / c;
    row += v > 200 ? '#' : v > 60 ? '+' : v > 5 ? '.' : ' ';
  }
  map += row + '\n';
}
console.log(map);