import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');

test('December radio and Schamann events are published with local assets', async () => {
  const [directory, sitemap, radio, schamann] = await Promise.all([
    read('app/events/page.js'),
    read('app/sitemap.js'),
    read('app/events/la-maleta-16-diciembre-2026/page.js'),
    read('app/events/familias-peludos-schamann-2026/page.js'),
  ]);

  for (const slug of ['la-maleta-16-diciembre-2026', 'familias-peludos-schamann-2026']) {
    assert.match(directory, new RegExp(slug));
    assert.match(sitemap, new RegExp(slug));
  }

  assert.match(radio, /185452589/);
  assert.match(radio, /Cristina Arribas/);
  assert.match(radio, /Matías González González/);
  assert.match(schamann, /UnSFxpWX8eWFmWAJA/);
  assert.match(schamann, /Christmas Flowers Around the World/);
  assert.match(schamann, /UCAPOL/);
  assert.match(schamann, /Polvareda/);
  assert.match(schamann, /heroWave/);
  assert.match(radio, /heroWave/);
  assert.equal(radio.match(/<path d="[^"]+"/)?.[0], schamann.match(/<path d="[^"]+"/)?.[0]);
  assert.doesNotMatch(schamann, /waveField/);

  await Promise.all([
    access(new URL('public/events/familias-peludos-schamann-2026/poster.jpeg', root)),
    access(new URL('public/events/la-maleta-2026-12-16/cristina-arribas.jpg', root)),
    access(new URL('public/events/la-maleta-2026-12-16/naturalezas-postales.png', root)),
    access(new URL('public/events/la-maleta-2026-12-16/laura-garcia-morales.jpg', root)),
    access(new URL('public/events/la-maleta-2026-12-16/matias-gonzalez.jpeg', root)),
    access(new URL('public/events/la-maleta-2026-12-16/iluminado-candelaria.jpg', root)),
  ]);
});
