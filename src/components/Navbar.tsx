import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Shield, Home, Info, Award, Mail, FileText, UserPlus, Search, Lock } from "lucide-react";
import { ORG_NAME } from "../constants";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: Info },
  { id: "benefits", label: "Benefits", icon: Award },
  { id: "contact", label: "Contact", icon: Mail },
  { id: "terms", label: "Rules", icon: FileText },
  { id: "status", label: "Track", icon: Search },
  { id: "register", label: "Join", icon: UserPlus },
];

export default function Navbar({ currentPage, onNavigate, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-xl transition-colors ${theme === "dark" ? "bg-slate-900/90 border-slate-700" : "bg-white/90 border-slate-200"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => onNavigate("home")} className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <span className={`font-bold text-lg tracking-tight ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              {ORG_NAME}
            </span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  currentPage === item.id
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                    : theme === "dark" ? "text-slate-300 hover:text-white hover:bg-slate-800" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => onNavigate("admin")}
              className={`ml-2 px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1.5 transition-all ${
                currentPage === "admin"
                  ? "bg-emerald-600 text-white"
                  : theme === "dark" ? "text-slate-300 hover:bg-slate-800 border border-slate-600" : "text-slate-700 hover:bg-slate-100 border border-slate-300"
              }`}
            >
              <Shield className="w-4 h-4" /> Admin
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={onToggleTheme} className={`p-2 rounded-lg transition-colors ${theme === "dark" ? "text-yellow-300 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"}`}>
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className={`md:hidden p-2 rounded-lg ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-t overflow-hidden ${theme === "dark" ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"}`}
          >
            <div className="px-4 py-3 space-y-1">
              {NAV_ITEMS.map(item => (
                <button
                  key={item.id}
                  onClick={() => { onNavigate(item.id); setMobileOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === item.id
                      ? "bg-emerald-50 text-emerald-700"
                      : theme === "dark" ? "text-slate-300 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => { onNavigate("admin"); setMobileOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${theme === "dark" ? "text-slate-300 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-50"}`}
              >
                <Lock className="w-4 h-4" /> Admin Portal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
