import { useLayoutEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import V2XCaseStudy from "@/pages/V2XCaseStudy";
import ContactDetails from "@/pages/ContactDetails";
import { profile, v2xProject } from "@/data/portfolio";
import "./portfolio.css";

function PortfolioRoutes() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    const pageTitle = pathname === v2xProject.caseStudy ? v2xProject.title : "Portfolio";
    document.title = `${profile.name} | ${pageTitle}`;

    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path={v2xProject.caseStudy} element={<V2XCaseStudy />} />
      <Route path="/contactdetails" element={<ContactDetails />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PortfolioRoutes />
    </BrowserRouter>
  );
}
