"use server";

import { revalidatePath } from "next/cache";
import { v4 as uuidv4 } from "uuid";
import { fullGrievanceSchema } from "@/lib/validations/grievance.schema";
import {
  saveSubmission,
  getSubmissionById,
  getFilteredSubmissions,
  getAllSubmissions,
} from "@/store/submissions.store";
import {
  GrievanceSubmission,
  SubmissionStatus,
  DashboardFilters,
  SubmissionsResponse,
  ActionResult,
} from "@/types";

function generateReferenceNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(10000 + Math.random() * 90000);
  return `GRV-${year}-${random}`;
}

export async function createDraftAction(
  data: Partial<GrievanceSubmission>
): Promise<ActionResult<GrievanceSubmission>> {
  try {
    const id = data.id || uuidv4();
    const existing = data.id ? getSubmissionById(data.id) : undefined;

    const submission: GrievanceSubmission = {
      ...existing,
      ...data,
      id,
      status: "draft",
      referenceNumber: existing?.referenceNumber || generateReferenceNumber(),
      createdAt: existing?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as GrievanceSubmission;

    const saved = saveSubmission(submission);
    revalidatePath("/dashboard");

    return { success: true, data: saved };
  } catch {
    return { success: false, error: "Failed to save draft. Please try again." };
  }
}

export async function submitGrievanceAction(
  data: Partial<GrievanceSubmission> & { id?: string }
): Promise<ActionResult<GrievanceSubmission>> {
  try {
    const validationResult = fullGrievanceSchema.safeParse({
      patientInfo: data.patientInfo,
      incidentDetails: data.incidentDetails,
      narrativeInfo: data.narrativeInfo,
      contactPreferences: data.contactPreferences,
    });

    if (!validationResult.success) {
      const fieldErrors: Record<string, string[]> = {};
      validationResult.error.issues.forEach((issue) => {
        const path = issue.path.join(".");
        if (!fieldErrors[path]) fieldErrors[path] = [];
        fieldErrors[path].push(issue.message);
      });
      return {
        success: false,
        error: "Validation failed. Please check your form inputs.",
        fieldErrors,
      };
    }

    const id = data.id || uuidv4();
    const existing = data.id ? getSubmissionById(data.id) : undefined;
    const now = new Date().toISOString();

    const submission: GrievanceSubmission = {
      id,
      patientInfo: validationResult.data.patientInfo,
      incidentDetails: validationResult.data.incidentDetails,
      narrativeInfo: validationResult.data.narrativeInfo,
      contactPreferences: validationResult.data.contactPreferences,
      status: "submitted",
      referenceNumber: existing?.referenceNumber || generateReferenceNumber(),
      createdAt: existing?.createdAt || now,
      updatedAt: now,
      submittedAt: now,
    };

    const saved = saveSubmission(submission);
    revalidatePath("/dashboard");
    revalidatePath(`/submissions/${id}`);

    return { success: true, data: saved };
  } catch {
    return { success: false, error: "Failed to submit grievance. Please try again." };
  }
}

export async function getSubmissionAction(id: string): Promise<ActionResult<GrievanceSubmission>> {
  try {
    const submission = getSubmissionById(id);
    if (!submission) {
      return { success: false, error: "Submission not found." };
    }
    return { success: true, data: submission };
  } catch {
    return { success: false, error: "Failed to retrieve submission." };
  }
}

export async function getSubmissionsAction(
  filters: DashboardFilters,
  page: number = 1,
  pageSize: number = 10
): Promise<ActionResult<SubmissionsResponse>> {
  try {
    const result = getFilteredSubmissions(filters, page, pageSize);
    return { success: true, data: result };
  } catch {
    return { success: false, error: "Failed to retrieve submissions." };
  }
}

export async function updateSubmissionStatusAction(
  id: string,
  status: SubmissionStatus
): Promise<ActionResult<GrievanceSubmission>> {
  try {
    const existing = getSubmissionById(id);
    if (!existing) {
      return { success: false, error: "Submission not found." };
    }

    const updated = saveSubmission({ ...existing, status, updatedAt: new Date().toISOString() });
    revalidatePath("/dashboard");
    revalidatePath(`/submissions/${id}`);

    return { success: true, data: updated };
  } catch {
    return { success: false, error: "Failed to update submission status." };
  }
}

export async function getDashboardStatsAction(): Promise<
  ActionResult<{
    total: number;
    byStatus: Record<string, number>;
    bySeverity: Record<string, number>;
    byType: Record<string, number>;
  }>
> {
  try {
    const all = getAllSubmissions();

    const byStatus: Record<string, number> = {};
    const bySeverity: Record<string, number> = {};
    const byType: Record<string, number> = {};

    all.forEach((s) => {
      byStatus[s.status] = (byStatus[s.status] || 0) + 1;
      bySeverity[s.incidentDetails.severity] = (bySeverity[s.incidentDetails.severity] || 0) + 1;
      byType[s.incidentDetails.type] = (byType[s.incidentDetails.type] || 0) + 1;
    });

    return {
      success: true,
      data: {
        total: all.length,
        byStatus,
        bySeverity,
        byType,
      },
    };
  } catch {
    return { success: false, error: "Failed to retrieve dashboard statistics." };
  }
}
