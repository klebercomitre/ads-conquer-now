import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { Loading } from "@/components/site/Loading";
import { CASES } from "@/content/cases";
import { ContentProvider } from "@/contexts/ContentContext";
import { PAGES } from "@/seo/pages";
import ClientCase from "./pages/ClientCase.tsx";
import Clients from "./pages/Clients.tsx";
import GoogleAds from "./pages/GoogleAds.tsx";
import Index from "./pages/Index.tsx";
import MetaAds from "./pages/MetaAds.tsx";
import NotFound from "./pages/NotFound.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
import TermsOfUse from "./pages/TermsOfUse.tsx";
import TikTokAds from "./pages/TikTokAds.tsx";
import Umuarama from "./pages/Umuarama.tsx";

// Login e painel só são baixados por quem abre esses endereços. O visitante não carrega esse peso.
const PrivateArea = lazy(() => import("./pages/PrivateArea.tsx"));

/** O roteador fica em main.tsx (navegador) e em entry-server.tsx (HTML pronto do build). */
const App = () => (
  <ContentProvider>
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path={PAGES.home.path} element={<Index />} />
        <Route path={PAGES.umuarama.path} element={<Umuarama />} />
        <Route path={PAGES.googleAds.path} element={<GoogleAds />} />
        <Route path={PAGES.metaAds.path} element={<MetaAds />} />
        <Route path={PAGES.tiktokAds.path} element={<TikTokAds />} />
        <Route path={PAGES.clients.path} element={<Clients />} />
        {CASES.map((item) => (
          <Route key={item.client.name} path={item.client.page.path} element={<ClientCase item={item} />} />
        ))}
        <Route path={PAGES.privacy.path} element={<PrivacyPolicy />} />
        <Route path={PAGES.terms.path} element={<TermsOfUse />} />
        <Route path="/login" element={<PrivateArea page="login" />} />
        <Route path="/admin" element={<PrivateArea page="admin" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </ContentProvider>
);

export default App;
