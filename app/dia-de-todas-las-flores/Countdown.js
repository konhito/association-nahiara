"use client";

import SolsticeClock from "../../components/SolsticeClock";

const proclamationTime = "2026-12-21T20:50:00Z";
const initialCountdown = { arrived: false, days: "—", hours: "—", minutes: "—", seconds: "—" };
const pad = (value) => String(Math.floor(value)).padStart(2, "0");

function getCountdownState() {
  const seconds = Math.max(0, Math.ceil((Date.parse(proclamationTime) - Date.now()) / 1000));
  return {
    arrived: seconds === 0,
    days: pad(seconds / 86400),
    hours: pad((seconds % 86400) / 3600),
    minutes: pad((seconds % 3600) / 60),
    seconds: pad(seconds % 60),
  };
}

export default function Countdown() {
  return (
    <SolsticeClock
      getCountdownState={getCountdownState}
      initialCountdown={initialCountdown}
      eyebrow="Asociación Nahiara · Proclamación fundacional"
      title={<>Día de <em>Todas</em><br />las Flores</>}
      date={<time dateTime={proclamationTime}>21 de diciembre de 2026 · 20:50 UTC</time>}
      subtitle={() => <>Solsticio · Hora de Canarias / <span lang="en">Canary Islands time</span></>}
      celebration={<>Día de Todas las Flores · <span lang="en">Day of All Flowers</span></>}
      manifestoHref="#manifiesto"
    />
  );
}
