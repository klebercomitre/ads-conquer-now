// Ficha técnica que o Google e as IAs leem (schema.org). Não aparece para o visitante.
// Só entra aqui o que também está escrito no site.

import { PAGES, SERVICE_PAGES, SITE_URL, pageUrl, type PublicPage } from "./pages";

type Node = Record<string, unknown>;

export interface Question {
  question: string;
  answer: string;
}

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const UMUARAMA: Node = {
  "@type": "City",
  name: "Umuarama",
  containedInPlace: { "@type": "State", name: "Paraná" },
};

/** Umuarama e um raio de 80 km em volta. */
const UMUARAMA_REGION: Node = {
  "@type": "GeoCircle",
  geoMidpoint: { "@type": "GeoCoordinates", latitude: -23.7656, longitude: -53.3201 },
  geoRadius: 80000,
};

const AREA_SERVED = [UMUARAMA, UMUARAMA_REGION, { "@type": "Country", name: "Brasil" }];

export const organization = (): Node => ({
  "@type": "ProfessionalService",
  "@id": ORGANIZATION_ID,
  name: "Acelera Ads",
  alternateName: "Acelera Ads Umuarama",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon.png`,
  image: OG_IMAGE,
  description:
    "Agência de tráfego pago de Umuarama, Paraná. Cuida de anúncios no Google, no Instagram, no Facebook e no TikTok para empresas pequenas e médias.",
  founder: [
    { "@type": "Person", name: "Kleber Comitre" },
    { "@type": "Person", name: "Romário Carvalho" },
  ],
  taxID: "64.181.146/0001-63",
  telephone: "+55 44 99992-4439",
  email: "contato@aceleraadsumuarama.com.br",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Umuarama",
    addressRegion: "PR",
    addressCountry: "BR",
  },
  areaServed: AREA_SERVED,
  sameAs: ["https://www.instagram.com/aceleraadsumuarama/"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Gestão de tráfego pago",
    itemListElement: SERVICE_PAGES.map((page) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", "@id": `${pageUrl(page)}#service`, name: `Gestão de ${page.name}`, url: pageUrl(page) },
    })),
  },
});

const website = (): Node => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "Acelera Ads",
  inLanguage: "pt-BR",
  publisher: { "@id": ORGANIZATION_ID },
});

const breadcrumb = (page: PublicPage): Node => ({
  "@type": "BreadcrumbList",
  "@id": `${pageUrl(page)}#breadcrumb`,
  itemListElement: [PAGES.home, page].map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: pageUrl(item),
  })),
});

const webPage = (page: PublicPage): Node => ({
  "@type": "WebPage",
  "@id": `${pageUrl(page)}#webpage`,
  url: pageUrl(page),
  name: page.title,
  description: page.description,
  inLanguage: "pt-BR",
  dateModified: page.updatedAt,
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORGANIZATION_ID },
  primaryImageOfPage: { "@type": "ImageObject", url: OG_IMAGE, width: 1200, height: 630 },
});

export const service = (page: PublicPage, name: string, description: string): Node => ({
  "@type": "Service",
  "@id": `${pageUrl(page)}#service`,
  name,
  serviceType: name,
  description,
  url: pageUrl(page),
  provider: { "@id": ORGANIZATION_ID },
  areaServed: AREA_SERVED,
});

/** As mesmas perguntas que o visitante vê na página. */
export const faqPage = (page: PublicPage, questions: Question[]): Node => ({
  "@type": "FAQPage",
  "@id": `${pageUrl(page)}#faq`,
  mainEntity: questions.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

/** Junta a ficha da empresa, do site e da página com o que for só daquela página. */
export const pageGraph = (page: PublicPage, extra: Node[] = []): Node => ({
  "@context": "https://schema.org",
  "@graph": [
    organization(),
    website(),
    webPage(page),
    ...(page.path === "/" ? [] : [breadcrumb(page)]),
    ...extra,
  ],
});
