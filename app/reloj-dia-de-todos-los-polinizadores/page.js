"use client";

import SolsticeClock from "../../components/SolsticeClock";

const LONDON_TIMEZONE = "Europe/London";
const londonFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: LONDON_TIMEZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

function getLondonParts(date) {
  const parts = londonFormatter.formatToParts(date).reduce((result, part) => {
    result[part.type] = part.value;
    return result;
  }, {});

  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour),
    minute: Number(parts.minute),
    second: Number(parts.second),
  };
}

function getLondonMidnight(year, monthIndex, day) {
  const targetLocalTime = Date.UTC(year, monthIndex, day, 0, 0, 0);
  let utcGuess = targetLocalTime;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const parts = getLondonParts(new Date(utcGuess));
    const renderedLocalTime = Date.UTC(
      parts.year,
      parts.month - 1,
      parts.day,
      parts.hour,
      parts.minute,
      parts.second
    );
    utcGuess -= renderedLocalTime - targetLocalTime;
  }

  return new Date(utcGuess);
}

function getCycleDates(now = new Date()) {
  const londonNow = getLondonParts(now);
  let year = londonNow.year;
  let dayStart = getLondonMidnight(year, 5, 21);
  let dayEnd = getLondonMidnight(year, 5, 22);

  if (now >= dayEnd) {
    year += 1;
    dayStart = getLondonMidnight(year, 5, 21);
    dayEnd = getLondonMidnight(year, 5, 22);
  }

  return { year, dayStart, dayEnd };
}

function getCountdownState(now = new Date()) {
  const { year, dayStart, dayEnd } = getCycleDates(now);

  if (now >= dayStart && now < dayEnd) {
    return {
      arrived: true,
      year,
      days: "00",
      hours: "00",
      minutes: "00",
      seconds: "00",
    };
  }

  const diff = Math.max(dayStart.getTime() - now.getTime(), 0);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  return {
    arrived: false,
    year,
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

export default function RelojDiaPolinizadoresPage() {
  return (
    <main>
      <SolsticeClock
        getCountdownState={getCountdownState}
        eyebrow="Asociacion Nahiara · Declaracion anual"
        title={<>Dia de <em>Todos</em><br />los Polinizadores</>}
        date="21 de junio · Solsticio"
        subtitle={({ arrived, year }) => arrived
          ? "Hoy es 21 de junio: se activa el Dia de Todos los Polinizadores."
          : `Cuenta regresiva hacia el 21 de junio de ${year}`}
        celebration="Hoy celebramos oficialmente el Dia de Todos los Polinizadores."
        manifestoHref="/dia-de-todos-los-polinizadores"
      />
    </main>
  );
}
