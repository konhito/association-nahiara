import { Seasons } from 'astronomy-engine';

const approvedInstants = {
  dec_solstice: '2027-12-22T02:42:00Z',
  mar_equinox: '2027-03-20T20:25:00Z',
  jun_solstice: '2027-06-21T14:11:00Z',
  sep_equinox: '2027-09-23T06:02:00Z',
};

const cache = new Map();

function instant(key, year) {
  if (year === 2027) return new Date(approvedInstants[key]);
  if (!cache.has(year)) cache.set(year, Seasons(year));
  return cache.get(year)[key].date;
}

export function nextMoment(key, now) {
  const year = Math.max(2027, new Date(now).getUTCFullYear());
  const current = instant(key, year);
  return current.getTime() > now ? current : instant(key, year + 1);
}
