import { Member, AuditLog, ReviewStatus } from "../types";
import { INITIAL_MEMBERS } from "../constants";

const KEYS = {
  MEMBERS: "chillv_members",
  AUDIT_LOGS: "chillv_audit_logs",
  DRAFT: "chillv_draft",
  SESSION: "chillv_session",
  THEME: "chillv_theme",
};

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function generateRefId(): string {
  const year = new Date().getFullYear();
  const rand = String(Math.floor(Math.random() * 9000) + 1000);
  return `CHV-${year}-${rand}`;
}

export function getMembers(): Member[] {
  const stored = safeGet<Member[]>(KEYS.MEMBERS, []);
  if (stored.length === 0) {
    safeSet(KEYS.MEMBERS, INITIAL_MEMBERS);
    return INITIAL_MEMBERS;
  }
  return stored;
}

export function saveMembers(members: Member[]) {
  safeSet(KEYS.MEMBERS, members);
}

export function addMember(member: Member) {
  const members = getMembers();
  members.unshift(member);
  saveMembers(members);
  addAuditLog(member.id, "Registration", `New ${member.category} application submitted`, "System");
}

export function updateMemberStatus(id: string, status: ReviewStatus, adminUser: string, note: string) {
  const members = getMembers();
  const idx = members.findIndex(m => m.id === id);
  if (idx === -1) return null;
  members[idx].status = status;
  members[idx].reviewerNotes.push({
    id: `n-${Date.now()}`,
    adminUser,
    note,
    timestamp: new Date().toISOString(),
    action: status.replace("_", " ").replace(/^\w/, c => c.toUpperCase()),
  });
  if (status === "approved") {
    members[idx].approvedDate = new Date().toISOString().split("T")[0];
    members[idx].expiryDate = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
  }
  saveMembers(members);
  addAuditLog(id, status.replace("_", " ").replace(/^\w/, c => c.toUpperCase()), note, adminUser);
  return members[idx];
}

export function updateMember(id: string, updates: Partial<Member>, adminUser: string) {
  const members = getMembers();
  const idx = members.findIndex(m => m.id === id);
  if (idx === -1) return null;
  members[idx] = { ...members[idx], ...updates };
  saveMembers(members);
  addAuditLog(id, "Edit", `Record updated by ${adminUser}`, adminUser);
  return members[idx];
}

export function deleteMember(id: string, adminUser: string) {
  const members = getMembers().filter(m => m.id !== id);
  saveMembers(members);
  addAuditLog(id, "Delete", `Record removed by ${adminUser}`, adminUser);
}

export function getAuditLogs(): AuditLog[] {
  return safeGet<AuditLog[]>(KEYS.AUDIT_LOGS, []);
}

function addAuditLog(memberId: string, action: string, details: string, adminUser: string) {
  const logs = getAuditLogs();
  logs.unshift({
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    memberId,
    action,
    details,
    adminUser,
    timestamp: new Date().toISOString(),
  });
  safeSet(KEYS.AUDIT_LOGS, logs.slice(0, 200));
}

export function saveDraft(data: Partial<Member>) {
  safeSet(KEYS.DRAFT, data);
}

export function getDraft(): Partial<Member> | null {
  return safeGet<Partial<Member> | null>(KEYS.DRAFT, null);
}

export function clearDraft() {
  localStorage.removeItem(KEYS.DRAFT);
}

export function getSession(): { email: string; name: string; role: string } | null {
  return safeGet<{ email: string; name: string; role: string } | null>(KEYS.SESSION, null);
}

export function setSession(session: { email: string; name: string; role: string }) {
  safeSet(KEYS.SESSION, session);
}

export function clearSession() {
  localStorage.removeItem(KEYS.SESSION);
}

export function getTheme(): "light" | "dark" {
  return safeGet<"light" | "dark">(KEYS.THEME, "light");
}

export function setTheme(theme: "light" | "dark") {
  safeSet(KEYS.THEME, theme);
}

export function exportCSV(members: Member[]) {
  const headers = ["Reference ID", "Full Name", "Email", "Phone", "Category", "Status", "City", "Country", "Application Date", "Approved Date"];
  const rows = members.map(m => [
    m.referenceId, m.fullName, m.email, m.phone, m.category, m.status, m.city, m.country, m.applicationDate, m.approvedDate || "",
  ]);
  const csv = [headers.join(","), ...rows.map(r => r.map(c => `"${c}"`).join(","))].join(String.fromCharCode(10));
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `chillv_members_${new Date().toISOString().split("T")[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}