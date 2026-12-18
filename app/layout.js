import "./globals.css";
import CookieConsent from "../components/CookieConsent";
import WildfirePollinatorBanner from "../components/WildfirePollinatorBanner";

// Site configuration for SEO
const siteConfig = {
  name: "International Association for the Defense of Flowers",
  shortName: "IADF",
  description: "Proveneya & Nahiara - A literary saga and transmedia ecosystem uniting 195 national flowers and their pollinators. Where humanity blooms, nature is reborn.",
  url: "https://asociacionnahiara.org",
  author: "International Association for the Defense of Flowers",
  keywords: [
    "national flowers",
    "flower conservation",
    "biodiversity",
    "pollinators",
    "Nahiara",
    "Proveneya",
    "literary saga",
    "flower guardians",
    "environmental education",
    "3D floral archive",
    "botanical art",
    "nature conservation",
    "international flowers",
    "flower protection",
    "ecological awareness"
  ],
  socials: {
    email: "partnerships@asociacionnahiara.org",
    whatsapp: "+34625501867"
  }
};

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Proveneya & Nahiara`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords.join(", "),
  authors: [{ name: siteConfig.author }],
  creator: siteConfig.author,
  publisher: siteConfig.author,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['es_ES', 'fr_FR', 'de_DE', 'zh_CN', 'it_IT'],
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Proveneya & Nahiara`,
    description: siteConfig.description,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} | Proveneya & Nahiara`,
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | Proveneya & Nahiara`,
    description: siteConfig.description,
    creator: '@aquamundi',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: siteConfig.url,
    languages: {
      'en': `${siteConfig.url}`,
      'es': `${siteConfig.url}?lang=es`,
      'fr': `${siteConfig.url}?lang=fr`,
      'de': `${siteConfig.url}?lang=de`,
      'zh': `${siteConfig.url}?lang=zh`,
      'it': `${siteConfig.url}?lang=it`,
    },
  },
  icons: {
    icon: [
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' },
    ],
    shortcut: '/favicon.ico',
    other: [
      {
        rel: 'mask-icon',
        url: '/logo.svg',
        color: '#22c55e',
      },
    ],
  },
  manifest: '/manifest.json',
  category: 'environment',
  classification: 'Educational',
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": siteConfig.shortName,
    "application-name": siteConfig.name,
    "msapplication-TileColor": "#22c55e",
    "theme-color": "#22c55e",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#22c55e",
};

// Structured data for SEO
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      "name": siteConfig.name,
      "url": siteConfig.url,
      "logo": {
        "@type": "ImageObject",
        "url": `${siteConfig.url}/logo.png`,
        "width": 512,
        "height": 512
      },
      "description": siteConfig.description,
      "email": siteConfig.socials.email,
      "sameAs": [
        "https://www.aquamundi.org"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": siteConfig.socials.whatsapp,
        "contactType": "customer service",
        "availableLanguage": ["English", "Spanish", "French", "German", "Chinese", "Italian"]
      }
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      "url": siteConfig.url,
      "name": siteConfig.name,
      "description": siteConfig.description,
      "publisher": {
        "@id": `${siteConfig.url}/#organization`
      },
      "inLanguage": ["en", "es", "fr", "de", "zh", "it"]
    },
    {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/#webpage`,
      "url": siteConfig.url,
      "name": `${siteConfig.name} | Proveneya & Nahiara`,
      "description": siteConfig.description,
      "isPartOf": {
        "@id": `${siteConfig.url}/#website`
      },
      "about": {
        "@id": `${siteConfig.url}/#organization`
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": `${siteConfig.url}/og-image.jpg`
      }
    },
    {
      "@type": "Book",
      "name": "Nahiara & the Guardians of the Flowers",
      "author": {
        "@type": "Organization",
        "name": siteConfig.name
      },
      "description": "An illustrated literary journey through the world's most beautiful flowers, featuring 195 national flowers and their guardian pollinators.",
      "genre": ["Fantasy", "Environmental", "Educational"],
      "inLanguage": ["en", "es", "fr", "de", "zh", "it"],
      "publisher": {
        "@id": `${siteConfig.url}/#organization`
      }
    },
    {
      "@type": "CreativeWork",
      "name": "3D Floral Archive",
      "description": "Interactive 3D archive featuring all 195 national flowers in stunning detail",
      "url": "https://www.aquamundi.org",
      "creator": {
        "@id": `${siteConfig.url}/#organization`
      }
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light notranslate" translate="no" style={{ colorScheme: 'light' }}>
      <head>
        {/* Prevent browser translation */}
        <meta name="google" content="notranslate" />
        <meta httpEquiv="Content-Language" content="en,es,fr,de,zh,it" />

        {/* Favicon - Nahiara Logo */}
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="mask-icon" href="/logo.svg" color="#22c55e" />
        <link rel="shortcut icon" href="/favicon.ico" />

        {/* PWA / Mobile App Install Support */}
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="IADF" />
        <meta name="application-name" content="IADF" />
        <meta name="msapplication-TileColor" content="#22c55e" />
        <meta name="msapplication-TileImage" content="/logo.svg" />
        <link rel="manifest" href="/manifest.json" />

        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

        {/* DNS Prefetch for external resources */}
        <link rel="dns-prefetch" href="https://ipapi.co" />
        <link rel="dns-prefetch" href="https://ip-api.com" />

        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body
        className="antialiased"
      >
        <WildfirePollinatorBanner />
        <a
          className="pollinator-report-banner"
          href="https://op.europa.eu/en/publication-detail/-/publication/925f434c-63ab-11f1-9b18-01aa75ed71a1/language-en"
          target="_blank"
          rel="noreferrer"
        >
          <span>Youth Citizens’ Assembly on Pollinators</span>
          <span className="pollinator-report-banner__cta">Read the European Commission report in your language <span aria-hidden="true">→</span></span>
        </a>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
