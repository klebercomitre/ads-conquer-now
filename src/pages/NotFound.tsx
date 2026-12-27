import { SeoHidden } from "@/components/site/Seo";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { PAGES, SERVICE_PAGES } from "@/seo/pages";
import "@/styles/landing.css";
import "@/styles/pages.css";

const NotFound = () => (
  <div className="aa-root">
    <SeoHidden title="Página não encontrada | Acelera Ads" />
    <SiteHeader path="" />
    <main className="aa-wrap ap-lost">
      <h1 className="aa-display">Essa página não existe</h1>
      <p>O endereço pode ter mudado ou foi digitado errado. Veja se é um destes:</p>
      <ul>
        {[PAGES.home, PAGES.umuarama, ...SERVICE_PAGES, PAGES.clients].map((page) => (
          <li key={page.path}><a className="aa-link" href={page.path}>{page.name}</a></li>
        ))}
      </ul>
    </main>
    <SiteFooter />
  </div>
);

export default NotFound;
