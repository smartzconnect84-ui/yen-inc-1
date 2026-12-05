export type ReviewStatus = "pending" | "under_review" | "approved" | "rejected" | "correction_requested" | "inactive";

export type MemberCategory = "Executive" | "Standard" | "Youth" | "Corporate" | "Volunteer";

export interface Member {
  id: string;
  referenceId: string;
  fullName: string;
  dob: string;
  gender: string;
  nationality: string;
  photoUrl: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  country: string;
  category: MemberCategory;
  occupation: string;
  interests: string;
  skills: string;
  reasonForJoining: string;
  preferredComms: string;
  emergencyContact: string;
  emergencyPhone: string;
  education: string;
  organization: string;
  volunteerAvailability: string;
  additionalComments: string;
  status: ReviewStatus;
  applicationDate: string;
  approvedDate?: string;
  expiryDate?: string;
  privacyConsent: boolean;
  codeOfConductAgreed: boolean;
  accuracyDeclaration: boolean;
  announcementsOptIn: boolean;
  reviewerNotes: ReviewerNote[];
}

export interface ReviewerNote {
  id: string;
  adminUser: string;
  note: string;
  timestamp: string;
  action: string;
}

export interface AuditLog {
  id: string;
  memberId: string;
  action: string;
  details: string;
  adminUser: string;
  timestamp: string;
}

export interface AdminUser {
  email: string;
  password: string;
  role: "super_admin" | "membership_officer";
  name: string;
}

export interface Stats {
  total: number;
  approved: number;
  pending: number;
  underReview: number;
  rejected: number;
  inactive: number;
  monthlyTrends: { month: string; count: number }[];
  categoryDistribution: { category: string; count: number }[];
}

export interface FilterState {
  search: string;
  category: string;
  status: string;
  dateFrom: string;
  dateTo: string;
  city: string;
}
