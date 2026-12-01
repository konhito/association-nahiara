import { cookies, headers } from "next/headers";
import english from "../../messages/en.json";
import spanish from "../../messages/es.json";
import Exhibit from "./Exhibit";
import "./exhibit.css";

const copy = { en: english.botanicalTree, es: spanish.botanicalTree };
const readings = { en: copy.en.species, es: copy.es.species };

async function resolveLocale(searchParams) {
  const requested = (await searchParams).lang;
  if (requested === "es" || requested === "en") return requested;
  const store = await cookies();
  const saved = store.get("LOCALE_MANUAL")?.value || store.get("NEXT_LOCALE")?.value;
  if (saved) return saved === "es" ? "es" : "en";
  const preferred = (await headers()).get("accept-language") || "";
  const languages = preferred.split(",").map((entry) => {
    const [tag, weight] = entry.trim().toLowerCase().split(";q=");
    return { code: tag.split("-")[0], weight: weight === undefined ? 1 : Number(weight) };
  });
  return languages.sort((a, b) => b.weight - a.weight)
    .find(({ code, weight }) => weight > 0 && (code === "en" || code === "es"))?.code || "en";
}

export async function generateMetadata({ searchParams }) {
  const locale = await resolveLocale(searchParams);
  return {
    title: copy[locale].title,
    description: copy[locale].description,
    robots: { index: false, follow: false },
    alternates: { languages: {
      en: "/arbol-botanico-iluminado?lang=en",
      es: "/arbol-botanico-iluminado?lang=es",
    } },
  };
}

export default async function BotanicalTreePage({ searchParams }) {
  const locale = await resolveLocale(searchParams);
  return <Exhibit key={locale} locale={locale} copy={copy[locale]} readings={readings} />;
}
