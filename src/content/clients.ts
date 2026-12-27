// Clientes que aparecem no site, com o resultado de cada um.
//
// Para atualizar um número, mude a lista de meses: o total e o gráfico saem dela.
// Se o total mudar, acerte também o título e a descrição em src/seo/pages.ts.
//
// Só entra número conferido na conta do cliente, com o período.

import arenaCastelo from "@/assets/clients/arena-castelo.webp";
import ellerSemijoias from "@/assets/clients/eller-semijoias.webp";
import favoritta from "@/assets/clients/favoritta.webp";
import htech from "@/assets/clients/nerd-logo.webp";
import ishopToledo from "@/assets/clients/ishop-toledo.webp";
import seuJorge from "@/assets/clients/seu-jorge-boteco.webp";
import smartMsSolar from "@/assets/clients/smart-ms-solar.webp";
import solutionCell from "@/assets/clients/solution-cell.webp";
import venezaCalcados from "@/assets/clients/veneza-calcados.jpg";
import { PAGES, type PublicPage } from "@/seo/pages";

export const MONTHS = {
  Jan: "janeiro",
  Fev: "fevereiro",
  Mar: "março",
  Abr: "abril",
  Mai: "maio",
  Jun: "junho",
  Jul: "julho",
  Ago: "agosto",
  Set: "setembro",
  Out: "outubro",
  Nov: "novembro",
  Dez: "dezembro",
};

/** Mês, número e, se o mês não está inteiro, o aviso: "até o dia 26". */
export type MonthResult = [month: keyof typeof MONTHS, value: number, note?: string];

export interface Client {
  name: string;
  segment: string;
  city: string;
  logo: string;
  /** O que os anúncios fazem, em uma frase. */
  ads: string;
  /** Página com o resultado mês a mês. */
  page: PublicPage;
  /** O que foi contado: "contatos", "novos seguidores". */
  unit: string;
  /** Completa a frase depois do total: "contatos pelo Google em 2026". */
  result: string;
  months: MonthResult[];
}

const UNTIL_DEC_26 = "até o dia 26";

export const solution: Client = {
  name: "Solution Cell",
  segment: "Loja de celular",
  city: "Umuarama",
  logo: solutionCell,
  ads: "Aparece no Google para quem precisa resolver um problema no celular, e no Instagram com oferta de aparelho.",
  page: PAGES.solutionCell,
  unit: "contatos",
  result: "contatos pelo Google em 2026",
  months: [
    ["Jan", 129], ["Fev", 163], ["Mar", 165], ["Abr", 147], ["Mai", 149], ["Jun", 92],
    ["Jul", 117], ["Ago", 82], ["Set", 98], ["Out", 100], ["Nov", 78], ["Dez", 77, UNTIL_DEC_26],
  ],
};

export const hTech: Client = {
  name: "H.Tech",
  segment: "Loja de celular",
  city: "Balneário Camboriú, SC",
  logo: htech,
  ads: "A pessoa pesquisa no Google em Balneário Camboriú, clica e chama no WhatsApp.",
  page: PAGES.hTech,
  unit: "contatos",
  result: "contatos pelo Google em 2026",
  months: [
    ["Jan", 260], ["Fev", 215], ["Mar", 188], ["Abr", 167], ["Mai", 197], ["Jun", 189],
    ["Jul", 266], ["Ago", 307], ["Set", 300], ["Out", 263], ["Nov", 235], ["Dez", 204, UNTIL_DEC_26],
  ],
};

export const smartMs: Client = {
  name: "Smart MS Energia Solar",
  segment: "Energia solar",
  city: "Umuarama",
  logo: smartMsSolar,
  ads: "Pedido de orçamento de energia solar, de Umuarama e de um raio maior em volta.",
  page: PAGES.smartMs,
  unit: "pedidos de orçamento",
  result: "pedidos de orçamento em menos de 5 meses",
  months: [
    ["Jul", 7, "a partir do dia 29"], ["Ago", 72], ["Set", 55], ["Out", 49], ["Nov", 47], ["Dez", 49, UNTIL_DEC_26],
  ],
};

export const ishop: Client = {
  name: "iShop Toledo",
  segment: "Loja de celular",
  city: "Toledo, PR",
  logo: ishopToledo,
  ads: "Quem está em Toledo e precisa de ajuda com o celular encontra a loja no Google.",
  page: PAGES.ishopToledo,
  unit: "contatos",
  result: "contatos pelo Google em menos de 6 meses",
  months: [["Jul", 84], ["Ago", 86], ["Set", 69], ["Out", 114], ["Nov", 93], ["Dez", 103, UNTIL_DEC_26]],
};

export const favorittaStore: Client = {
  name: "Favoritta Store",
  segment: "Moda feminina",
  city: "Umuarama",
  logo: favoritta,
  ads: "As novidades da loja no Instagram, para mulheres de Umuarama e das cidades em volta.",
  page: PAGES.favoritta,
  unit: "novos seguidores",
  result: "novos seguidores em menos de 10 meses",
  months: [
    ["Mar", 1325], ["Abr", 782], ["Mai", 660], ["Jun", 647], ["Jul", 789],
    ["Ago", 737], ["Set", 573], ["Out", 590], ["Nov", 499], ["Dez", 411, UNTIL_DEC_26],
  ],
};

export const ellerJoias: Client = {
  name: "Eller Semijoias",
  segment: "Semijoias",
  city: "Umuarama",
  logo: ellerSemijoias,
  ads: "Coleção nova e data especial no Instagram, com atendimento pelo WhatsApp.",
  page: PAGES.eller,
  unit: "novos seguidores",
  result: "novos seguidores em menos de 11 meses",
  months: [
    ["Fev", 207], ["Mar", 292], ["Abr", 308], ["Mai", 364], ["Jun", 352], ["Jul", 482],
    ["Ago", 594], ["Set", 401], ["Out", 428], ["Nov", 324], ["Dez", 331, UNTIL_DEC_26],
  ],
};

export const veneza: Client = {
  name: "Veneza Calçados",
  segment: "Loja de calçados",
  city: "Umuarama",
  logo: venezaCalcados,
  ads: "Calçado novo, data especial e promoção no Instagram, com atendimento pelo WhatsApp.",
  page: PAGES.veneza,
  unit: "novos seguidores",
  result: "novos seguidores em menos de 5 meses",
  months: [["Ago", 807], ["Set", 416], ["Out", 435], ["Nov", 262], ["Dez", 322, UNTIL_DEC_26]],
};

export const arena: Client = {
  name: "Arena Castelo",
  segment: "Quadras de areia e eventos",
  city: "Umuarama",
  logo: arenaCastelo,
  ads: "Aluguel de quadra, aniversário e evento, com o contato chegando no WhatsApp.",
  page: PAGES.arenaCastelo,
  unit: "novos seguidores",
  result: "novos seguidores em 2026",
  months: [
    ["Jan", 588], ["Fev", 491], ["Mar", 442], ["Abr", 593], ["Mai", 459], ["Jun", 487],
    ["Jul", 465], ["Ago", 384], ["Set", 530], ["Out", 657], ["Nov", 709], ["Dez", 598, UNTIL_DEC_26],
  ],
};

export const jorge: Client = {
  name: "Seu Jorge Boteco",
  segment: "Bar e restaurante",
  city: "Umuarama",
  logo: seuJorge,
  ads: "Cada dia da semana tem a sua promoção, e cada show do fim de semana tem o seu anúncio.",
  page: PAGES.seuJorge,
  unit: "novos seguidores",
  result: "novos seguidores em 2026",
  months: [
    ["Jan", 942, "a partir do dia 13"], ["Fev", 1303], ["Mar", 808], ["Abr", 1054], ["Mai", 929], ["Jun", 961],
    ["Jul", 826], ["Ago", 922], ["Set", 823], ["Out", 751], ["Nov", 1069], ["Dez", 815, UNTIL_DEC_26],
  ],
};

/** Página de clientes, primeiro grupo: quem chamou ou pediu orçamento. */
export const CONTACT_CLIENTS = [solution, hTech, smartMs, ishop];
/** Página de clientes, segundo grupo: perfis do Instagram. */
export const PROFILE_CLIENTS = [favorittaStore, ellerJoias, veneza, arena, jorge];
export const CLIENTS = [...CONTACT_CLIENTS, ...PROFILE_CLIENTS];

export const UMUARAMA_CLIENTS = [solution, favorittaStore, smartMs, arena, jorge, ellerJoias, veneza];
export const GOOGLE_CLIENTS = [solution, hTech, ishop];
export const META_CLIENTS = [favorittaStore, smartMs, arena, jorge, ellerJoias, veneza];
/** Os três que aparecem na página inicial. */
export const HOME_CLIENTS = [solution, favorittaStore, smartMs];

export const totalOf = ({ months }: Client) => months.reduce((sum, [, value]) => sum + value, 0);
export const formatNumber = (value: number) => value.toLocaleString("pt-BR");
