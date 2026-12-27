import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Navigate } from "react-router-dom";
import { Loading } from "@/components/site/Loading";
import { SeoHidden } from "@/components/site/Seo";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useContent } from "@/contexts/ContentContext";
import { useAuth } from "@/hooks/useAuth";
import AdminPanel from "./AdminPanel.tsx";
import Login from "./Login.tsx";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { session, loading } = useAuth();
  const { status } = useContent();

  if (loading) return <Loading />;
  if (!session) return <Navigate to="/login" replace />;

  // O painel salva o conteúdo inteiro de uma vez. Ele só abre depois de ler o que está no banco,
  // senão uma edição gravaria o texto padrão por cima do que o dono já tinha salvo.
  if (status === "loading") return <Loading />;
  if (status === "error") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background p-6 text-center">
        <p className="text-lg font-semibold">Não deu para carregar o conteúdo do site.</p>
        <p className="text-muted-foreground">Confira a internet e tente de novo. Nada foi alterado.</p>
        <button
          onClick={() => window.location.reload()}
          className="py-3 px-6 rounded-lg bg-primary text-primary-foreground font-semibold"
        >
          Tentar de novo
        </button>
      </div>
    );
  }
  return <>{children}</>;
};

/** Login e painel, com tudo que só eles usam. */
const PrivateArea = ({ page }: { page: "login" | "admin" }) => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <SeoHidden title="Painel | Acelera Ads" />
      <Toaster />
      <Sonner />
      {page === "login" ? <Login /> : <ProtectedRoute><AdminPanel /></ProtectedRoute>}
    </TooltipProvider>
  </QueryClientProvider>
);

export default PrivateArea;
