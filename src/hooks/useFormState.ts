"use client";

import { useState, useCallback } from "react";
import { GrievanceSubmission, FormStep } from "@/types";
import { createDraftAction } from "@/lib/actions/grievance.actions";

interface UseFormStateReturn {
  currentStep: FormStep;
  formData: Partial<GrievanceSubmission>;
  submissionId: string | undefined;
  isSaving: boolean;
  lastSaved: Date | undefined;
  goToStep: (step: FormStep) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateFormData: (data: Partial<GrievanceSubmission>) => void;
  saveDraft: () => Promise<void>;
  resetForm: () => void;
}

export function useFormState(): UseFormStateReturn {
  const [currentStep, setCurrentStep] = useState<FormStep>(1);
  const [formData, setFormData] = useState<Partial<GrievanceSubmission>>({});
  const [submissionId, setSubmissionId] = useState<string | undefined>();
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | undefined>();

  const goToStep = useCallback((step: FormStep) => {
    setCurrentStep(step);
  }, []);

  const nextStep = useCallback(() => {
    setCurrentStep((prev) => (prev < 5 ? ((prev + 1) as FormStep) : prev));
  }, []);

  const prevStep = useCallback(() => {
    setCurrentStep((prev) => (prev > 1 ? ((prev - 1) as FormStep) : prev));
  }, []);

  const updateFormData = useCallback((data: Partial<GrievanceSubmission>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  }, []);

  const saveDraft = useCallback(async () => {
    setIsSaving(true);
    try {
      const result = await createDraftAction({
        ...formData,
        id: submissionId,
      });

      if (result.success && result.data) {
        setSubmissionId(result.data.id);
        setLastSaved(new Date());
      }
    } finally {
      setIsSaving(false);
    }
  }, [formData, submissionId]);

  const resetForm = useCallback(() => {
    setCurrentStep(1);
    setFormData({});
    setSubmissionId(undefined);
    setLastSaved(undefined);
  }, []);

  return {
    currentStep,
    formData,
    submissionId,
    isSaving,
    lastSaved,
    goToStep,
    nextStep,
    prevStep,
    updateFormData,
    saveDraft,
    resetForm,
  };
}
