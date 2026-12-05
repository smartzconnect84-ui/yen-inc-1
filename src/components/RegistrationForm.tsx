import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { UserPlus, Save, RotateCcw, CheckCircle, Camera, Download, Printer, X } from "lucide-react";
import { Member, MemberCategory, ReviewStatus } from "../types";
import { MEMBERSHIP_CATEGORIES, ORG_NAME } from "../constants";
import { addMember, saveDraft, getDraft, clearDraft, generateRefId } from "../utils/storage";
import { toast } from "sonner";

interface Props { theme: "light" | "dark"; onNavigate: (p: string) => void; }

const inputCls = (theme: "light" | "dark") =>
  `w-full px-3 py-2.5 rounded-lg border text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all ${theme === "dark" ? "bg-slate-700 border-slate-600 text-white placeholder-slate-400" : "bg-white border-slate-200 text-slate-900 placeholder-slate-400"}`;

const labelCls = (theme: "light" | "dark") =>
  `block text-xs font-medium mb-1.5 ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`;

export default function RegistrationForm({ theme, onNavigate }: Props) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [member, setMember] = useState<Member | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const draft = getDraft();

  const [form, setForm] = useState<Partial<Member>>(draft || {
    fullName: "", dob: "", gender: "", nationality: "", photoUrl: "", phone: "", whatsapp: "", email: "",
    address: "", city: "", country: "", category: "Standard" as MemberCategory, occupation: "", interests: "",
    skills: "", reasonForJoining: "", preferredComms: "Email", emergencyContact: "", emergencyPhone: "",
    education: "", organization: "", volunteerAvailability: "", additionalComments: "",
    privacyConsent: false, codeOfConductAgreed: false, accuracyDeclaration: false, announcementsOptIn: false,
  });

  const set = (k: string, v: unknown) => setForm(prev => ({ ...prev, [k]: v }));

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => set("photoUrl", reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const validateStep = (): boolean => {
    if (step === 1) {
      if (!form.fullName || !form.dob || !form.email || !form.phone || !form.address || !form.city || !form.country) {
        toast.error("Please fill all required personal information fields."); return false;
      }
      if (!form.email.includes("@")) { toast.error("Invalid email address."); return false; }
    }
    if (step === 2) {
      if (!form.category || !form.occupation || !form.reasonForJoining) {
        toast.error("Please complete membership and professional information."); return false;
      }
    }
    if (step === 3) {
      if (!form.privacyConsent || !form.codeOfConductAgreed || !form.accuracyDeclaration) {
        toast.error("All consent checkboxes are required to submit."); return false;
      }
    }
    return true;
  };

  const nextStep = () => { if (validateStep()) setStep(s => s + 1); };
  const prevStep = () => setStep(s => s - 1);

  const handleSaveDraft = () => { saveDraft(form); toast.success("Draft saved successfully."); };
  const handleReset = () => { clearDraft(); setForm({ fullName: "", dob: "", gender: "", nationality: "", photoUrl: "", phone: "", whatsapp: "", email: "", address: "", city: "", country: "", category: "Standard", occupation: "", interests: "", skills: "", reasonForJoining: "", preferredComms: "Email", emergencyContact: "", emergencyPhone: "", education: "", organization: "", volunteerAvailability: "", additionalComments: "", privacyConsent: false, codeOfConductAgreed: false, accuracyDeclaration: false, announcementsOptIn: false }); setStep(1); toast.info("Form reset."); };

  const handleSubmit = () => {
    if (!validateStep()) return;
    const refId = generateRefId();
    const newMember: Member = {
      id: `m-${Date.now()}`,
      referenceId: refId,
      fullName: form.fullName || "",
      dob: form.dob || "",
      gender: form.gender || "",
      nationality: form.nationality || "",
      photoUrl: form.photoUrl || "",
      phone: form.phone || "",
      whatsapp: form.whatsapp || "",
      email: form.email || "",
      address: form.address || "",
      city: form.city || "",
      country: form.country || "",
      category: (form.category || "Standard") as MemberCategory,
      occupation: form.occupation || "",
      interests: form.interests || "",
      skills: form.skills || "",
      reasonForJoining: form.reasonForJoining || "",
      preferredComms: form.preferredComms || "Email",
      emergencyContact: form.emergencyContact || "",
      emergencyPhone: form.emergencyPhone || "",
      education: form.education || "",
      organization: form.organization || "",
      volunteerAvailability: form.volunteerAvailability || "",
      additionalComments: form.additionalComments || "",
      status: "pending" as ReviewStatus,
      applicationDate: new Date().toISOString().split("T")[0],
      privacyConsent: true,
      codeOfConductAgreed: true,
      accuracyDeclaration: true,
      announcementsOptIn: form.announcementsOptIn || false,
      reviewerNotes: [],
    };
    addMember(newMember);
    clearDraft();
    setMember(newMember);
    setSubmitted(true);
    toast.success("Application submitted! Reference: " + refId);
  };

  if (submitted && member) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pt-24 pb-20 min-h-[60vh]">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h1 className={`text-2xl font-bold mb-2 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Application Submitted!</h1>
          <p className={`text-sm mb-6 ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>Your membership application has been received and is pending review.</p>
          <div className={`p-6 rounded-2xl border text-left mb-6 ${theme === "dark" ? "bg-slate-800/50 border-slate-700" : "bg-white border-slate-200 shadow-sm"}`}>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>Reference ID</span><span className={`font-mono font-bold text-emerald-600`}>{member.referenceId}</span></div>
              <div className="flex justify-between"><span className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>Name</span><span className={theme === "dark" ? "text-white" : "text-slate-900"}>{member.fullName}</span></div>
              <div className="flex justify-between"><span className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>Category</span><span className={theme === "dark" ? "text-white" : "text-slate-900"}>{member.category}</span></div>
              <div className="flex justify-between"><span className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>Email</span><span className={theme === "dark" ? "text-white" : "text-slate-900"}>{member.email}</span></div>
              <div className="flex justify-between"><span className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>Status</span><span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold">Pending</span></div>
              <div className="flex justify-between"><span className={theme === "dark" ? "text-slate-400" : "text-slate-500"}>Date</span><span className={theme === "dark" ? "text-white" : "text-slate-900"}>{member.applicationDate}</span></div>
            </div>
          </div>
          <div className="flex gap-3 justify-center">
            <button onClick={() => { window.print(); }} className="px-4 py-2 rounded-lg border text-sm font-medium flex items-center gap-2 transition-colors hover:bg-slate-50 border-slate-300 text-slate-700">
              <Printer className="w-4 h-4" /> Print Receipt
            </button>
            <button onClick={() => onNavigate("status")} className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium flex items-center gap-2 hover:bg-emerald-700">
              Track Status
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center"><UserPlus className="w-5 h-5" /></div>
          <div>
            <h1 className={`text-2xl font-bold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Membership Application</h1>
            <p className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>Step {step} of 3</p>
          </div>
        </div>

        <div className="flex gap-1 mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className={`h-1.5 flex-1 rounded-full transition-colors ${s <= step ? "bg-emerald-500" : theme === "dark" ? "bg-slate-700" : "bg-slate-200"}`} />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-5">
            <h2 className={`text-lg font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Personal Information</h2>
            <div className="flex items-center gap-4">
              <div className={`w-20 h-20 rounded-xl border-2 border-dashed flex items-center justify-center overflow-hidden ${theme === "dark" ? "border-slate-600" : "border-slate-300"}`}>
                {form.photoUrl ? <img src={form.photoUrl} alt="Photo" className="w-full h-full object-cover" /> : <Camera className={`w-6 h-6 ${theme === "dark" ? "text-slate-500" : "text-slate-400"}`} />}
              </div>
              <div>
                <button onClick={() => fileRef.current?.click()} className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${theme === "dark" ? "border-slate-600 text-slate-300 hover:bg-slate-700" : "border-slate-300 text-slate-600 hover:bg-slate-50"}`}>Upload Photo</button>
                {form.photoUrl && <button onClick={() => set("photoUrl", "")} className="ml-2 text-xs text-red-500 flex items-center gap-1"><X className="w-3 h-3" />Remove</button>}
                <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div><label className={labelCls(theme)}>Full Name *</label><input value={form.fullName || ""} onChange={e => set("fullName", e.target.value)} className={inputCls(theme)} placeholder="John Doe" /></div>
              <div><label className={labelCls(theme)}>Date of Birth *</label><input type="date" value={form.dob || ""} onChange={e => set("dob", e.target.value)} className={inputCls(theme)} /></div>
              <div><label className={labelCls(theme)}>Gender</label><select value={form.gender || ""} onChange={e => set("gender", e.target.value)} className={inputCls(theme)}><option value="">Select</option><option>Male</option><option>Female</option><option>Other</option><option>Prefer not to say</option></select></div>
              <div><label className={labelCls(theme)}>Nationality *</label><input value={form.nationality || ""} onChange={e => set("nationality", e.target.value)} className={inputCls(theme)} placeholder="Country" /></div>
              <div><label className={labelCls(theme)}>Phone *</label><input value={form.phone || ""} onChange={e => set("phone", e.target.value)} className={inputCls(theme)} placeholder="+1-xxx-xxx-xxxx" /></div>
              <div><label className={labelCls(theme)}>WhatsApp</label><input value={form.whatsapp || ""} onChange={e => set("whatsapp", e.target.value)} className={inputCls(theme)} placeholder="Same as phone" /></div>
              <div><label className={labelCls(theme)}>Email *</label><input type="email" value={form.email || ""} onChange={e => set("email", e.target.value)} className={inputCls(theme)} placeholder="you@email.com" /></div>
              <div><label className={labelCls(theme)}>City *</label><input value={form.city || ""} onChange={e => set("city", e.target.value)} className={inputCls(theme)} placeholder="City" /></div>
              <div className="md:col-span-2"><label className={labelCls(theme)}>Residential Address *</label><input value={form.address || ""} onChange={e => set("address", e.target.value)} className={inputCls(theme)} placeholder="Street, Building, Unit" /></div>
              <div><label className={labelCls(theme)}>Country *</label><input value={form.country || ""} onChange={e => set("country", e.target.value)} className={inputCls(theme)} placeholder="Country" /></div>
              <div><label className={labelCls(theme)}>Emergency Contact</label><input value={form.emergencyContact || ""} onChange={e => set("emergencyContact", e.target.value)} className={inputCls(theme)} placeholder="Name" /></div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className={`text-lg font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Membership & Professional Info</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div><label className={labelCls(theme)}>Membership Category *</label><select value={form.category || "Standard"} onChange={e => set("category", e.target.value)} className={inputCls(theme)}>{MEMBERSHIP_CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></div>
              <div><label className={labelCls(theme)}>Occupation *</label><input value={form.occupation || ""} onChange={e => set("occupation", e.target.value)} className={inputCls(theme)} placeholder="Your job title" /></div>
              <div><label className={labelCls(theme)}>Preferred Communication</label><select value={form.preferredComms || "Email"} onChange={e => set("preferredComms", e.target.value)} className={inputCls(theme)}><option>Email</option><option>WhatsApp</option><option>Phone</option><option>SMS</option></select></div>
              <div><label className={labelCls(theme)}>Volunteer Availability</label><select value={form.volunteerAvailability || ""} onChange={e => set("volunteerAvailability", e.target.value)} className={inputCls(theme)}><option value="">Select</option><option>Weekends</option><option>Evenings</option><option>Full-time</option><option>Flexible</option><option>Limited</option></select></div>
              <div className="md:col-span-2"><label className={labelCls(theme)}>Interests</label><input value={form.interests || ""} onChange={e => set("interests", e.target.value)} className={inputCls(theme)} placeholder="Comma-separated interests" /></div>
              <div className="md:col-span-2"><label className={labelCls(theme)}>Skills</label><input value={form.skills || ""} onChange={e => set("skills", e.target.value)} className={inputCls(theme)} placeholder="Key skills" /></div>
              <div className="md:col-span-2"><label className={labelCls(theme)}>Reason for Joining *</label><textarea value={form.reasonForJoining || ""} onChange={e => set("reasonForJoining", e.target.value)} rows={3} className={inputCls(theme)} placeholder={`Why do you want to join ${ORG_NAME}?`} /></div>
              <div><label className={labelCls(theme)}>Education</label><input value={form.education || ""} onChange={e => set("education", e.target.value)} className={inputCls(theme)} placeholder="Highest degree/institution" /></div>
              <div><label className={labelCls(theme)}>Organization Affiliation</label><input value={form.organization || ""} onChange={e => set("organization", e.target.value)} className={inputCls(theme)} placeholder="Company/Org" /></div>
              <div className="md:col-span-2"><label className={labelCls(theme)}>Additional Comments</label><textarea value={form.additionalComments || ""} onChange={e => set("additionalComments", e.target.value)} rows={2} className={inputCls(theme)} placeholder="Anything else?" /></div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className={`text-lg font-semibold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Consent & Declaration</h2>
            <div className="space-y-4">
              {[
                { key: "privacyConsent", label: `I consent to ${ORG_NAME} collecting and processing my personal data per the Privacy Policy.`, required: true },
                { key: "codeOfConductAgreed", label: "I agree to abide by the Membership Code of Conduct and organizational values.", required: true },
                { key: "accuracyDeclaration", label: "I declare that all information provided is accurate and complete to the best of my knowledge.", required: true },
                { key: "announcementsOptIn", label: "I would like to receive updates about events, programs, and community news.", required: false },
              ].map(item => (
                <label key={item.key} className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${theme === "dark" ? "border-slate-600 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`}>
                  <input type="checkbox" checked={!!(form as Record<string, unknown>)[item.key]} onChange={e => set(item.key, e.target.checked)} className="mt-1 w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
                  <span className={`text-sm leading-relaxed ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
                    {item.label} {item.required && <span className="text-red-500">*</span>}
                  </span>
                </label>
              ))}
            </div>
            <div className={`p-4 rounded-xl text-xs leading-relaxed ${theme === "dark" ? "bg-slate-800 text-slate-400" : "bg-slate-50 text-slate-500"}`}>
              After submission, you will receive a unique Reference ID (CHV-2025-XXXX) to track your application status. Our membership team will review your application within 5-7 business days.
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex gap-2">
            <button onClick={handleSaveDraft} className={`px-4 py-2 rounded-lg text-sm font-medium border flex items-center gap-2 transition-colors ${theme === "dark" ? "border-slate-600 text-slate-300 hover:bg-slate-700" : "border-slate-300 text-slate-600 hover:bg-slate-50"}`}>
              <Save className="w-4 h-4" /> Save Draft
            </button>
            <button onClick={handleReset} className={`px-4 py-2 rounded-lg text-sm font-medium border flex items-center gap-2 transition-colors ${theme === "dark" ? "border-slate-600 text-red-400 hover:bg-slate-700" : "border-slate-300 text-red-500 hover:bg-red-50"}`}>
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>
          <div className="flex gap-2">
            {step > 1 && <button onClick={prevStep} className={`px-5 py-2.5 rounded-lg text-sm font-medium border transition-colors ${theme === "dark" ? "border-slate-600 text-slate-300 hover:bg-slate-700" : "border-slate-300 text-slate-600 hover:bg-slate-50"}`}>Back</button>}
            {step < 3 && <button onClick={nextStep} className="px-5 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors">Continue</button>}
            {step === 3 && <button onClick={handleSubmit} className="px-6 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200">Submit Application</button>}
          </div>
        </div>
      </div>
    </motion.div>
  );
}