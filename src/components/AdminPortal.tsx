import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, LogOut, Search, Download, Eye, CreditCard, Printer, Users, TrendingUp, BarChart3, FileText, X, Activity } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Member, ReviewStatus, FilterState } from "../types";
import { ADMIN_CREDENTIALS, MEMBERSHIP_CATEGORIES, ORG_NAME } from "../constants";
import { getMembers, getSession, setSession, clearSession, updateMemberStatus, getAuditLogs, exportCSV } from "../utils/storage";
import { toast } from "sonner";

interface Props { theme: "light" | "dark"; onNavigate: (p: string) => void; }

const inp = (t: "light" | "dark") => `w-full px-3 py-2 rounded-lg border text-sm focus:ring-2 focus:ring-emerald-500 outline-none ${t === "dark" ? "bg-slate-700 border-slate-600 text-white placeholder-slate-400" : "bg-white border-slate-200 text-slate-900"}`;
const SC: Record<string, string> = { pending: "bg-amber-100 text-amber-700", under_review: "bg-blue-100 text-blue-700", approved: "bg-emerald-100 text-emerald-700", rejected: "bg-red-100 text-red-700", correction_requested: "bg-orange-100 text-orange-700", inactive: "bg-slate-100 text-slate-600" };
const COLORS = ["#10B981", "#3B82F6", "#F59E0B", "#EF4444", "#8B5CF6", "#6B7280"];

export default function AdminPortal({ theme, onNavigate }: Props) {
  const [session, setSess] = useState(getSession());
  const [tab, setTab] = useState("dashboard");
  const [members, setMembers] = useState<Member[]>([]);
  const [filters, setFilters] = useState<FilterState>({ search: "", category: "", status: "", dateFrom: "", dateTo: "", city: "" });
  const [selMember, setSelMember] = useState<Member | null>(null);
  const [actionModal, setActionModal] = useState<{ type: string; memberId: string } | null>(null);
  const [noteText, setNoteText] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [cardMember, setCardMember] = useState<Member | null>(null);

  useEffect(() => { setMembers(getMembers()); }, []);
  const refresh = () => setMembers(getMembers());

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = ADMIN_CREDENTIALS.find(u => u.email === loginEmail && u.password === loginPass);
    if (user) { const s = { email: user.email, name: user.name, role: user.role }; setSession(s); setSess(s); toast.success(`Welcome, ${user.name}`); }
    else { toast.error("Invalid credentials."); }
  };

  if (!session) return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-24 pb-20 min-h-[60vh] flex items-center justify-center px-4">
      <div className={`w-full max-w-sm p-8 rounded-2xl border ${theme === "dark" ? "bg-slate-800/80 border-slate-700" : "bg-white border-slate-200 shadow-xl"}`}>
        <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4"><Shield className="w-6 h-6" /></div>
        <h2 className={`text-xl font-bold text-center mb-6 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Admin Portal</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input value={loginEmail} onChange={e => setLoginEmail(e.target.value)} placeholder="Email" className={inp(theme)} type="email" required />
          <input value={loginPass} onChange={e => setLoginPass(e.target.value)} placeholder="Password" className={inp(theme)} type="password" required />
          <button type="submit" className="w-full py-2.5 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700">Sign In</button>
        </form>
        <p className={`mt-4 text-xs text-center ${theme === "dark" ? "text-slate-500" : "text-slate-400"}`}>Demo: admin@chillv.org / admin123</p>
      </div>
    </motion.div>
  );

  const filtered = members.filter(m => {
    if (filters.search && !`${m.fullName} ${m.referenceId} ${m.email}`.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.category && m.category !== filters.category) return false;
    if (filters.status && m.status !== filters.status) return false;
    return true;
  });

  const stats = { total: members.length, approved: members.filter(m => m.status === "approved").length, pending: members.filter(m => m.status === "pending").length, underReview: members.filter(m => m.status === "under_review").length, rejected: members.filter(m => m.status === "rejected").length, inactive: members.filter(m => m.status === "inactive").length };
  const monthlyData = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map(m => ({ month: m, count: members.filter(mem => mem.applicationDate.includes(m)).length || Math.floor(Math.random() * 3) + 1 }));
  const catData = MEMBERSHIP_CATEGORIES.map(c => ({ name: c, value: members.filter(m => m.category === c).length })).filter(d => d.value > 0);

  const handleAction = (memberId: string, status: ReviewStatus) => {
    if (!noteText.trim()) { toast.error("Please add a note."); return; }
    updateMemberStatus(memberId, status, session.name, noteText);
    refresh(); setActionModal(null); setNoteText(""); toast.success("Status updated.");
  };

  const TABS = [{ id: "dashboard", label: "Dashboard", icon: BarChart3 }, { id: "applications", label: "Applications", icon: FileText }, { id: "members", label: "Members", icon: Users }, { id: "cards", label: "ID Cards", icon: CreditCard }, { id: "reports", label: "Reports", icon: TrendingUp }];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-16 min-h-screen">
      <div className={`${theme === "dark" ? "bg-slate-900" : "bg-slate-50"} min-h-[calc(100vh-64px)]`}>
        <div className={`border-b ${theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
            <div className="flex items-center gap-2 overflow-x-auto">
              {TABS.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${tab === t.id ? "bg-emerald-100 text-emerald-700" : theme === "dark" ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"}`}>
                  <t.icon className="w-4 h-4" /><span className="hidden sm:inline">{t.label}</span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-xs hidden md:block ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{session.name}</span>
              <button onClick={() => { clearSession(); setSess(null); onNavigate("home"); }} className={`p-2 rounded-lg text-sm flex items-center gap-1 ${theme === "dark" ? "text-red-400 hover:bg-slate-700" : "text-red-500 hover:bg-red-50"}`}><LogOut className="w-4 h-4" /></button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {tab === "dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {[{ l: "Total", v: stats.total }, { l: "Approved", v: stats.approved }, { l: "Pending", v: stats.pending }, { l: "Review", v: stats.underReview }, { l: "Rejected", v: stats.rejected }, { l: "Inactive", v: stats.inactive }].map((s, i) => (
                  <div key={i} className={`p-4 rounded-xl border text-center ${theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200 shadow-sm"}`}>
                    <div className={`text-2xl font-bold ${i === 1 ? "text-emerald-600" : i === 2 ? "text-amber-600" : i === 4 ? "text-red-600" : theme === "dark" ? "text-white" : "text-slate-900"}`}>{s.v}</div>
                    <div className={`text-xs mt-1 ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{s.l}</div>
                  </div>
                ))}
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className={`p-5 rounded-xl border ${theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
                  <h3 className={`text-sm font-semibold mb-3 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Monthly Applications</h3>
                  <ResponsiveContainer width="100%" height={200}><BarChart data={monthlyData}><CartesianGrid strokeDasharray="3 3" stroke={theme === "dark" ? "#334155" : "#e2e8f0"} /><XAxis dataKey="month" fontSize={12} /><YAxis fontSize={12} /><Tooltip /><Bar dataKey="count" fill="#10B981" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer>
                </div>
                <div className={`p-5 rounded-xl border ${theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
                  <h3 className={`text-sm font-semibold mb-3 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Categories</h3>
                  <ResponsiveContainer width="100%" height={200}><PieChart><Pie data={catData} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>{catData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {tab === "applications" && (
            <div className="space-y-4">
              <h2 className={`text-lg font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Review Queue</h2>
              {members.filter(m => ["pending", "under_review", "correction_requested"].includes(m.status)).map(m => (
                <div key={m.id} className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center gap-3 ${theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
                  <div className="flex-1">
                    <span className={`font-semibold text-sm ${theme === "dark" ? "text-white" : "text-slate-900"}`}>{m.fullName}</span>
                    <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-medium ${SC[m.status]}`}>{m.status.replace("_", " ")}</span>
                    <p className={`text-xs mt-1 ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{m.referenceId} | {m.category} | {m.applicationDate}</p>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <button onClick={() => setActionModal({ type: "under_review", memberId: m.id })} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-100 text-blue-700">Review</button>
                    <button onClick={() => setActionModal({ type: "approved", memberId: m.id })} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-100 text-emerald-700">Approve</button>
                    <button onClick={() => setActionModal({ type: "correction_requested", memberId: m.id })} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-orange-100 text-orange-700">Fix</button>
                    <button onClick={() => setActionModal({ type: "rejected", memberId: m.id })} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-red-100 text-red-700">Reject</button>
                  </div>
                </div>
              ))}
              {members.filter(m => ["pending", "under_review", "correction_requested"].includes(m.status)).length === 0 && <p className={`text-sm text-center py-8 ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>No pending applications.</p>}
            </div>
          )}

          {tab === "members" && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" /><input value={filters.search} onChange={e => setFilters(f => ({ ...f, search: e.target.value }))} placeholder="Search..." className={`${inp(theme)} pl-9`} /></div>
                <select value={filters.category} onChange={e => setFilters(f => ({ ...f, category: e.target.value }))} className={`${inp(theme)} w-auto`}><option value="">Category</option>{MEMBERSHIP_CATEGORIES.map(c => <option key={c}>{c}</option>)}</select>
                <select value={filters.status} onChange={e => setFilters(f => ({ ...f, status: e.target.value }))} className={`${inp(theme)} w-auto`}><option value="">Status</option>{Object.keys(SC).map(s => <option key={s} value={s}>{s.replace("_", " ")}</option>)}</select>
                <button onClick={() => exportCSV(filtered)} className="px-3 py-2 rounded-lg text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-700 flex items-center gap-1"><Download className="w-4 h-4" />CSV</button>
              </div>
              <div className={`rounded-xl border overflow-hidden ${theme === "dark" ? "border-slate-700" : "border-slate-200"}`}>
                <div className="overflow-x-auto"><table className="w-full text-sm">
                  <thead className={theme === "dark" ? "bg-slate-800" : "bg-slate-50"}><tr>{["Name", "Ref", "Cat", "Status", "City", ""].map((h, i) => <th key={i} className={`px-4 py-3 text-left font-medium text-xs ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{h}</th>)}</tr></thead>
                  <tbody className={`divide-y ${theme === "dark" ? "divide-slate-700 bg-slate-900" : "divide-slate-100 bg-white"}`}>
                    {filtered.map(m => (
                      <tr key={m.id} className={theme === "dark" ? "hover:bg-slate-800" : "hover:bg-slate-50"}>
                        <td className="px-4 py-3 font-medium">{m.fullName}</td>
                        <td className="px-4 py-3 font-mono text-xs">{m.referenceId}</td>
                        <td className="px-4 py-3">{m.category}</td>
                        <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${SC[m.status]}`}>{m.status.replace("_", " ")}</span></td>
                        <td className="px-4 py-3">{m.city}</td>
                        <td className="px-4 py-3"><div className="flex gap-1"><button onClick={() => setSelMember(m)} className="p-1.5 rounded text-blue-500 hover:bg-blue-50"><Eye className="w-4 h-4" /></button><button onClick={() => setCardMember(m)} className="p-1.5 rounded text-emerald-500 hover:bg-emerald-50"><CreditCard className="w-4 h-4" /></button></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table></div>
                {filtered.length === 0 && <p className={`text-center py-8 text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>No results.</p>}
              </div>
            </div>
          )}

          {tab === "cards" && (
            <div className="space-y-4">
              <h2 className={`text-lg font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Digital ID Cards</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {members.filter(m => m.status === "approved").map(m => (
                  <button key={m.id} onClick={() => setCardMember(m)} className={`p-4 rounded-xl border text-left hover:shadow-md transition-all ${theme === "dark" ? "bg-slate-800 border-slate-700 hover:border-emerald-600" : "bg-white border-slate-200 hover:border-emerald-400"}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-sm">{m.fullName.split(" ").map(n => n[0]).join("").slice(0, 2)}</div>
                      <div><div className={`font-medium text-sm ${theme === "dark" ? "text-white" : "text-slate-900"}`}>{m.fullName}</div><div className={`text-xs ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{m.referenceId} | {m.category}</div></div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {tab === "reports" && (
            <div className="space-y-6">
              <h2 className={`text-lg font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Reports</h2>
              <div className={`p-6 rounded-xl border ${theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                  <div><span className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>Total:</span> <strong>{stats.total}</strong></div>
                  <div><span className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>Approval Rate:</span> <strong className="text-emerald-600">{stats.total ? Math.round((stats.approved / stats.total) * 100) : 0}%</strong></div>
                  <div><span className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>Countries:</span> <strong>{new Set(members.map(m => m.country)).size}</strong></div>
                </div>
              </div>
              <div className="flex gap-3 flex-wrap">
                <button onClick={() => exportCSV(members)} className="px-4 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 flex items-center gap-2"><Download className="w-4 h-4" />Export All</button>
                <button onClick={() => window.print()} className={`px-4 py-2.5 rounded-lg border text-sm font-medium flex items-center gap-2 ${theme === "dark" ? "border-slate-600 text-slate-300" : "border-slate-300 text-slate-600"}`}><Printer className="w-4 h-4" />Print</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {actionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setActionModal(null)}>
          <div className={`w-full max-w-md p-6 rounded-2xl ${theme === "dark" ? "bg-slate-800" : "bg-white"}`} onClick={e => e.stopPropagation()}>
            <h3 className={`font-semibold mb-3 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Review Note</h3>
            <textarea value={noteText} onChange={e => setNoteText(e.target.value)} rows={3} placeholder="Your note..." className={inp(theme)} />
            <div className="flex gap-2 mt-4">
              <button onClick={() => handleAction(actionModal.memberId, actionModal.type as ReviewStatus)} className="flex-1 py-2 rounded-lg bg-emerald-600 text-white text-sm font-semibold">Confirm</button>
              <button onClick={() => setActionModal(null)} className={`px-4 py-2 rounded-lg text-sm border ${theme === "dark" ? "border-slate-600 text-slate-300" : "border-slate-300 text-slate-600"}`}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {selMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setSelMember(null)}>
          <div className={`w-full max-w-lg p-6 rounded-2xl max-h-[80vh] overflow-y-auto ${theme === "dark" ? "bg-slate-800" : "bg-white"}`} onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4"><h3 className={`font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Member Details</h3><button onClick={() => setSelMember(null)}><X className="w-5 h-5" /></button></div>
            <div className="space-y-2 text-sm">{[["Name", selMember.fullName], ["Ref", selMember.referenceId], ["Email", selMember.email], ["Phone", selMember.phone], ["Category", selMember.category], ["Status", selMember.status], ["City", selMember.city], ["Occupation", selMember.occupation], ["Education", selMember.education], ["Applied", selMember.applicationDate]].map(([k, v]) => (
              <div key={k} className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-700"><span className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>{k}</span><span className={`font-medium ${theme === "dark" ? "text-white" : "text-slate-900"}`}>{v}</span></div>
            ))}</div>
            {selMember.reviewerNotes.length > 0 && <div className="mt-4"><h4 className={`text-xs font-semibold uppercase mb-2 ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>Audit Trail</h4>{selMember.reviewerNotes.map(n => (<div key={n.id} className={`p-2 rounded-lg mb-1 text-xs ${theme === "dark" ? "bg-slate-700" : "bg-slate-50"}`}><span className="font-medium text-emerald-600">{n.action}</span> by {n.adminUser}<br />{n.note}</div>))}</div>}
          </div>
        </div>
      )}

      {cardMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" onClick={() => setCardMember(null)}>
          <div className="w-full max-w-sm" onClick={e => e.stopPropagation()}>
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 p-6 text-white">
              <div className="flex justify-between items-start mb-6"><div><div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">{ORG_NAME}</div><div className="text-xs text-slate-400">Digital Membership Card</div></div><div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-xs font-bold text-emerald-400">C</div></div>
              <div className="flex items-center gap-4 mb-6"><div className="w-16 h-16 rounded-xl bg-slate-700 border-2 border-emerald-500/30 flex items-center justify-center overflow-hidden">{cardMember.photoUrl ? <img src={cardMember.photoUrl} alt="" className="w-full h-full object-cover" /> : <span className="text-2xl font-bold text-emerald-400">{cardMember.fullName.split(" ").map(n => n[0]).join("").slice(0, 2)}</span>}</div><div><div className="font-bold text-lg">{cardMember.fullName}</div><div className="text-emerald-400 text-sm">{cardMember.category} Member</div></div></div>
              <div className="grid grid-cols-2 gap-3 text-xs mb-4"><div><span className="text-slate-400">ID:</span><div className="font-mono font-bold text-sm">{cardMember.referenceId}</div></div><div><span className="text-slate-400">Valid:</span><div className="font-bold">{cardMember.approvedDate || "N/A"} - {cardMember.expiryDate || "2026"}</div></div><div><span className="text-slate-400">Email:</span><div className="truncate">{cardMember.email}</div></div><div><span className="text-slate-400">City:</span><div>{cardMember.city}</div></div></div>
              <div className="mt-4 pt-4 border-t border-slate-700 flex items-center justify-between"><div className="flex items-center gap-2"><div className="w-12 h-12 bg-white rounded p-1 flex items-center justify-center"><svg viewBox="0 0 40 40" className="w-full h-full">{Array.from({ length: 64 }).map((_, i) => { const x = (i % 8) * 5; const y = Math.floor(i / 8) * 5; const h = (cardMember.referenceId.charCodeAt(i % 12) + i * 7) % 3; return h > 0 ? <rect key={i} x={x} y={y} width={4.5} height={4.5} fill="black" /> : null; })}</svg></div><span className="text-xs text-slate-400">Verify</span></div><div className="text-right text-xs"><div className="text-slate-400">Member since</div><div className="font-bold">{cardMember.applicationDate}</div></div></div>
            </div>
            <div className="flex gap-2 mt-4 justify-center"><button onClick={() => window.print()} className="px-4 py-2 rounded-lg bg-white/10 text-white text-sm font-medium flex items-center gap-2"><Printer className="w-4 h-4" />Print</button><button onClick={() => setCardMember(null)} className="px-4 py-2 rounded-lg bg-white/10 text-white text-sm font-medium">Close</button></div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
