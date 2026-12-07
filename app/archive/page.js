"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Manrope, Prata } from "next/font/google";
import { useTranslation } from "../../lib/useTranslation";
import { Component as HorizonHero } from "@/components/ui/horizon-hero-section";
import styles from "./archive.module.css";

const displayFace = Prata({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const bodyFace = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const metaFace = Manrope({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const codeFace = metaFace;

const LAUNCH_COUNTRIES = [
  {
    slug: "spain",
    assetKey: "Espana",
    san: "SAN·00034",
    continent: "Europe",
    name: { es: "Espana", en: "Spain", de: "Spanien" },
    flower: { es: "Clavel", en: "Carnation", de: "Nelke" },
    scientific: "Dianthus caryophyllus",
    conservation: "good",
    tagline: {
      en: "The flower of Andalusian fiestas.",
      es: "La flor de las fiestas andaluzas.",
      de: "Die Blume der andalusischen Fiestas.",
    },
  },
  {
    slug: "germany",
    assetKey: "Alemania",
    san: "SAN·00049",
    continent: "Europe",
    name: { es: "Alemania", en: "Germany", de: "Deutschland" },
    flower: { es: "Aciano", en: "Cornflower", de: "Kornblume" },
    scientific: "Centaurea cyanus",
    conservation: "good",
    tagline: {
      en: "Symbol of the Prussian crown.",
      es: "Simbolo de la corona prusiana.",
      de: "Symbol der preussischen Krone.",
    },
  },
  {
    slug: "peru",
    assetKey: "Peru",
    san: "SAN·00051",
    continent: "South America",
    name: { es: "Peru", en: "Peru", de: "Peru" },
    flower: { es: "Cantuta", en: "Cantuta", de: "Kantuta" },
    scientific: "Cantua buxifolia",
    conservation: "vulnerable",
    tagline: {
      en: "Sacred flower of the Incas.",
      es: "Flor sagrada de los Incas.",
      de: "Heilige Blume der Inkas.",
    },
  },
  {
    slug: "scotland",
    assetKey: "Escocia",
    san: "SAN·00826",
    continent: "Europe",
    name: { es: "Escocia", en: "Scotland", de: "Schottland" },
    flower: { es: "Cardo", en: "Thistle", de: "Distel" },
    scientific: "Onopordum acanthium",
    conservation: "good",
    tagline: {
      en: "Guardian of the Highland night.",
      es: "Guardian de la noche escocesa.",
      de: "Waechter der schottischen Nacht.",
    },
  },
  {
    slug: "pakistan",
    assetKey: "Pakistan",
    san: "SAN·00586",
    continent: "Asia",
    name: { es: "Pakistan", en: "Pakistan", de: "Pakistan" },
    flower: { es: "Jazmin", en: "Jasmine", de: "Jasmin" },
    scientific: "Jasminum officinale",
    conservation: "good",
    tagline: {
      en: "Three thousand years of fragrance.",
      es: "Tres mil anos de fragancia.",
      de: "Dreitausend Jahre Duft.",
    },
  },
  {
    slug: "jamaica",
    assetKey: "Jamaica",
    san: "SAN·00388",
    continent: "Caribbean",
    name: { es: "Jamaica", en: "Jamaica", de: "Jamaika" },
    flower: { es: "Palo Santo", en: "Lignum Vitae", de: "Guajakholz" },
    scientific: "Guaiacum officinale",
    conservation: "endangered",
    tagline: {
      en: "The wood of life, now endangered.",
      es: "El arbol de la vida, ahora amenazado.",
      de: "Das Holz des Lebens, heute bedroht.",
    },
  },
  {
    slug: "tanzania",
    assetKey: "Tanzania",
    san: "SAN·00834",
    continent: "Africa",
    name: { es: "Tanzania", en: "Tanzania", de: "Tansania" },
    flower: {
      es: "Gloriosa Superba",
      en: "Gloriosa Superba",
      de: "Gloriosa",
    },
    scientific: "Gloriosa superba",
    conservation: "vulnerable",
    tagline: {
      en: "Flames born from the forest floor.",
      es: "Llamas nacidas del suelo del bosque.",
      de: "Flammen aus dem Waldboden.",
    },
  },
  {
    slug: "nicaragua",
    assetKey: "Nicaragua",
    san: "SAN·00558",
    continent: "Central America",
    name: { es: "Nicaragua", en: "Nicaragua", de: "Nicaragua" },
    flower: { es: "Sacuanjoche", en: "Sacuanjoche", de: "Sacuanjoche" },
    scientific: "Plumeria rubra",
    conservation: "good",
    tagline: {
      en: "The Nahuatl word for yellow flower.",
      es: "La palabra nahuatl para flor amarilla.",
      de: "Das Nahuatl-Wort fuer gelbe Blume.",
    },
  },
];

const PENDING_NAMES = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Antigua and Barbuda",
  "Argentina",
  "Armenia",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahamas",
  "Bahrain",
  "Bangladesh",
  "Barbados",
  "Belarus",
  "Belgium",
  "Belize",
  "Benin",
  "Bhutan",
  "Bolivia",
  "Bosnia and Herzegovina",
  "Botswana",
  "Brazil",
  "Brunei",
  "Bulgaria",
  "Burkina Faso",
  "Burundi",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Cape Verde",
  "Central African Republic",
  "Chad",
  "Chile",
  "China",
  "Colombia",
  "Comoros",
  "Congo",
  "Costa Rica",
  "Croatia",
  "Cuba",
  "Cyprus",
  "Czech Republic",
  "Denmark",
  "Djibouti",
  "Dominica",
  "Dominican Republic",
  "East Timor",
  "Ecuador",
  "Egypt",
  "El Salvador",
  "Equatorial Guinea",
  "Eritrea",
  "Estonia",
  "Eswatini",
  "Ethiopia",
  "Fiji",
  "Finland",
  "France",
  "Gabon",
  "Gambia",
  "Georgia",
  "Ghana",
  "Greece",
  "Grenada",
  "Guatemala",
  "Guinea",
  "Guinea-Bissau",
  "Guyana",
  "Haiti",
  "Honduras",
  "Hungary",
  "Iceland",
  "India",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Ivory Coast",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kiribati",
  "Kosovo",
  "Kuwait",
  "Kyrgyzstan",
  "Laos",
  "Latvia",
  "Lebanon",
  "Lesotho",
  "Liberia",
  "Libya",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Madagascar",
  "Malawi",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Marshall Islands",
  "Mauritania",
  "Mauritius",
  "Mexico",
  "Micronesia",
  "Moldova",
  "Monaco",
  "Mongolia",
  "Montenegro",
  "Morocco",
  "Mozambique",
  "Myanmar",
  "Namibia",
  "Nauru",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Niger",
  "Nigeria",
  "North Korea",
  "North Macedonia",
  "Norway",
  "Oman",
  "Palau",
  "Palestine",
  "Panama",
  "Papua New Guinea",
  "Paraguay",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Russia",
  "Rwanda",
  "Saint Kitts and Nevis",
  "Saint Lucia",
  "Saint Vincent",
  "Samoa",
  "San Marino",
  "Sao Tome and Principe",
  "Saudi Arabia",
  "Senegal",
  "Serbia",
  "Seychelles",
  "Sierra Leone",
  "Singapore",
  "Slovakia",
  "Slovenia",
  "Solomon Islands",
  "Somalia",
  "South Africa",
  "South Korea",
  "South Sudan",
  "Sri Lanka",
  "Sudan",
  "Suriname",
  "Sweden",
  "Switzerland",
  "Syria",
  "Taiwan",
  "Tajikistan",
  "Thailand",
  "Togo",
  "Tonga",
  "Trinidad and Tobago",
  "Tunisia",
  "Turkey",
  "Turkmenistan",
  "Tuvalu",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Uruguay",
  "Uzbekistan",
  "Vanuatu",
  "Vatican City",
  "Venezuela",
  "Vietnam",
  "Yemen",
  "Zambia",
  "Zimbabwe",
];

const TARGET_COUNTRY_COUNT = 195;

const ALL_INDEX = [
  ...LAUNCH_COUNTRIES.map((country) => ({ ...country, complete: true })),
  ...PENDING_NAMES.slice(0, TARGET_COUNTRY_COUNT - LAUNCH_COUNTRIES.length).map(
    (name) => ({
      slug: name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/-+$/, ""),
      name: { en: name, es: name, de: name },
      flower: { en: "-", es: "-", de: "-" },
      scientific: null,
      conservation: null,
      complete: false,
      continent: null,
    }),
  ),
].sort((a, b) => (a.name.en > b.name.en ? 1 : -1));

const SERIES_BLOCKS = [
  {
    id: "I",
    esTitle: "El origen simbolico",
    enTitle: "The symbolic origin",
    esSummary:
      "Las flores representaban naciones mucho antes de los estados modernos.",
    enSummary:
      "Flowers represented nations long before modern states were formed.",
  },
  {
    id: "II",
    esTitle: "El silencio tambien habla",
    enTitle: "The silence also speaks",
    esSummary:
      "Los paises sin flor oficial revelan fracturas historicas y politicas.",
    enSummary:
      "Countries without an official flower reveal historical and political fractures.",
  },
  {
    id: "III",
    esTitle: "El archivo de papel",
    enTitle: "The paper archive",
    esSummary:
      "La filatelia construyo el archivo visual mas amplio de identidad floral.",
    enSummary:
      "Philately built the broadest visual archive of floral identity.",
  },
  {
    id: "IV",
    esTitle: "Cuando el simbolo se enfrenta a la extincion",
    enTitle: "When the symbol faces extinction",
    esSummary:
      "La crisis de biodiversidad amenaza flores nacionales y polinizadores.",
    enSummary:
      "The biodiversity crisis threatens national flowers and pollinators.",
  },
  {
    id: "V",
    esTitle: "El jardin que aun podemos salvar",
    enTitle: "The garden we can still save",
    esSummary:
      "Gobiernos, ciencia y ciudadania definen el futuro vivo de este simbolo.",
    enSummary:
      "Governments, science, and citizens define the living future of this symbol.",
  },
];

const CONSERVATION_ORDER = ["all", "good", "vulnerable", "endangered"];

function ArchiveContent() {
  const { t, locale } = useTranslation();

  const lang = ["en", "es", "de"].includes(locale) ? locale : "en";
  const tr = (key, fallback) => {
    const value = t(key);
    return value === key ? fallback : value;
  };
  const [query, setQuery] = useState("");
  const [continentFilter, setContinentFilter] = useState("Europe");
  const [conservationFilter, setConservationFilter] = useState("all");

  const publishedCount = LAUNCH_COUNTRIES.length;
  const totalCount = ALL_INDEX.length;
  const pendingCount = totalCount - publishedCount;
  const completionRate = Math.round((publishedCount / totalCount) * 100);
  const launchByContinent = useMemo(() => {
    const map = new Map();
    LAUNCH_COUNTRIES.forEach((country) => {
      const key = country.continent || "Global";
      map.set(key, (map.get(key) || 0) + 1);
    });
    return [...map.entries()]
      .map(([continent, count]) => ({ continent, count }))
      .sort(
        (a, b) => b.count - a.count || a.continent.localeCompare(b.continent),
      );
  }, []);
  const alphabetBands = useMemo(() => {
    const bands = [
      { id: "a-e", label: "A-E", from: "A", to: "E" },
      { id: "f-j", label: "F-J", from: "F", to: "J" },
      { id: "k-o", label: "K-O", from: "K", to: "O" },
      { id: "p-t", label: "P-T", from: "P", to: "T" },
      { id: "u-z", label: "U-Z", from: "U", to: "Z" },
    ];
    return bands.map((band) => {
      const entries = ALL_INDEX.filter((country) => {
        const firstLetter = (country.name.en || "")
          .trim()
          .charAt(0)
          .toUpperCase();
        return firstLetter >= band.from && firstLetter <= band.to;
      });
      const published = entries.filter((country) => country.complete).length;
      const pending = entries.length - published;
      return {
        ...band,
        total: entries.length,
        published,
        pending,
        preview: entries.slice(0, 6),
      };
    });
  }, []);
  const pendingPreview = ALL_INDEX.filter((country) => !country.complete).slice(
    0,
    12,
  );
  const seriesBlocks = SERIES_BLOCKS.map((block) => ({
    ...block,
    title: tr(`archivePage.series.blocks.${block.id}.title`, block.enTitle),
    altTitle: tr(
      `archivePage.series.blocks.${block.id}.altTitle`,
      block.esTitle,
    ),
    summary: tr(
      `archivePage.series.blocks.${block.id}.summary`,
      block.enSummary,
    ),
  }));
  const continentOptions = useMemo(() => {
    return [
      "all",
      ...new Set(LAUNCH_COUNTRIES.map((country) => country.continent)),
    ];
  }, []);
  const normalizedQuery = query.trim().toLowerCase();
  const visibleCountries = useMemo(() => {
    return LAUNCH_COUNTRIES.filter((country) => {
      if (continentFilter !== "all" && country.continent !== continentFilter) {
        return false;
      }
      if (
        conservationFilter !== "all" &&
        country.conservation !== conservationFilter
      ) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const searchable = [
        country.name.en,
        country.name.es,
        country.name.de,
        country.flower.en,
        country.flower.es,
        country.flower.de,
        country.scientific || "",
        country.san,
      ]
        .join(" ")
        .toLowerCase();
      return searchable.includes(normalizedQuery);
    }).sort((a, b) =>
      (a.name[lang] || a.name.en).localeCompare(b.name[lang] || b.name.en),
    );
  }, [continentFilter, conservationFilter, lang, normalizedQuery]);

  return (
    <main className={`${styles.root} ${bodyFace.className}`}>
      <div className="atmosphere" aria-hidden />

      <HorizonHero locale={lang} />

      <section className="archive-overview" id="archive-overview">
        <div className="overview-main fade-1">
          <p className={`${codeFace.className} overview-kicker`}>
            {tr("archivePage.overview.kicker", "Archive Desk")}
          </p>
          <h2 className={`${displayFace.className}`}>
            {tr(
              "archivePage.overview.title",
              "A publication that tracks living floral heritage country by country.",
            )}
          </h2>
          <p>
            {tr(
              "archivePage.overview.description",
              "This archive is a working editorial desk. Dossiers are released only after botanical verification, source review, and rights clearance.",
            )}
          </p>
          <div className="overview-stats" aria-label="Archive pulse">
            <article>
              <span>
                {tr("archivePage.overview.stats.mapped", "Mapped ledger")}
              </span>
              <strong>{totalCount}</strong>
            </article>
            <article>
              <span>
                {tr(
                  "archivePage.overview.stats.published",
                  "Published dossiers",
                )}
              </span>
              <strong>{publishedCount}</strong>
            </article>
            <article>
              <span>
                {tr("archivePage.overview.stats.prep", "In preparation")}
              </span>
              <strong>{pendingCount}</strong>
            </article>
            <article>
              <span>
                {tr(
                  "archivePage.overview.stats.completion",
                  "Launch completion",
                )}
              </span>
              <strong>{completionRate}%</strong>
            </article>
          </div>
        </div>

        <aside className="overview-rail fade-2" aria-label="Series launch rail">
          <p className={`${codeFace.className} rail-kicker`}>
            {tr("archivePage.overview.rail.kicker", "Series 001")}
          </p>
          <h3>
            {tr(
              "archivePage.overview.rail.title",
              "Launch coverage by continent",
            )}
          </h3>
          <div className="rail-list">
            {launchByContinent.map((entry) => (
              <p key={entry.continent}>
                <span>{entry.continent}</span>
                <strong>{entry.count}</strong>
              </p>
            ))}
          </div>
          <Link href="#archive-index" className="rail-link">
            {tr("archivePage.overview.rail.link", "Open publication navigator")}
            <ArrowUpRight size={13} strokeWidth={2.2} />
          </Link>
        </aside>
      </section>

      <section className="series-shell" id="series-edition">
        <div className="series-head fade-1">
          <p className={`${codeFace.className} series-kicker`}>
            {tr("archivePage.series.kicker", "Complete documentary series")}
          </p>
          <h2 className={`${displayFace.className}`}>
            {tr("archivePage.series.title", "Flowers That Changed the World")}
          </h2>
          <p>
            {tr(
              "archivePage.series.description",
              "Blocks I to V present a verified bilingual documentary path from symbolic origins to current conservation urgency.",
            )}
          </p>
        </div>

        <div className="series-context fade-2">
          <p className={`${codeFace.className} context-line`}>
            {tr(
              "archivePage.series.contextLine",
              "Blocks I - V · Bilingual edition ES / EN",
            )}
          </p>
        </div>

        <div className="block-grid">
          {seriesBlocks.map((block, index) => (
            <article
              key={block.id}
              className={`block-card fade-${(index % 4) + 1}`}
            >
              <p className={`${codeFace.className} block-index`}>
                {tr("archivePage.series.blockLabel", "Block")} {block.id}
              </p>
              <h3>{block.title}</h3>
              <p className="block-alt-title">{block.altTitle}</p>
              <p className="block-summary">{block.summary}</p>
            </article>
          ))}
        </div>

        <div className="series-signoff fade-3">
          <p className={`${codeFace.className} signoff-org`}>
            ASOCIACION INTERNACIONAL EN DEFENSA DE LAS FLORES
          </p>
          <p className="signoff-domain">www.asociacionnahiara.org</p>
          <Link href="#archive-index" className="signoff-link">
            {tr(
              "archivePage.series.signoffLink",
              "Continue to country archive navigator",
            )}
            <ArrowUpRight size={13} strokeWidth={2.2} />
          </Link>
        </div>

        <p className="series-footnote fade-4">
          {tr(
            "archivePage.series.footnote",
            "Documentary research by the International Association in Defence of Flowers.",
          )}
        </p>
      </section>

      <section className="features-strip" id="archive-features">
        <article className="feature-tile fade-1">
          <p className={`${codeFace.className} feature-kicker`}>
            {tr("archivePage.features.one.kicker", "Search-ready index")}
          </p>
          <h3>
            {tr(
              "archivePage.features.one.title",
              "Find by country, flower, or SAN code",
            )}
          </h3>
          <p>
            {tr(
              "archivePage.features.one.description",
              "The launch explorer accepts historical names, scientific names, and coded identifiers from the same field.",
            )}
          </p>
        </article>
        <article className="feature-tile fade-2">
          <p className={`${codeFace.className} feature-kicker`}>
            {tr("archivePage.features.two.kicker", "Visual dossier cards")}
          </p>
          <h3>
            {tr(
              "archivePage.features.two.title",
              "Every launch country has a visual profile",
            )}
          </h3>
          <p>
            {tr(
              "archivePage.features.two.description",
              "The initial eight dossiers include flower imagery, conservation signal, and editorial metadata for direct review.",
            )}
          </p>
        </article>
        <article className="feature-tile fade-3">
          <p className={`${codeFace.className} feature-kicker`}>
            {tr(
              "archivePage.features.three.kicker",
              "Cross-archive continuity",
            )}
          </p>
          <h3>
            {tr(
              "archivePage.features.three.title",
              "Built to scale to all 195 countries",
            )}
          </h3>
          <p>
            {tr(
              "archivePage.features.three.description",
              "The same card system used for launch countries is aligned with the full publication queue and weekly release cycle.",
            )}
          </p>
        </article>
      </section>

      <section className="country-explorer" id="country-explorer">
        <div className="explorer-head fade-1">
          <p className={`${codeFace.className} explorer-kicker`}>
            {tr("archivePage.explorer.kicker", "Series 001 Explorer")}
          </p>
          <h2 className={`${displayFace.className}`}>
            {tr(
              "archivePage.explorer.title",
              "Launch countries with searchable floral dossiers",
            )}
          </h2>
          <p>
            {tr(
              "archivePage.explorer.description",
              "Browse the first eight countries through a cleaner mobile-first explorer with text search, continent filter, and conservation filter.",
            )}
          </p>
        </div>

        <div className="explorer-controls fade-2">
          <label className="control-block">
            <span>
              {tr(
                "archivePage.explorer.searchLabel",
                "Search country, flower, scientific name, or SAN",
              )}
            </span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={tr(
                "archivePage.explorer.searchPlaceholder",
                "Try: Peru, Cantuta, Gloriosa, SAN-00834",
              )}
            />
          </label>
          <label className="control-block">
            <span>
              {tr("archivePage.explorer.continentLabel", "Continent")}
            </span>
            <select
              value={continentFilter}
              onChange={(event) => setContinentFilter(event.target.value)}
            >
              {continentOptions.map((continent) => (
                <option key={continent} value={continent}>
                  {continent === "all"
                    ? tr("archivePage.explorer.allContinents", "All continents")
                    : continent}
                </option>
              ))}
            </select>
          </label>
          <label className="control-block">
            <span>
              {tr("archivePage.explorer.conservationLabel", "Conservation")}
            </span>
            <select
              value={conservationFilter}
              onChange={(event) => setConservationFilter(event.target.value)}
            >
              {CONSERVATION_ORDER.map((status) => (
                <option key={status} value={status}>
                  {status === "all"
                    ? tr("archivePage.explorer.allConservation", "All levels")
                    : tr(
                        `archivePage.explorer.status.${status}`,
                        status.charAt(0).toUpperCase() + status.slice(1),
                      )}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="explorer-count fade-3">
          {visibleCountries.length}{" "}
          {tr("archivePage.explorer.resultCount", "launch dossiers shown")}
        </p>

        <div className="country-grid">
          {visibleCountries.map((country, index) => (
            <article
              key={country.slug}
              className={`country-card fade-${(index % 4) + 1}`}
            >
              <Link
                href={`/archive/${country.slug}`}
                className="country-image-wrap"
              >
                <Image
                  src={`/complete-flowers/${country.assetKey}.png`}
                  alt={`${country.flower[lang] || country.flower.en} - ${country.name[lang] || country.name.en}`}
                  fill
                  sizes="(max-width: 760px) 100vw, (max-width: 1140px) 50vw, 320px"
                  loading="lazy"
                />
              </Link>
              <div className="country-meta">
                <p className={`${codeFace.className} country-san`}>
                  {country.san}
                </p>
                <h3>{country.name[lang] || country.name.en}</h3>
                <p className="country-flower">
                  {country.flower[lang] || country.flower.en}
                  <span>{country.scientific}</span>
                </p>
                <p className="country-tagline">
                  {country.tagline[lang] || country.tagline.en}
                </p>
                <div className="country-footer">
                  <span
                    className={`conservation-pill conservation-${country.conservation}`}
                  >
                    {tr(
                      `archivePage.explorer.status.${country.conservation}`,
                      country.conservation,
                    )}
                  </span>
                  <Link
                    href={`/archive/${country.slug}`}
                    className="country-link"
                  >
                    {tr("archivePage.explorer.viewDossier", "View dossier")}
                    <ArrowUpRight size={13} strokeWidth={2.2} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="atlas-shell" id="archive-index">
        <div className="atlas-head fade-1">
          <p className={`${codeFace.className} atlas-kicker`}>
            {tr("archivePage.navigator.kicker", "Navigator")}
          </p>
          <h2 className={`${displayFace.className}`}>
            {tr(
              "archivePage.navigator.title",
              "195 countries, grouped for browsing",
            )}
          </h2>
          <p>
            {tr(
              "archivePage.navigator.description",
              "The full ledger is structured from day one. Published profiles are live links, while pending countries remain visible as part of the publication queue.",
            )}
          </p>
        </div>

        <div className="band-grid">
          {alphabetBands.map((band, index) => (
            <article
              key={band.id}
              className={`band-card fade-${(index % 4) + 1}`}
            >
              <div className="band-topline">
                <h3>{band.label}</h3>
                <p>{band.total} total</p>
              </div>
              <p className="band-status">
                {band.published} published, {band.pending} pending
              </p>
              <div className="band-tags">
                {band.preview.map((country) => {
                  const label = country.name[lang] || country.name.en;
                  if (country.complete) {
                    return (
                      <Link
                        key={country.slug}
                        href={`/archive/${country.slug}`}
                        className="band-tag band-tag-live"
                      >
                        {label}
                      </Link>
                    );
                  }
                  return (
                    <span key={country.slug} className="band-tag">
                      {label}
                    </span>
                  );
                })}
                {band.total > band.preview.length && (
                  <span className="band-tag band-tag-more">
                    +{band.total - band.preview.length} more
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="protocol-shell" id="protocol-cycle">
        <div className="protocol-head fade-1">
          <p className={`${codeFace.className} protocol-kicker`}>
            {tr("archivePage.protocol.kicker", "Publication Protocol")}
          </p>
          <h2 className={`${displayFace.className}`}>
            {tr("archivePage.protocol.title", "Verified release cycle")}
          </h2>
          <p>
            {tr(
              "archivePage.protocol.description",
              "Every dossier follows a fixed editorial sequence before publication. The queue below shows countries currently staged for upcoming cycles.",
            )}
          </p>
        </div>

        <div className="protocol-grid fade-2">
          <article>
            <span>1</span>
            <h3>
              {tr("archivePage.protocol.steps.one.title", "Source capture")}
            </h3>
            <p>
              {tr(
                "archivePage.protocol.steps.one.description",
                "National designation sources, stamp records, and botanical notes are gathered into one working sheet.",
              )}
            </p>
          </article>
          <article>
            <span>2</span>
            <h3>
              {tr("archivePage.protocol.steps.two.title", "Scientific review")}
            </h3>
            <p>
              {tr(
                "archivePage.protocol.steps.two.description",
                "Scientific naming and taxonomic consistency are verified before a profile can move to production.",
              )}
            </p>
          </article>
          <article>
            <span>3</span>
            <h3>
              {tr("archivePage.protocol.steps.three.title", "Rights check")}
            </h3>
            <p>
              {tr(
                "archivePage.protocol.steps.three.description",
                "Image and stamp assets are released only when licensing and source rights are clear.",
              )}
            </p>
          </article>
          <article>
            <span>4</span>
            <h3>
              {tr("archivePage.protocol.steps.four.title", "Multilingual edit")}
            </h3>
            <p>
              {tr(
                "archivePage.protocol.steps.four.description",
                "ES, EN, and DE copy is edited and aligned so each dossier ships as one coherent publication.",
              )}
            </p>
          </article>
        </div>

        <div className="pending-shelf fade-3">
          <h3>
            {tr("archivePage.protocol.queueTitle", "Upcoming queue preview")}
          </h3>
          <div className="pending-tags">
            {pendingPreview.map((country) => (
              <span key={country.slug}>{country.name.en}</span>
            ))}
          </div>
        </div>
      </section>

      <footer className="archive-footer">
        <p>
          {tr(
            "archivePage.footerNote",
            "The Flower Archive is maintained as a long-horizon publication of the International Association for the Defense of Flowers.",
          )}
        </p>
      </footer>


    </main>
  );
}

export default function ArchivePage() {
  return (
    <Suspense
      fallback={
        <div className={`${styles.loading} ${bodyFace.className}`}>
          <div className={styles.spinner} aria-hidden="true" />

        </div>
      }
    >
      <ArchiveContent />
    </Suspense>
  );
}
