import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { communityEvents } from '../lib/communityEvents.mjs';

assert.equal(communityEvents.length, 8);
assert.equal(new Set(communityEvents.map(event=>event.slug)).size,8);
assert.deepEqual(communityEvents.map(event=>event.date),['2026-04-11','2026-05-19','2026-06-21','2026-10-04','2026-10-10','2026-10-11','2026-12-05','2026-12-10']);
for(const event of communityEvents){
  if(event.cover) assert.ok(existsSync(`public${event.cover}`),event.cover);
  const gallery=event.galleryFolder ? JSON.parse(readFileSync(`public/events/${event.galleryFolder}/sources.json`)).map(item=>item.src) : event.gallery;
  for(const image of gallery) assert.ok(existsSync(`public${image}`),image);
  if(event.archive) assert.ok(existsSync(`app${event.archive.split('#')[0]}/page.js`),event.archive);
}
assert.equal(JSON.parse(readFileSync('public/events/october-04-2026/sources.json')).length,31);
assert.equal(JSON.parse(readFileSync('public/events/october-10-11-2026/sources.json')).length,34);
console.log('Eight chronological events, archive routes and 65 imported artworks verified.');
