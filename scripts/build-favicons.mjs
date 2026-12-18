/**
 * Genera favicon.svg, favicon.ico, favicon-16x16.png, favicon-32x32.png y
 * apple-touch-icon.png (180x180) a partir del ISOTIPO de marca (la pirámide).
 *
 * Fuente: public/brand/01-isotipo-dark-transparente.svg (pirámide crema/naranja)
 * compuesta sobre un cuadrado navy (#1A2238). Se usa el isotipo y no el sello
 * circular porque es la marca más limpia y legible a tamaños de favicon
 * (16–32px); un lockup con letras no se lee a ese tamaño.
 *
 * Uso:  node scripts/build-favicons.mjs
 */
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const brand = path.join(root, 'public', 'brand');
const pub = path.join(root, 'public');
const NAVY = { r: 26, g: 34, b: 56, alpha: 1 }; // #1A2238
const SRC = path.join(brand, '01-isotipo-dark-transparente.svg');

// 1) Rasterizar el isotipo y recortar el padding transparente → bbox del símbolo.
const raw = await sharp(SRC, { density: 512 }).png().toBuffer();
const mark = await sharp(raw).trim().png().toBuffer();

// 2) Master cuadrado navy con el símbolo centrado (padding ajustado para que
//    la pirámide llene bien el ícono sin tocar los bordes).
const SIZE = 512;
const inner = SIZE - 120; // padding
const markFit = await sharp(mark)
  .resize({ width: inner, height: inner, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();
const master = await sharp({
  create: { width: SIZE, height: SIZE, channels: 4, background: NAVY },
})
  .composite([{ input: markFit, gravity: 'center' }])
  .png()
  .toBuffer();

// 3) PNGs.
async function png(name, px) {
  await sharp(master).resize(px, px).png().toFile(path.join(pub, name));
  console.log('✓', name, `${px}x${px}`);
}
await png('favicon-32x32.png', 32);
await png('favicon-16x16.png', 16);
await png('apple-touch-icon.png', 180);

// 4) favicon.svg cuadrado y autocontenido (PNG embebido) para escalado nítido.
const fav256 = await sharp(master).resize(256, 256).png().toBuffer();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><image width="256" height="256" href="data:image/png;base64,${fav256.toString('base64')}"/></svg>`;
await fs.writeFile(path.join(pub, 'favicon.svg'), svg);
console.log('✓ favicon.svg');

// 5) favicon.ico = contenedor ICO de una sola imagen PNG 32x32 (válido en
//    navegadores modernos; evita el arte viejo del .ico anterior).
const ico32 = await sharp(master).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type = icon
header.writeUInt16LE(1, 4); // count
const entry = Buffer.alloc(16);
entry.writeUInt8(32, 0); // width
entry.writeUInt8(32, 1); // height
entry.writeUInt8(0, 2); // palette
entry.writeUInt8(0, 3); // reserved
entry.writeUInt16LE(1, 4); // planes
entry.writeUInt16LE(32, 6); // bpp
entry.writeUInt32LE(ico32.length, 8); // size
entry.writeUInt32LE(6 + 16, 12); // offset
await fs.writeFile(path.join(pub, 'favicon.ico'), Buffer.concat([header, entry, ico32]));
console.log('✓ favicon.ico');

console.log('\nListo: favicons generados desde el isotipo.');
