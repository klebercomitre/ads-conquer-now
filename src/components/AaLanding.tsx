import { useContent } from "@/contexts/ContentContext";
import { PageLayout } from "@/components/site/PageLayout";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import { PAGES } from "@/seo/pages";
import { faqPage } from "@/seo/structured-data";
import founders from "@/assets/founders.webp";
import founderHero from "@/assets/founder-hero.webp";
import solutionCell from "@/assets/clients/solution-cell.webp";
import arenaCastelo from "@/assets/clients/arena-castelo.webp";
import smartAssistencia from "@/assets/clients/smart-assistencia.webp";
import ishopToledo from "@/assets/clients/ishop-toledo.webp";
import nerdLogo from "@/assets/clients/nerd-logo.webp";
import favoritta from "@/assets/clients/favoritta.webp";
import fretesja from "@/assets/clients/fretesja.webp";
import fivegParts from "@/assets/clients/5g-parts.webp";
import seuJorge from "@/assets/clients/seu-jorge-boteco.webp";
import smartMsSolar from "@/assets/clients/smart-ms-solar.webp";
import ellerSemijoias from "@/assets/clients/eller-semijoias.webp";
import connectIphone from "@/assets/clients/connect-iphone.webp";
import otioEnsina from "@/assets/clients/otio-ensina.webp";

const CLIENT_LOGOS = [
  { name: "Solution Cell", img: solutionCell },
  { name: "Arena Castelo", img: arenaCastelo },
  { name: "Smart Assistência", img: smartAssistencia },
  { name: "iShop Toledo", img: ishopToledo },
  { name: "H.Tech", img: nerdLogo },
  { name: "5G Parts", img: fivegParts },
  { name: "Favoritta Store", img: favoritta },
  { name: "Seu Jorge Boteco", img: seuJorge },
  { name: "FretesJá", img: fretesja },
  { name: "Smart MS Solar", img: smartMsSolar },
  { name: "Eller Semijóias", img: ellerSemijoias },
  { name: "Connect iPhone", img: connectIphone },
  { name: "OtioEnsina", img: otioEnsina },
];

const wa = (cta: string) => <WhatsAppButton cta={cta}>Quero Vender Mais</WhatsAppButton>;

export const AaLanding = () => {
  const { content } = useContent();

  return (
    <PageLayout page={PAGES.home} schema={[faqPage(PAGES.home, content.faqItems)]}>
        {/* HERO */}
        <section className="aa-hero" aria-label="Apresentação">
          <div className="aa-wrap aa-hero-grid">
            <div>
              <span className="aa-badge aa-rv">
                <span className="aa-dot" aria-hidden="true" />
                Agenda de análises gratuitas aberta · Umuarama e região
              </span>
              <h1 className="aa-rv" style={{ ["--i" as any]: 1 }}>
                Sua empresa vendendo mais <span className="accent">todos os dias</span>
              </h1>
              <p className="aa-lead aa-rv" style={{ ["--i" as any]: 2 }}>
                Gestão de Google Ads e Meta Ads que transforma seu investimento em clientes reais.
                Você aparece para quem já quer comprar na sua região.
              </p>
              <div className="aa-hero-ctas aa-rv" style={{ ["--i" as any]: 3 }}>
                {wa("hero")}
                <a className="aa-link" href="#sistema">
                  Como funciona
                </a>
              </div>
              <p className="aa-note aa-rv" style={{ ["--i" as any]: 4 }}>
                Gratuita e sem compromisso · Resposta no mesmo dia útil
              </p>
              <div className="aa-trust aa-rv" style={{ ["--i" as any]: 5 }} aria-label="Indicadores de confiança">
                <span><b>✓</b> Google Ads</span>
                <span><b>✓</b> Meta Ads</span>
                <span><b>✓</b> <span className="n">+30 empresas atendidas</span></span>
              </div>
            </div>
            <div className="aa-stage aa-rv" style={{ ["--i" as any]: 2 }}>
              <figure className="aa-stage-card">
                <img
                  src={founderHero}
                  alt="Kleber Comitre e Romário Carvalho, fundadores da Acelera Ads"
                  width={960}
                  height={1280}
                  {...({ fetchpriority: "high" } as any)}
                />
                <figcaption>
                  <b>Kleber Comitre e Romário Carvalho</b>, fundadores. Você fala direto com quem opera a sua conta.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* LOGOS */}
        <div className="aa-mq" aria-label="Empresas atendidas">
          <p>Empresas que decidiram acelerar seus resultados</p>
          <div className="aa-mq-view">
            <div className="aa-mq-track">
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((c, i) => (
                <figure className="aa-tile" key={i} aria-hidden={i >= CLIENT_LOGOS.length ? "true" : undefined}>
                  <span className="tbox">
                    <img src={c.img} alt={i >= CLIENT_LOGOS.length ? "" : c.name} loading="lazy" width={72} height={72} />
                  </span>
                  <figcaption>{c.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* DORES */}
        <section className="aa-sec" aria-labelledby="h-dores">
          <div className="aa-wrap">
            <div className="aa-center aa-rv" style={{ marginBottom: 56 }}>
              <span className="aa-kicker"><i /> Diagnóstico</span>
              <h2 className="aa-display" id="h-dores">
                Se você é dono de empresa, provavelmente já sentiu isso
              </h2>
            </div>
            <div className="aa-pains">
              {[
                ["O movimento caiu e você não sabe o motivo.", "As vendas oscilam, o telefone toca menos e falta clareza do que mudou."],
                ["Sua empresa depende apenas de indicação.", "Quando a indicação não vem, o mês trava."],
                ["Você investe em anúncios e não vê retorno.", "Já pagou sem entender o que funcionou e sente que gastou à toa."],
                ["Seus concorrentes aparecem mais que você.", "Quando o cliente pesquisa, é a marca deles que aparece primeiro."],
                ["Você quer crescer, mas falta previsibilidade.", "Meses bons e ruins impedem qualquer plano sério de expansão."],
              ].map(([t, d], i) => (
                <div key={i} className="aa-pain aa-rv" style={{ ["--i" as any]: i }}>
                  <span className="x" aria-hidden="true">✕</span>
                  <p><b>{t}</b> {d}</p>
                </div>
              ))}
            </div>
            <div className="aa-pains-close aa-rv">
              <p>Não é falta de esforço, é falta da estratégia certa. E é isso que a análise gratuita diagnostica.</p>
              {wa("dores")}
            </div>
          </div>
        </section>

        {/* SISTEMA */}
        <section className="aa-sec" id="sistema" aria-labelledby="h-sistema" style={{ paddingTop: 0 }}>
          <div className="aa-wrap">
            <div className="aa-center aa-rv" style={{ marginBottom: 60 }}>
              <span className="aa-kicker"><i /> Como fazemos</span>
              <h2 className="aa-display" id="h-sistema">
                Um sistema completo, da pesquisa ao seu WhatsApp
              </h2>
              <p className="aa-lead">
                Não vendemos plataformas. Montamos as três frentes que, juntas, geram oportunidades reais de venda todos os dias.
              </p>
            </div>
            <div className="aa-pillars">
              <div className="aa-pillar aa-rv">
                <div className="pic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </div>
                <span className="pn">Google Ads · intenção</span>
                <h3>Capturamos quem já procura</h3>
                <p>Sua empresa aparece no exato momento em que alguém pesquisa pelo seu produto ou serviço, pronto para comprar.</p>
                <a className="aa-link" href={PAGES.googleAds.path}>Ver o Google Ads</a>
              </div>
              <div className="aa-pillar aa-rv" style={{ ["--i" as any]: 1 }}>
                <div className="pic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path d="M3 11l18-7-7 18-2.5-7.5L3 11z" />
                  </svg>
                </div>
                <span className="pn">Meta Ads · demanda</span>
                <h3>Despertamos quem não conhece</h3>
                <p>Instagram e Facebook colocam sua marca na frente do público certo e transformam atenção em conversas no WhatsApp.</p>
                <a className="aa-link" href={PAGES.metaAds.path}>Ver o Meta Ads</a>
              </div>
              <div className="aa-pillar aa-rv" style={{ ["--i" as any]: 2 }}>
                <div className="pic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path d="M22 11.1V12a10 10 0 1 1-5.9-9.1" />
                    <path d="m9 11 3 3L22 4" />
                  </svg>
                </div>
                <span className="pn">Conversão · medição</span>
                <h3>Convertemos interesse em contato</h3>
                <p>Landing pages, rastreamento e otimização diária: cada real investido tem propósito e prestação de contas.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESSO */}
        <section className="aa-sec" aria-labelledby="h-processo" style={{ paddingTop: 0 }}>
          <div className="aa-wrap">
            <div className="aa-center aa-rv" style={{ marginBottom: 60 }}>
              <span className="aa-kicker"><i /> Sem enrolação</span>
              <h2 className="aa-display" id="h-processo">
                Do primeiro contato às campanhas no ar
              </h2>
            </div>
            <div className="aa-timeline">
              {[
                ["Análise gratuita", "sem compromisso", "Entendemos seu negócio, seus objetivos e o momento atual. Se você já anuncia, auditamos sua conta."],
                ["Estratégia sob medida", "você aprova antes", "Plano claro: plataforma, público, verba e meta. Nada vai ao ar sem a sua aprovação."],
                ["Campanhas no ar", "com rastreamento", "Criamos, configuramos e publicamos com precisão. Cada contato gerado tem origem conhecida."],
                ["Otimização e crescimento", "relatório claro", "Acompanhamos os números todos os dias e você recebe relatórios que qualquer dono de empresa entende."],
              ].map(([t, s, d], i) => (
                <div key={i} className="aa-tstep aa-rv" style={{ ["--i" as any]: i }}>
                  <h3>{t} <small>{s}</small></h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OFERTA */}
        <section className="aa-sec" id="oferta" aria-labelledby="h-oferta" style={{ paddingTop: 0 }}>
          <div className="aa-wrap">
            <div className="aa-offer-panel aa-rv">
              <div className="aa-offer-inner">
                <span className="aa-kicker" style={{ justifyContent: "center" }}><i /> Comece por aqui</span>
                <h2 className="aa-display" id="h-oferta">Análise gratuita da sua empresa</h2>
                <p className="aa-lead">
                  Antes de falar em contrato, mostramos exatamente onde estão as suas oportunidades. Você recebe:
                </p>
                <ul className="aa-offer-list">
                  <li><span className="ok">✓</span><span><b>Diagnóstico do seu cenário atual:</b> presença no Google, redes e concorrência na sua região</span></li>
                  <li><span className="ok">✓</span><span><b>Auditoria da sua conta de anúncios</b> (se você já anuncia): onde o dinheiro está vazando</span></li>
                  <li><span className="ok">✓</span><span><b>Plano de ação recomendado:</b> plataforma, verba sugerida e o que esperar</span></li>
                </ul>
                <div className="aa-price-row">
                  <span className="p">R$ 0</span>
                  <span className="pd">Sem compromisso. Mesmo que você decida não fechar com a gente</span>
                </div>
                {wa("oferta")}
                <p className="aa-note">Resposta no mesmo dia útil, direto no seu WhatsApp</p>
              </div>
            </div>
          </div>
        </section>

        {/* CASES */}
        <section className="aa-sec" aria-labelledby="h-cases" style={{ paddingTop: 0 }}>
          <div className="aa-wrap">
            <div className="aa-center aa-rv" style={{ marginBottom: 56 }}>
              <span className="aa-kicker"><i /> Quem confia</span>
              <h2 className="aa-display" id="h-cases">
                Negócios reais da região, estratégias sob medida
              </h2>
            </div>
            <div className="aa-cases">
              {[
                {
                  img: smartMsSolar, name: "Smart MS Energia Solar", seg: "Energia solar",
                  d1: "Gerar oportunidades qualificadas de projetos solares todos os dias.",
                  d2: "Meta Ads com objetivo de conversa no WhatsApp + criativos segmentados por perfil de consumo de energia.",
                },
                {
                  img: smartAssistencia, name: "Smart Assistência", seg: "Serviços técnicos",
                  d1: "Gerar orçamentos qualificados todos os dias.",
                  d2: "Google Ads em palavras de alta intenção mais Meta Ads local. Quem precisa hoje encontra a Smart hoje.",
                },
                {
                  img: ishopToledo, name: "iShop Toledo", seg: "Varejo de eletrônicos",
                  d1: "Aumentar tráfego qualificado e vendas na loja.",
                  d2: "Campanhas de venda focadas em produtos de alto giro, com remarketing para quem demonstrou interesse.",
                },
              ].map((c, i) => (
                <div key={i} className="aa-case aa-rv" style={{ ["--i" as any]: i }}>
                  <div className="c-top">
                    <img src={c.img} alt={c.name} loading="lazy" width={50} height={50} />
                    <div>
                      <h3>{c.name}</h3>
                      <span className="seg">{c.seg}</span>
                    </div>
                  </div>
                  <dl>
                    <div><dt>Desafio</dt><dd>{c.d1}</dd></div>
                    <div><dt>Estratégia</dt><dd>{c.d2}</dd></div>
                  </dl>
                </div>
              ))}
            </div>
            <p className="aa-clients-line aa-rv">
              E também: <b>Solution Cell · Arena Castelo · H.Tech · 5G Parts · Favoritta Store · Seu Jorge Boteco · FretesJá · Eller Semijóias · Connect iPhone · OtioEnsina</b>. Mais de 30 empresas atendidas em Umuarama e região.
            </p>
            <p className="aa-clients-more">
              <a className="aa-link" href={`${PAGES.umuarama.path}#clientes`}>Ver as empresas de Umuarama</a>
            </p>
          </div>
        </section>

        {/* FUNDADORES */}
        <section className="aa-sec" aria-labelledby="h-sobre" style={{ paddingTop: 0 }}>
          <div className="aa-wrap aa-founders">
            <figure className="aa-rv">
              <img src={founders} alt="Kleber Comitre e Romário Carvalho, fundadores da Acelera Ads, em Umuarama PR" loading="lazy" width={1080} height={1350} />
            </figure>
            <div className="aa-rv" style={{ ["--i" as any]: 1 }}>
              <span className="aa-kicker"><i /> Nossa missão</span>
              <h2 className="aa-display" id="h-sobre">
                Ajudar empresas a venderem mais, todos os meses.
              </h2>
              <p className="aa-lead">
                Fundada por <strong style={{ color: "var(--fg-0)" }}>Kleber Comitre e Romário Carvalho</strong>, a Acelera Ads nasceu para resolver um problema real: empresas que investem em anúncios sem clareza nem resultado.
              </p>
              <p className="aa-lead">
                Nosso trabalho é simples de dizer e exigente de fazer: transformar cada real investido em novos clientes para o seu negócio. Aqui você não cai numa fila de agência, fala direto com quem opera as suas campanhas.
              </p>
              <p className="who">
                <b>Kleber Comitre</b> · <b>Romário Carvalho</b> · Umuarama, PR ·{" "}
                <span style={{ fontVariantNumeric: "tabular-nums" }}>CNPJ 64.181.146/0001-63</span>
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="aa-sec" aria-labelledby="h-faq" style={{ paddingTop: 0 }}>
          <div className="aa-wrap">
            <div className="aa-center aa-rv" style={{ marginBottom: 48 }}>
              <span className="aa-kicker"><i /> Antes de chamar</span>
              <h2 className="aa-display" id="h-faq">Perguntas frequentes</h2>
            </div>
            <div className="aa-faq aa-rv">
              {content.faqItems.map((f) => (
                <details key={f.id}>
                  <summary>
                    {f.question}
                    <span className="pl" aria-hidden="true">+</span>
                  </summary>
                  <div className="aa-ans-wrap"><div className="aa-ans"><p>{f.answer}</p></div></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="aa-sec aa-final" aria-labelledby="h-final">
          <div className="aa-wrap aa-rv">
            <h2 className="aa-display" id="h-final">
              Eles vão encontrar você<br />ou o seu concorrente?
            </h2>
            <p className="aa-lead">
              Todos os dias, clientes procuram empresas como a sua. A análise é gratuita, a resposta é rápida e a decisão continua sendo sua.
            </p>
            {wa("final")}
            <p className="aa-note">Gratuita · Sem compromisso · Resposta no mesmo dia útil</p>
          </div>
        </section>
    </PageLayout>
  );
};

export default AaLanding;