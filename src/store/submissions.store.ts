import { GrievanceSubmission, SubmissionsResponse, DashboardFilters } from "@/types";

const submissions: Map<string, GrievanceSubmission> = new Map();

const seedData: GrievanceSubmission[] = [
  {
    id: "seed-001",
    referenceNumber: "GRV-2024-0001",
    status: "submitted",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    submittedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    patientInfo: {
      fullName: "Margaret Thompson",
      dateOfBirth: "1965-03-15",
      patientId: "PT-00123",
      contactEmail: "m.thompson@email.com",
      contactPhone: "555-234-5678",
      relationship: "self",
    },
    incidentDetails: {
      type: "grievance",
      severity: "high",
      department: "emergency",
      dateOfIncident: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      timeOfIncident: "14:30",
      locationDescription: "Emergency Room, Bay 3",
      staffInvolved: "Dr. Reynolds, Nurse Williams",
    },
    narrativeInfo: {
      description:
        "I waited over 4 hours in the emergency room despite presenting with severe chest pain. Multiple requests to nurses were met with dismissal. This delay in care is unacceptable and potentially dangerous.",
      immediateAction: "Eventually seen by a doctor who confirmed I was having a minor cardiac event",
      desiredResolution: "Formal apology and review of triage protocols",
      witnesses: "Other patients in waiting area",
      hasDocumentation: true,
      additionalComments: "This is not the first time I've experienced poor care at this facility",
    },
    contactPreferences: {
      preferredContactMethod: "email",
      preferredContactTime: "morning",
      consentToContact: true,
      consentToShareWithDepartment: true,
      requiresInterpreter: false,
      interpreterLanguage: "",
    },
  },
  {
    id: "seed-002",
    referenceNumber: "GRV-2024-0002",
    status: "under_review",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    submittedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    patientInfo: {
      fullName: "Robert Hernandez",
      dateOfBirth: "1978-11-22",
      patientId: "PT-00456",
      contactEmail: "r.hernandez@email.com",
      contactPhone: "555-876-5432",
      relationship: "self",
    },
    incidentDetails: {
      type: "incident",
      severity: "critical",
      department: "pharmacy",
      dateOfIncident: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      timeOfIncident: "09:15",
      locationDescription: "Hospital Pharmacy, Ground Floor",
      staffInvolved: "Pharmacist on duty",
    },
    narrativeInfo: {
      description:
        "I was dispensed the wrong medication dosage. The prescription clearly stated 10mg but I received 100mg tablets. I only noticed when I got home and compared with my previous prescription.",
      immediateAction: "Returned medication, spoke with pharmacy manager",
      desiredResolution: "Full investigation of pharmacy dispensing processes and staff retraining",
      witnesses: "Wife was present",
      hasDocumentation: true,
      additionalComments: "",
    },
    contactPreferences: {
      preferredContactMethod: "phone",
      preferredContactTime: "afternoon",
      consentToContact: true,
      consentToShareWithDepartment: true,
      requiresInterpreter: false,
      interpreterLanguage: "",
    },
  },
  {
    id: "seed-003",
    referenceNumber: "GRV-2024-0003",
    status: "draft",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    patientInfo: {
      fullName: "Sarah Chen",
      dateOfBirth: "1990-06-08",
      patientId: "PT-00789",
      contactEmail: "s.chen@email.com",
      contactPhone: "555-345-6789",
      relationship: "self",
    },
    incidentDetails: {
      type: "complaint",
      severity: "medium",
      department: "billing",
      dateOfIncident: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      timeOfIncident: "11:00",
      locationDescription: "Billing Department, 2nd Floor",
      staffInvolved: "",
    },
    narrativeInfo: {
      description:
        "I received a bill for services that were supposed to be fully covered by my insurance. Despite providing my insurance information multiple times, the billing department continues to send me incorrect bills.",
      immediateAction: "Called billing department three times with no resolution",
      desiredResolution: "Correct billing and reimbursement of any overpayments",
      witnesses: "",
      hasDocumentation: false,
      additionalComments: "",
    },
    contactPreferences: {
      preferredContactMethod: "email",
      preferredContactTime: "anytime",
      consentToContact: true,
      consentToShareWithDepartment: false,
      requiresInterpreter: false,
      interpreterLanguage: "",
    },
  },
  {
    id: "seed-004",
    referenceNumber: "GRV-2024-0004",
    status: "resolved",
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    submittedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    patientInfo: {
      fullName: "James O'Brien",
      dateOfBirth: "1955-09-30",
      patientId: "PT-00321",
      contactEmail: "j.obrien@email.com",
      contactPhone: "555-567-8901",
      relationship: "self",
    },
    incidentDetails: {
      type: "feedback",
      severity: "low",
      department: "nursing",
      dateOfIncident: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      timeOfIncident: "08:00",
      locationDescription: "Ward 4B",
      staffInvolved: "Night shift nursing team",
    },
    narrativeInfo: {
      description:
        "The night shift nurses were loud during their shift changes, waking up patients repeatedly. While I understand shift changes are necessary, more consideration for sleeping patients would be appreciated.",
      immediateAction: "Spoke with ward manager who was apologetic",
      desiredResolution: "Implementation of quieter shift change protocols",
      witnesses: "Other patients in ward",
      hasDocumentation: false,
      additionalComments: "Overall care was excellent, this is just a small improvement suggestion",
    },
    contactPreferences: {
      preferredContactMethod: "email",
      preferredContactTime: "morning",
      consentToContact: true,
      consentToShareWithDepartment: true,
      requiresInterpreter: false,
      interpreterLanguage: "",
    },
  },
  {
    id: "seed-005",
    referenceNumber: "GRV-2024-0005",
    status: "submitted",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    patientInfo: {
      fullName: "Amara Okonkwo",
      dateOfBirth: "1982-04-17",
      patientId: "PT-00654",
      contactEmail: "a.okonkwo@email.com",
      contactPhone: "555-678-9012",
      relationship: "family_member",
    },
    incidentDetails: {
      type: "grievance",
      severity: "high",
      department: "surgery",
      dateOfIncident: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      timeOfIncident: "16:45",
      locationDescription: "Pre-operative waiting area",
      staffInvolved: "Pre-op nursing staff",
    },
    narrativeInfo: {
      description:
        "My mother was scheduled for surgery at 2pm. We waited until 5pm with no explanation for the delay. She had been fasting since midnight and was in significant discomfort. When we asked for information, staff were dismissive and unhelpful.",
      immediateAction: "Surgery eventually performed, outcome was successful",
      desiredResolution: "Better communication about surgical delays and improved patient dignity protocols",
      witnesses: "Father and brother were present",
      hasDocumentation: false,
      additionalComments: "",
    },
    contactPreferences: {
      preferredContactMethod: "email",
      preferredContactTime: "evening",
      consentToContact: true,
      consentToShareWithDepartment: true,
      requiresInterpreter: true,
      interpreterLanguage: "Igbo",
    },
  },
];

seedData.forEach((submission) => {
  submissions.set(submission.id, submission);
});

export function getAllSubmissions(): GrievanceSubmission[] {
  return Array.from(submissions.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getSubmissionById(id: string): GrievanceSubmission | undefined {
  return submissions.get(id);
}

export function saveSubmission(submission: GrievanceSubmission): GrievanceSubmission {
  submission.updatedAt = new Date().toISOString();
  submissions.set(submission.id, submission);
  return submission;
}

export function deleteSubmission(id: string): boolean {
  return submissions.delete(id);
}

export function getFilteredSubmissions(
  filters: DashboardFilters,
  page: number,
  pageSize: number
): SubmissionsResponse {
  let filtered = getAllSubmissions();

  if (filters.status && filters.status !== "all") {
    filtered = filtered.filter((s) => s.status === filters.status);
  }

  if (filters.type && filters.type !== "all") {
    filtered = filtered.filter((s) => s.incidentDetails.type === filters.type);
  }

  if (filters.severity && filters.severity !== "all") {
    filtered = filtered.filter((s) => s.incidentDetails.severity === filters.severity);
  }

  if (filters.department && filters.department !== "all") {
    filtered = filtered.filter((s) => s.incidentDetails.department === filters.department);
  }

  if (filters.search) {
    const search = filters.search.toLowerCase();
    filtered = filtered.filter(
      (s) =>
        s.patientInfo.fullName.toLowerCase().includes(search) ||
        s.referenceNumber.toLowerCase().includes(search) ||
        s.patientInfo.patientId.toLowerCase().includes(search) ||
        s.narrativeInfo.description.toLowerCase().includes(search)
    );
  }

  if (filters.dateFrom) {
    filtered = filtered.filter((s) => new Date(s.createdAt) >= new Date(filters.dateFrom!));
  }

  if (filters.dateTo) {
    filtered = filtered.filter((s) => new Date(s.createdAt) <= new Date(filters.dateTo!));
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const paginatedSubmissions = filtered.slice(start, start + pageSize);

  return {
    submissions: paginatedSubmissions,
    pagination: {
      page,
      pageSize,
      total,
      totalPages,
    },
  };
}
