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
      {/* Softly blurred warm beige & botanical ambient backdrop */}
      <div className="relative min-h-screen ambient-canvas px-2.5 py-3 sm:px-5 sm:py-5 lg:px-8 lg:py-7">
        {/* Soft ambient organic blurred background blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden z-0"
        >
          <div className="absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-[#D9C3A0]/40 blur-[110px]" />
          <div className="absolute top-1/3 -right-28 h-[500px] w-[500px] rounded-full bg-[#9BB094]/30 blur-[120px]" />
          <div className="absolute -bottom-32 left-1/4 h-[420px] w-[420px] rounded-full bg-[#DFCEBA]/55 blur-[110px]" />
        </div>

        {/* Large Centered Rounded Frosted-Glass Outer Container */}
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-[1360px] flex-col overflow-x-clip rounded-[32px] sm:rounded-[44px] glass-outer-shell">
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
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage onOpenQuote={openQuote} />} />
            </Routes>
          </main>
          <Footer />
        </div>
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
