import { PageLayout } from "@/components/site/PageLayout";
import { ClientList, Duties, Faq, FinalCta, Fit, PageHero, ServiceLinks } from "@/components/site/sections";
import { GOOGLE_CLIENTS } from "@/content/clients";
import { PAGES } from "@/seo/pages";
import { faqPage, service, type Question } from "@/seo/structured-data";

const PAGE = PAGES.googleAds;
const MESSAGE = "Olá! Vim pelo site e quero saber sobre anúncios no Google.";

const DUTIES: [string, string][] = [
  ["Escolher as palavras", "Separamos o que a pessoa digita quando quer comprar do que ela digita só por curiosidade."],
  ["Escrever os anúncios", "Vários textos para cada serviço. O Google vai mostrando mais os que trazem resultado."],
  ["Montar a página, se precisar", "Uma página que abre rápido no celular e leva a pessoa para o seu WhatsApp."],
  ["Contar os contatos", "Ligação e conversa no WhatsApp ficam registradas, para você saber quanto custou cada contato."],
  ["Cortar o desperdício", "A gente olha o que as pessoas pesquisaram e bloqueia o que não tem nada a ver com você."],
  ["Mandar o relatório", "Toda semana e todo mês, em português simples, sem palavra difícil."],
];

const QUESTIONS: Question[] = [
  {
    question: "Quanto preciso investir no Google Ads?",
    answer:
      "A gente trabalha com verba a partir de R$ 1.000 por mês, paga direto para o Google, no cartão ou no Pix. O valor certo depende de quanta gente pesquisa pelo seu serviço na sua região, e isso a gente levanta na análise gratuita.",
  },
  {
    question: "Em quanto tempo chega o primeiro contato?",
    answer:
      "Normalmente entre 7 e 15 dias. A conta vai melhorando nos primeiros 30 a 60 dias, conforme o Google aprende quem costuma chamar você.",
  },
  {
    question: "Google Ads é a mesma coisa que a ficha no Google Maps?",
    answer:
      "Não. A ficha é gratuita e mostra endereço, horário e avaliações. O Google Ads é pago e pode colocar a sua empresa acima dos resultados comuns nas pesquisas que você escolher. Um ajuda o outro.",
  },
  {
    question: "Preciso ter um site para anunciar no Google?",
    answer: "O anúncio precisa de uma página para onde levar a pessoa. Se você não tem, a gente monta.",
  },
  {
    question: "Se eu parar de pagar, continuo aparecendo?",
    answer:
      "No anúncio, não. Ele aparece enquanto tem verba. A sua ficha no Google e o seu site continuam aparecendo nas pesquisas normais.",
  },
  {
    question: "O concorrente pode clicar no meu anúncio para gastar a minha verba?",
    answer: "O Google tem um filtro para clique repetido ou suspeito e não cobra por ele. A gente também acompanha a conta e avisa se algo sair do normal.",
  },
  {
    question: "Eu consigo ver a minha conta?",
    answer: "Consegue. A conta fica no nome da sua empresa e você entra quando quiser.",
  },
];

const SCHEMA = [
  service(
    PAGE,
    "Gestão de Google Ads",
    "Criação e acompanhamento de anúncios na pesquisa do Google, com escolha das palavras, textos, página, contagem de contatos e relatório toda semana.",
  ),
  faqPage(PAGE, QUESTIONS),
];

/** Exemplo de pesquisa no Google, com empresa fictícia. */
const SearchExample = () => (
  <figure className="ap-demo">
    <div className="ap-serp">
      <p className="ap-serp-bar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <span>encanador em umuarama</span>
      </p>
      <div className="ap-serp-ad">
        <p className="ap-serp-tag">Patrocinado</p>
        <p className="ap-serp-site"><b>Sua empresa</b> www.suaempresa.com.br</p>
        <p className="ap-serp-title">Encanador em Umuarama | Atende no mesmo dia</p>
        <p className="ap-serp-text">Vazamento, entupimento e instalação. Chame no WhatsApp e receba o orçamento.</p>
        <p className="ap-serp-actions"><span>Ligar</span><span>WhatsApp</span></p>
      </div>
      <div className="ap-serp-rest" aria-hidden="true"><i /><i /><i /></div>
    </div>
    <figcaption>Exemplo de anúncio na pesquisa do Google.</figcaption>
  </figure>
);

const GoogleAds = () => (
  <PageLayout page={PAGE} message={MESSAGE} schema={SCHEMA}>
    <PageHero
      page={PAGE}
      title={"Gestão de Google\u00a0Ads em Umuarama e região"}
      lead="Quem pesquisa no Google já está precisando. A gente coloca a sua empresa na frente dessa pessoa, bem na hora em que ela procura."
      message={MESSAGE}
      more={{ href: "#incluso", label: "Ver o que está incluso" }}
    >
      <SearchExample />
    </PageHero>

    <Duties title="O que a gente faz na sua conta do Google" items={DUTIES} />

    <Fit
      title="O Google é o melhor lugar para você começar?"
      yes={{
        title: "Costuma ser, quando",
        items: [
          "A pessoa pesquisa na hora que precisa: conserto, médico, advogado, peça, mudança, energia solar.",
          "O serviço é urgente, ou a pessoa compara antes de fechar.",
          "Você tem alguém para responder rápido quem chama.",
        ],
      }}
      no={{
        title: "Talvez não seja, quando",
        items: [
          "O produto é novidade e ninguém pesquisa por ele ainda.",
          <>A compra é por vontade, como roupa e acessório. Aí o <a href={PAGES.metaAds.path}>anúncio no Instagram</a> costuma render mais.</>,
          "A cidade é pequena e quase não tem pesquisa. Nesse caso, a gente aumenta a região ou junta com o Instagram.",
        ],
      }}
    />

    <section className="ap-sec" aria-labelledby="h-clients">
      <div className="aa-wrap">
        <h2 className="aa-display aa-rv" id="h-clients">Quem aparece no Google com a gente</h2>
        <ClientList clients={GOOGLE_CLIENTS} showCity />
        <p className="ap-after aa-rv">
          <a className="aa-link" href={PAGES.clients.path}>Ver todos os resultados</a>
        </p>
      </div>
    </section>

    <Faq title={"Dúvidas sobre Google\u00a0Ads"} items={QUESTIONS} />
    <ServiceLinks title="Veja também" current={PAGE.path} />
    <FinalCta
      page={PAGE}
      title="Quantas pessoas pesquisam pelo que você vende?"
      lead="Conte no WhatsApp o que a sua empresa faz e em qual cidade. A gente levanta a procura na sua região e fala se o Google vale a pena para você."
      message={MESSAGE}
    />
  </PageLayout>
);

export default GoogleAds;
