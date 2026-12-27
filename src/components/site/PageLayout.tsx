import { useRef, type ReactNode } from "react";
import type { PublicPage } from "@/seo/pages";
import { pageGraph } from "@/seo/structured-data";
import { Seo } from "./Seo";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { Tracking } from "./Tracking";
import { WhatsAppFloat } from "./WhatsApp";
import { useReveal } from "./useReveal";
import "@/styles/landing.css";
import "@/styles/pages.css";
import "@/styles/effects.css";

interface PageLayoutProps {
  page: PublicPage;
  /** Mensagem que já vai escrita no WhatsApp quando a pessoa clica em qualquer botão da página. */
  message?: string;
  /** Dados estruturados só desta página (serviço, perguntas). */
  schema?: Record<string, unknown>[];
  children: ReactNode;
}

/** Moldura de toda página pública: cabeçalho, rodapé, botão do WhatsApp, medição e SEO. */
export const PageLayout = ({ page, message, schema, children }: PageLayoutProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  useReveal(rootRef);

  return (
    <div className="aa-root" ref={rootRef}>
      <Seo page={page} jsonLd={pageGraph(page, schema)} />
      <Tracking />
      <a className="aa-skip" href="#top">Pular para o conteúdo</a>
      <SiteHeader path={page.path} message={message} />
      <main id="top">{children}</main>
      <SiteFooter />
      <WhatsAppFloat message={message} />
    </div>
  );
};
