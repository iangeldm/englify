import { FAQ_ITEMS, SERVICES, SITE } from "@/config/site"

const SITE_URL = SITE.seo.url
const LOGO_URL = new URL(SITE.seo.logo, SITE_URL).href
const OG_URL = new URL(SITE.seo.image, SITE_URL).href

const areaServed = () =>
  (SITE.seo.areaServed ?? []).map((a) => ({ "@type": a.type, name: a.name }))

export function organizationLd() {
  const sameAs = Object.values(SITE.social).filter(
    (url): url is string => url !== null
  )
  const areas = areaServed()
  const whatsapp = SITE.contact.whatsapp()
  const hasAddress =
    SITE.location.city !== null || SITE.location.countryCode !== null
  const hasContact = SITE.contact.email !== null || whatsapp !== null

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}#organization`,
    name: SITE.info.name,
    legalName: SITE.info.legalName,
    url: SITE_URL,
    logo: LOGO_URL,
    image: OG_URL,
    description: SITE.seo.description,
    slogan: SITE.info.slogan,
    ...(SITE.info.founded !== null
      ? { foundingDate: String(SITE.info.founded) }
      : {}),
    founder: SITE.info.founders.map((f) => ({
      "@type": "Person",
      name: f.name,
      ...(f.role !== null ? { jobTitle: f.role } : {})
    })),
    ...(hasAddress
      ? {
          address: {
            "@type": "PostalAddress",
            ...(SITE.location.city !== null
              ? { addressLocality: SITE.location.city }
              : {}),
            ...(SITE.location.countryCode !== null
              ? { addressCountry: SITE.location.countryCode }
              : {})
          }
        }
      : {}),
    ...(areas.length > 0 ? { areaServed: areas } : {}),
    ...(hasContact
      ? {
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "customer support",
              ...(SITE.contact.email !== null
                ? { email: SITE.contact.email }
                : {}),
              ...(whatsapp !== null ? { telephone: whatsapp } : {}),
              availableLanguage: SITE.seo.languages,
              ...(SITE.location.countryCode !== null ||
              SITE.seo.contactRegion !== null
                ? {
                    areaServed: [
                      SITE.location.countryCode,
                      SITE.seo.contactRegion
                    ].filter((v): v is string => v !== null)
                  }
                : {})
            }
          ]
        }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    knowsAbout: SITE.seo.keywords
  } as const
}

export function webSiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}#website`,
    url: SITE_URL,
    name: SITE.info.name,
    description: SITE.seo.description,
    inLanguage: SITE.seo.locale,
    publisher: { "@id": `${SITE_URL}#organization` }
  } as const
}

export function professionalServiceLd() {
  const whatsapp = SITE.contact.whatsapp()
  const areas = areaServed()
  const hasAddress =
    SITE.location.city !== null || SITE.location.countryCode !== null

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}#business`,
    name: SITE.info.name,
    image: LOGO_URL,
    url: SITE_URL,
    ...(whatsapp !== null ? { telephone: whatsapp } : {}),
    ...(SITE.contact.email !== null ? { email: SITE.contact.email } : {}),
    ...(SITE.seo.priceRange !== null
      ? { priceRange: SITE.seo.priceRange }
      : {}),
    ...(SITE.seo.currency !== null
      ? { currenciesAccepted: SITE.seo.currency }
      : {}),
    ...(hasAddress
      ? {
          address: {
            "@type": "PostalAddress",
            ...(SITE.location.city !== null
              ? { addressLocality: SITE.location.city }
              : {}),
            ...(SITE.location.countryCode !== null
              ? { addressCountry: SITE.location.countryCode }
              : {})
          }
        }
      : {}),
    ...(areas.length > 0 ? { areaServed: areas } : {}),
    parentOrganization: { "@id": `${SITE_URL}#organization` }
  } as const
}

export function servicesLd() {
  const areas = areaServed()

  return SERVICES.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}#service-${s.id}`,
    name: s.h3,
    serviceType: s.eyebrow,
    description: s.body,
    provider: { "@id": `${SITE_URL}#organization` },
    ...(areas.length > 0 ? { areaServed: areas } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: s.eyebrow,
      itemListElement: s.items.map((item, i) => ({
        "@type": "Offer",
        position: i + 1,
        itemOffered: { "@type": "Service", name: item }
      }))
    }
  }))
}

export function faqLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}#faq`,
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a }
    }))
  } as const
}
