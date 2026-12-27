import type { ReactNode } from "react";
import { useContent } from "@/contexts/ContentContext";

interface TrackingWindow {
  dataLayer?: Record<string, unknown>[];
  fbq?: (...args: unknown[]) => void;
}

/** Conta o clique no WhatsApp. `cta` diz em que lugar do site a pessoa clicou. */
const trackWhatsApp = (cta: string) => {
  const w = window as unknown as TrackingWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: "whatsapp_click", cta_position: cta });
  w.fbq?.("track", "Contact");
};

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5s.8 1.9.8 2c.1.1.1.3 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.9 1.4 1.9 2.3 1.3 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.2Z" />
  </svg>
);

interface WhatsAppLinkProps {
  /** Lugar do botão, para saber de onde veio o contato (ex.: "umuarama_topo"). */
  cta: string;
  /** Mensagem que já vai escrita no WhatsApp. */
  message?: string;
  children: ReactNode;
  icon?: boolean;
}

export const WhatsAppButton = ({ cta, message, children, icon = true }: WhatsAppLinkProps) => {
  const { getWhatsAppUrl } = useContent();
  return (
    <a
      className="aa-btn aa-btn-wa"
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener"
      data-cta={cta}
      onClick={() => trackWhatsApp(cta)}
    >
      {icon && <WhatsAppIcon />}
      {children}
    </a>
  );
};

export const WhatsAppFloat = ({ message }: { message?: string }) => {
  const { getWhatsAppUrl } = useContent();
  return (
    <a
      className="aa-wa-float"
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener"
      aria-label="Falar no WhatsApp"
      data-cta="float"
      onClick={() => trackWhatsApp("float")}
    >
      <WhatsAppIcon />
    </a>
  );
};
