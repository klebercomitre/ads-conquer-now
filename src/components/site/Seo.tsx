import { Helmet } from "react-helmet-async";
import { SITE_URL, pageUrl, type PublicPage } from "@/seo/pages";

interface SeoProps {
  page: PublicPage;
  /** Dados estruturados (schema.org) da página. */
  jsonLd?: Record<string, unknown>;
}

const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const Seo = ({ page, jsonLd }: SeoProps) => (
  <Helmet>
    <title>{page.title}</title>
    <meta name="description" content={page.description} />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href={pageUrl(page)} />

    <meta property="og:type" content="website" />
    <meta property="og:title" content={page.title} />
    <meta property="og:description" content={page.description} />
    <meta property="og:url" content={pageUrl(page)} />
    <meta property="og:image" content={OG_IMAGE} />

    <meta name="twitter:title" content={page.title} />
    <meta name="twitter:description" content={page.description} />
    <meta name="twitter:image" content={OG_IMAGE} />

    {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>}
  </Helmet>
);

/** Para página que não pode aparecer em busca (erro 404, login, painel). */
export const SeoHidden = ({ title }: { title: string }) => (
  <Helmet>
    <title>{title}</title>
    <meta name="robots" content="noindex, nofollow" />
  </Helmet>
);
