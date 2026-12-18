// Generates the PNG app icons with no dependencies: `node tools/make-icons.js`
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

function crc32(buf) {
  let crc = 0xffffffff;
  for (const b of buf) {
    crc ^= b;
    for (let k = 0; k < 8; k++) crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(size, pixel) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    for (let x = 0; x < size; x++) {
      const [r, g, b] = pixel((x + 0.5) / size * 2 - 1, (y + 0.5) / size * 2 - 1, 2 / size);
      const o = y * (size * 4 + 1) + 1 + x * 4;
      raw[o] = r; raw[o + 1] = g; raw[o + 2] = b; raw[o + 3] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
}

// Glowing diamond frame with a double upward chevron — "level up".
function pixelFn(scale) {
  return (x, y, px) => {
    x /= scale; y /= scale; px /= scale;
    const bgGlow = Math.exp(-(x * x + y * y) * 1.6 * scale * scale);
    let r = 5 + 10 * bgGlow, g = 8 + 35 * bgGlow, b = 16 + 70 * bgGlow;

    const diamond = Math.abs(Math.abs(x) + Math.abs(y) - 0.78) / Math.SQRT2;
    const chev = (oy) => Math.min(segDist(x, y, -0.3, 0.12 + oy, 0, -0.18 + oy), segDist(x, y, 0, -0.18 + oy, 0.3, 0.12 + oy));
    const c1 = chev(-0.06), c2 = chev(0.2);

    const line = (d, w) => Math.max(0, Math.min(1, (w - d) / px + 0.5));
    const core = Math.max(line(diamond, 0.025), line(c1, 0.045), line(c2, 0.03) * 0.7);
    const glow = Math.exp(-Math.min(diamond, c1, c2) * 14) * 0.55;

    const ar = 76, ag = 201, ab = 255;
    r += ar * glow + (230 - r) * core; g += ag * glow + (248 - g) * core; b += ab * glow + (255 - b) * core;
    return [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))));
  };
}

const out = path.join(__dirname, '..', 'icons');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'icon-192.png'), png(192, pixelFn(1)));
fs.writeFileSync(path.join(out, 'icon-512.png'), png(512, pixelFn(1)));
fs.writeFileSync(path.join(out, 'icon-maskable-512.png'), png(512, pixelFn(0.72)));
console.log('Icons written to', out);
