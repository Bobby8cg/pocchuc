/**
 * Genera la imagen Open Graph (1200x630) que se ve al compartir el sitio.
 *
 * Composición (fondo navy + glow naranja de marca):
 *   [ emblema crema ]   Poc Chuc (logotype)
 *                       Afiliados a [FORA]
 *
 * Fuentes:
 *   public/brand/03-emblema-dark-transparente.svg
 *   public/brand/02-logotype-dark-transparente.svg
 *   public/brand/fora-travel-cream.png
 *
 * Uso:  node scripts/generate-og-image.mjs
 */
import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const brand = path.join(root, 'public', 'brand');
const pub = path.join(root, 'public');

const W = 1200;
const H = 630;
const NAVY = '#1A2238';
const CREAM = '#ECDFC6';
const ORANGE = '#FF6216';

// --- Assets rasterizados ---
const embRaw = await sharp(path.join(brand, '03-emblema-dark-transparente.svg'), { density: 400 })
  .png()
  .toBuffer();
const emb = await sharp(embRaw).trim().resize({ height: 360 }).png().toBuffer();
const embM = await sharp(emb).metadata();

const logoRaw = await sharp(path.join(brand, '02-logotype-dark-transparente.svg'), { density: 400 })
  .png()
  .toBuffer();
const logo = await sharp(logoRaw).trim().resize({ height: 104 }).png().toBuffer();
const logoM = await sharp(logo).metadata();

// Franja "Afiliados a [FORA]" como un solo SVG (texto + logo embebido).
const foraBuf = await sharp(path.join(brand, 'fora-travel-cream.png')).resize({ height: 30 }).png().toBuffer();
const foraM = await sharp(foraBuf).metadata();
const foraB64 = foraBuf.toString('base64');
const LABEL = 'Afiliados a';
const labelFontPx = 28;
const labelW = Math.round(LABEL.length * labelFontPx * 0.5); // aprox ancho del texto
const gapTextLogo = 16;
const afilW = labelW + gapTextLogo + foraM.width;
const afilH = 36;
const afilSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${afilW}" height="${afilH}">
  <text x="0" y="27" font-family="Georgia, 'Times New Roman', serif" font-size="${labelFontPx}" fill="${CREAM}" fill-opacity="0.82">${LABEL}</text>
  <image x="${labelW + gapTextLogo}" y="4" width="${foraM.width}" height="${foraM.height}" href="data:image/png;base64,${foraB64}" />
</svg>`;
const afil = await sharp(Buffer.from(afilSvg)).png().toBuffer();
const afilM = await sharp(afil).metadata();

// --- Layout centrado: emblema | columna derecha (logotype + afiliación) ---
const gap = 84;
const rightColW = Math.max(logoM.width, afilM.width);
const lockW = embM.width + gap + rightColW;
const startX = Math.round((W - lockW) / 2);
const embX = startX;
const embY = Math.round((H - embM.height) / 2);
const rightX = startX + embM.width + gap;

const blockH = logoM.height + 40 + afilM.height;
const blockTop = Math.round((H - blockH) / 2);
const logoY = blockTop;
const afilY = blockTop + logoM.height + 40;

// --- Fondo navy + glow naranja ---
const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${NAVY}" />
  <defs>
    <radialGradient id="g" cx="34%" cy="42%" r="58%">
      <stop offset="0%" stop-color="${ORANGE}" stop-opacity="0.16" />
      <stop offset="70%" stop-color="${ORANGE}" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)" />
</svg>`;

await sharp(Buffer.from(bg))
  .composite([
    { input: emb, left: embX, top: embY },
    { input: logo, left: rightX, top: logoY },
    { input: afil, left: rightX, top: afilY },
  ])
  .png()
  .toFile(path.join(pub, 'og-default.png'));

console.log('✓ og-default.png', `${W}x${H}`);
console.log(`  emblema @ ${embX},${embY} (${embM.width}x${embM.height})`);
console.log(`  logotype @ ${rightX},${logoY} (${logoM.width}x${logoM.height})`);
console.log(`  afiliación @ ${rightX},${afilY} (${afilM.width}x${afilM.height})`);
