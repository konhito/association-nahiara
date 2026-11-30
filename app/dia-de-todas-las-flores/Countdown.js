"use client";

import { useEffect, useState } from "react";

const units = [
  ["Días", "Days", 86400],
  ["Horas", "Hours", 3600],
  ["Minutos", "Minutes", 60],
  ["Segundos", "Seconds", 1],
];

export default function Countdown({ proclamationTime }) {
  const [seconds, setSeconds] = useState(null);

  useEffect(() => {
    const target = Date.parse(proclamationTime);
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((target - Date.now()) / 1000));
      setSeconds(remaining);
      if (remaining === 0) window.clearInterval(timer);
    }, 250);
    return () => window.clearInterval(timer);
  }, [proclamationTime]);

  if (seconds === 0) {
    return <p role="status" className="mt-6 text-lg text-[#edcb86]">Día de Todas las Flores · <span lang="en">Day of All Flowers</span></p>;
  }

  return (
    <dl className="mt-7 grid max-w-lg grid-cols-4 border-y border-[#d6b56d]/40 py-4" role="timer" aria-label="Cuenta regresiva / Countdown" aria-live="off">
      {units.map(([es, en, size], index) => {
        const value = index === 0 ? seconds : seconds % units[index - 1][2];
        return (
          <div key={es} className="flex min-w-0 flex-col items-center border-r border-[#d6b56d]/30 last:border-0">
            <dt className="order-2 text-xs">{es}<br /><span lang="en">{en}</span></dt>
            <dd className="order-1 mb-1 text-3xl tabular-nums text-[#edcb86] sm:text-5xl">
              {seconds === null ? "—" : String(Math.floor(value / size)).padStart(2, "0")}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
