"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Pause, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { species } from "./species";
import { downloadPostcard, flowerPetals } from "./postcard";

const languages = { en: "English", es: "Español", de: "Deutsch", zh: "中文", ru: "Русский", ar: "العربية" };
const assets = "/botanical-tree";
const featuredSpecies = species.slice(0, 3);
const starlight = [
  [14, 15, -3, 6, 2], [28, 10, -5, 8, 2], [39, 14, -1, 7, 3],
  [44, 8, -4, 9, 2], [57, 18, -2, 6, 3], [62, 11, -7, 9, 2],
  [68, 21, -3, 7, 2], [77, 14, -4, 6, 3], [92, 23, -6, 9, 2],
  [89, 43, -1, 8, 3], [21, 58, -7, 10, 2], [65, 60, -3, 8, 2],
];

export default function Exhibit() {
  const scene = useRef(null);
  const dialog = useRef(null);
  const guide = useRef(null);
  const guideTrigger = useRef(null);
  const opener = useRef(null);
  const plate = useRef(null);
  const flight = useRef(null);
  const motion = useRef(null);
  const drag = useRef(null);
  const [paused, setPaused] = useState(false);
  const [entry, setEntry] = useState(null);
  const [discovered, setDiscovered] = useState([]);
  const [language, setLanguage] = useState("en");
  const [sceneStatus, setSceneStatus] = useState("loading");
  const [finish, setFinish] = useState("carved");
  const [guideOpen, setGuideOpen] = useState(false);
  const [postcardState, setPostcardState] = useState("idle");
  const motionPaused = paused || Boolean(entry) || guideOpen;

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const synchronize = () => setPaused(preference.matches);
    synchronize();
    preference.addEventListener("change", synchronize);
    let aborted = false;
    let timedOut = false;
    const host = scene.current;
    const sky = new window.Image();
    sky.src = assets + "/sky.webp";
    const deadline = setTimeout(() => {
      timedOut = true;
      setSceneStatus("fallback");
    }, 8000);
    Promise.all([import("./treeScene"), sky.decode()]).then(([{ mountTree }]) => {
      if (aborted || timedOut) return;
      motion.current = mountTree(host);
      host.querySelector("canvas").addEventListener("webglcontextlost", () => setSceneStatus("fallback"), { once: true });
      setSceneStatus("ready");
    }).catch(() => {
      if (!aborted) setSceneStatus("fallback");
    }).finally(() => clearTimeout(deadline));
    return () => {
      aborted = true;
      clearTimeout(deadline);
      preference.removeEventListener("change", synchronize);
      motion.current?.dispose();
      motion.current = null;
    };
  }, []);

  useEffect(() => {
    scene.current.dataset.paused = String(motionPaused);
    motion.current?.setPaused(motionPaused);
  }, [motionPaused]);

  function openReading(selected, trigger) {
    opener.current = trigger;
    setEntry(selected);
  }

  useEffect(() => {
    if (!entry || dialog.current.open) return;
    dialog.current.showModal();
    flyPlate(entry, false);
  }, [entry]);

  function flyPlate(selected, returning) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
    if (entry) setDiscovered((previous) => previous.includes(entry.id) ? previous : [...previous, entry.id]);
    setEntry(null);
    opener.current?.focus();
  }

  const reading = entry?.readings[language];
  const featuredDiscovered = featuredSpecies.filter((item) => discovered.includes(item.id));
  const flowerComplete = featuredDiscovered.length === featuredSpecies.length;

  async function savePostcard() {
    setPostcardState("saving");
    try {
      await downloadPostcard(featuredDiscovered, sceneStatus === "ready" ? motion.current?.drawPostcard : undefined);
      setPostcardState("idle");
    } catch {
      setPostcardState("error");
    }
  }

  return (
    <main className="botanical-exhibit" data-scene={sceneStatus} data-paused={motionPaused}>
      <div className="botanical-loader" role="status" hidden={sceneStatus !== "loading"}>
        <span className="botanical-loader-mark" aria-hidden="true">✧</span>
        <span>Illuminating the botanical tree</span>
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
        {featuredSpecies.map((item, index) => (
          <g key={item.id} transform={`rotate(${index * 60} 80 80)`}
            data-lit={discovered.includes(item.id)}>
            <path pathLength="1" d={flowerPetals} />
            <circle cx="80" cy="15" r="2" /><circle cx="80" cy="145" r="2" />
          </g>
        ))}
        <circle className="botanical-flower-heart" cx="80" cy="80" r="3" />
      </svg>
      {sceneStatus === "ready" && (
        <button type="button" className="botanical-grab" aria-label="Rotate the tree. Drag or use the left and right arrow keys."
          onPointerDown={(event) => {
            drag.current = event.clientX;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (drag.current === null) return;
            motion.current?.turn((event.clientX - drag.current) / 28);
            drag.current = event.clientX;
          }}
          onLostPointerCapture={() => { drag.current = null; }}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            motion.current?.turn(event.key === "ArrowLeft" ? -1 : 1);
          }}
        />
      )}
      <header className="botanical-header">
        <Link href="/" className="botanical-back"><ArrowLeft size={16} /> Universo Nahiara</Link>
        <button className="botanical-control" onClick={() => setPaused(!paused)}>
          {paused ? <Play size={14} /> : <Pause size={14} />}
          {paused ? "Resume motion" : "Pause motion"}
        </button>
      </header>
      <section className="botanical-intro" aria-labelledby="botanical-title">
        <div className="botanical-rule" aria-hidden="true">✦</div>
        <h1 id="botanical-title">The Illuminated <em>Botanical Tree</em></h1>
        <p>Open the botanical plates to reveal a flower hidden in the stars.</p>
      </section>
      <section className="botanical-orbit" aria-label="Botanical constellations">
        {featuredSpecies.map((item) => (
          <button key={item.id} data-species={item.id} data-discovered={discovered.includes(item.id)} className="botanical-constellation" aria-haspopup="dialog"
            aria-label={item.readings.en[0] + (discovered.includes(item.id) ? ", discovered" : "")}
            onPointerEnter={(event) => { if (event.pointerType !== "touch") motion.current?.signal(); }}
            onFocus={() => motion.current?.signal()}
            onClick={(event) => openReading(item, event.currentTarget)}>
            <span className="botanical-drift">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path className="botanical-star-outline" d={item.outline} pathLength="1" />
                {item.points.map(([x, y]) => <circle key={x + "," + y} cx={x} cy={y} r=".78" />)}
              </svg>
              <Image unoptimized src={assets + "/" + item.id + "-small.webp"} alt="" width={240} height={340} />
              <span className="botanical-name">{item.readings.en[0]}</span>
              <span className="botanical-discovery" aria-hidden="true">✦</span>
            </span>
          </button>
        ))}
      </section>
      <footer className="botanical-catalogue">
        <div className="botanical-catalogue-meta">
          <span className="botanical-discovery-status" data-complete={flowerComplete} role="status">
            {flowerComplete ? "The flower is in bloom" : `${featuredDiscovered.length} of ${featuredSpecies.length} discovered`}
          </span>
          <button ref={guideTrigger} type="button" className="botanical-control" aria-haspopup="dialog"
            onClick={() => { guide.current.showModal(); setGuideOpen(true); }}>Field guide</button>
          {sceneStatus === "ready" && <select className="botanical-control botanical-finish" aria-label="Wood finish" value={finish}
            onChange={(event) => {
              const selected = event.target.value;
              setFinish(selected);
              motion.current?.setFinish(selected);
            }}>
            <option value="pine">Amber pine</option>
            <option value="carved">Engraved growth</option>
            <option value="smoked">Smoked wood</option>
          </select>}
          {flowerComplete && <button type="button" className="botanical-control" disabled={postcardState === "saving"} onClick={savePostcard}>
            {postcardState === "saving" ? "Creating postcard…" : "Save postcard"}
          </button>}
          {postcardState === "error" && <span role="status">Couldn’t save the postcard. Try again.</span>}
        </div>
        <nav aria-label="Species">
          {featuredSpecies.map((item) => <button className="botanical-control" key={item.id} aria-haspopup="dialog"
            data-discovered={discovered.includes(item.id)} onClick={(event) => openReading(item, event.currentTarget)}>
            {item.readings.en[0]} {discovered.includes(item.id) ? <span aria-hidden="true">✦</span> : <ArrowUpRight size={13} />}
          </button>)}
        </nav>
      </footer>
      <dialog ref={guide} className="botanical-dialog botanical-guide" aria-labelledby="botanical-guide-title" onClose={() => setGuideOpen(false)}>
        <button type="button" className="botanical-control botanical-close" aria-label="Close field guide" onClick={() => guide.current.close()}><X size={20} /></button>
        <h2 id="botanical-guide-title">Botanical field guide</h2>
        <ul>
          {species.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => {
                guide.current.close();
                openReading(item, guideTrigger.current);
              }}>
                <Image unoptimized src={assets + "/" + item.id + "-small.webp"} alt="" width={240} height={340} />
                <span>{item.readings.en[0]}<em>{item.latin}</em></span>
                {discovered.includes(item.id) ? <span aria-label="Discovered">✦</span> : <ArrowUpRight size={16} aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      </dialog>
      <dialog ref={dialog} className="botanical-dialog" aria-labelledby="botanical-species" onClose={closeReading}
        onCancel={(event) => { event.preventDefault(); dismissReading(); }}>
        {entry && (
          <div className="botanical-reader">
            <div className="botanical-reader-controls">
              <button className="botanical-control botanical-close" aria-label="Close reading panel" onClick={dismissReading}><X size={20} /></button>
            </div>
            <figure>
              <Image ref={plate} unoptimized loading="eager" src={assets + "/" + entry.id + ".webp"} alt={"Lámina botánica de " + entry.readings.es[0]} lang="es" width={780} height={1100} />
              <figcaption>
                <span>Original botanical plate · Español</span>
                <a href={assets + "/" + entry.id + ".webp"} target="_blank" rel="noreferrer">
                  View full-size plate <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
            <section className="botanical-sheet">
              <label htmlFor="botanical-language">Reading language</label>
              <select id="botanical-language" value={language} onChange={(event) => setLanguage(event.target.value)}>
                {Object.entries(languages).map(([code, name]) => <option key={code} value={code} lang={code}>{name}</option>)}
              </select>
              <article lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
                <h2 id="botanical-species">{reading[0]}</h2>
                <p className="botanical-latin"><bdi>{entry.latin}</bdi></p>
                <p>{reading[1]}</p>
              </article>
              <small>Prototype reading text</small>
            </section>
          </div>
        )}
        {entry && <Image ref={flight} className="botanical-flight" unoptimized loading="eager"
          src={assets + "/" + entry.id + "-small.webp"} width={240} height={340} alt="" aria-hidden="true" />}
      </dialog>
    </main>
  );
}
