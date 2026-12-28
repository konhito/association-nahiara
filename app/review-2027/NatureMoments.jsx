'use client';

import { useEffect, useState } from 'react';
import { nextMoment } from './astronomy.mjs';
import { natureMomentsTitle } from '../../lib/natureMoments.mjs';
import styles from './review.module.css';

const moments = [
  { key: 'dec_solstice', type: 'SOLSTICE', name: 'International Day of All Flowers', celebration: '21 December', proclaimed: '21·12·2026', document: '/events/day-of-all-flowers/manifesto.pdf' },
  { key: 'mar_equinox', type: 'MARCH EQUINOX', name: 'International Day of Pollen', ceremony: '20 March 2027, 20:25 (Canary Islands time)' },
  { key: 'jun_solstice', type: 'SOLSTICE', name: 'International Day of All Pollinators', celebration: '21 June', proclaimed: '21·06·2026', document: '/events/day-of-all-pollinators-manifesto.pdf' },
  { key: 'sep_equinox', type: 'SEPTEMBER EQUINOX', name: 'International Day of Balance', ceremony: '23 September 2027, 07:02 (Canary Islands time)' },
];
const units = [['days', 'd', 86400], ['hours', 'h', 3600], ['minutes', 'm', 60], ['seconds', 's', 1]];
const canaryTime = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'long', timeStyle: 'short', timeZone: 'Atlantic/Canary',
});

export default function NatureMoments() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const interval = setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', tick);
    };
  }, []);

  return <section className={styles.nature} aria-labelledby="nature-heading">
    <h1 id="nature-heading">{natureMomentsTitle}</h1>
    <div className={styles.moments}>
      {moments.map(({ key, type, name, celebration, proclaimed, ceremony, document: proclamationUrl }) => {
        const target = now === null ? null : nextMoment(key, now);
        let remaining = target ? Math.ceil((target.getTime() - now) / 1000) : 0;
        return <article key={key} className={styles.moment} id={key}>
          <p className={styles.type}>{type}</p>
          <h2>{name}</h2>
          {celebration && <p className={styles.celebration}>Celebration · {celebration}</p>}
          <div className={styles.clock} role="timer" aria-label={`Countdown to ${name}`}>
            {units.map(([label, abbreviation, size]) => {
              const value = Math.floor(remaining / size);
              remaining %= size;
              return <span key={label}><strong>{target ? String(value).padStart(2, '0') : '–'}</strong><span className={styles.unitFull}>{label}</span><abbr className={styles.unitShort} title={label}>{abbreviation}</abbr></span>;
            })}
          </div>
          {target && <p className={styles.instant}>Astronomical instant · <time dateTime={target.toISOString()}>{canaryTime.format(target)}</time> (Canary Islands time)</p>}
          {proclamationUrl ? <a className={styles.proclamation} href={proclamationUrl}>{proclaimed && `PROCLAIMED on ${proclaimed} · `}Read proclamation</a>
            : <><a className={styles.proclamation} href={`#${key}-ceremony`}>PROCLAMATION · {ceremony}</a>
              <p id={`${key}-ceremony`} className={styles.ceremony}>The proclamation document will be available here after the ceremony.</p></>}
        </article>;
      })}
    </div>
  </section>;
}
