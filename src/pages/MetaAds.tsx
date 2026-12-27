import { PageLayout } from "@/components/site/PageLayout";
import { ClientList, Duties, Faq, FinalCta, Fit, PageHero, ServiceLinks } from "@/components/site/sections";
import { META_CLIENTS } from "@/content/clients";
import { PAGES } from "@/seo/pages";
import { faqPage, service, type Question } from "@/seo/structured-data";

const PAGE = PAGES.metaAds;
const MESSAGE = "Olá! Vim pelo site e quero saber sobre anúncios no Instagram e no Facebook.";

const DUTIES: [string, string][] = [
  ["Montar o público", "Cidade, raio, idade e interesse. E deixar de fora quem não interessa, para não gastar à toa."],
  ["Escrever o roteiro do vídeo", "Você grava no celular e a gente faz uma edição simples."],
  ["Testar mais de um anúncio", "Fica no ar o que traz conversa. O que não traz, sai."],
  ["Levar para o lugar certo", "WhatsApp, perfil do Instagram ou formulário, dependendo de como você vende."],
  ["Acompanhar o custo de cada contato", "Quando sobe, a gente mexe. Quando está bom, a gente aproveita."],
  ["Mandar o relatório", "Toda semana e todo mês, em português simples, sem palavra difícil."],
];

const QUESTIONS: Question[] = [
  {
    question: "Quanto custa anunciar no Instagram?",
    answer:
      "A verba você paga direto para a Meta, que é a dona do Instagram e do Facebook. A gente trabalha com verba a partir de R$ 1.000 por mês, mais a gestão. O valor da gestão a gente passa depois da análise gratuita.",
  },
  {
    question: "Dá para anunciar só para Umuarama?",
    answer:
      "Dá. Também dá para escolher um raio em volta da cidade, ou só algumas cidades da região, e deixar o resto de fora.",
  },
  {
    question: "Preciso ter muitos seguidores?",
    answer:
      "Não. O anúncio chega em quem ainda não segue você. Mas vale arrumar o perfil antes, porque muita gente entra nele para conferir a loja antes de chamar.",
  },
  {
    question: "Preciso aparecer nos vídeos?",
    answer:
      "Ajuda, porque as pessoas gostam de ver quem está por trás da loja. Mas não é obrigatório. Dá para mostrar só o produto, a loja ou o serviço sendo feito.",
  },
  {
    question: "As pessoas compram mesmo ou só perguntam o preço?",
    answer:
      "Tem os dois. O anúncio traz a conversa, e quem responde rápido vende mais. Se estiver chegando muita gente que não combina com o seu negócio, a gente muda o público ou o anúncio.",
  },
  {
    question: "Já turbinei post e não vendeu. Vai ser diferente?",
    answer:
      "Pode ser. Turbinar é o caminho mais rápido e com menos opções. Na campanha dá para testar vários anúncios, escolher melhor quem vê e saber quanto custou cada conversa. Na análise gratuita a gente olha o que já rodou e fala o que mudaria.",
  },
];

const SCHEMA = [
  service(
    PAGE,
    "Gestão de Meta Ads",
    "Criação e acompanhamento de anúncios no Instagram e no Facebook, com escolha do público, roteiro de vídeo, testes e relatório toda semana.",
  ),
  faqPage(PAGE, QUESTIONS),
];

/** Exemplo de conversa que chega por um anúncio. Loja e cliente fictícios. */
const ChatExample = () => (
  <figure className="ap-demo">
    <div className="ap-chat">
      <p className="ap-chat-top"><i aria-hidden="true">S</i><b>Sua loja</b></p>
      <p className="ap-chat-in">
        <small>Veio do anúncio no Instagram</small>
        Oi! Vi o vestido no Instagram. Ainda tem no M?
      </p>
      <p className="ap-chat-out">Oi! Tem sim. Quer que eu separe para você provar?</p>
      <p className="ap-chat-in">Quero! Passo aí hoje, depois das 17h.</p>
    </div>
    <figcaption>Exemplo de conversa que começa em um anúncio.</figcaption>
  </figure>
);

const MetaAds = () => (
  <PageLayout page={PAGE} message={MESSAGE} schema={SCHEMA}>
    <PageHero
      page={PAGE}
      title={"Gestão de Meta\u00a0Ads no Instagram e no Facebook"}
      lead="A sua empresa aparece para quem mora perto, a pessoa se interessa e chama você no WhatsApp. A gente cuida do público, do anúncio e da verba."
      message={MESSAGE}
      more={{ href: "#incluso", label: "Ver o que está incluso" }}
    >
      <ChatExample />
    </PageHero>

    <Duties title="O que a gente faz na sua conta da Meta" items={DUTIES} />

    <Fit
      title="Turbinar post e fazer campanha não são a mesma coisa"
      yes={{
        title: "Campanha",
        items: [
          "Vários anúncios no ar ao mesmo tempo, para descobrir qual traz mais conversa.",
          "Dá para deixar de fora quem já é seguidor ou quem já comprou.",
          "Você sabe quanto custou cada contato e decide com base nisso.",
        ],
      }}
      no={{
        title: "Botão Turbinar",
        items: [
          "É rápido, e serve bem para divulgar um aviso ou um evento.",
          "Tem menos opções para escolher quem vai ver.",
          "É fácil gastar um pouco todo dia sem saber o que voltou.",
        ],
      }}
    />

    <section className="ap-sec" aria-labelledby="h-clients">
      <div className="aa-wrap">
        <h2 className="aa-display aa-rv" id="h-clients">Quem anuncia no Instagram com a gente</h2>
        <ClientList clients={META_CLIENTS} showCity />
        <p className="ap-after aa-rv">
          <a className="aa-link" href={PAGES.clients.path}>Ver todos os resultados</a>
        </p>
      </div>
    </section>

    <Faq title={"Dúvidas sobre Meta\u00a0Ads"} items={QUESTIONS} />
    <ServiceLinks title="Veja também" current={PAGE.path} />
    <FinalCta
      page={PAGE}
      title="Seu próximo cliente está no Instagram agora"
      lead="Mande o @ da sua empresa no WhatsApp. A gente olha o perfil e os anúncios que você já fez e fala o que mudaria, sem cobrar nada por isso."
      message={MESSAGE}
    />
  </PageLayout>
);

export default MetaAds;
