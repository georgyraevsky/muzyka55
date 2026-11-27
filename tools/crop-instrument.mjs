import sharp from 'sharp';

const src = 'shots/roland/trimmed.png';
const { data, info } = await sharp(src).greyscale().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;

const rowDark = (y) => { let s = 0; for (let x = 0; x < W; x++) if (data[y * W + x] < 230) s++; return s; };
const colDark = (x) => { let s = 0; for (let y = 0; y < H; y++) if (data[y * W + x] < 230) s++; return s; };

let top = 0; while (top < H - 1 && rowDark(top) < W * 0.02) top++;
let bot = H - 1; while (bot > top && rowDark(bot) < W * 0.02) bot--;
let left = 0; while (left < W - 1 && colDark(left) < H * 0.02) left++;
let right = W - 1; while (right > left && colDark(right) < H * 0.02) right--;

console.log('границы:', `${left},${top} - ${right},${bot}`, '=>', `${right - left}x${bot - top}`);

const pad = 12;
const l = Math.max(0, left - pad), t = Math.max(0, top - pad);
const r = Math.min(W - 1, right + pad), b = Math.min(H - 1, bot + pad);

await sharp(src)
  .extract({ left: l, top: t, width: r - l + 1, height: b - t + 1 })
  .toFile('shots/roland/crop.png');

const m = await sharp('shots/roland/crop.png').metadata();
console.log('crop:', `${m.width}x${m.height}`, 'ratio=', (m.width / m.height).toFixed(2));