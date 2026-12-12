// Regenerates every derived image from the sources in design/ and the logo
// in src/assets/brand. Run after adding a book or changing a cover:
//   npm run images
// Needs (macOS): Google Chrome, `cwebp` (brew install webp) and `sips` (built in).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, extname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { readCatalog } from './lib/catalog.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const COVER_SRC = join(ROOT, 'design/covers');
const COVER_OUT = join(ROOT, 'src/assets/covers');
const OG_OUT = join(ROOT, 'public/og');
const ICON_OUT = join(ROOT, 'public/icons');
const LOGO = readFileSync(join(ROOT, 'src/assets/brand/logo-mark.svg'), 'utf8');
const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const TMP = join(tmpdir(), 'forge-images');

/** Cover widths emitted for srcset; 400 for cards at 1x, 800 for detail/2x. */
export const COVER_WIDTHS = [400, 800];

const FONTS =
  '<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@500;600&display=block" rel="stylesheet">';

function screenshot(html, width, height, out, transparent = false) {
  const page = join(TMP, `${basename(out)}.html`);
  writeFileSync(page, html);
  execFileSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--virtual-time-budget=8000',
    ...(transparent ? ['--default-background-color=00000000'] : []),
    `--window-size=${width},${height}`,
    `--screenshot=${out}`,
    pathToFileURL(page).href,
  ], { stdio: 'ignore' });
}

function toJpeg(png, jpg) {
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', png, '--out', jpg], { stdio: 'ignore' });
  rmSync(png);
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function coverSource(name) {
  const file = readdirSync(COVER_SRC).find((f) => basename(f, extname(f)) === name);
  if (!file) throw new Error(`No cover in design/covers for image "${name}"`);
  return join(COVER_SRC, file);
}

// --- Covers -----------------------------------------------------------------
function buildCovers() {
  mkdirSync(COVER_OUT, { recursive: true });
  for (const file of readdirSync(COVER_SRC)) {
    const name = basename(file, extname(file));
    for (const w of COVER_WIDTHS) {
      execFileSync('cwebp', ['-quiet', '-q', '78', '-resize', String(w), '0', join(COVER_SRC, file), '-o', join(COVER_OUT, `${name}-${w}.webp`)]);
    }
  }
}

// --- Favicons / app icons ---------------------------------------------------
function buildIcons() {
  mkdirSync(ICON_OUT, { recursive: true });
  const logoPage = (size, bg) =>
    `<html><body style="margin:0;background:${bg}">` +
    LOGO.replace('<svg ', `<svg width="${size}" height="${size}" style="display:block" `) +
    '</body></html>';
  for (const size of [16, 32, 48, 192, 512]) {
    screenshot(logoPage(size, 'transparent'), size, size, join(TMP, `icon-${size}.png`), true);
  }
  // Apple touch icons must be opaque; iOS applies its own rounded mask.
  screenshot(
    logoPage(180, '#1E1B18').replace('rx="12"', 'rx="0"'),
    180, 180, join(ICON_OUT, 'apple-touch-icon.png'),
  );
  execFileSync('cp', [join(TMP, 'icon-192.png'), join(ICON_OUT, 'icon-192.png')]);
  execFileSync('cp', [join(TMP, 'icon-512.png'), join(ICON_OUT, 'icon-512.png')]);

  // favicon.ico with embedded PNG frames (supported by every current browser).
  const frames = [16, 32, 48].map((s) => ({ s, data: readFileSync(join(TMP, `icon-${s}.png`)) }));
  const header = Buffer.alloc(6 + 16 * frames.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(frames.length, 4);
  let offset = header.length;
  frames.forEach(({ s, data }, i) => {
    const e = 6 + i * 16;
    header.writeUInt8(s, e);
    header.writeUInt8(s, e + 1);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(data.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  writeFileSync(join(ROOT, 'public/favicon.ico'), Buffer.concat([header, ...frames.map((f) => f.data)]));
}

// --- Social share (Open Graph) images, 1200x630 --------------------------------
const OG_BASE_CSS = `
  *{box-sizing:border-box}
  body{margin:0;width:1200px;height:630px;overflow:hidden;background:#1E1B18;color:#F6F2E9;
       font-family:'Inter',sans-serif;position:relative}
  body::after{content:'';position:absolute;left:0;right:0;bottom:0;height:10px;
       background:linear-gradient(90deg,#C1440E,#E2703A 55%,#1E1B18)}
  .brand{display:flex;align-items:center;gap:16px;font-size:22px;font-weight:600;
       letter-spacing:.14em;text-transform:uppercase;color:rgba(237,230,214,.75)}
  .brand svg{width:56px;height:56px}
  .rule{width:120px;height:4px;border-radius:2px;margin:34px 0;
       background:linear-gradient(90deg,#C1440E,#E2703A 55%,transparent)}
  h1{font-family:'Fraunces',serif;font-weight:600;margin:0;line-height:1.08;color:#F6F2E9}
`;

function buildSiteOg() {
  const html = `<html><head>${FONTS}<style>${OG_BASE_CSS}
    .wrap{padding:84px 96px}
    h1{font-size:92px;margin-top:56px}
    h1 em{color:#E2703A}
    p{font-size:28px;line-height:1.45;color:rgba(237,230,214,.78);max-width:860px;margin:0}
  </style></head><body><div class="wrap">
    <div class="brand">${LOGO}N&amp;D Forge Publishers</div>
    <h1>Stories, <em>forged</em> to last.</h1>
    <div class="rule"></div>
    <p>Independent press publishing in-depth books on JavaScript, Angular, React and machine learning.</p>
  </div></body></html>`;
  const png = join(TMP, 'site.png');
  screenshot(html, 1200, 630, png);
  toJpeg(png, join(OG_OUT, 'site.jpg'));
}

function buildBookOg(book) {
  const cover = book.image ? pathToFileURL(coverSource(book.image)).href : null;
  const size = book.title.length > 70 ? 48 : book.title.length > 40 ? 58 : 70;
  const html = `<html><head>${FONTS}<style>${OG_BASE_CSS}
    .wrap{display:flex;align-items:center;gap:72px;height:100%;padding:0 88px}
    .cover{flex:none;width:300px;height:420px;object-fit:cover;border-radius:6px;
       box-shadow:0 30px 60px -20px rgba(0,0,0,.7)}
    .text{flex:1;min-width:0}
    h1{font-size:${size}px;margin-top:40px}
    .author{font-size:30px;font-weight:500;color:#E2703A;margin:0}
  </style></head><body><div class="wrap">
    ${cover ? `<img class="cover" src="${cover}">` : ''}
    <div class="text">
      <div class="brand">${LOGO}N&amp;D Forge Publishers</div>
      <h1>${escapeHtml(book.title)}</h1>
      <div class="rule"></div>
      <p class="author">by ${escapeHtml(book.author)}</p>
    </div>
  </div></body></html>`;
  const png = join(TMP, `${book.slug}.png`);
  screenshot(html, 1200, 630, png);
  toJpeg(png, join(OG_OUT, `${book.slug}.jpg`));
}

if (!existsSync(CHROME)) throw new Error(`Chrome not found at ${CHROME}; set CHROME_PATH.`);
rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });
mkdirSync(OG_OUT, { recursive: true });

buildCovers();
buildIcons();
buildSiteOg();
for (const book of readCatalog()) buildBookOg(book);
console.log('Images written to src/assets/covers, public/icons, public/og and public/favicon.ico');
