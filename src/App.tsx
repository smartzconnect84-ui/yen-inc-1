import { useState, useEffect } from "react";
import { Toaster } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import { HomePage, AboutPage, BenefitsPage, ContactPage, TermsPage, StatusCheckerPage } from "./components/PublicPages";
import RegistrationForm from "./components/RegistrationForm";
import AdminPortal from "./components/AdminPortal";
import { getTheme, setTheme as saveTheme } from "./utils/storage";
import { ORG_NAME, ORG_TAGLINE } from "./constants";

export default function App() {
  const [page, setPage] = useState("home");
  const [theme, setThemeState] = useState<"light" | "dark">(getTheme());

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    saveTheme(theme);
  }, [theme]);

  const toggleTheme = () => setThemeState(t => t === "dark" ? "light" : "dark");

  const renderPage = () => {
    const props = { theme, onNavigate: setPage };
    switch (page) {
      case "home": return <HomePage key="home" {...props} />;
      case "about": return <AboutPage key="about" {...props} />;
      case "benefits": return <BenefitsPage key="benefits" {...props} />;
      case "contact": return <ContactPage key="contact" {...props} />;
      case "terms": return <TermsPage key="terms" {...props} />;
      case "status": return <StatusCheckerPage key="status" {...props} />;
      case "register": return <RegistrationForm key="register" {...props} />;
      case "admin": return <AdminPortal key="admin" {...props} />;
      default: return <HomePage key="home" {...props} />;
    }
  };

  return (
    <div className={`min-h-[100dvh] transition-colors ${theme === "dark" ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"}`}>
      <Navbar currentPage={page} onNavigate={setPage} theme={theme} onToggleTheme={toggleTheme} />
      <AnimatePresence mode="wait">
        <motion.div key={page} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
          {renderPage()}
        </motion.div>
      </AnimatePresence>
      <footer className={`py-8 border-t text-center text-xs ${theme === "dark" ? "bg-slate-900 border-slate-800 text-slate-500" : "bg-white border-slate-200 text-slate-400"}`}>
        &copy; {new Date().getFullYear()} {ORG_NAME} All rights reserved. | {ORG_TAGLINE}
      </footer>
      <Toaster richColors position="top-right" closeButton theme={theme} />
    </div>
  );
}