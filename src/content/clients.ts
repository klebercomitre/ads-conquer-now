// Clientes que já aparecem na página inicial, com o que dá para contar de cada um.
// Regra: nada de número, resultado ou estratégia sem o cliente autorizar.
// Loja de celular aparece só como "Loja de celular", sem detalhar o serviço.

import arenaCastelo from "@/assets/clients/arena-castelo.webp";
import ellerSemijoias from "@/assets/clients/eller-semijoias.webp";
import favoritta from "@/assets/clients/favoritta.webp";
import htech from "@/assets/clients/nerd-logo.webp";
import ishopToledo from "@/assets/clients/ishop-toledo.webp";
import seuJorge from "@/assets/clients/seu-jorge-boteco.webp";
import smartMsSolar from "@/assets/clients/smart-ms-solar.webp";
import solutionCell from "@/assets/clients/solution-cell.webp";

export interface Client {
  name: string;
  segment: string;
  city: string;
  logo: string;
  /** O que os anúncios fazem, em uma frase. */
  ads: string;
}

const solution: Client = {
  name: "Solution Cell",
  segment: "Loja de celular",
  city: "Umuarama",
  logo: solutionCell,
  ads: "Aparece no Google para quem precisa resolver um problema no celular, e no Instagram com oferta de aparelho.",
};

const arena: Client = {
  name: "Arena Castelo",
  segment: "Quadras de areia e eventos",
  city: "Umuarama",
  logo: arenaCastelo,
  ads: "Aluguel de quadra, aniversário e evento, com o contato chegando no WhatsApp.",
};

const jorge: Client = {
  name: "Seu Jorge Boteco",
  segment: "Bar e restaurante",
  city: "Umuarama",
  logo: seuJorge,
  ads: "Cada dia da semana tem a sua promoção, e cada show do fim de semana tem o seu anúncio.",
};

const favorittaStore: Client = {
  name: "Favoritta Store",
  segment: "Moda feminina",
  city: "Umuarama",
  logo: favoritta,
  ads: "As novidades da loja no Instagram, para mulheres de Umuarama e das cidades em volta.",
};

const eller: Client = {
  name: "Eller Semijoias",
  segment: "Semijoias",
  city: "Umuarama",
  logo: ellerSemijoias,
  ads: "Coleção nova e data especial no Instagram, com atendimento pelo WhatsApp.",
};

const smartMs: Client = {
  name: "Smart MS Energia Solar",
  segment: "Energia solar",
  city: "Umuarama",
  logo: smartMsSolar,
  ads: "Pedido de orçamento de energia solar, de Umuarama e de um raio maior em volta.",
};

const ishop: Client = {
  name: "iShop Toledo",
  segment: "Loja de celular",
  city: "Toledo, PR",
  logo: ishopToledo,
  ads: "Quem está em Toledo e precisa de ajuda com o celular encontra a loja no Google.",
};

const hTech: Client = {
  name: "H.Tech",
  segment: "Loja de celular",
  city: "Balneário Camboriú, SC",
  logo: htech,
  ads: "A pessoa pesquisa no Google em Balneário Camboriú, clica e chama no WhatsApp.",
};

export const UMUARAMA_CLIENTS = [solution, arena, jorge, favorittaStore, eller, smartMs];
export const GOOGLE_CLIENTS = [solution, ishop, hTech];
export const META_CLIENTS = [arena, jorge, favorittaStore, eller, smartMs];
