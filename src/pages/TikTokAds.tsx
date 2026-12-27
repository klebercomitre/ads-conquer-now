import { PageLayout } from "@/components/site/PageLayout";
import { Duties, Faq, FinalCta, Fit, PageHero, ServiceLinks } from "@/components/site/sections";
import { PAGES } from "@/seo/pages";
import { faqPage, service, type Question } from "@/seo/structured-data";

const PAGE = PAGES.tiktokAds;
const MESSAGE = "Olá! Vim pelo site e quero saber se vale a pena anunciar no TikTok.";

const DUTIES: [string, string][] = [
  ["Ver se combina com o seu negócio", "Antes de gastar, a gente olha o que você vende, para onde entrega e quem compra."],
  ["Escrever o roteiro", "Os primeiros segundos decidem se a pessoa fica ou passa. É neles que a gente mais trabalha."],
  ["Fazer uma edição simples", "Você grava em pé, no celular. A gente corta, coloca o texto e deixa pronto."],
  ["Montar e acompanhar a campanha", "Região, público, verba e o ajuste conforme os números aparecem."],
];

const QUESTIONS: Question[] = [
  {
    question: "Dá para anunciar no TikTok só em Umuarama?",
    answer:
      "Depende. O TikTok tem a opção de escolher a cidade, mas nem todas estão liberadas, e ele mesmo avisa que área pequena aparece menos e pode custar mais por contato. Para quem só atende Umuarama, a gente costuma indicar começar pelo Instagram ou pelo Google.",
  },
  {
    question: "Preciso fazer dancinha?",
    answer:
      "Não. Funciona mostrar o produto sendo usado, responder uma dúvida comum ou contar uma situação que o cliente reconhece.",
  },
  {
    question: "Posso usar o mesmo vídeo do Instagram?",
    answer:
      "Pode, se for gravado em pé e sem a marca de outro aplicativo. O ideal é ter uma versão com um começo mais forte, porque no TikTok a pessoa passa para o próximo vídeo muito rápido.",
  },
  {
    question: "É mais barato que o Instagram?",
    answer:
      "Às vezes a visualização sai mais barata. Mas o que importa é quanto custou cada contato, e isso só dá para saber testando no seu negócio.",
  },
  {
    question: "Quanto custa?",
    answer:
      "A verba você paga direto para o TikTok. O valor da gestão a gente passa depois da análise gratuita, porque depende do que a sua empresa precisa.",
  },
];

const SCHEMA = [
  service(
    PAGE,
    "Gestão de TikTok Ads",
    "Criação e acompanhamento de anúncios em vídeo no TikTok, com roteiro, edição simples e escolha da região e do público.",
  ),
  faqPage(PAGE, QUESTIONS),
];

/** Cenas do roteiro: segundo em que começa, segundo em que termina, título e fala. */
const SCRIPT: [number, number, string, string][] = [
  [0, 3, "A cena que faz parar", "“Olha a cor da água que saiu desse sofá.”"],
  [3, 15, "O serviço acontecendo", "Antes, durante e depois, sem corte longo."],
  [15, 20, "O convite", "“Mande uma foto do seu que eu falo o preço.”"],
];

/** Exemplo de roteiro de anúncio, com um serviço fictício de limpeza de sofá. */
const ScriptExample = () => (
  <figure className="ap-demo">
    <div className="ap-script">
      <div className="ap-script-bar" aria-hidden="true">
        {SCRIPT.map(([from, to]) => <i key={from} style={{ flexGrow: to - from }} />)}
      </div>
      <ol>
        {SCRIPT.map(([from, to, name, text]) => (
          <li key={from}>
            <span>{from} a {to} s</span>
            <div>
              <b>{name}</b>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
    <figcaption>Exemplo de roteiro de 20 segundos, para uma empresa que limpa sofá.</figcaption>
  </figure>
);

const TikTokAds = () => (
  <PageLayout page={PAGE} message={MESSAGE} schema={SCHEMA}>
    <PageHero
      page={PAGE}
      title={"Gestão de TikTok\u00a0Ads para pequenas empresas"}
      lead={
        <>
          No fim de 2025, o TikTok tinha{" "}
          <a className="ap-source" href="https://datareportal.com/reports/digital-2026-brazil" target="_blank" rel="noopener">
            131 milhões de adultos no Brasil
          </a>
          . É muita gente, mas não serve para todo negócio. Aqui a gente fala quando vale a pena e quando não vale.
        </>
      }
      message={MESSAGE}
      more={{ href: "#h-fit", label: "Ver se serve para você" }}
    >
      <ScriptExample />
    </PageHero>

    <Fit
      title="O TikTok combina com o seu negócio?"
      yes={{
        title: "Costuma combinar, quando",
        items: [
          "Você vende para o Brasil inteiro ou para uma região grande.",
          "O produto fica bem em vídeo: dá para mostrar usando, montando ou provando.",
          "Você topa gravar vídeo novo sempre, porque lá o anúncio cansa rápido.",
        ],
      }}
      no={{
        title: "Não é por onde começar, quando",
        items: [
          <>
            Você só atende uma cidade pequena. O próprio TikTok{" "}
            <a href="https://ads.tiktok.com/help/article/location-targeting?lang=en" target="_blank" rel="noopener">avisa</a>{" "}
            que área pequena aparece menos e pode custar mais.
          </>,
          <>A pessoa só procura quando precisa, como conserto ou advogado. Aí o <a href={PAGES.googleAds.path}>Google</a> vem antes.</>,
          "Não tem ninguém para gravar os vídeos.",
        ],
      }}
    />

    <Duties title="O que a gente faz nos seus anúncios do TikTok" items={DUTIES} />
    <Faq title={"Dúvidas sobre TikTok\u00a0Ads"} items={QUESTIONS} />
    <ServiceLinks title="Veja também" current={PAGE.path} />
    <FinalCta
      page={PAGE}
      title="Na dúvida se o TikTok é para você?"
      lead="Conte no WhatsApp o que você vende e para onde entrega. Se não combinar, a gente fala, e mostra onde a sua verba rende mais."
      message={MESSAGE}
    />
  </PageLayout>
);

export default TikTokAds;
