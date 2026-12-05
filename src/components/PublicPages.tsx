import { useState } from "react";
import { motion } from "framer-motion";
import { Users, TrendingUp, Award, CreditCard, Calendar, Globe, Mail, Phone, MapPin, Search, CheckCircle, Clock, XCircle, AlertTriangle, ExternalLink, ArrowRight, Info, FileText } from "lucide-react";
import { ORG_NAME, ORG_TAGLINE, ORG_EMAIL, ORG_PHONE, ORG_ADDRESS, ORG_SOCIAL, MISSION, VISION, CORE_OBJECTIVES, BENEFITS, MEMBERSHIP_RULES, PRIVACY_POLICY } from "../constants";
import { getMembers } from "../utils/storage";
import { Member } from "../types";

const iconMap: Record<string, React.FC<{ className?: string }>> = { Users, TrendingUp, Award, CreditCard, Calendar, Globe };

interface PageProps { theme: "light" | "dark"; onNavigate: (p: string) => void; }

const fadeUp = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5 } };

export function HomePage({ theme, onNavigate }: PageProps) {
  const members = getMembers();
  const approved = members.filter(m => m.status === "approved").length;
  return (
    <motion.div {...fadeUp} className="pt-16">
      <section className={`min-h-[70vh] flex items-center ${theme === "dark" ? "bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950" : "bg-gradient-to-br from-slate-50 via-white to-emerald-50"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Now Accepting Applications
            </span>
            <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-none mb-4 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
              {ORG_TAGLINE}
            </h1>
            <p className={`text-lg leading-relaxed mb-8 max-w-[50ch] ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
              Join {ORG_NAME} and become part of a global community driving meaningful change through connection, growth, and service.
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => onNavigate("register")} className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 active:scale-[0.98] transition-all shadow-lg shadow-emerald-200 flex items-center gap-2">
                Apply Now <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => onNavigate("benefits")} className={`px-6 py-3 rounded-xl font-semibold border transition-all active:scale-[0.98] ${theme === "dark" ? "border-slate-600 text-slate-200 hover:bg-slate-800" : "border-slate-300 text-slate-700 hover:bg-slate-50"}`}>
                Explore Benefits
              </button>
            </div>
          </div>
          <div className="hidden md:grid grid-cols-2 gap-4">
            {[{ label: "Active Members", value: approved, icon: Users }, { label: "Countries", value: 15, icon: Globe }, { label: "Programs", value: 32, icon: Award }, { label: "Years Active", value: 8, icon: Calendar }].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className={`p-5 rounded-2xl border ${theme === "dark" ? "bg-slate-800/50 border-slate-700" : "bg-white border-slate-200 shadow-sm"}`}>
                <s.icon className="w-5 h-5 text-emerald-500 mb-2" />
                <div className={`text-2xl font-bold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>{s.value}+</div>
                <div className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`py-20 ${theme === "dark" ? "bg-slate-900" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className={`text-3xl font-bold mb-4 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Our Mission</h2>
          <p className={`text-lg leading-relaxed max-w-[70ch] mb-8 ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>{MISSION}</p>
          <h3 className={`text-xl font-semibold mb-4 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Core Objectives</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_OBJECTIVES.map((obj, i) => (
              <div key={i} className={`p-4 rounded-xl border flex items-start gap-3 ${theme === "dark" ? "bg-slate-800/50 border-slate-700" : "bg-slate-50 border-slate-200"}`}>
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{i + 1}</div>
                <p className={`text-sm leading-relaxed ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>{obj}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}

export function AboutPage({ theme }: PageProps) {
  return (
    <motion.div {...fadeUp} className="pt-24 pb-20 min-h-[60vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className={`text-3xl md:text-4xl font-bold mb-6 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>About {ORG_NAME}</h1>
        <div className={`space-y-6 text-lg leading-relaxed ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
          <p>Founded in 2017, {ORG_NAME} emerged from a simple belief: that communities thrive when individuals come together with shared purpose and mutual respect. What started as a local gathering of 30 professionals has grown into a global network spanning 15+ countries.</p>
          <p>Our organization operates on the principle of "Chillvibes" - a culture of authentic connection, intellectual curiosity, and collective action. We believe that diversity of thought, background, and experience is our greatest strength.</p>
          <div className={`p-6 rounded-2xl border-l-4 border-emerald-500 ${theme === "dark" ? "bg-slate-800/50" : "bg-emerald-50"}`}>
            <h3 className={`font-semibold mb-2 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Our Vision</h3>
            <p className="text-base">{VISION}</p>
          </div>
          <p>Today, {ORG_NAME} runs over 32 active programs ranging from youth mentorship to corporate sustainability partnerships. Our members span industries, generations, and continents - united by a commitment to making their communities better.</p>
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            {[{ label: "Founded", value: "2017" }, { label: "Global Reach", value: "15+ Countries" }, { label: "Active Programs", value: "32+" }].map((s, i) => (
              <div key={i} className={`p-4 rounded-xl text-center border ${theme === "dark" ? "bg-slate-800/50 border-slate-700" : "bg-slate-50 border-slate-200"}`}>
                <div className={`text-2xl font-bold text-emerald-600`}>{s.value}</div>
                <div className={`text-sm mt-1 ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function BenefitsPage({ theme, onNavigate }: PageProps) {
  return (
    <motion.div {...fadeUp} className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h1 className={`text-3xl md:text-4xl font-bold mb-3 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Membership Benefits</h1>
        <p className={`text-lg mb-10 max-w-[60ch] ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>Every membership unlocks a world of opportunities designed to accelerate your growth and amplify your impact.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {BENEFITS.map((b, i) => {
            const IconComp = iconMap[b.icon] || Award;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className={`p-6 rounded-2xl border transition-all hover:shadow-lg hover:-translate-y-1 ${theme === "dark" ? "bg-slate-800/50 border-slate-700 hover:border-emerald-700" : "bg-white border-slate-200 hover:border-emerald-300 shadow-sm"}`}>
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                  <IconComp className="w-5 h-5" />
                </div>
                <h3 className={`font-semibold text-lg mb-2 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>{b.title}</h3>
                <p className={`text-sm leading-relaxed ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{b.desc}</p>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <button onClick={() => onNavigate("register")} className="px-8 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200">
            Start Your Application
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function ContactPage({ theme }: PageProps) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <motion.div {...fadeUp} className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className={`text-3xl font-bold mb-8 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Contact Us</h1>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            {[{ icon: Mail, label: "Email", value: ORG_EMAIL }, { icon: Phone, label: "Phone", value: ORG_PHONE }, { icon: MapPin, label: "Address", value: ORG_ADDRESS }].map((c, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0"><c.icon className="w-5 h-5" /></div>
                <div>
                  <div className={`text-sm font-medium ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{c.label}</div>
                  <div className={`text-base ${theme === "dark" ? "text-white" : "text-slate-900"}`}>{c.value}</div>
                </div>
              </div>
            ))}
            <div className="pt-4">
              <div className={`text-sm font-medium mb-3 ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>Follow Us</div>
              <div className="flex gap-3">
                {Object.entries(ORG_SOCIAL).map(([platform, url]) => (
                  <a key={platform} href={url} target="_blank" rel="noopener noreferrer" className={`w-9 h-9 rounded-lg border flex items-center justify-center text-sm font-semibold capitalize transition-colors ${theme === "dark" ? "border-slate-600 text-slate-300 hover:bg-slate-800" : "border-slate-300 text-slate-600 hover:bg-slate-50"}`}>
                    {platform[0].toUpperCase()}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className={`p-6 rounded-2xl border ${theme === "dark" ? "bg-slate-800/50 border-slate-700" : "bg-white border-slate-200 shadow-sm"}`}>
            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                <h3 className={`font-semibold text-lg ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Message Sent!</h3>
                <p className={`text-sm mt-2 ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>We will respond within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                <input required placeholder="Your Name" className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none ${theme === "dark" ? "bg-slate-700 border-slate-600 text-white placeholder-slate-400" : "bg-slate-50 border-slate-200 text-slate-900"}`} />
                <input required type="email" placeholder="Email Address" className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none ${theme === "dark" ? "bg-slate-700 border-slate-600 text-white placeholder-slate-400" : "bg-slate-50 border-slate-200 text-slate-900"}`} />
                <textarea required placeholder="Your Message" rows={4} className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none resize-none ${theme === "dark" ? "bg-slate-700 border-slate-600 text-white placeholder-slate-400" : "bg-slate-50 border-slate-200 text-slate-900"}`} />
                <button type="submit" className="w-full py-2.5 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors">Send Message</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function TermsPage({ theme }: PageProps) {
  return (
    <motion.div {...fadeUp} className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className={`text-3xl font-bold mb-8 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Terms & Membership Rules</h1>
        <div className="space-y-8">
          <section>
            <h2 className={`text-xl font-semibold mb-4 flex items-center gap-2 ${theme === "dark" ? "text-white" : "text-slate-900"}`}><FileText className="w-5 h-5 text-emerald-500" /> Code of Conduct</h2>
            <ul className="space-y-3">
              {MEMBERSHIP_RULES.map((rule, i) => (
                <li key={i} className={`flex items-start gap-3 text-sm leading-relaxed ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
                  {rule}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className={`text-xl font-semibold mb-4 flex items-center gap-2 ${theme === "dark" ? "text-white" : "text-slate-900"}`}><Info className="w-5 h-5 text-emerald-500" /> Privacy Policy</h2>
            <ul className="space-y-3">
              {PRIVACY_POLICY.map((item, i) => (
                <li key={i} className={`text-sm leading-relaxed pl-4 border-l-2 border-emerald-200 ${theme === "dark" ? "text-slate-300 border-emerald-800" : "text-slate-600"}`}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </motion.div>
  );
}

export function StatusCheckerPage({ theme }: PageProps) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Member | null | "not_found">(null);
  const [searching, setSearching] = useState(false);

  const handleSearch = () => {
    if (!query.trim()) return;
    setSearching(true);
    setTimeout(() => {
      const members = getMembers();
      const found = members.find(m => m.referenceId.toLowerCase() === query.trim().toLowerCase() || m.email.toLowerCase() === query.trim().toLowerCase());
      setResult(found || "not_found");
      setSearching(false);
    }, 600);
  };

  const statusConfig: Record<string, { label: string; color: string; icon: React.FC<{ className?: string }> }> = {
    pending: { label: "Pending Review", color: "text-amber-600 bg-amber-50 border-amber-200", icon: Clock },
    under_review: { label: "Under Review", color: "text-blue-600 bg-blue-50 border-blue-200", icon: Search },
    approved: { label: "Approved", color: "text-emerald-600 bg-emerald-50 border-emerald-200", icon: CheckCircle },
    rejected: { label: "Rejected", color: "text-red-600 bg-red-50 border-red-200", icon: XCircle },
    correction_requested: { label: "Correction Requested", color: "text-orange-600 bg-orange-50 border-orange-200", icon: AlertTriangle },
    inactive: { label: "Inactive", color: "text-slate-600 bg-slate-50 border-slate-200", icon: Clock },
  };

  return (
    <motion.div {...fadeUp} className="pt-24 pb-20 min-h-[60vh]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <h1 className={`text-3xl font-bold mb-2 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Application Status Tracker</h1>
        <p className={`text-sm mb-8 ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>Enter your Reference ID or Email to check your application progress.</p>
        <div className="flex gap-2 mb-8">
          <input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSearch()} placeholder="e.g. CHV-2025-1001 or email" className={`flex-1 px-4 py-3 rounded-xl border text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none ${theme === "dark" ? "bg-slate-800 border-slate-700 text-white placeholder-slate-500" : "bg-white border-slate-200 text-slate-900"}`} />
          <button onClick={handleSearch} disabled={searching} className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 disabled:opacity-50 transition-colors">
            {searching ? "..." : "Check"}
          </button>
        </div>
        {result && result !== "not_found" && (
          <div className={`p-6 rounded-2xl border ${theme === "dark" ? "bg-slate-800/50 border-slate-700" : "bg-white border-slate-200 shadow-sm"}`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className={`font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>{result.fullName}</h3>
                <p className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{result.referenceId}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusConfig[result.status]?.color || ""}`}>
                {statusConfig[result.status]?.label || result.status}
              </span>
            </div>
            <div className="space-y-2">
              {result.reviewerNotes.map(note => (
                <div key={note.id} className={`p-3 rounded-lg text-sm ${theme === "dark" ? "bg-slate-700/50" : "bg-slate-50"}`}>
                  <div className="flex justify-between items-center">
                    <span className={`font-medium ${theme === "dark" ? "text-emerald-400" : "text-emerald-600"}`}>{note.action}</span>
                    <span className={`text-xs ${theme === "dark" ? "text-slate-500" : "text-slate-400"}`}>{new Date(note.timestamp).toLocaleDateString()}</span>
                  </div>
                  <p className={`mt-1 ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>{note.note}</p>
                </div>
              ))}
              {result.reviewerNotes.length === 0 && (
                <p className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>No review updates yet. Your application is in the queue.</p>
              )}
            </div>
          </div>
        )}
        {result === "not_found" && (
          <div className={`p-6 rounded-2xl border text-center ${theme === "dark" ? "bg-slate-800/50 border-slate-700" : "bg-red-50 border-red-200"}`}>
            <XCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
            <p className={`text-sm ${theme === "dark" ? "text-slate-300" : "text-red-600"}`}>No application found. Check your Reference ID or Email and try again.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
