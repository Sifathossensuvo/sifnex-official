import Lenis from "lenis";
import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { DownloadProvider } from "./components/DownloadProvider";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { I18nProvider } from "./i18n";
import { prefersReducedMotion, scrollToId, setLenis } from "./lib/scroll";
import Home from "./pages/Home";

const DownloadPage = lazy(() => import("./pages/DownloadPage"));
const DocsPage = lazy(() => import("./pages/DocsPage"));
const ChangelogPage = lazy(() => import("./pages/ChangelogPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

/** Smooth, momentum scrolling (off for reduced-motion users). */
function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 });
    setLenis(lenis);
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); setLenis(null); };
  }, []);
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) { const t = setTimeout(() => scrollToId(hash.slice(1)), 60); return () => clearTimeout(t); }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  useSmoothScroll();
  return (
    <I18nProvider>
      <BrowserRouter>
        <DownloadProvider>
          <ScrollManager />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            <Suspense fallback={<div className="min-h-screen" />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/download" element={<DownloadPage />} />
                <Route path="/docs" element={<DocsPage />} />
                <Route path="/changelog" element={<ChangelogPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </DownloadProvider>
      </BrowserRouter>
    </I18nProvider>
  );
}
