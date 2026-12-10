import { dictionaries, languageNames, pageLocale, withPageLocale } from "../../lib/pageLocale";
import Exhibit from "./Exhibit";
import "./exhibit.css";

const exhibitPath = "/arbol-botanico-iluminado";
const readings = Object.fromEntries(Object.entries(dictionaries).map(([locale, messages]) => [locale, messages.botanicalTree.species]));

export async function generateMetadata({ searchParams }) {
  const locale = await pageLocale(searchParams);
  return {
    title: dictionaries[locale].botanicalTree.title,
    description: dictionaries[locale].botanicalTree.description,
    robots: { index: false, follow: false },
    alternates: { languages: Object.fromEntries(Object.keys(languageNames).map((locale) => [locale, withPageLocale(exhibitPath, locale)])) },
  };
}

export default async function BotanicalTreePage({ searchParams }) {
  const locale = await pageLocale(searchParams);
  return <Exhibit key={locale} locale={locale} copy={dictionaries[locale].botanicalTree} readings={readings} />;
}
