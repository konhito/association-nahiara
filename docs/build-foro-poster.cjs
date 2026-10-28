const sharp = require('sharp');
const path = require('path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'public/events/foro-canario-2026');
const art = path.join(out, 'illustration-v6.png');
const statusSky = path.join(out, 'illustration-status-sky-v1.png');
const mark = path.join(root, 'public/NahiaraLogo.svg');

const svg = (width, height, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`);
const text = (x, y, value, size, fill, family = 'Arial', extra = '') =>
  `<text x="${x}" y="${y}" fill="${fill}" font-family="${family}" font-size="${size}" ${extra}>${value}</text>`;

async function render(name, width, height, foreground, logo) {
  await sharp(art).resize(width, Math.round(width * 1402 / 1122)).composite([
    { input: svg(width, height, foreground), top: 0, left: 0 },
    { input: logo.input, top: logo.top, left: logo.left },
  ]).png().toFile(path.join(out, name));
}

async function main() {
  const squareLogo = await sharp(mark).trim({ background: '#00000000', threshold: 5 }).resize(96, 96, { fit: 'contain', background: '#00000000' }).png().toBuffer();
  const poster = `
    <path d="M0 615 C300 590 625 780 1122 691 L1122 1402 L0 1402Z" fill="#003c34"/>
    <path d="M5 615 C300 590 625 780 1117 691" fill="none" stroke="#d7b355" stroke-width="4" stroke-linecap="round"/>
    <path d="M0 760 L1122 760 L1122 1402 L0 1402Z" fill="url(#fade)"/>
    <defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#004438"/><stop offset="1" stop-color="#002e28"/></linearGradient></defs>
    <circle cx="1014" cy="1311" r="52" fill="#f7efdc"/>
    ${text(60, 765, 'Asociación Nahiara participa en el I Foro Canario de Cambio Climático', 22, '#f1c95d', 'Arial', 'font-weight="bold"')}
    ${text(60, 795, 'Foro organizado por el Gobierno de Canarias y las Oficinas Verdes', 19, '#fff0ce')}
    ${text(60, 883, 'El Cambio Climático', 89, '#fff9ec', 'Georgia', 'font-weight="bold"')}
    ${text(60, 971, 'no juega solo.', 89, '#fff9ec', 'Georgia', 'font-weight="bold"')}
    ${text(60, 1018, "(Climate Change doesn't play alone.)", 30, '#f3efe7')}
    ${text(60, 1096, 'Tú también eres un guardián.', 66, '#ff825f', 'Georgia', 'font-style="italic"')}
    ${text(60, 1137, '(You too are a guardian.)', 29, '#f3efe7')}
    ${text(60, 1213, 'Taller para niñas y niños desde 5 años  ·  4 y 5 de noviembre  ·  Telde', 31, '#fff9ec', 'Arial', 'font-weight="bold"')}
    <rect x="60" y="1248" rx="36" width="860" height="70" fill="#efc35d"/>
    ${text(88, 1294, 'Inscripción en el Foro hasta el 28 de octubre', 33, '#13251d', 'Arial', 'font-weight="bold"')}
    ${text(60, 1367, 'Enlace al formulario oficial en nuestra web', 29, '#fff9ec', 'Arial', 'font-weight="bold"')}
  `;
  await render('poster-v9.png', 1122, 1402, poster, { input: squareLogo, top: 1263, left: 966 });

  const statusArt = await sharp(statusSky).resize(1080, 1920).png().toBuffer();
  const statusLogo = await sharp(mark).trim({ background: '#00000000', threshold: 5 }).resize(112, 112, { fit: 'contain', background: '#00000000' }).png().toBuffer();
  const status = `
    <defs><linearGradient id="field" x2="0" y2="1"><stop stop-color="#003c34"/><stop offset="1" stop-color="#002d27"/></linearGradient></defs>
    <path d="M0 930 C280 875 610 1060 1080 950 V1920H0Z" fill="url(#field)"/>
    <path d="M5 930 C280 875 610 1060 1075 950" fill="none" stroke="#d7b355" stroke-width="4" stroke-linecap="round"/>
    <circle cx="965" cy="1665" r="61" fill="#f7efdc"/>
    ${text(65, 1034, 'Asociación Nahiara participa en el I Foro Canario de Cambio Climático', 21, '#f1c95d', 'Arial', 'font-weight="bold"')}
    ${text(65, 1064, 'Foro organizado por el Gobierno de Canarias y las Oficinas Verdes', 19, '#fff0ce')}
    ${text(65, 1165, 'El Cambio Climático', 84, '#fff9ec', 'Georgia', 'font-weight="bold"')}
    ${text(65, 1250, 'no juega solo.', 84, '#fff9ec', 'Georgia', 'font-weight="bold"')}
    ${text(65, 1295, "(Climate Change doesn't play alone.)", 30, '#f3efe7')}
    ${text(65, 1373, 'Tú también eres', 67, '#ff825f', 'Georgia', 'font-style="italic"')}
    ${text(65, 1440, 'un guardián.', 67, '#ff825f', 'Georgia', 'font-style="italic"')}
    ${text(65, 1480, '(You too are a guardian.)', 29, '#f3efe7')}
    ${text(65, 1547, 'Taller desde 5 años  ·  4 y 5 de noviembre  ·  Telde', 30, '#fff9ec', 'Arial', 'font-weight="bold"')}
    <rect x="65" y="1580" rx="34" width="790" height="68" fill="#efc35d"/>
    ${text(93, 1625, 'Inscripción en el Foro hasta el 28 de octubre', 30, '#13251d', 'Arial', 'font-weight="bold"')}
    ${text(65, 1695, 'Enlace al formulario oficial en nuestra web', 30, '#fff9ec', 'Arial', 'font-weight="bold"')}
  `;
  await sharp({ create: { width: 1080, height: 1920, channels: 3, background: '#003c34' } }).composite([
    { input: statusArt, top: 0, left: 0 },
    { input: svg(1080, 1920, status), top: 0, left: 0 },
    { input: statusLogo, top: 1609, left: 909 },
  ]).png().toFile(path.join(out, 'whatsapp-status-v5.png'));
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
