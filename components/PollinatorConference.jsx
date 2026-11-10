import Image from "next/image";
import styles from "./PollinatorConference.module.css";

const sessions = [
  ["day-1-morning", "2026-11-05T09:30:00+01:00", "09:30"],
  ["day-1-afternoon", "2026-11-05T14:30:00+01:00", "14:30"],
  ["day-2-morning", "2026-11-06T10:00:00+01:00", "10:00"],
  ["day-2-afternoon", "2026-11-06T14:00:00+01:00", "14:00"],
];

const photos = ["speaker", "youth-assembly"];

export default function PollinatorConference({ locale, content }) {
  return (
    <section id="fao-pollinator-conference" className={styles.section} aria-labelledby="fao-conference-heading">
      <div className={styles.inner}>
        <p className={styles.date}>{content.date}</p>
        <h2 id="fao-conference-heading">{content.title}</h2>
        <p>{content.description}</p>
        <div className={styles.photos}>
          {photos.map((photo, index) => (
            <figure key={photo}>
              <Image
                src={`/events/fao-pollinator-conference/${photo}.jpeg`}
                alt=""
                width={1599}
                height={899}
                sizes="(min-width: 768px) min(50vw, 568px), calc(100vw - 3rem)"
              />
              <figcaption>{content.photos[index]}</figcaption>
            </figure>
          ))}
        </div>
        <p>{content.timezone}</p>
        <ul className={styles.sessions}>
          {sessions.map(([slug, dateTime, time], index) => (
            <li key={slug}>
              <a href={`https://www.fao.org/webcast/detail/global-pollinator-conference---${slug}-session/en`} target="_blank" rel="noopener noreferrer">
                <span>{content.sessions[index]}</span>
                <span><time dateTime={dateTime}>{time}</time> <span aria-hidden="true">↗</span></span>
              </a>
            </li>
          ))}
        </ul>
        <a className={styles.source} href={`https://www.fao.org/cgrfa/meetings/global-pollinator-conference-2026/${locale === "es" ? "es" : "en"}`} target="_blank" rel="noopener noreferrer">{content.more} <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
