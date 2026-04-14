import { GrievanceType, SeverityLevel, SubmissionStatus, Department, StepConfig } from "@/types";

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateString));
}

export function formatDateTime(dateString: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(dateString));
}

export function getStatusColor(
  status: SubmissionStatus
): "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning" {
  const map: Record<SubmissionStatus, "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning"> =
    {
      draft: "default",
      submitted: "primary",
      under_review: "warning",
      resolved: "success",
      closed: "secondary",
    };
  return map[status];
}

export function getSeverityColor(
  severity: SeverityLevel
): "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning" {
  const map: Record<
    SeverityLevel,
    "default" | "primary" | "secondary" | "error" | "info" | "success" | "warning"
  > = {
    low: "success",
    medium: "warning",
    high: "error",
    critical: "error",
  };
  return map[severity];
}

export function formatLabel(value: string): string {
  return value
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export const GRIEVANCE_TYPES: { value: GrievanceType; label: string }[] = [
  { value: "grievance", label: "Grievance" },
  { value: "incident", label: "Incident Report" },
  { value: "complaint", label: "Complaint" },
  { value: "feedback", label: "Feedback" },
];

export const SEVERITY_LEVELS: { value: SeverityLevel; label: string; description: string }[] = [
  { value: "low", label: "Low", description: "Minor inconvenience, no immediate harm" },
  { value: "medium", label: "Medium", description: "Moderate impact on care quality" },
  { value: "high", label: "High", description: "Significant impact on patient safety or care" },
  { value: "critical", label: "Critical", description: "Immediate threat to patient safety" },
];

export const DEPARTMENTS: { value: Department; label: string }[] = [
  { value: "emergency", label: "Emergency" },
  { value: "cardiology", label: "Cardiology" },
  { value: "neurology", label: "Neurology" },
  { value: "oncology", label: "Oncology" },
  { value: "pediatrics", label: "Pediatrics" },
  { value: "orthopedics", label: "Orthopedics" },
  { value: "radiology", label: "Radiology" },
  { value: "pharmacy", label: "Pharmacy" },
  { value: "billing", label: "Billing" },
  { value: "administration", label: "Administration" },
  { value: "nursing", label: "Nursing" },
  { value: "surgery", label: "Surgery" },
  { value: "other", label: "Other" },
];

export const SUBMISSION_STATUSES: { value: SubmissionStatus; label: string }[] = [
  { value: "draft", label: "Draft" },
  { value: "submitted", label: "Submitted" },
  { value: "under_review", label: "Under Review" },
  { value: "resolved", label: "Resolved" },
  { value: "closed", label: "Closed" },
];

export const FORM_STEPS: StepConfig[] = [
  {
    step: 1,
    title: "Patient Information",
    description: "Provide patient and reporter details",
    icon: "Person",
  },
  {
    step: 2,
    title: "Incident Details",
    description: "Describe what happened and when",
    icon: "ReportProblem",
  },
  {
    step: 3,
    title: "Narrative",
    description: "Provide a full account of the incident",
    icon: "Description",
  },
  {
    step: 4,
    title: "Contact Preferences",
    description: "How should we reach you",
    icon: "ContactPhone",
  },
  {
    step: 5,
    title: "Review & Submit",
    description: "Review your submission before sending",
    icon: "CheckCircle",
  },
];
