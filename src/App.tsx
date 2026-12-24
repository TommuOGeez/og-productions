import { useEffect } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/Layout";
import { EbikeLayout } from "./ebike/components/EbikeLayout";
import { EbikeAboutPage } from "./ebike/pages/About";
import { EbikeContactPage } from "./ebike/pages/Contact";
import { EbikeHomePage } from "./ebike/pages/Home";
import { EbikeNotFoundPage } from "./ebike/pages/NotFound";
import { EbikeServicesPage } from "./ebike/pages/Services";
import { AboutPage } from "./pages/About";
import { CatalogPage } from "./pages/Catalog";
import { ContactPage } from "./pages/Contact";
import { HomePage } from "./pages/Home";
import { LandingPage } from "./pages/Landing";
import { NotFoundPage } from "./pages/NotFound";
import { ShopsPage } from "./pages/Shops";

function ThemeSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    const theme = pathname.startsWith("/ebike")
      ? "ebike"
      : pathname.startsWith("/merch")
        ? "merch"
        : "chooser";
    document.body.dataset.theme = theme;
    const colors = {
      chooser: "#1b1d1c",
      merch: "#0e2244",
      ebike: "#161412",
    } as const;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", colors[theme]);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ThemeSync />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/shops" element={<ShopsPage />} />
        <Route path="/merch" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="catalog" element={<CatalogPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="/ebike" element={<EbikeLayout />}>
          <Route index element={<EbikeHomePage />} />
          <Route path="services" element={<EbikeServicesPage />} />
          <Route path="about" element={<EbikeAboutPage />} />
          <Route path="contact" element={<EbikeContactPage />} />
          <Route path="*" element={<EbikeNotFoundPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </HashRouter>
  );
}
