/** Configuración de identidad y SEO global del sitio. */

export interface Service {
  id: string
  eyebrow: string
  h3: string
  body: string
  items: string[]
}

export interface FaqItem {
  q: string
  a: string
}

const SITE_URL = (import.meta.env.SITE ?? "http://localhost:4321").replace(
  /\/$/,
  ""
)

const DESCRIPTION =
  "App personal para aprender inglés de manera nativa: temas de estudio, pronunciación, conectores de palabras y referencias prácticas."

/**
 * Fuente única para los datos que describen al sitio, no para su catálogo.
 * Los campos sin aplicación comercial se mantienen explícitos como null para
 * que la estructura pueda crecer sin inventar información.
 */
export const SITE = {
  name: "Nativly",
  description: DESCRIPTION,
  locale: "es",

  info: {
    name: "Nativly",
    legalName: "Nativly",
    description: DESCRIPTION,
    slogan: "Aprende inglés de manera nativa, rápida y efectiva.",
    founded: 2026 as number | null,
    founders: [{ name: "Angel De La Torre", role: null as string | null }],
    teams: null as Array<{ name: string; lead: string }> | null,
    author: "Angel De La Torre",
    version: "2.3.0",
    license: "MIT"
  },

  company: {
    name: "Verlun",
    url: "https://verlun.com",
    email: "info@verlun.com",
    location: "Barranquilla, Colombia"
  },

  creator: {
    name: "Angel De La Torre",
    alias: "Angel DM",
    url: "https://angeldm.dev",
    github: "https://github.com/iangeldm"
  },

  repository: {
    url: "https://github.com/iangeldm/nativly",
    issues: "https://github.com/iangeldm/nativly/issues",
    security: "https://github.com/iangeldm/nativly/security",
    license: "https://github.com/iangeldm/nativly/blob/main/LICENSE"
  },

  support: {
    buyMeACoffee: "https://buymeacoffee.com/iangeldm"
  },

  site: {
    url: SITE_URL,
    locale: "es-CO",
    lang: "es",
    timezone: "America/Bogota",
    currency: null as string | null
  },

  location: {
    address: null as string | null,
    city: "Barranquilla" as string | null,
    state: "Atlántico" as string | null,
    country: "Colombia" as string | null,
    countryCode: "CO" as string | null,
    postalCode: null as string | null,
    timezone: "America/Bogota",
    display: "Barranquilla, Colombia" as string | null
  },

  contact: {
    email: "info@verlun.com" as string | null,
    countryCode: null as string | null,
    phone: null as string | null,
    phoneDisplay: () => null as string | null,
    whatsapp: () => null as string | null,
    landline: null as string | null
  },

  whatsAppMessage: {
    general: null as string | null,
    service: (_service: string) => null as string | null,
    appointment: null as string | null
  },

  social: {
    instagram: null as string | null,
    linkedin: "https://www.linkedin.com/in/iangeldm",
    x: "https://x.com/iangeldm",
    github: "https://github.com/iangeldm/nativly",
    tiktok: null as string | null,
    youtube: null as string | null
  },

  businessHours: null as Array<{
    day: string
    open: string | null
    close: string | null
  }> | null,

  legal: null as Array<{
    slug: string
    title: string
    updatedAt: string
  }> | null,

  navigation: {
    main: null as Array<{ name: string; href: string }> | null,
    cta: null as { label: string; href: string } | null
  },

  stats: null as Array<{
    value: string
    label: string
    sublabel: string
  }> | null,

  seo: {
    title: "Nativly — aprende inglés de manera nativa",
    description: DESCRIPTION,
    keywords: [
      "inglés",
      "aprender inglés",
      "inglés nativo",
      "pronunciación",
      "conectores en inglés",
      "vocabulario",
      "gramática inglesa",
      "estudio de inglés"
    ],

    author: "Angel De La Torre",
    creator: "Angel De La Torre",
    publisher: "Verlun",

    url: SITE_URL,
    locale: "es-CO",
    lang: "es",
    currency: null as string | null,
    contactRegion: null as string | null,
    languages: ["Spanish", "English"],
    locales: [{ hreflang: "es-CO", default: true }] as const,
    geo: {
      region: null as string | null,
      latitude: null as number | null,
      longitude: null as number | null
    },

    image: "/opengraph-image.png",
    imageAlt: "Nativly, app personal para aprender inglés de manera nativa",
    imageWidth: 1200,
    imageHeight: 630,
    logo: "/brand/logo.webp",

    ogType: "website" as "website" | "article",
    twitterAuthor: "@iangeldm" as string | null,
    twitterHandle: "@iangeldm" as string | null,
    twitterCard: "summary_large_image" as
      "summary" | "summary_large_image" | "app" | "player",
    /** El fallback local no debe indexarse; el deploy define SITE explícitamente. */
    noindex: SITE_URL === "http://localhost:4321",

    category: "education",
    classification: "Education",
    priceRange: null as string | null,

    themeColor: { light: "#f7f6fb", dark: "#12101a" },
    manifestCategories: ["education", "reference", "productivity"],

    areaServed: null as Array<{ type: string; name: string }> | null
  }
} as const

export const SERVICES: Service[] = []

export const FAQ_ITEMS: FaqItem[] = []

export function whatsAppMessage(message: string) {
  const phone = SITE.contact.whatsapp()

  return phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    : null
}
