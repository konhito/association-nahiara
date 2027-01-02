"use client";

import Image from "next/image";
import { useEffect } from "react";
import { useTranslation } from "../lib/useTranslation";
import copy from "../messages/wildfireBanner.json";

export default function WildfirePollinatorBanner() {
  useEffect(() => {
    let previous = window.scrollY;
    const update = () => {
      const current = Math.max(0, window.scrollY);
      if (current < 40) document.documentElement.dataset.announcementsHidden = 'false';
      else if (Math.abs(current - previous) < 8) return;
      else document.documentElement.dataset.announcementsHidden = String(current > previous);
      previous = current;
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      delete document.documentElement.dataset.announcementsHidden;
    };
  }, []);
  const { locale } = useTranslation();
  const content = copy[locale] ?? copy.en;
  const message = locale === "es"
    ? "Incendios y polinizadores en el mundo · Informe 2026."
    : "Wildfires and pollinators worldwide · 2026 report.";

  return (
    <section className="wildfire-banner" lang={locale === "es" ? "es" : "en"} aria-label={message}>
      <div className="wildfire-banner__copy">
        <p className="wildfire-banner__meta">Proveneya &amp; Nahiara · {locale === "es" ? "Informe 2026" : "2026 report"}</p>
        <p>{message} <span className="wildfire-banner__report-links"><a href="/reports/wildfires-and-pollinators-worldwide-2026.pdf" target="_blank" rel="noreferrer">{locale === "es" ? "Informe PDF" : "PDF report"}</a> · <a href="/reports/wildfires-and-pollinators-worldwide-2026.docx" download>Word</a></span></p>
        <details className="wildfire-banner__details">
          <summary>{content.details}</summary>
          <div className="wildfire-banner__data">
            <button
              className="wildfire-banner__close"
              type="button"
              aria-label={content.close}
              title={content.close}
              onClick={(event) => event.currentTarget.closest("details").removeAttribute("open")}
            >
              ×
            </button>
            {content.groups.map((group) => (
              <section key={group.title}>
                <h2>{group.title}</h2>
                <ul>{group.items.filter((item) => item.id !== "indonesia-nusantara").map((item) => (
                  <li key={typeof item === "string" ? item : item.text}>
                    {typeof item === "string" ? item : (
                      <a className="wildfire-banner__source-link" href={item.href} target="_blank" rel="noreferrer">{item.text}</a>
                    )}
                  </li>
                ))}</ul>
              </section>
            ))}
            <p className="wildfire-banner__sources">{content.sources}</p>
          </div>
        </details>
      </div>
      <figure className="wildfire-banner__photo">
        <Image
          src="/wildfire/nifc-box-springs-fire.jpg"
          alt={locale === "es"
            ? "Un bombero forestal trabaja junto a un frente de llamas."
            : "A wildland firefighter works beside a line of flames."}
          width={375}
          height={500}
          sizes="(max-width: 640px) 108px, 176px"
          priority
        />
        <figcaption>
          <a
            href="https://www.flickr.com/photos/nifc/albums/72177720331309023"
            target="_blank"
            rel="noreferrer"
            aria-label={locale === "es" ? "Crédito de la fotografía: NIFC en Flickr" : "Photo credit: NIFC on Flickr"}
          >
            Photo: NIFC · Flickr
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
