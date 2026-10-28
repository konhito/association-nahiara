const sharp = require('sharp');
const path = require('path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'public/events/foro-canario-2026');
const logo = path.join(root, 'public/NahiaraLogo.svg');
const svg = (width, height, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`);
const text = (x, y, value, size, fill, family = 'Arial', extra = '') =>
  `<text x="${x}" y="${y}" fill="${fill}" font-family="${family}" font-size="${size}" ${extra}>${value}</text>`;

async function main() {
  const posterLogo = await sharp(logo).trim({ background: '#00000000', threshold: 5 }).resize(96, 96, { fit: 'contain', background: '#00000000' }).png().toBuffer();
  const poster = `
    <path d="M0 615 C300 590 625 780 1122 691 L1122 1402 L0 1402Z" fill="#003c34"/>
    <path d="M5 615 C300 590 625 780 1117 691" fill="none" stroke="#d7b355" stroke-width="4" stroke-linecap="round"/>
    <path d="M0 760 L1122 760 L1122 1402 L0 1402Z" fill="url(#fade)"/>
    <defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#004438"/><stop offset="1" stop-color="#002e28"/></linearGradient></defs>
    <circle cx="1014" cy="1311" r="52" fill="#f7efdc"/>
    ${text(60, 754, 'Asociación Nahiara takes part in the', 24, '#f1c95d', 'Arial', 'font-weight="bold"')}
    ${text(60, 784, '1st Canary Islands Climate Change Forum', 24, '#f1c95d', 'Arial', 'font-weight="bold"')}
    ${text(60, 814, 'Forum organised by the Government of the Canary Islands and Oficinas Verdes', 20, '#fff0ce')}
    ${text(60, 910, 'Climate Change', 90, '#fff9ec', 'Georgia', 'font-weight="bold"')}
    ${text(60, 998, "doesn't play alone.", 86, '#fff9ec', 'Georgia', 'font-weight="bold"')}
    ${text(60, 1102, 'You too are a guardian.', 69, '#ff825f', 'Georgia', 'font-style="italic"')}
    ${text(60, 1204, 'Workshop for children aged 5+  ·  4–5 November  ·  Telde', 31, '#fff9ec', 'Arial', 'font-weight="bold"')}
    <rect x="60" y="1248" rx="36" width="860" height="70" fill="#efc35d"/>
    ${text(88, 1294, 'Forum registration open until 28 October', 33, '#13251d', 'Arial', 'font-weight="bold"')}
    ${text(60, 1367, 'Official registration form linked on our website', 29, '#fff9ec', 'Arial', 'font-weight="bold"')}
  `;
  await sharp(path.join(out, 'illustration-v6.png')).resize(1122, 1402).composite([
    { input: svg(1122, 1402, poster), top: 0, left: 0 },
    { input: posterLogo, top: 1263, left: 966 },
  ]).png().toFile(path.join(out, 'poster-en-v1.png'));

  const statusLogo = await sharp(logo).trim({ background: '#00000000', threshold: 5 }).resize(112, 112, { fit: 'contain', background: '#00000000' }).png().toBuffer();
  const status = `
    <defs><linearGradient id="field" x2="0" y2="1"><stop stop-color="#003c34"/><stop offset="1" stop-color="#002d27"/></linearGradient></defs>
    <path d="M0 930 C280 875 610 1060 1080 950 V1920H0Z" fill="url(#field)"/>
    <path d="M5 930 C280 875 610 1060 1075 950" fill="none" stroke="#d7b355" stroke-width="4" stroke-linecap="round"/>
    <circle cx="965" cy="1665" r="61" fill="#f7efdc"/>
    ${text(65, 1024, 'Asociación Nahiara takes part in the', 23, '#f1c95d', 'Arial', 'font-weight="bold"')}
    ${text(65, 1054, '1st Canary Islands Climate Change Forum', 23, '#f1c95d', 'Arial', 'font-weight="bold"')}
    ${text(65, 1084, 'Forum organised by the Government of the Canary Islands and Oficinas Verdes', 19, '#fff0ce')}
    ${text(65, 1190, 'Climate Change', 88, '#fff9ec', 'Georgia', 'font-weight="bold"')}
    ${text(65, 1278, "doesn't play alone.", 83, '#fff9ec', 'Georgia', 'font-weight="bold"')}
    ${text(65, 1394, 'You too are', 70, '#ff825f', 'Georgia', 'font-style="italic"')}
    ${text(65, 1464, 'a guardian.', 70, '#ff825f', 'Georgia', 'font-style="italic"')}
    ${text(65, 1547, 'Workshop for ages 5+  ·  4–5 November  ·  Telde', 30, '#fff9ec', 'Arial', 'font-weight="bold"')}
    <rect x="65" y="1580" rx="34" width="790" height="68" fill="#efc35d"/>
    ${text(93, 1625, 'Forum registration open until 28 October', 30, '#13251d', 'Arial', 'font-weight="bold"')}
    ${text(65, 1695, 'Official registration form linked on our website', 29, '#fff9ec', 'Arial', 'font-weight="bold"')}
  `;
  await sharp({ create: { width: 1080, height: 1920, channels: 3, background: '#003c34' } }).composite([
    { input: await sharp(path.join(out, 'illustration-status-sky-v1.png')).resize(1080, 1920).png().toBuffer(), top: 0, left: 0 },
    { input: svg(1080, 1920, status), top: 0, left: 0 },
    { input: statusLogo, top: 1609, left: 909 },
  ]).png().toFile(path.join(out, 'whatsapp-status-en-v1.png'));
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
