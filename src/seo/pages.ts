// Endereço, título, descrição e data de cada página pública.
// O <head> de cada página, o sitemap.xml e o HTML pronto do build saem daqui.
// Para criar uma página nova: some um item aqui, crie a rota em App.tsx e pronto.

export const SITE_URL = "https://aceleraadsumuarama.com.br";

export interface PublicPage {
  path: string;
  /** Nome curto: menu, rodapé e trilha de navegação. */
  name: string;
  /** Aparece como título no Google. Ideal: até 60 letras. */
  title: string;
  /** Aparece embaixo do título no Google. Ideal: até 160 letras. */
  description: string;
  /** Dia da última mudança de texto (AAAA-MM-DD). Mudar só quando o conteúdo mudar de verdade. */
  updatedAt: string;
}

const definePages = <T extends Record<string, PublicPage>>(pages: T) => pages;

export const PAGES = definePages({
  home: {
    path: "/",
    name: "Início",
    title: "Acelera Ads Umuarama | Google Ads, Meta Ads e Vendas Previsíveis",
    description:
      "Agência de tráfego pago em Umuarama. Especialistas em Google Ads, Meta Ads e TikTok Ads para gerar mais clientes, mais vendas e crescimento previsível para sua empresa.",
    updatedAt: "2026-12-27",
  },
  umuarama: {
    path: "/umuarama",
    name: "Umuarama",
    title: "Agência de Tráfego Pago em Umuarama | Acelera Ads",
    description:
      "Agência de tráfego pago de Umuarama, PR. Anúncios no Google, no Instagram e no Facebook para a sua empresa receber mais contatos de gente da cidade e da região.",
    updatedAt: "2026-12-27",
  },
  googleAds: {
    path: "/google-ads",
    name: "Google Ads",
    title: "Gestão de Google Ads em Umuarama e Região | Acelera Ads",
    description:
      "Sua empresa aparece quando a pessoa pesquisa no Google pelo que você vende. Gestão de Google Ads para empresas de Umuarama e região, com relatório toda semana.",
    updatedAt: "2026-12-27",
  },
  metaAds: {
    path: "/meta-ads",
    name: "Meta Ads",
    title: "Anúncios no Instagram e Facebook em Umuarama | Acelera Ads",
    description:
      "Gestão de Meta Ads para empresas de Umuarama e região. Sua loja aparece no Instagram e no Facebook para quem mora perto, e a pessoa chama você no WhatsApp.",
    updatedAt: "2026-12-27",
  },
  tiktokAds: {
    path: "/tiktok-ads",
    name: "TikTok Ads",
    title: "Gestão de TikTok Ads para Pequenas Empresas | Acelera Ads",
    description:
      "Gestão de TikTok Ads por uma agência de Umuarama, PR. Veja quando vale a pena anunciar no TikTok, quando não vale e o que muda em cidade do interior.",
    updatedAt: "2026-12-27",
  },
  privacy: {
    path: "/privacidade",
    name: "Política de Privacidade",
    title: "Política de Privacidade | Acelera Ads Umuarama",
    description:
      "Política de Privacidade da Acelera Ads. Saiba como coletamos, utilizamos e protegemos seus dados pessoais conforme a LGPD.",
    updatedAt: "2026-07-03",
  },
  terms: {
    path: "/termos",
    name: "Termos de Uso",
    title: "Termos de Uso | Acelera Ads Umuarama",
    description:
      "Termos de Uso do site da Acelera Ads. Regras de utilização, responsabilidades e condições de contratação dos serviços de tráfego pago.",
    updatedAt: "2026-07-03",
  },
});

/** Páginas do menu do topo e da coluna "Serviços" do rodapé, nesta ordem. */
export const SERVICE_PAGES: PublicPage[] = [PAGES.googleAds, PAGES.metaAds, PAGES.tiktokAds];

/** Páginas que existem, mas não podem aparecer em busca nenhuma. */
export const PRIVATE_PATHS = ["/login", "/admin"];

export const pageUrl = (page: Pick<PublicPage, "path">) =>
  page.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${page.path}`;
