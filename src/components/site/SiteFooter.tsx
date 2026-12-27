import aceLeraLogo from "@/assets/acelera-logo-claro.svg";
import { useContent } from "@/contexts/ContentContext";
import { PAGES, SERVICE_PAGES } from "@/seo/pages";

export const SiteFooter = () => {
  const { content } = useContent();
  return (
    <footer className="aa-footer">
      <div className="aa-wrap">
        <div className="aa-f-grid">
          <div>
            <img src={aceLeraLogo} alt="Acelera Ads" width={99} height={32} />
            <p>Agência de tráfego pago especializada em Google Ads e Meta Ads. Transformamos investimento em vendas previsíveis.</p>
          </div>
          <div>
            <h3>Serviços</h3>
            <ul>
              {SERVICE_PAGES.map((page) => (
                <li key={page.path}><a href={page.path}>{page.name}</a></li>
              ))}
              <li><a href={PAGES.umuarama.path}>Tráfego pago em Umuarama</a></li>
              <li><a href={PAGES.clients.path}>Clientes e resultados</a></li>
            </ul>
          </div>
          <div>
            <h3>Contato</h3>
            <ul>
              <li><a href={`https://wa.me/${content.whatsappNumber.replace(/\D/g, "")}`} target="_blank" rel="noopener">+55 (44) 99992-4439</a></li>
              <li><a href="mailto:contato@aceleraadsumuarama.com.br">contato@aceleraadsumuarama.com.br</a></li>
              <li><a href="https://www.instagram.com/aceleraadsumuarama/" target="_blank" rel="noopener">@aceleraadsumuarama</a></li>
              <li className="aa-f-city">Umuarama, Paraná, Brasil</li>
            </ul>
          </div>
          <div>
            <h3>Institucional</h3>
            <ul>
              <li><a href={PAGES.privacy.path}>{PAGES.privacy.name}</a></li>
              <li><a href={PAGES.terms.path}>{PAGES.terms.name}</a></li>
            </ul>
          </div>
        </div>
        <div className="aa-f-bottom">
          {/* O ano do HTML pronto pode ser o do último build; o navegador corrige. */}
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Acelera Ads · Acelerador de Vendas. Todos os direitos reservados. CNPJ 64.181.146/0001-63
        </div>
      </div>
    </footer>
  );
};
