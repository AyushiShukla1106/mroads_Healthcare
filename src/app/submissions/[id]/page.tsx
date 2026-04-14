import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSubmissionAction } from "@/lib/actions/grievance.actions";
import { SubmissionDetailClient } from "./SubmissionDetailClient";

interface SubmissionPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ submitted?: string }>;
}

export async function generateMetadata({ params }: SubmissionPageProps): Promise<Metadata> {
  const { id } = await params;
  const result = await getSubmissionAction(id);
  if (!result.success || !result.data) {
    return { title: "Submission Not Found" };
  }
  return {
    title: `${result.data.referenceNumber} — ${result.data.patientInfo.fullName}`,
    description: `Grievance submission details for ${result.data.referenceNumber}`,
  };
}

export const dynamic = "force-dynamic";

export default async function SubmissionDetailPage({ params, searchParams }: SubmissionPageProps) {
  const { id } = await params;
  const { submitted } = await searchParams;
  const result = await getSubmissionAction(id);

  if (!result.success || !result.data) {
    notFound();
  }

  return (
    <SubmissionDetailClient
      submission={result.data}
      justSubmitted={submitted === "true"}
    />
  );
}
