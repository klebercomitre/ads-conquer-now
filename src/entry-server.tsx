// Usado só no build (scripts/prerender.ts) para gerar o HTML pronto de cada página.
import { renderToString } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.tsx";

export const render = (path: string) => {
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );
  const { title, meta, link, script } = context.helmet!;
  return { html, head: [title, meta, link, script].map(String).join("") };
};
