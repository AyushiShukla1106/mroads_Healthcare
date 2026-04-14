"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box, Container, Card, CardContent, Button, Divider,
  Alert, Snackbar, Typography, Tooltip, Fade,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SaveIcon from "@mui/icons-material/Save";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useFormState } from "@/hooks/useFormState";
import { submitGrievanceAction } from "@/lib/actions/grievance.actions";
import { FormStepIndicator } from "@/components/form/FormStepIndicator";
import { PatientInfoStep } from "@/components/form/PatientInfoStep";
import { IncidentDetailsStep } from "@/components/form/IncidentDetailsStep";
import { NarrativeInfoStep } from "@/components/form/NarrativeInfoStep";
import { ContactPreferencesStep } from "@/components/form/ContactPreferencesStep";
import { ReviewStep } from "@/components/form/ReviewStep";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { FORM_STEPS } from "@/lib/utils";
import { GrievanceSubmission, FormStep, PatientInfo, IncidentDetails, NarrativeInfo, ContactPreferences } from "@/types";
import { PageHeader } from "@/components/ui/PageHeader";

const FORM_ID = "grievance-step-form";

export function SubmitFormClient() {
  const router = useRouter();
  const { currentStep, formData, submissionId, isSaving, lastSaved, goToStep, nextStep, prevStep, updateFormData, saveDraft } = useFormState();
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" as "success" | "error" });

  const markComplete = (step: number) => setCompletedSteps((p) => new Set([...p, step]));

  const handlePatientInfoNext = (data: PatientInfo) => { updateFormData({ patientInfo: data }); markComplete(1); nextStep(); };
  const handleIncidentDetailsNext = (data: IncidentDetails) => { updateFormData({ incidentDetails: data }); markComplete(2); nextStep(); };
  const handleNarrativeNext = (data: NarrativeInfo) => { updateFormData({ narrativeInfo: data }); markComplete(3); nextStep(); };
  const handleContactPreferencesNext = (data: ContactPreferences) => { updateFormData({ contactPreferences: data }); markComplete(4); nextStep(); };

  const handleSaveDraft = async () => {
    await saveDraft();
    setSnackbar({ open: true, message: "Draft saved successfully", severity: "success" });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const result = await submitGrievanceAction({ ...formData, id: submissionId } as Partial<GrievanceSubmission> & { id?: string });
      if (result.success && result.data) {
        router.push(`/submissions/${result.data.id}?submitted=true`);
      } else {
        setSubmitError(result.error || "Submission failed. Please try again.");
      }
    } catch {
      setSubmitError("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box sx={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#f1f5f9" }}>
      <PageHeader
        title="Submit a Report"
        subtitle="File a healthcare grievance, incident, or complaint securely"
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "New Report" }]}
      />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Fade in timeout={350}>
          <Card sx={{ overflow: "visible", boxShadow: "0 4px 16px rgba(15,23,42,0.08)", border: "1px solid #e8edf5" }}>
            <FormStepIndicator steps={FORM_STEPS} currentStep={currentStep} completedSteps={completedSteps}
              onStepClick={(step) => { if (step < currentStep || completedSteps.has(step)) goToStep(step); }} />

            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              {submitError && <Alert severity="error" sx={{ mb: 3 }} onClose={() => setSubmitError(null)}>{submitError}</Alert>}

              <ErrorBoundary>
                {currentStep === 1 && <PatientInfoStep defaultValues={formData.patientInfo} onNext={handlePatientInfoNext} formId={FORM_ID} />}
                {currentStep === 2 && <IncidentDetailsStep defaultValues={formData.incidentDetails} onNext={handleIncidentDetailsNext} formId={FORM_ID} />}
                {currentStep === 3 && <NarrativeInfoStep defaultValues={formData.narrativeInfo} onNext={handleNarrativeNext} formId={FORM_ID} />}
                {currentStep === 4 && <ContactPreferencesStep defaultValues={formData.contactPreferences} onNext={handleContactPreferencesNext} formId={FORM_ID} />}
                {currentStep === 5 && <ReviewStep formData={formData} onSubmit={handleSubmit} onEditStep={goToStep} isSubmitting={isSubmitting} />}
              </ErrorBoundary>
            </CardContent>

            {currentStep < 5 && (
              <>
                <Divider />
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: { xs: 3, md: 4 }, py: 2.5, backgroundColor: "#fafbfc" }}>
                  <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
                    {currentStep > 1 && (
                      <Button variant="outlined" color="inherit" startIcon={<ArrowBackIcon />} onClick={prevStep}
                        sx={{ color: "#64748b", borderColor: "#e2e8f0", "&:hover": { borderColor: "#cbd5e1", backgroundColor: "#f8fafc" } }}>
                        Back
                      </Button>
                    )}
                    <Tooltip title={lastSaved ? `Last saved at ${lastSaved.toLocaleTimeString()}` : "Save progress as draft"} arrow>
                      <Button variant="text" startIcon={<SaveIcon fontSize="small" />} onClick={handleSaveDraft} disabled={isSaving}
                        sx={{ color: "#64748b", fontSize: "0.875rem", "&:hover": { backgroundColor: "#f1f5f9", color: "#1a3a6b" } }}>
                        {isSaving ? "Saving..." : "Save Draft"}
                      </Button>
                    </Tooltip>
                    {lastSaved && (
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <CheckCircleIcon sx={{ fontSize: 14, color: "#16a34a" }} />
                        <Typography variant="caption" sx={{ color: "#16a34a", fontWeight: 600 }}>Saved {lastSaved.toLocaleTimeString()}</Typography>
                      </Box>
                    )}
                  </Box>

                  <Button type="submit" form={FORM_ID} variant="contained" endIcon={<ArrowForwardIcon />}
                    sx={{ background: "linear-gradient(135deg, #1a3a6b 0%, #2d5aa0 100%)", borderRadius: 2.5, minWidth: 140, boxShadow: "0 2px 8px rgba(26,58,107,0.3)" }}>
                    {currentStep === 4 ? "Review" : "Continue"}
                  </Button>
                </Box>
              </>
            )}
          </Card>
        </Fade>
      </Container>

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar((s) => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
        <Alert severity={snackbar.severity} onClose={() => setSnackbar((s) => ({ ...s, open: false }))} sx={{ boxShadow: "0 8px 24px rgba(15,23,42,0.15)" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
