// Blocos que se repetem nas páginas de serviço e na de Umuarama.

import type { ReactNode } from "react";
import type { Client } from "@/content/clients";
import { PAGES, SERVICE_PAGES, type PublicPage } from "@/seo/pages";
import type { Question } from "@/seo/structured-data";
import { WhatsAppButton } from "./WhatsApp";

interface PageHeroProps {
  page: PublicPage;
  title: string;
  lead: ReactNode;
  message: string;
  /** Link secundário, ao lado do botão. */
  more: { href: string; label: string };
  /** Imagem ou demonstração do lado direito. */
  children: ReactNode;
}

export const PageHero = ({ page, title, lead, message, more, children }: PageHeroProps) => (
  <section className="aa-hero ap-hero" aria-labelledby="h-page">
    <div className="aa-wrap ap-hero-grid">
      <div>
        <nav className="ap-crumb" aria-label="Você está em">
          <a href="/">{PAGES.home.name}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{page.name}</span>
        </nav>
        <h1 id="h-page">{title}</h1>
        <p className="aa-lead">{lead}</p>
        <div className="aa-hero-ctas">
          <WhatsAppButton cta={`${page.path.slice(1)}_topo`} message={message}>Chamar no WhatsApp</WhatsAppButton>
          <a className="aa-link" href={more.href}>{more.label}</a>
        </div>
        <p className="aa-note">A primeira análise é gratuita e sem compromisso.</p>
      </div>
      {children}
    </div>
  </section>
);

/** O que está incluso no serviço: título curto e uma explicação. */
export const Duties = ({ title, items }: { title: string; items: [string, string][] }) => (
  <section className="ap-sec" id="incluso" aria-labelledby="h-duties">
    <div className="aa-wrap">
      <h2 className="aa-display aa-rv" id="h-duties">{title}</h2>
      <dl className={items.length === 4 ? "ap-duties ap-duties-4" : "ap-duties"}>
        {items.map(([name, text]) => (
          <div key={name} className="aa-rv">
            <dt>{name}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

interface FitProps {
  title: string;
  yes: { title: string; items: ReactNode[] };
  no: { title: string; items: ReactNode[] };
  children?: ReactNode;
}

/** Quando vale a pena e quando não é o primeiro passo. */
export const Fit = ({ title, yes, no, children }: FitProps) => (
  <section className="ap-sec ap-band" aria-labelledby="h-fit">
    <div className="aa-wrap">
      <h2 className="aa-display aa-rv" id="h-fit">{title}</h2>
      <div className="ap-fit">
        {[yes, no].map((side, index) => (
          <div key={side.title} className={index === 0 ? "aa-rv ap-fit-yes" : "aa-rv"}>
            <h3>{side.title}</h3>
            <ul>
              {side.items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
      {children}
    </div>
  </section>
);

/** Lista de clientes com logo, ramo e o que os anúncios fazem. */
export const ClientList = ({ clients, showCity }: { clients: Client[]; showCity?: boolean }) => (
  <ul className="ap-clients">
    {clients.map((client) => (
      <li key={client.name} className="aa-rv">
        <img src={client.logo} alt="" loading="lazy" width={64} height={64} />
        <div>
          <h3>{client.name}</h3>
          <p className="ap-clients-seg">{showCity ? `${client.segment} · ${client.city}` : client.segment}</p>
        </div>
        <p className="ap-clients-ads">{client.ads}</p>
      </li>
    ))}
  </ul>
);

const SERVICE_TEXT: Record<string, string> = {
  [PAGES.googleAds.path]: "Para quem já está procurando. A pessoa digita o que precisa e encontra você.",
  [PAGES.metaAds.path]: "Instagram e Facebook. A pessoa vê, gosta e chama no WhatsApp.",
  [PAGES.tiktokAds.path]: "Anúncio em vídeo, para quando o seu público está lá.",
  [PAGES.umuarama.path]: "Como a gente anuncia para quem mora aqui e quem já é cliente.",
};

/** Links grandes para as outras páginas. */
export const ServiceLinks = ({ title, current }: { title: string; current?: string }) => {
  const pages = (current ? [...SERVICE_PAGES, PAGES.umuarama] : SERVICE_PAGES).filter((page) => page.path !== current);
  return (
    <section className="ap-sec" aria-labelledby="h-services">
      <div className="aa-wrap">
        <h2 className="aa-display aa-rv" id="h-services">{title}</h2>
        <ul className="ap-links">
          {pages.map((page) => (
            <li key={page.path} className="aa-rv">
              <a href={page.path}>
                <span className="ap-links-name">{page.name}</span>
                <span className="ap-links-text">{SERVICE_TEXT[page.path]}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export const Faq = ({ title, items }: { title: string; items: Question[] }) => (
  <section className="ap-sec" aria-labelledby="h-faq">
    <div className="aa-wrap ap-faq">
      <h2 className="aa-display aa-rv" id="h-faq">{title}</h2>
      <div className="aa-faq aa-rv">
        {items.map(({ question, answer }) => (
          <details key={question}>
            <summary>
              {question}
              <span className="pl" aria-hidden="true">+</span>
            </summary>
            <div className="aa-ans-wrap"><div className="aa-ans"><p>{answer}</p></div></div>
          </details>
        ))}
      </div>
    </div>
  </section>
);

interface FinalCtaProps {
  page: PublicPage;
  title: string;
  lead: string;
  message: string;
}

export const FinalCta = ({ page, title, lead, message }: FinalCtaProps) => (
  <section className="aa-sec aa-final ap-final" aria-labelledby="h-final">
    <div className="aa-wrap aa-rv">
      <h2 className="aa-display" id="h-final">{title}</h2>
      <p className="aa-lead">{lead}</p>
      <WhatsAppButton cta={`${page.path.slice(1)}_final`} message={message}>Chamar no WhatsApp</WhatsAppButton>
    </div>
  </section>
);
