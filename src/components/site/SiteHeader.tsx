import { useEffect, useRef } from "react";
import aceLeraLogo from "@/assets/acelera-logo-claro.svg";
import { PAGES, SERVICE_PAGES, type PublicPage } from "@/seo/pages";
import { WhatsAppButton } from "./WhatsApp";

const MENU: PublicPage[] = [...SERVICE_PAGES, PAGES.umuarama, PAGES.clients];

interface SiteHeaderProps {
  /** Página atual, para marcar no menu. */
  path: string;
  message?: string;
}

export const SiteHeader = ({ path, message }: SiteHeaderProps) => {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => headerRef.current?.classList.toggle("on", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header id="aa-hd" className="aa-header" ref={headerRef}>
      <div className="aa-wrap aa-nav">
        <a href={path === "/" ? "#top" : "/"} aria-label="Acelera Ads, início">
          <img src={aceLeraLogo} alt="Acelera Ads" className="aa-logo" width={111} height={36} />
        </a>
        <nav className="aa-menu" aria-label="Principal">
          {MENU.map((page) => (
            <a key={page.path} href={page.path} aria-current={page.path === path ? "page" : path.startsWith(`${page.path}/`) || undefined}>
              {page.name}
            </a>
          ))}
        </nav>
        <WhatsAppButton cta="header" message={message} icon={false}>
          Falar com Especialista
        </WhatsAppButton>
      </div>
    </header>
  );
};
