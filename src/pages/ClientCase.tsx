import { PageLayout } from "@/components/site/PageLayout";
import { Bars, ClientLogo, MonthChart, ResultList, RollingNumber } from "@/components/site/Results";
import { Crumb, Duties, Facts, FinalCta, ctaName } from "@/components/site/sections";
import { WhatsAppButton } from "@/components/site/WhatsApp";
import type { Case } from "@/content/cases";
import { CLIENTS, totalOf } from "@/content/clients";
import { PAGES } from "@/seo/pages";
import { clientResult } from "@/seo/structured-data";

/** Página com o resultado de um cliente. O texto está em src/content/cases.ts. */
const ClientCase = ({ item }: { item: Case }) => {
  const { client, profile } = item;
  const { page } = client;
  const message = `Olá! Vi no site o resultado do cliente ${client.name} e quero saber sobre anúncios para a minha empresa.`;

  const position = CLIENTS.indexOf(client);
  const others = [1, 2, 3].map((step) => CLIENTS[(position + step) % CLIENTS.length]);

  return (
    <PageLayout page={page} message={message} schema={[clientResult(page, client)]}>
      <section className="aa-hero ap-hero ap-case" aria-labelledby="h-page">
        <div className="aa-wrap ap-hero-grid">
          <div>
            <Crumb page={page} />
            <p className="ap-case-who">
              <ClientLogo client={client} size={56} />
              <span>
                {client.segment}
                <br />
                {client.city}
              </span>
            </p>
            <h1 id="h-page">
              <span className="ap-case-name">{client.name}</span>{" "}
              <RollingNumber value={totalOf(client)} />{" "}
              <span className="ap-case-result">{client.result}</span>
            </h1>
            <p className="aa-lead">{item.lead}</p>
            <div className="aa-hero-ctas">
              <WhatsAppButton cta={ctaName(page, "topo")} message={message}>Quero anunciar também</WhatsAppButton>
              <a className="aa-link" href={PAGES.clients.path}>Ver todos os clientes</a>
            </div>
          </div>
          <MonthChart client={client} title={item.chartTitle} period={item.period} />
        </div>
      </section>

      <Facts items={item.facts} />

      <Duties title={item.workTitle} items={item.work}>
        <p className="ap-after aa-rv">
          <a className="aa-link" href={item.service.page.path}>{item.service.label}</a>
        </p>
      </Duties>

      <section className="ap-sec ap-band" aria-labelledby="h-count">
        <div className="aa-wrap ap-count">
          <h2 className="aa-display aa-rv" id="h-count">{profile ? profile.title : "Como esse número foi contado"}</h2>
          <div>
            {profile && <Bars items={profile.sizes} />}
            <p className="aa-rv">{item.counting}</p>
          </div>
        </div>
      </section>

      <section className="ap-sec" aria-labelledby="h-others">
        <div className="aa-wrap">
          <h2 className="aa-display aa-rv" id="h-others">Veja outros resultados</h2>
          <ResultList clients={others} />
          <p className="ap-after aa-rv">
            <a className="aa-link" href={PAGES.clients.path}>Ver todos os clientes</a>
          </p>
        </div>
      </section>

      <FinalCta page={page} title={item.final.title} lead={item.final.lead} message={message} />
    </PageLayout>
  );
};

export default ClientCase;
