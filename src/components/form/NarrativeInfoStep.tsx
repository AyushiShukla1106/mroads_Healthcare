"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Grid,
  TextField,
  Typography,
  FormControlLabel,
  Switch,
  Alert,
  LinearProgress,
} from "@mui/material";
import DescriptionIcon from "@mui/icons-material/Description";
import { narrativeInfoSchema, NarrativeInfoFormData } from "@/lib/validations/grievance.schema";
import { NarrativeInfo } from "@/types";

interface NarrativeInfoStepProps {
  defaultValues?: Partial<NarrativeInfo>;
  onNext: (data: NarrativeInfo) => void;
  formId: string;
}

const MAX_DESCRIPTION = 5000;
const MIN_DESCRIPTION = 50;

export function NarrativeInfoStep({ defaultValues, onNext, formId }: NarrativeInfoStepProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<NarrativeInfoFormData>({
    resolver: zodResolver(narrativeInfoSchema),
    defaultValues: {
      hasDocumentation: false,
      ...defaultValues,
    },
  });

  const description = watch("description") || "";
  const descriptionLength = description.length;
  const descriptionProgress = Math.min((descriptionLength / MAX_DESCRIPTION) * 100, 100);
  const isDescriptionValid = descriptionLength >= MIN_DESCRIPTION;

  const onSubmit = (data: NarrativeInfoFormData) => {
    onNext(data as NarrativeInfo);
  };

  return (
    <Box component="form" id={formId} onSubmit={handleSubmit(onSubmit)} noValidate>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            backgroundColor: "#4f46e5",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <DescriptionIcon sx={{ color: "white", fontSize: 20 }} />
        </Box>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: "text.primary", lineHeight: 1.2 }}>
            Your Account
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Provide a detailed account of what happened
          </Typography>
        </Box>
      </Box>

      <Alert severity="info" sx={{ mb: 3 }}>
        Be as specific as possible. Include dates, times, names, and direct quotes where relevant. Your account will be kept confidential.
      </Alert>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <TextField
            {...register("description")}
            label="Full Description of Incident *"
            fullWidth
            required
            multiline
            rows={7}
            error={!!errors.description}
            helperText={errors.description?.message}
            placeholder="Describe exactly what happened, in chronological order. Include what was said or done, by whom, and the impact it had on you or the patient..."
          />
          <Box sx={{ mt: 1 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.5 }}>
              <Typography variant="caption" sx={{ color: isDescriptionValid ? "success.main" : "text.secondary" }}>
                {descriptionLength < MIN_DESCRIPTION
                  ? `${MIN_DESCRIPTION - descriptionLength} more characters needed`
                  : "Minimum length met"}
              </Typography>
              <Typography variant="caption" sx={{ color: descriptionLength > MAX_DESCRIPTION * 0.9 ? "error.main" : "text.secondary" }}>
                {descriptionLength} / {MAX_DESCRIPTION}
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={descriptionProgress}
              sx={{
                height: 3,
                borderRadius: 2,
                backgroundColor: "grey.200",
                "& .MuiLinearProgress-bar": {
                  backgroundColor: descriptionLength > MAX_DESCRIPTION * 0.9
                    ? "error.main"
                    : isDescriptionValid
                    ? "success.main"
                    : "primary.main",
                },
              }}
            />
          </Box>
        </Grid>

        <Grid item xs={12}>
          <TextField
            {...register("immediateAction")}
            label="Immediate Actions Taken (Optional)"
            fullWidth
            multiline
            rows={3}
            error={!!errors.immediateAction}
            helperText={errors.immediateAction?.message || "What steps were taken immediately after the incident?"}
            placeholder="e.g. Spoke with nurse in charge, was offered an apology, was moved to a different room..."
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            {...register("desiredResolution")}
            label="Desired Resolution *"
            fullWidth
            required
            multiline
            rows={3}
            error={!!errors.desiredResolution}
            helperText={errors.desiredResolution?.message || "What outcome are you hoping for from this submission?"}
            placeholder="e.g. A formal apology, a review of procedures, staff retraining, compensation..."
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            {...register("witnesses")}
            label="Witnesses (Optional)"
            fullWidth
            error={!!errors.witnesses}
            helperText={errors.witnesses?.message || "Names or descriptions of anyone who witnessed the incident"}
            placeholder="e.g. Another patient, visitor named John..."
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <Box
            sx={{
              border: "1px solid",
              borderColor: "grey.300",
              borderRadius: 2,
              px: 2,
              py: 1.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: "100%",
              minHeight: 56,
            }}
          >
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                Supporting Documentation
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                Photos, letters, receipts, etc.
              </Typography>
            </Box>
            <Controller
              name="hasDocumentation"
              control={control}
              render={({ field }) => (
                <Switch
                  checked={field.value}
                  onChange={(e) => field.onChange(e.target.checked)}
                  color="primary"
                />
              )}
            />
          </Box>
        </Grid>

        <Grid item xs={12}>
          <TextField
            {...register("additionalComments")}
            label="Additional Comments (Optional)"
            fullWidth
            multiline
            rows={3}
            error={!!errors.additionalComments}
            helperText={errors.additionalComments?.message || "Any other relevant information you would like to share"}
            placeholder="Any further context or comments..."
          />
        </Grid>
      </Grid>
    </Box>
  );
}
