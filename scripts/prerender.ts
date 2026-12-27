// Depois do "vite build", grava um arquivo HTML pronto para cada página pública.
// Por quê: o Google até espera o JavaScript, mas quase todas as IAs (ChatGPT, Claude, Perplexity)
// leem só o HTML que chega. Sem isto, elas veem uma página vazia.
//
// Também gera login.html, admin.html, 404.html e sitemap.xml.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react-swc";
import { build, type Plugin, type ResolvedConfig } from "vite";
import { PAGES, PRIVATE_PATHS, pageUrl, type PublicPage } from "../src/seo/pages";

interface Rendered {
  head: string;
  html: string;
}

const EMPTY_ROOT = '<div id="root"></div>';
const PAGE_TAGS = /[ \t]*<(title|meta|link|script)\b[^>]*\bdata-rh="true"[^>]*>(?:[^<]*<\/\1>)?\r?\n?/g;

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Troca as etiquetas da página inicial (data-rh) pelas da página e coloca o conteúdo no lugar. */
const fillTemplate = (template: string, { head, html }: Rendered) => {
  if (!template.includes(EMPTY_ROOT)) throw new Error(`index.html sem ${EMPTY_ROOT}`);
  return template
    .replace(PAGE_TAGS, "")
    .replace("</head>", () => `${head}\n  </head>`)
    .replace(EMPTY_ROOT, () => `<div id="root">${html}</div>`);
};

const hiddenPage = (title: string): Rendered => ({
  head: `<title data-rh="true">${escapeHtml(title)}</title><meta data-rh="true" name="robots" content="noindex, nofollow"/>`,
  html: "",
});

/** Só título e descrição: usado se a página não puder ser gerada. O navegador monta o resto. */
const basicPage = (page: PublicPage): Rendered => ({
  head:
    `<title data-rh="true">${escapeHtml(page.title)}</title>` +
    `<meta data-rh="true" name="description" content="${escapeHtml(page.description)}"/>` +
    `<link data-rh="true" rel="canonical" href="${pageUrl(page)}"/>`,
  html: "",
});

const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.values(PAGES)
  .map((page) => `  <url>\n    <loc>${pageUrl(page)}</loc>\n    <lastmod>${page.updatedAt}</lastmod>\n  </url>`)
  .join("\n")}
</urlset>
`;

/** Compila o site para rodar fora do navegador e devolve a função que gera cada página. */
const loadRenderer = async (config: ResolvedConfig): Promise<(url: string) => Rendered> => {
  const outDir = path.join(config.root, "node_modules/.prerender");
  await build({
    configFile: false,
    root: config.root,
    mode: config.mode,
    logLevel: "error",
    plugins: [react()],
    resolve: { alias: { "@": path.join(config.root, "src") } },
    ssr: { noExternal: [/^react-router/, /^@remix-run\//, "react-helmet-async"] },
    build: {
      ssr: "src/entry-server.tsx",
      outDir,
      emptyOutDir: true,
      copyPublicDir: false,
      assetsInlineLimit: config.build.assetsInlineLimit,
    },
  });
  const entry = pathToFileURL(path.join(outDir, "entry-server.js"));
  return (await import(`${entry.href}?v=${Date.now()}`)).render;
};

export const prerender = (): Plugin => {
  let config: ResolvedConfig;
  return {
    name: "acelera-prerender",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    async closeBundle() {
      const outDir = path.resolve(config.root, config.build.outDir);
      const template = await readFile(path.join(outDir, "index.html"), "utf8");
      const save = async (name: string, page: Rendered) => {
        const file = path.join(outDir, `${name}.html`);
        await mkdir(path.dirname(file), { recursive: true });
        await writeFile(file, fillTemplate(template, page));
      };

      await writeFile(path.join(outDir, "sitemap.xml"), sitemap());
      for (const url of PRIVATE_PATHS) await save(url.slice(1), hiddenPage("Painel | Acelera Ads"));

      let render: (url: string) => Rendered;
      try {
        render = await loadRenderer(config);
      } catch (error) {
        config.logger.error(`\nPÁGINAS SEM HTML PRONTO: o build para fora do navegador falhou.\n${error}\n`);
      }

      const renderOr = (url: string, fallback: Rendered) => {
        try {
          return render(url);
        } catch (error) {
          config.logger.error(`\n${url} FICOU SEM HTML PRONTO (Google e IAs veem menos texto).\n${error}\n`);
          return fallback;
        }
      };

      for (const page of Object.values(PAGES)) {
        await save(page.path === "/" ? "index" : page.path.slice(1), renderOr(page.path, basicPage(page)));
      }
      await save("404", renderOr("/404", hiddenPage("Página não encontrada | Acelera Ads")));
      config.logger.info(`HTML pronto: ${Object.values(PAGES).map((page) => page.path).join(" ")} e 404`);
    },
  };
};
