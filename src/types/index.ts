export type GrievanceType = "grievance" | "incident" | "complaint" | "feedback";
export type SeverityLevel = "low" | "medium" | "high" | "critical";
export type SubmissionStatus = "draft" | "submitted" | "under_review" | "resolved" | "closed";
export type Department =
  | "emergency"
  | "cardiology"
  | "neurology"
  | "oncology"
  | "pediatrics"
  | "orthopedics"
  | "radiology"
  | "pharmacy"
  | "billing"
  | "administration"
  | "nursing"
  | "surgery"
  | "other";

export interface PatientInfo {
  fullName: string;
  dateOfBirth: string;
  patientId: string;
  contactEmail: string;
  contactPhone: string;
  relationship: "self" | "family_member" | "caregiver" | "other";
}

export interface IncidentDetails {
  type: GrievanceType;
  severity: SeverityLevel;
  department: Department;
  dateOfIncident: string;
  timeOfIncident: string;
  locationDescription: string;
  staffInvolved: string;
}

export interface NarrativeInfo {
  description: string;
  immediateAction: string;
  desiredResolution: string;
  witnesses: string;
  hasDocumentation: boolean;
  additionalComments: string;
}

export interface ContactPreferences {
  preferredContactMethod: "email" | "phone" | "mail";
  preferredContactTime: "morning" | "afternoon" | "evening" | "anytime";
  consentToContact: boolean;
  consentToShareWithDepartment: boolean;
  requiresInterpreter: boolean;
  interpreterLanguage: string;
}

export interface GrievanceSubmission {
  id: string;
  patientInfo: PatientInfo;
  incidentDetails: IncidentDetails;
  narrativeInfo: NarrativeInfo;
  contactPreferences: ContactPreferences;
  status: SubmissionStatus;
  createdAt: string;
  updatedAt: string;
  submittedAt?: string;
  referenceNumber: string;
}

export interface DashboardFilters {
  status?: SubmissionStatus | "all";
  type?: GrievanceType | "all";
  severity?: SeverityLevel | "all";
  department?: Department | "all";
  dateFrom?: string;
  dateTo?: string;
  search?: string;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface SubmissionsResponse {
  submissions: GrievanceSubmission[];
  pagination: PaginationMeta;
}

export type FormStep = 1 | 2 | 3 | 4 | 5;

export interface StepConfig {
  step: FormStep;
  title: string;
  description: string;
  icon: string;
}

export interface ActionResult<T = void> {
  success: boolean;
  data?: T;
  error?: string;
  fieldErrors?: Record<string, string[]>;
}
