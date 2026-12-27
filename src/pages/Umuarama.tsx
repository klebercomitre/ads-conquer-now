import founders from "@/assets/founders-umuarama.webp";
import { PageLayout } from "@/components/site/PageLayout";
import { RegionMap } from "@/components/site/RegionMap";
import { ClientList, Faq, FinalCta, PageHero, ServiceLinks } from "@/components/site/sections";
import { UMUARAMA_CLIENTS } from "@/content/clients";
import { PAGES } from "@/seo/pages";
import { faqPage, service, type Question } from "@/seo/structured-data";

const PAGE = PAGES.umuarama;
const MESSAGE = "Olá! Vim pelo site. Tenho uma empresa em Umuarama e quero saber sobre anúncios.";

const FACTS: [string, string][] = [
  ["De onde", "Umuarama, Paraná, com atendimento online"],
  ["Quem cuida", "Kleber Comitre e Romário Carvalho"],
  ["Onde anuncia", "Google, Instagram, Facebook e TikTok"],
  ["Verba", "A partir de R$ 1.000 por mês em anúncios"],
];

const LOCAL_POINTS: [string, string][] = [
  [
    "O público é pequeno",
    "São 117 mil habitantes, contando as crianças. Anúncio parado cansa rápido, porque as mesmas pessoas veem de novo e de novo. Por isso a gente acompanha de perto e troca antes de parar de funcionar.",
  ],
  [
    "Gente da região compra aqui",
    "Quem mora em Perobal, Xambrê ou Cruzeiro do Oeste vem para cá fazer compra, ir ao médico e comer fora. Dependendo do que você vende, essas cidades valem tanto quanto o centro.",
  ],
  [
    "O raio certo depende do negócio",
    "Pizzaria que entrega não precisa aparecer em Cianorte. Empresa de energia solar pode precisar. Escolha um raio no mapa e veja quais cidades entram.",
  ],
];

const QUESTIONS: Question[] = [
  {
    question: "A Acelera Ads tem escritório em Umuarama?",
    answer:
      "A Acelera Ads é de Umuarama e trabalha em home office, com atendimento online. Você fala pelo WhatsApp direto com o Kleber ou com o Romário, que são os donos e cuidam das contas.",
  },
  {
    question: "Quanto custa anunciar?",
    answer:
      "São dois valores. Um é a verba do anúncio, que você paga direto para o Google ou para o Instagram. A gente trabalha com verba a partir de R$ 1.000 por mês. O outro é a gestão, que é o nosso trabalho. Esse valor a gente passa depois da análise gratuita, porque depende do que a sua empresa precisa.",
  },
  {
    question: "Google ou Instagram: qual é melhor para a minha empresa?",
    answer:
      "Se a pessoa pesquisa quando precisa, como conserto, médico ou advogado, o Google costuma vir primeiro. Se ela compra quando vê, como roupa, comida ou festa, o Instagram costuma render mais. Muita empresa usa os dois.",
  },
  {
    question: "Em quanto tempo começa a chegar contato?",
    answer:
      "Normalmente os primeiros contatos chegam entre 7 e 15 dias. De 30 a 60 dias é o tempo para a campanha acertar melhor, porque a gente vai vendo o que funciona e cortando o que não funciona.",
  },
  {
    question: "Vocês atendem empresas de cidades vizinhas?",
    answer:
      "Atendemos. Pode ser de Cruzeiro do Oeste, Cianorte, Goioerê, Iporã, Palotina ou de outra cidade da região. Também temos clientes em outros estados, como Santa Catarina, Mato Grosso e Tocantins, porque o trabalho é todo online.",
  },
  {
    question: "Preciso ter site para anunciar?",
    answer:
      "Para anunciar no Instagram, não. Dá para levar a pessoa direto para o seu WhatsApp ou para o seu perfil. No Google, o anúncio precisa de uma página, e se você não tiver a gente monta.",
  },
  {
    question: "A conta de anúncios fica no nome de quem?",
    answer:
      "No nome da sua empresa. Você entra e vê os números quando quiser. Se um dia parar de trabalhar com a gente, a conta e o histórico continuam sendo seus.",
  },
  {
    question: "Qual é a diferença entre gestor de tráfego e agência de marketing?",
    answer:
      "Agência de marketing costuma cuidar de tudo, como postagem, logotipo e site. Gestor de tráfego cuida dos anúncios pagos. A Acelera Ads é focada nos anúncios.",
  },
];

const SCHEMA = [
  service(
    PAGE,
    "Agência de tráfego pago em Umuarama",
    "Gestão de anúncios no Google, no Instagram, no Facebook e no TikTok para empresas de Umuarama, PR, e das cidades em volta.",
  ),
  faqPage(PAGE, QUESTIONS),
];

const Umuarama = () => (
  <PageLayout page={PAGE} message={MESSAGE} schema={SCHEMA}>
    <PageHero
      page={PAGE}
      title="Agência de tráfego pago em Umuarama"
      lead="Quando alguém de Umuarama pesquisa no Google ou abre o Instagram, alguma empresa daqui aparece. A gente trabalha para que seja a sua."
      message={MESSAGE}
      more={{ href: "#clientes", label: "Ver quem a gente atende" }}
    >
      <figure className="ap-photo">
        <img
          src={founders}
          alt="Romário Carvalho e Kleber Comitre, fundadores da Acelera Ads, em um evento para empresários em Umuarama"
          width={720}
          height={900}
        />
        <figcaption>
          <b>Romário Carvalho e Kleber Comitre</b>, fundadores. Quem responde você no WhatsApp é quem cuida dos seus anúncios.
        </figcaption>
      </figure>
    </PageHero>

    <dl className="ap-facts aa-wrap">
      {FACTS.map(([name, text]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>

    <section className="ap-sec" aria-labelledby="h-region">
      <div className="aa-wrap">
        <h2 className="aa-display aa-rv" id="h-region">Anunciar em Umuarama é diferente de anunciar em cidade grande</h2>
        <div className="ap-region">
          <div>
            {LOCAL_POINTS.map(([name, text]) => (
              <div key={name} className="ap-point aa-rv">
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <RegionMap />
        </div>
      </div>
    </section>

    <section className="ap-sec ap-band" id="clientes" aria-labelledby="h-clients">
      <div className="aa-wrap">
        <h2 className="aa-display aa-rv" id="h-clients">Empresas de Umuarama que anunciam com a gente</h2>
        <ClientList clients={UMUARAMA_CLIENTS} />
        <p className="ap-after aa-rv">
          Contando as de outras cidades, já são mais de 30 empresas atendidas.
        </p>
      </div>
    </section>

    <ServiceLinks title="Onde a sua empresa pode aparecer" />
    <Faq title="Dúvidas de quem é daqui e quer anunciar" items={QUESTIONS} />
    <FinalCta
      page={PAGE}
      title="Quer saber se anúncio vale a pena para a sua empresa?"
      lead="Conte no WhatsApp o que você vende. A gente olha como a sua empresa aparece hoje e fala o que faria, sem cobrar nada por isso."
      message={MESSAGE}
    />
  </PageLayout>
);

export default Umuarama;
