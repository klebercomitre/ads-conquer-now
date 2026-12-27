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
  clients: {
    path: "/clientes",
    name: "Clientes",
    title: "Clientes e Resultados | Acelera Ads Umuarama",
    description:
      "Quantos contatos, orçamentos e seguidores empresas de Umuarama e de outras cidades receberam com os anúncios. Número conferido em cada conta, mês a mês.",
    updatedAt: "2026-12-27",
  },
  solutionCell: {
    path: "/clientes/solution-cell",
    name: "Solution Cell",
    title: "Solution Cell: 1.397 contatos pelo Google | Acelera Ads",
    description:
      "Loja de celular de Umuarama, PR, que recebeu 1.397 contatos pelo Google em 2026, a R$ 6,87 cada. Veja o número de cada mês e como ela anuncia.",
    updatedAt: "2026-12-27",
  },
  hTech: {
    path: "/clientes/h-tech",
    name: "H.Tech",
    title: "H.Tech: 2.791 contatos pelo Google em 2026 | Acelera Ads",
    description:
      "Loja de celular de Balneário Camboriú, SC, que recebeu 2.791 contatos pelo Google em 2026, a R$ 7,21 cada. Veja o número de cada mês e como ela anuncia.",
    updatedAt: "2026-12-27",
  },
  smartMs: {
    path: "/clientes/smart-ms-energia-solar",
    name: "Smart MS Energia Solar",
    title: "Smart MS: 279 pedidos de orçamento solar | Acelera Ads",
    description:
      "Empresa de energia solar que recebeu 279 pedidos de orçamento de Umuarama e região em menos de 5 meses, com anúncio no Instagram e no Facebook.",
    updatedAt: "2026-12-27",
  },
  ishopToledo: {
    path: "/clientes/ishop-toledo",
    name: "iShop Toledo",
    title: "iShop Toledo: 549 contatos pelo Google | Acelera Ads",
    description:
      "Loja de celular de Toledo, PR, que recebeu 549 contatos pelo Google em menos de 6 meses, a R$ 8,51 cada. Veja o número de cada mês e como ela anuncia.",
    updatedAt: "2026-12-27",
  },
  favoritta: {
    path: "/clientes/favoritta-store",
    name: "Favoritta Store",
    title: "Favoritta Store: de 6 mil a 12 mil seguidores | Acelera Ads",
    description:
      "Loja de moda feminina de Umuarama que dobrou os seguidores no Instagram em menos de 10 meses. Veja o número de cada mês e como a loja anuncia.",
    updatedAt: "2026-12-27",
  },
  eller: {
    path: "/clientes/eller-semijoias",
    name: "Eller Semijoias",
    title: "Eller Semijoias: 4.083 novos seguidores | Acelera Ads",
    description:
      "Loja de semijoias de Umuarama que foi de 5 mil para 8.291 seguidores no Instagram em menos de 11 meses. Veja o número de cada mês e como ela anuncia.",
    updatedAt: "2026-12-27",
  },
  veneza: {
    path: "/clientes/veneza-calcados",
    name: "Veneza Calçados",
    title: "Veneza Calçados: 2.242 novos seguidores | Acelera Ads",
    description:
      "Loja de calçados de Umuarama que ganhou 2.242 novos seguidores no Instagram em menos de 5 meses de anúncio. Veja o número de cada mês.",
    updatedAt: "2026-12-27",
  },
  arenaCastelo: {
    path: "/clientes/arena-castelo",
    name: "Arena Castelo",
    title: "Arena Castelo: 6.403 novos seguidores em 2026 | Acelera Ads",
    description:
      "Quadras de areia e eventos em Umuarama: 6.403 novos seguidores no Instagram em 2026. Veja o número de cada mês e como a Arena Castelo anuncia.",
    updatedAt: "2026-12-27",
  },
  seuJorge: {
    path: "/clientes/seu-jorge-boteco",
    name: "Seu Jorge Boteco",
    title: "Seu Jorge Boteco: 11.203 novos seguidores | Acelera Ads",
    description:
      "Bar e restaurante de Umuarama que ganhou 11.203 novos seguidores no Instagram em 2026. Veja o número de cada mês e como ele anuncia promoção e show.",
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

/** Caminho até a página, para a trilha do topo: Início / Clientes / Solution Cell. */
export const pageTrail = (page: PublicPage): PublicPage[] =>
  Object.values(PAGES).filter(({ path }) => path === "/" || path === page.path || page.path.startsWith(`${path}/`));
