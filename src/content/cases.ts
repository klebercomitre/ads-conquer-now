// Texto da página de cada cliente. O número grande e o gráfico vêm de clients.ts.
//
// Aqui só entra o que aconteceu na conta.

import { PAGES, type PublicPage } from "@/seo/pages";
import {
  arena,
  ellerJoias,
  favorittaStore,
  hTech,
  ishop,
  jorge,
  smartMs,
  solution,
  veneza,
  type Client,
} from "./clients";

export interface Case {
  client: Client;
  lead: string;
  chartTitle: string;
  period: string;
  facts: [name: string, text: string][];
  workTitle: string;
  work: [name: string, text: string][];
  /** Página do serviço usado, para quem quiser entender melhor. */
  service: { page: PublicPage; label: string };
  /**
   * Tamanho do perfil em cada data. Só para quem foi medido por seguidores.
   * O último é o que o Instagram mostra. Os outros são ele menos quem entrou e mais quem saiu depois.
   */
  profile?: { title: string; sizes: [date: string, followers: number][] };
  counting: string;
  final: { title: string; lead: string };
}

const profileCounting = (whose: string) =>
  "As barras são o tamanho do perfil em cada data, já descontando quem deixou de seguir. " +
  `O número é o que o próprio Instagram mostra, e soma quem veio pelo anúncio e quem veio pelas postagens ${whose}.`;

const GOOGLE = { page: PAGES.googleAds, label: "Como funciona o anúncio no Google" };
const META = { page: PAGES.metaAds, label: "Como funciona o anúncio no Instagram" };

export const CASES: Case[] = [
  {
    client: solution,
    lead: "É gente de Umuarama e das cidades em volta que pesquisou, viu o anúncio da loja e chamou no WhatsApp ou ligou. Cada contato saiu por R$ 6,87.",
    chartTitle: "Contatos por mês",
    period: "1º de janeiro a 26 de dezembro de 2026",
    facts: [
      ["Cada contato", "R$ 6,87"],
      ["Melhor mês", "Março, com 165 contatos"],
      ["Como chamaram", "1.199 pelo WhatsApp e 198 por ligação"],
      ["Onde anuncia", "Google e Instagram"],
    ],
    workTitle: "Como a Solution Cell anuncia",
    work: [
      [
        "No Google, para quem está com pressa",
        "O celular deu problema e a pessoa pesquisa na hora. O anúncio aparece nesse momento, para quem está em Umuarama ou perto daqui, com o WhatsApp e o telefone da loja.",
      ],
      [
        "No Instagram, um anúncio por aparelho",
        "Cada modelo à venda tem o seu. Quem toca nele cai no WhatsApp com o nome do aparelho já escrito na mensagem, e a loja sabe o que a pessoa quer antes de responder.",
      ],
      [
        "No ar o ano inteiro",
        "Celular não escolhe mês para dar problema. Por isso o anúncio não para, e em todos os meses de 2026 chegou gente nova.",
      ],
    ],
    service: GOOGLE,
    counting:
      "Contato é o toque no botão do WhatsApp na página da loja, a conversa aberta direto no anúncio ou a ligação. O número saiu do Google Ads da Solution Cell. O que chegou pelo Instagram não entrou nessa conta.",
    final: {
      title: "Alguém está pesquisando o que você vende",
      lead: "Conte no WhatsApp o que a sua empresa faz e em qual cidade. A gente olha a procura na sua região e fala o que faria, sem cobrar nada por isso.",
    },
  },
  {
    client: hTech,
    lead: "A loja fica em Balneário Camboriú, no litoral de Santa Catarina, e a conta é cuidada daqui de Umuarama, tudo online. Cada contato saiu por R$ 7,21.",
    chartTitle: "Contatos por mês",
    period: "1º de janeiro a 26 de dezembro de 2026",
    facts: [
      ["Cada contato", "R$ 7,21"],
      ["Melhor mês", "Agosto, com 307 contatos"],
      ["Onde anuncia", "Google"],
      ["Para quem aparece", "Quem está perto da loja"],
    ],
    workTitle: "Como a H.Tech anuncia",
    work: [
      [
        "Para quem está perto na hora",
        "Balneário Camboriú é cidade de turista. O anúncio aparece para quem está perto da loja no momento da pesquisa, seja morador ou gente de passagem.",
      ],
      [
        "Conversa que abre no próprio anúncio",
        "Dá para chamar no WhatsApp sem nem abrir a página da loja. Mais de mil conversas de 2026 começaram assim.",
      ],
      [
        "Movimento o ano inteiro",
        "O mês mais calmo foi abril, e mesmo assim chegaram 167 contatos. Dá mais de 5 por dia.",
      ],
    ],
    service: GOOGLE,
    counting:
      "Contato é o toque no botão do WhatsApp na página da loja, a conversa aberta direto no anúncio ou a ligação. O número saiu do Google Ads da H.Tech.",
    final: {
      title: "A sua empresa pode ser de qualquer cidade",
      lead: "O trabalho é online e você fala direto com quem cuida da conta. Conte no WhatsApp o que você vende e onde fica.",
    },
  },
  {
    client: smartMs,
    lead: "É gente de Umuarama e região que viu o anúncio no Instagram ou no Facebook, respondeu algumas perguntas e deixou o telefone para a equipe chamar. Cada pedido saiu por R$ 19,03.",
    chartTitle: "Pedidos de orçamento por mês",
    period: "29 de julho a 26 de dezembro de 2026",
    facts: [
      ["Cada pedido", "R$ 19,03"],
      ["Melhor mês", "Agosto, com 72 pedidos"],
      ["Onde anuncia", "Instagram e Facebook"],
      ["Para quem aparece", "Umuarama e cidades em volta"],
    ],
    workTitle: "Como a Smart MS anuncia",
    work: [
      [
        "O pedido é feito ali mesmo",
        "Um formulário curto abre dentro do Instagram ou do Facebook. A pessoa não precisa ir para outro site nem procurar telefone.",
      ],
      [
        "Poucas perguntas",
        "O formulário pergunta só o que a equipe precisa para começar a conversa. Quem envia já sabe que alguém da empresa vai chamar.",
      ],
      [
        "Uma região maior",
        "Loja de bairro vende para quem está perto. Energia solar vai até a casa do cliente, então o anúncio passa de Umuarama e chega nas cidades em volta.",
      ],
    ],
    service: META,
    counting:
      "Pedido de orçamento é o formulário preenchido e enviado. Quem só abriu e desistiu não entrou. O número saiu da conta de anúncios da Smart MS.",
    final: {
      title: "Você vende orçamento, projeto ou visita?",
      lead: "O mesmo caminho serve para outros serviços que precisam de uma conversa antes. Conte no WhatsApp como a sua empresa vende e a gente fala se combina.",
    },
  },
  {
    client: ishop,
    lead: "A campanha entrou no ar no começo de julho de 2026, e já no primeiro mês chegou gente no WhatsApp da loja. Cada contato saiu por R$ 8,51.",
    chartTitle: "Contatos por mês",
    period: "2 de julho a 26 de dezembro de 2026",
    facts: [
      ["Cada contato", "R$ 8,51"],
      ["Melhor mês", "Outubro, com 114 contatos"],
      ["Onde anuncia", "Google e Instagram"],
      ["Para quem aparece", "No Google, só quem está em Toledo"],
    ],
    workTitle: "Como a iShop Toledo anuncia",
    work: [
      [
        "Só em Toledo",
        "O anúncio do Google não aparece em outra cidade. A verba vai toda para quem consegue chegar na loja.",
      ],
      [
        "Uma página feita para chamar",
        "Quem clica no anúncio cai em uma página da loja, e o botão do WhatsApp está sempre à mão.",
      ],
      [
        "Resultado desde o começo",
        "Em julho, o primeiro mês da campanha, já foram 84 contatos. Em outubro foram 114.",
      ],
    ],
    service: GOOGLE,
    counting:
      "Contato, aqui, é só o toque no botão do WhatsApp da página da loja. O número saiu do Google Ads da iShop Toledo. O que chegou pelo Instagram não entrou nessa conta.",
    final: {
      title: "Nunca anunciou no Google?",
      lead: "Conte no WhatsApp o que você vende e em qual cidade. A gente olha a procura por aí e fala por onde a sua empresa pode começar.",
    },
  },
  {
    client: favorittaStore,
    lead: "O perfil da loja dobrou. Tinha cerca de 6 mil seguidores no começo de março e chegou a 12.212 em 26 de dezembro, já descontando quem deixou de seguir.",
    chartTitle: "Novos seguidores por mês",
    period: "2 de março a 26 de dezembro de 2026",
    facts: [
      ["Perfil hoje", "12.212 seguidores"],
      ["Melhor mês", "Março, com 1.325 novos"],
      ["Onde anuncia", "Instagram"],
      ["Para quem aparece", "Mulheres de Umuarama e das cidades em volta"],
    ],
    workTitle: "Como a Favoritta Store anuncia",
    work: [
      [
        "A novidade da loja vira anúncio",
        "Roupa nova que chega não aparece só para quem já segue. Aparece também para mulheres daqui que ainda não conhecem a loja.",
      ],
      [
        "O anúncio leva para o perfil",
        "Lá a pessoa vê as peças com calma. Quem gosta segue, chama no WhatsApp ou toca no link do perfil.",
      ],
      [
        "Seguidora que mora perto",
        "Seguidor de longe só deixa o número bonito. A Favoritta anuncia para quem pode passar na loja e provar.",
      ],
    ],
    service: META,
    profile: {
      title: "O dobro de gente seguindo a loja",
      sizes: [
        ["2 mar", 6077],
        ["30 abr", 8088],
        ["30 jun", 9239],
        ["31 ago", 10573],
        ["31 out", 11512],
        ["26 dez", 12212],
      ],
    },
    counting: profileCounting("da loja"),
    final: {
      title: "E se o perfil da sua loja dobrasse?",
      lead: "Mande o @ da sua loja no WhatsApp. A gente olha o perfil e fala o que faria primeiro, sem cobrar nada por isso.",
    },
  },
  {
    client: ellerJoias,
    lead: "O perfil foi de cerca de 5 mil para 8.291 seguidores entre fevereiro e dezembro de 2026, já descontando quem deixou de seguir.",
    chartTitle: "Novos seguidores por mês",
    period: "4 de fevereiro a 26 de dezembro de 2026",
    facts: [
      ["Perfil hoje", "8.291 seguidores"],
      ["Melhor mês", "Agosto, com 594 novos"],
      ["Onde anuncia", "Instagram"],
      ["Aonde leva", "Perfil e WhatsApp da loja"],
    ],
    workTitle: "Como a Eller Semijoias anuncia",
    work: [
      [
        "Peça nova na frente de quem não conhece",
        "Quando chega coleção, ela vira anúncio. Assim a loja aparece para gente que nunca tinha visto o perfil.",
      ],
      [
        "Um anúncio para cada data",
        "Dia da Mulher, Dia das Mães, presente em junho, Black Friday e fim de ano. Semijoia é presente, e cada data teve o seu anúncio.",
      ],
      [
        "Conversa direto no WhatsApp",
        "Desde fevereiro, um dos anúncios abre a conversa com a loja. É para quem já quer perguntar o preço e escolher o modelo.",
      ],
    ],
    service: META,
    profile: {
      title: "3.293 pessoas a mais seguindo a loja",
      sizes: [
        ["4 fev", 4998],
        ["30 abr", 5661],
        ["30 jun", 6227],
        ["31 ago", 7154],
        ["31 out", 7810],
        ["26 dez", 8291],
      ],
    },
    counting: profileCounting("da loja"),
    final: {
      title: "A próxima data boa já está no calendário",
      lead: "Quem vende presente precisa aparecer antes da data. Mande o @ da sua loja no WhatsApp e a gente fala o que dá para preparar.",
    },
  },
  {
    client: veneza,
    lead: "O perfil foi de cerca de 7,5 mil para 9.355 seguidores entre agosto e dezembro de 2026, já descontando quem deixou de seguir.",
    chartTitle: "Novos seguidores por mês",
    period: "3 de agosto a 26 de dezembro de 2026",
    facts: [
      ["Perfil hoje", "9.355 seguidores"],
      ["Melhor mês", "Agosto, com 807 novos"],
      ["Onde anuncia", "Instagram"],
      ["Aonde leva", "Perfil e WhatsApp da loja"],
    ],
    workTitle: "Como a Veneza Calçados anuncia",
    work: [
      [
        "O que a loja posta vira anúncio",
        "A Veneza já postava os calçados no perfil. Agora essas postagens aparecem também para quem ainda não segue.",
      ],
      [
        "Um motivo novo a cada mês",
        "Dia dos Pais, coleção de primavera e verão, calçado infantil, Black Friday e fim de ano. Sempre tem um assunto diferente no ar.",
      ],
      [
        "Conversa direto no WhatsApp",
        "Desde o fim de outubro, um dos anúncios abre a conversa com a loja, para quem quer saber numeração e preço.",
      ],
    ],
    service: META,
    profile: {
      title: "1.841 pessoas a mais em menos de 5 meses",
      sizes: [
        ["3 ago", 7514],
        ["31 ago", 8260],
        ["30 set", 8599],
        ["31 out", 8939],
        ["30 nov", 9109],
        ["26 dez", 9355],
      ],
    },
    counting: profileCounting("da loja"),
    final: {
      title: "Você já posta. Falta aparecer para quem não segue",
      lead: "Mande o @ da sua loja no WhatsApp. A gente olha as postagens que você já tem e fala quais dariam um bom anúncio.",
    },
  },
  {
    client: arena,
    lead: "Hoje são 20.907 pessoas acompanhando as quadras, as festas e o cardápio da Arena pelo Instagram. Para comparar, Umuarama tem 117 mil habitantes.",
    chartTitle: "Novos seguidores por mês",
    period: "1º de janeiro a 26 de dezembro de 2026",
    facts: [
      ["Perfil hoje", "20.907 seguidores"],
      ["Melhor mês", "Novembro, com 709 novos"],
      ["Onde anuncia", "Instagram"],
      ["Aonde leva", "Perfil e WhatsApp da Arena"],
    ],
    workTitle: "Como a Arena Castelo anuncia",
    work: [
      [
        "Cada assunto tem o seu anúncio",
        "Quem quer jogar na areia não é a mesma pessoa que procura lugar para o aniversário do filho. Quadra, festa e espaço kids aparecem separados.",
      ],
      [
        "Festa se combina na conversa",
        "Quem se interessa por aniversário ou evento cai direto no WhatsApp para ver a data e o valor.",
      ],
      [
        "À noite, o cardápio",
        "Para quem está decidindo onde comer, aparece o que sai da cozinha da Arena.",
      ],
    ],
    service: META,
    profile: {
      title: "3.464 pessoas a mais acompanhando a Arena",
      sizes: [
        ["1º jan", 17443],
        ["28 fev", 18119],
        ["30 abr", 18695],
        ["30 jun", 19138],
        ["31 ago", 19465],
        ["31 out", 20143],
        ["26 dez", 20907],
      ],
    },
    counting: profileCounting("da Arena"),
    final: {
      title: "Você tem quadra, salão ou espaço de festa?",
      lead: "Conte no WhatsApp quais dias ficam vazios. A gente fala que tipo de anúncio ajuda a preencher, sem cobrar nada por isso.",
    },
  },
  {
    client: jorge,
    lead: "Hoje 42.355 pessoas seguem o bar no Instagram. É por lá que muita gente fica sabendo da promoção do dia e do show do fim de semana.",
    chartTitle: "Novos seguidores por mês",
    period: "13 de janeiro a 26 de dezembro de 2026",
    facts: [
      ["Perfil hoje", "42.355 seguidores"],
      ["Melhor mês", "Fevereiro, com 1.303 novos"],
      ["Onde anuncia", "Instagram"],
      ["Aonde leva", "Perfil e WhatsApp do bar"],
    ],
    workTitle: "Como o Seu Jorge Boteco anuncia",
    work: [
      [
        "Promoção com dia marcado",
        "Terça, quarta e domingo têm promoção fixa. Cada uma tem o seu anúncio, para a pessoa lembrar do dia certo.",
      ],
      [
        "Show com anúncio só dele",
        "Quem gosta de uma atração nem sempre gosta da outra. Por isso cada show tem o seu, e o público certo fica sabendo a tempo.",
      ],
      [
        "Aniversário pelo WhatsApp",
        "Quem quer comemorar no bar toca no anúncio e já combina tudo na conversa.",
      ],
    ],
    service: META,
    profile: {
      title: "4.944 pessoas a mais seguindo o bar",
      sizes: [
        ["13 jan", 37411],
        ["28 fev", 38877],
        ["30 abr", 39734],
        ["30 jun", 40479],
        ["31 ago", 41103],
        ["31 out", 41488],
        ["26 dez", 42355],
      ],
    },
    counting: profileCounting("do bar"),
    final: {
      title: "Qual dia da semana está fraco no seu movimento?",
      lead: "Conte no WhatsApp como é a semana do seu bar ou restaurante. A gente fala o que anunciaria em cada dia, sem cobrar nada por isso.",
    },
  },
];
