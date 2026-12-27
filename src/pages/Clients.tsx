import { PageLayout } from "@/components/site/PageLayout";
import { ResultList, Scoreboard } from "@/components/site/Results";
import { Duties, Faq, FinalCta, PageHero } from "@/components/site/sections";
import { CLIENTS, CONTACT_CLIENTS, GOOGLE_CLIENTS, PROFILE_CLIENTS, smartMs, totalOf, type Client } from "@/content/clients";
import { PAGES } from "@/seo/pages";
import { faqPage, pageList, type Question } from "@/seo/structured-data";

const PAGE = PAGES.clients;
const MESSAGE = "Olá! Vi no site os resultados dos clientes e quero saber sobre anúncios para a minha empresa.";

const sumOf = (clients: Client[]) => clients.reduce((sum, client) => sum + totalOf(client), 0);

const SCORE = [
  { value: sumOf(GOOGLE_CLIENTS), label: "contatos pelo Google em 2026", detail: "três lojas de celular somadas" },
  { value: totalOf(smartMs), label: "pedidos de orçamento", detail: "energia solar, em menos de 5 meses" },
  { value: sumOf(PROFILE_CLIENTS), label: "novos seguidores no Instagram em 2026", detail: "cinco perfis somados" },
];

const COUNTING: [string, string][] = [
  ["Contato", "É o toque no botão do WhatsApp, a conversa aberta no anúncio ou a ligação. Quem só viu o anúncio não entra."],
  ["Pedido de orçamento", "É o formulário preenchido e enviado, com o telefone para a empresa chamar."],
  [
    "Novo seguidor",
    "É quem começou a seguir o perfil, pelo anúncio ou pelas postagens da empresa. Na página de cada uma você vê o tamanho do perfil, já descontando quem saiu.",
  ],
];

const QUESTIONS: Question[] = [
  {
    question: "De onde saem esses números?",
    answer:
      "Da conta de cada cliente: o Google Ads, a conta de anúncios da Meta e o Instagram da empresa. A conferência foi feita em 27 de dezembro de 2026. Quem é cliente entra na própria conta e vê os números quando quiser.",
  },
  {
    question: "Contato é a mesma coisa que venda?",
    answer:
      "Não. Contato é a pessoa chamando a empresa. Fechar a venda depende também do atendimento, do preço e do produto. Por isso a gente mostra o contato e não promete a venda.",
  },
  {
    question: "A minha empresa vai ter o mesmo resultado?",
    answer:
      "Não dá para prometer. Muda com a cidade, o ramo, a verba e o atendimento. Na análise gratuita a gente olha a procura na sua região e fala o que dá para esperar.",
  },
  {
    question: "Por que só nove empresas, se já são mais de 30 atendidas?",
    answer:
      "Porque aqui só entra quem tem número conferido mês a mês. A lista vai crescendo conforme a gente confere os outros.",
  },
];

const SCHEMA = [pageList(PAGE, CLIENTS.map(({ page }) => page)), faqPage(PAGE, QUESTIONS)];

const Clients = () => (
  <PageLayout page={PAGE} message={MESSAGE} schema={SCHEMA}>
    <PageHero
      page={PAGE}
      title="Resultado de empresas reais, com número e data"
      lead="Todo número daqui saiu da conta do próprio cliente. Toque em uma empresa para ver mês a mês e entender como ela anuncia."
      message={MESSAGE}
      more={{ href: "#contatos", label: "Ver as empresas" }}
    >
      <Scoreboard items={SCORE} />
    </PageHero>

    <section className="ap-sec ap-band" id="contatos" aria-labelledby="h-contacts">
      <div className="aa-wrap">
        <h2 className="aa-display aa-rv" id="h-contacts">Gente que chamou ou pediu orçamento</h2>
        <ResultList clients={CONTACT_CLIENTS} />
      </div>
    </section>

    <section className="ap-sec" aria-labelledby="h-profiles">
      <div className="aa-wrap">
        <h2 className="aa-display aa-rv" id="h-profiles">Perfis que cresceram no Instagram</h2>
        <ResultList clients={PROFILE_CLIENTS} />
      </div>
    </section>

    <Duties title="O que cada número quer dizer" items={COUNTING} />
    <Faq title="Dúvidas sobre os resultados" items={QUESTIONS} />
    <FinalCta
      page={PAGE}
      title="Que número faria diferença na sua empresa?"
      lead="Pode ser mais ligação, mais orçamento ou mais gente na loja. Conte no WhatsApp e a gente fala por onde começar."
      message={MESSAGE}
    />
  </PageLayout>
);

export default Clients;
