import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { QuoteModal } from "./components/QuoteModal";
import { LoadingScreen } from "./components/LoadingScreen";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ServicesPage } from "./pages/ServicesPage";
import { ServiceDetailPage } from "./pages/ServiceDetailPage";
import { ProductsPage } from "./pages/ProductsPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { TeamPage } from "./pages/TeamPage";
import { BlogPage } from "./pages/BlogPage";
import { ContactPage } from "./pages/ContactPage";
import { ExportsPage } from "./pages/ExportsPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

export function App() {
  const [quoteState, setQuoteState] = useState<{
    open: boolean;
    service?: string;
    product?: string;
  }>({ open: false });

  function openQuote(defaultService?: string, defaultProduct?: string) {
    setQuoteState({ open: true, service: defaultService, product: defaultProduct });
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <LoadingScreen />

      <div className="flex min-h-screen flex-col bg-white text-[#182919]">
        <Navbar onOpenQuote={(svc) => openQuote(svc)} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenQuote={openQuote} />} />
            <Route path="/about" element={<AboutPage onOpenQuote={() => openQuote()} />} />
            <Route path="/services" element={<ServicesPage onOpenQuote={(svc) => openQuote(svc)} />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/products" element={<ProductsPage onOpenQuote={openQuote} />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/projects" element={<ProjectsPage onOpenQuote={(svc) => openQuote(svc)} />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/exports" element={<ExportsPage onOpenQuote={openQuote} />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage onOpenQuote={openQuote} />} />
          </Routes>
        </main>
        <Footer />
      </div>

      <QuoteModal
        open={quoteState.open}
        defaultService={quoteState.service}
        defaultProduct={quoteState.product}
        onClose={() => setQuoteState({ open: false })}
      />
    </BrowserRouter>
  );
}

export default App;
