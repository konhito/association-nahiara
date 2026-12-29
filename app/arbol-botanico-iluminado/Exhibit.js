"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import DecemberSheets from "./DecemberSheets";
import constellations from "./constellations.json";
import { species } from "./species";
import { downloadPostcard, flowerPetals } from "./postcard";

const languages = { en: "English", es: "Español", de: "Deutsch", fr: "Français", it: "Italiano", zh: "中文", ru: "Русский", ar: "العربية" };
const assets = "/botanical-tree";
const discoveryKey = "nahiara-botanical-discoveries-v1";
const constellationCodes = new Set(constellations.map(({ code }) => code));
const constellationFor = new Map(constellations.filter(({ species }) => species).map((item) => [item.species, item]));
const normalizeSearch = (value) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const starlight = [
  [14, 15, -3, 6, 2], [28, 10, -5, 8, 2], [39, 14, -1, 7, 3],
  [44, 8, -4, 9, 2], [57, 18, -2, 6, 3], [62, 11, -7, 9, 2],
  [68, 21, -3, 7, 2], [77, 14, -4, 6, 3], [92, 23, -6, 9, 2],
  [89, 43, -1, 8, 3], [21, 58, -7, 10, 2], [65, 60, -3, 8, 2],
];

function PlateCoordinates({ item, locale, copy }) {
  const [hours, minutes, declination] = item.anchor;
  return (
    <dl className="botanical-coordinates" lang={locale}>
      <div>
        <dt>{copy.controls.region}</dt>
        <dd>{copy.sky[item.code].region}</dd>
      </div>
      <div>
        <dt>{copy.controls.anchor}</dt>
        <dd>RA {hours}h {String(minutes).padStart(2, "0")}m · Dec {declination > 0 ? "+" : ""}{declination}°</dd>
      </div>
    </dl>
  );
}

export default function Exhibit({ locale, copy, readings, decemberRings }) {
  const scene = useRef(null);
  const orbit = useRef(null);
  const skyDialog = useRef(null);
  const [skyEntry, setSkyEntry] = useState(null);
  const dialog = useRef(null);
  const guide = useRef(null);
  const guideTrigger = useRef(null);
  const opener = useRef(null);
  const plate = useRef(null);
  const flight = useRef(null);
  const motion = useRef(null);
  const drag = useRef(null);
  const decemberGallery = useRef(null);
  const decemberViewer = useRef(null);
  const decemberTrigger = useRef(null);
  const [decemberGalleryOpen, setDecemberGalleryOpen] = useState(false);
  const [decemberSheet, setDecemberSheet] = useState(null);
  const [decemberAge, setDecemberAge] = useState(84);
  const [decemberHover, setDecemberHover] = useState(null);
  const [paused, setPaused] = useState(false);
  const [entry, setEntry] = useState(null);
  const [discovered, setDiscovered] = useState([]);
  const [language, setLanguage] = useState(locale);
  const [sceneStatus, setSceneStatus] = useState("loading");
  const [finish, setFinish] = useState("carved");
  const [guideOpen, setGuideOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [postcardState, setPostcardState] = useState("idle");

  const search = normalizeSearch(query.trim());
  const guideEntries = search
    ? constellations.filter(({ en, es, name, nameEn, latin }) =>
        normalizeSearch([en, es, name, nameEn, latin].join(" ")).includes(search))
    : constellations;
  const motionPaused = paused || Boolean(entry) || Boolean(skyEntry) || guideOpen || decemberGalleryOpen || Boolean(decemberSheet);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const synchronize = () => setPaused(preference.matches);
    synchronize();
    const restoreProgress = requestAnimationFrame(() => {
      try {
        const saved = JSON.parse(localStorage.getItem(discoveryKey) ?? "[]");
        if (Array.isArray(saved)) {
          setDiscovered((current) => [...new Set([...saved.filter((code) => constellationCodes.has(code)), ...current])]);
        }
      } catch {
        // The exhibit remains usable when browser storage is unavailable.
      }
    });
    preference.addEventListener("change", synchronize);
    let aborted = false;
    let timedOut = false;
    const host = scene.current;
    const deadline = setTimeout(() => {
      timedOut = true;
      setSceneStatus("fallback");
    }, 8000);
    import("./treeScene").then(({ mountTree }) => {
      if (aborted || timedOut) return;
      motion.current = mountTree(host, constellations, orbit.current, decemberRings);
      host.querySelector("canvas").addEventListener("webglcontextlost", () => setSceneStatus("fallback"), { once: true });
      setSceneStatus("ready");
    }).catch(() => {
      if (!aborted) setSceneStatus("fallback");
    }).finally(() => clearTimeout(deadline));
    return () => {
      aborted = true;
      clearTimeout(deadline);
      cancelAnimationFrame(restoreProgress);
      preference.removeEventListener("change", synchronize);
      motion.current?.dispose();
      motion.current = null;
    };
  }, [decemberRings]);

  useEffect(() => {
    scene.current.dataset.paused = String(motionPaused);
    motion.current?.setPaused(motionPaused);
  }, [motionPaused]);

  function chooseDecemberRing(age) {
    const index = decemberRings.findIndex((ring) => ring.ages.includes(age));
    setDecemberAge(age);
    motion.current?.highlightDecemberRing(index);
  }

  function openDecemberSheet(card) {
    decemberGallery.current?.close();
    setDecemberHover(null);
    setDecemberSheet(card);
    decemberViewer.current.showModal();
  }

  function discover(code) {
    if (discovered.includes(code)) return;
    const next = [...discovered, code];
    setDiscovered(next);
    try {
      localStorage.setItem(discoveryKey, JSON.stringify(next));
    } catch {
      // Progress still lasts until this page is closed.
    }
  }

  function openSky(entry, trigger) {
    const existing = species.find((item) => item.id === entry.species);
    if (existing) {
      openReading(existing, trigger);
      return;
    }
    opener.current = trigger;
    discover(entry.code);
    setSkyEntry(entry);
    skyDialog.current.showModal();
  }

  function openReading(selected, trigger) {
    opener.current = trigger;
    discover(constellationFor.get(selected.id).code);
    setEntry(selected);
  }

  useEffect(() => {
    if (!entry || dialog.current.open) return;
    dialog.current.showModal();
    flyPlate(entry, false);
  }, [entry]);

  function flyPlate(selected, returning) {
    if (matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const stars = dialog.current.parentElement.querySelector(`[data-species="${selected.id}"] img`);
    const target = plate.current?.getBoundingClientRect();
    if (!stars || !target?.width) return;
    const origin = stars.getBoundingClientRect();
    const ghost = flight.current;
    const width = Math.min(target.width, target.height * origin.width / origin.height);
    const height = width * origin.height / origin.width;
    const startX = origin.left + origin.width / 2;
    const startY = origin.top + origin.height / 2;
    const endX = target.left + target.width / 2;
    const endY = target.top + target.height / 2;
    const scale = origin.width / width;
    Object.assign(ghost.style, { width: width + "px", height: height + "px", left: endX - width / 2 + "px", top: endY - height / 2 + "px" });
    const path = [
      { transform: `translate(${startX - endX}px, ${startY - endY}px) scale(${scale}) rotate(-9deg)`, filter: "drop-shadow(0 0 14px #ffc875)" },
      { transform: `translate(${(startX - endX) * .42}px, ${(startY - endY) * .42 - 45}px) scale(${(scale + 1) / 2}) rotate(4deg)`, offset: .57 },
      { transform: "translate(0, 0) scale(1)", filter: "drop-shadow(0 0 0 transparent)" },
    ];
    const animation = ghost.animate(returning ? path.reverse().map(({ offset, ...step }) => ({ ...step, ...(offset === undefined ? {} : { offset: 1 - offset }) })) : path, {
      duration: returning ? 390 : 560,
      easing: "cubic-bezier(.22,.75,.25,1)",
    });
    const panel = dialog.current;
    const phase = returning ? "return" : "open";
    panel.dataset.flight = phase;
    return animation.finished.catch(() => {}).finally(() => {
      if (panel.dataset.flight === phase) delete panel.dataset.flight;
    });
  }

  function dismissReading() {
    if (dialog.current.dataset.flight === "return") return;
    for (const animation of flight.current.getAnimations()) animation.finish();
    const journey = flyPlate(entry, true);
    if (journey) journey.then(() => dialog.current?.close());
    else dialog.current.close();
  }

  function closeReading() {
    setEntry(null);
    opener.current?.focus();
  }

  const nameFor = (item) => copy.species[item.id].name;
  const artwork = (item, thumbnail = false, imageLocale = locale === "es" ? "es" : "en") => `${assets}/${imageLocale === "en" ? "en/" : ""}${item.id}${thumbnail ? "-small" : ""}.webp`;
  const imageLocale = language === "es" ? "es" : language === "en" ? "en" : locale === "es" ? "es" : "en";
  const reading = entry && (readings[language]?.[entry.id] || {
    name: entry.readings[language][0], summary: entry.readings[language][1],
  });
  const flowerComplete = discovered.length === constellations.length;

  async function savePostcard() {
    setPostcardState("saving");
    try {
      await downloadPostcard(discovered.slice(-3).map((code) => constellations.find((item) => item.code === code)), copy, sceneStatus === "ready" ? motion.current?.drawPostcard : undefined);
      setPostcardState("idle");
    } catch {
      setPostcardState("error");
    }
  }

  const collectionControls = (
    <>
      {sceneStatus === "ready" && <select className="botanical-control botanical-finish" aria-label={copy.finish} value={finish}
        onChange={(event) => {
          const selected = event.target.value;
          setFinish(selected);
          motion.current?.setFinish(selected);
        }}>
        <option value="pine">{copy.pine}</option>
        <option value="carved">{copy.carved}</option>
        <option value="smoked">{copy.smoked}</option>
      </select>}
      {discovered.length > 0 && <button type="button" className="botanical-control" disabled={postcardState === "saving"} onClick={savePostcard}>
        {postcardState === "saving" ? copy.saving : copy.save}
      </button>}
      {postcardState === "error" && <span role="status">{copy.saveError}</span>}
    </>
  );

  return (
    <main lang={locale} className="botanical-exhibit" data-scene={sceneStatus} data-paused={motionPaused} data-december={Boolean(decemberRings)}>
      <div className="botanical-loader" role="status" hidden={sceneStatus !== "loading"}>
        <span className="botanical-loader-mark" aria-hidden="true">✧</span>
        <span>{copy.loading}</span>
      </div>
      <div ref={scene} className="botanical-scene" aria-hidden="true" />
      <div className="botanical-starlight" aria-hidden="true">
        {starlight.map(([x, y, delay, duration, size]) => (
          <i key={x} style={{ "--x": x + "%", "--y": y + "%", "--delay": delay + "s", "--period": duration + "s", "--size": size + "px" }} />
        ))}
        <span className="botanical-meteor" />
      </div>
      <svg className="botanical-sky-flower" viewBox="0 0 160 160" data-complete={flowerComplete}
        aria-hidden="true">
        <circle className="botanical-flower-guide" cx="80" cy="80" r="68" />
        {species.map((item, index) => (
          <g key={item.id} transform={`rotate(${index * 60} 80 80)`}
            data-lit={discovered.length >= Math.ceil((index + 1) * constellations.length / species.length)}>
            <path pathLength="1" d={flowerPetals} />
            <circle cx="80" cy="15" r="2" /><circle cx="80" cy="145" r="2" />
          </g>
        ))}
        <circle className="botanical-flower-heart" cx="80" cy="80" r="3" />
      </svg>
      {sceneStatus === "ready" && (
        <button type="button" className="botanical-grab" aria-label={copy.rotate}
          onPointerDown={(event) => {
            drag.current = { x: event.clientX, y: event.clientY, moved: false };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            const active = drag.current;
            if (!active) {
              if (decemberRings && event.pointerType !== "touch") {
                const hit = motion.current?.pickDecemberSheet(event.clientX, event.clientY);
                setDecemberHover(hit?.card ?? null);
              }
              return;
            }
            const dx = event.clientX - active.x;
            const dy = event.clientY - active.y;
            if (!active.moved && Math.hypot(dx, dy) < 6) return;
            motion.current?.turn(dx / 28, event.pointerType === "touch" ? 0 : dy / 38);
            setDecemberHover(null);
            drag.current = { x: event.clientX, y: event.clientY, moved: true };
          }}
          onPointerUp={(event) => {
            if (decemberRings && drag.current && !drag.current.moved) {
              const hit = motion.current?.pickDecemberSheet(event.clientX, event.clientY);
              if (hit) {
                chooseDecemberRing(hit.card.age ?? decemberRings[hit.index].ages[0]);
                openDecemberSheet(hit.card);
              }
            }
            drag.current = null;
          }}
          onPointerLeave={() => setDecemberHover(null)}
          onPointerCancel={() => { drag.current = null; }}
          onLostPointerCapture={() => { drag.current = null; }}
          onKeyDown={(event) => {
            const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
            const direction = directions[event.key];
            if (!Array.isArray(direction)) return;
            event.preventDefault();
            motion.current?.turn(...direction);
          }}
        />
      )}
      {decemberHover && <p className="december-hover" aria-hidden="true">{decemberHover.name}, {decemberHover.label}</p>}
      <header className="botanical-header">
        <Link href={`/?lang=${locale}`} className="botanical-back"><ArrowLeft size={16} /> Universo Nahiara</Link>
        <button className="botanical-control" onClick={() => setPaused(!paused)}>
          {paused ? <Play size={14} /> : <Pause size={14} />}
          {paused ? copy.resume : copy.pause}
        </button>
      </header>
      <section className="botanical-intro" aria-labelledby="botanical-title">
        <div className="botanical-rule" aria-hidden="true">✦</div>
        <h1 id="botanical-title">{copy.titleLead} <em>{copy.titleAccent}</em></h1>
        <p>{copy.intro}</p>
      </section>
      <section ref={orbit} className="botanical-orbit" aria-label={copy.constellations}>
        {constellations.map((item) => {
          const existing = species.find((entry) => entry.id === item.species);
          const title = copy.sky[item.code].title;
          const plate = existing ? artwork(existing, true) : item.plate && assets + "/" + item.plate + "-small.webp";
          return (
            <button key={item.code} data-constellation={item.code} data-species={item.species}
              data-discovered={discovered.includes(item.code)} className="botanical-constellation" aria-haspopup="dialog"
              aria-label={title + " · " + (existing ? nameFor(existing) : item.latin)}
              onPointerEnter={() => motion.current?.highlight(item.code)}
              onPointerLeave={(event) => {
                if (document.activeElement !== event.currentTarget) motion.current?.highlight();
              }}
              onFocus={() => {
                motion.current?.highlight(item.code);
                motion.current?.signal();
              }}
              onBlur={() => motion.current?.highlight()}
              onClick={(event) => openSky(item, event.currentTarget)}>
              <span className="botanical-drift">
                {plate ? (
                  // The renderer supplies src when the card comes into view.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img data-plate-src={plate} alt="" width={88} height={124} decoding="async" />
                ) : <span aria-hidden="true">✧</span>}
                <span className="botanical-name">{title}</span>
              </span>
            </button>
          );
        })}
      </section>
      <footer className="botanical-catalogue">
        <div className="botanical-catalogue-meta">
          <span className="botanical-discovery-status" data-complete={flowerComplete} role="status">
            {flowerComplete ? copy.bloom : copy.progress.replace("{count}", discovered.length).replace("{total}", constellations.length)}
          </span>
          {decemberRings && (
            <button ref={decemberTrigger} type="button" className="botanical-control" aria-haspopup="dialog" onClick={() => {
              decemberGallery.current.showModal();
              setDecemberGalleryOpen(true);
            }}>
              {locale === "es" ? "Láminas de diciembre" : "December sheets"}
            </button>
          )}
          <button ref={guideTrigger} type="button" className="botanical-control" aria-haspopup="dialog"
            onClick={() => { guide.current.showModal(); setGuideOpen(true); }}>{copy.guide}</button>
          {sceneStatus === "ready" && (
            <div className="botanical-orbit-controls" role="group" aria-label={copy.rotate}>
              <button type="button" className="botanical-control"
                aria-label={copy.controls.rotateLeft}
                onClick={() => motion.current?.turn(-1)}><ChevronLeft size={17} aria-hidden="true" /></button>
              <button type="button" className="botanical-control"
                aria-label={copy.controls.resetView}
                onClick={() => motion.current?.resetView()}><RotateCcw size={15} aria-hidden="true" /></button>
              <button type="button" className="botanical-control"
                aria-label={copy.controls.rotateRight}
                onClick={() => motion.current?.turn(1)}><ChevronRight size={17} aria-hidden="true" /></button>
            </div>
          )}
          <div className="botanical-desktop-actions">{collectionControls}</div>
        </div>
        <nav aria-label={copy.speciesLabel}>
          {species.map((item) => <button className="botanical-control" key={item.id} aria-haspopup="dialog"
            data-discovered={discovered.includes(constellationFor.get(item.id).code)} onClick={(event) => openReading(item, event.currentTarget)}>
            {nameFor(item)} {discovered.includes(constellationFor.get(item.id).code) ? <span aria-hidden="true">✦</span> : <ArrowUpRight size={13} />}
          </button>)}
        </nav>
      </footer>
      {decemberRings && <DecemberSheets locale={locale} rings={decemberRings} selectedAge={decemberAge}
        chooseRing={chooseDecemberRing} gallery={decemberGallery} viewer={decemberViewer} sheet={decemberSheet}
        openSheet={openDecemberSheet} closeGallery={() => setDecemberGalleryOpen(false)} closeSheet={() => {
          setDecemberSheet(null);
          decemberTrigger.current?.focus({ preventScroll: true });
        }} />}
      <dialog ref={guide} className="botanical-dialog botanical-guide" aria-labelledby="botanical-guide-title" onClose={() => setGuideOpen(false)}>
        <header className="botanical-guide-header">
          <button type="button" className="botanical-control botanical-close" aria-label={copy.closeGuide} onClick={() => guide.current.close()}><X size={20} /></button>
          <h2 id="botanical-guide-title">{copy.guideTitle}</h2>
          <label className="botanical-guide-search">
            <span>{copy.controls.find}</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.controls.example} />
          </label>
        </header>
        {guideEntries.length === 0 && <p role="status">{copy.controls.noMatches}</p>}
        <ul>
          {guideOpen && guideEntries.map((item) => {
            const existing = species.find((entry) => entry.id === item.species);
            const plate = existing ? artwork(existing, true) : item.plate && assets + "/" + item.plate + "-small.webp";
            return (
              <li key={item.code}>
                <button type="button" onClick={() => {
                  guide.current.close();
                  openSky(item, guideTrigger.current);
                }}>
                  {plate ? <Image unoptimized src={plate} alt="" width={128} height={180} /> : <span className="botanical-guide-mark" aria-hidden="true">✧</span>}
                  <span>{copy.sky[item.code].title}<em>{copy.sky[item.code].name} · <i>{item.latin}</i></em></span>
                  {discovered.includes(item.code) ? <span aria-label={copy.discovered}>✦</span> : <ArrowUpRight size={16} aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="botanical-sky-credit">
          <a href="https://github.com/ofrohn/d3-celestial">d3-celestial · J2000</a>
          {" · "}
          <a href={assets + "/celestial-license.txt"}>{copy.controls.licence}</a>
        </p>
        <div className="botanical-guide-actions">{collectionControls}</div>
      </dialog>
      <dialog ref={skyDialog} className="botanical-dialog botanical-guide botanical-sky-reader" aria-labelledby="sky-entry-title"
        onClose={() => { setSkyEntry(null); opener.current?.focus(); }}>
        <div className="botanical-sky-close">
          <button type="button" className="botanical-control botanical-close" aria-label={copy.closeReading}
            onClick={() => skyDialog.current.close()}><X size={20} /></button>
        </div>
        {skyEntry && <>
          <h2 id="sky-entry-title">{copy.sky[skyEntry.code].title}</h2>
          <p>{copy.sky[skyEntry.code].name} · <i>{skyEntry.latin}</i></p>
          <p>{copy.sky[skyEntry.code].note}</p>
          <PlateCoordinates item={skyEntry} locale={locale} copy={copy} />
          {skyEntry.plate ? (
            <a href={assets + "/" + skyEntry.plate + ".webp"} target="_blank" rel="noreferrer">
              <Image src={assets + "/" + skyEntry.plate + ".webp"} alt={skyEntry.name}
                width={780} height={1100} sizes="(max-width: 620px) min(68vw, 290px), 300px" />
              {copy.viewPlate}
            </a>
          ) : null}
          {skyEntry.code === "Vir" && <p className="botanical-sky-credit">
            {copy.controls.orchid}
            {" "}<a href="https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:220014-2">Kew Science</a>
          </p>}
        </>}
      </dialog>
      <dialog ref={dialog} className="botanical-dialog" aria-labelledby="botanical-species" onClose={closeReading}
        onCancel={(event) => { event.preventDefault(); dismissReading(); }}>
        {entry && (
          <div className="botanical-reader">
            <div className="botanical-reader-controls">
              <button className="botanical-control botanical-close" aria-label={copy.closeReading} onClick={dismissReading}><X size={20} /></button>
            </div>
            <figure>
              <Image ref={plate} loading="eager" src={artwork(entry, false, imageLocale)} alt={copy.plateAlt.replace("{name}", nameFor(entry))}
                width={780} height={1100} sizes="(max-width: 620px) min(72vw, 260px), 420px" />
              <figcaption>
                <span>{imageLocale === "en" ? copy.plateEnglish : copy.plateSpanish}</span>
                <a href={artwork(entry, false, imageLocale)} target="_blank" rel="noreferrer">
                  {copy.viewPlate} <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
            <section className="botanical-sheet">
              <label htmlFor="botanical-language">{copy.readingLanguage}</label>
              <select id="botanical-language" value={language} onChange={(event) => setLanguage(event.target.value)}>
                {Object.entries(languages).map(([code, name]) => <option key={code} value={code} lang={code}>{name}</option>)}
              </select>
              <article lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
                <h2 id="botanical-species">{reading.name}</h2>
                <p className="botanical-latin"><bdi>{entry.latin}</bdi></p>
                <p>{reading.summary}</p>
              </article>
              <p lang={locale} className="botanical-sky-credit">
                <strong>{copy.sky[constellationFor.get(entry.id).code].title}</strong>{" · "}
                {copy.sky[constellationFor.get(entry.id).code].note}
              </p>
              <PlateCoordinates item={constellationFor.get(entry.id)} locale={locale} copy={copy} />
            </section>
          </div>
        )}
        {entry && <Image ref={flight} className="botanical-flight" unoptimized loading="eager"
          src={artwork(entry, true)} width={240} height={340} alt="" aria-hidden="true" />}
      </dialog>
    </main>
  );
}
