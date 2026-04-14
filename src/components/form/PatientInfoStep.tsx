"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Grid,
  TextField,
  MenuItem,
  Typography,
  FormControl,
  InputLabel,
  Select,
  FormHelperText,
  Alert,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import { patientInfoSchema, PatientInfoFormData } from "@/lib/validations/grievance.schema";
import { PatientInfo } from "@/types";

const RELATIONSHIP_OPTIONS = [
  { value: "self", label: "Self (I am the patient)" },
  { value: "family_member", label: "Family Member" },
  { value: "caregiver", label: "Caregiver / Guardian" },
  { value: "other", label: "Other" },
];

interface PatientInfoStepProps {
  defaultValues?: Partial<PatientInfo>;
  onNext: (data: PatientInfo) => void;
  formId: string;
}

export function PatientInfoStep({ defaultValues, onNext, formId }: PatientInfoStepProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<PatientInfoFormData>({
    resolver: zodResolver(patientInfoSchema),
    defaultValues: defaultValues || {},
  });

  const relationship = watch("relationship");

  const onSubmit = (data: PatientInfoFormData) => {
    onNext(data as PatientInfo);
  };

  return (
    <Box component="form" id={formId} onSubmit={handleSubmit(onSubmit)} noValidate>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            backgroundColor: "primary.main",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <PersonIcon sx={{ color: "white", fontSize: 20 }} />
        </Box>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: "text.primary", lineHeight: 1.2 }}>
            Patient Information
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Provide the details of the patient involved
          </Typography>
        </Box>
      </Box>

      {relationship && relationship !== "self" && (
        <Alert severity="info" sx={{ mb: 3 }}>
          You are submitting this on behalf of a patient. Please provide the patient&apos;s details below.
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <TextField
            {...register("fullName")}
            label="Full Name"
            fullWidth
            required
            error={!!errors.fullName}
            helperText={errors.fullName?.message}
            placeholder="e.g. Jane Smith"
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            {...register("patientId")}
            label="Patient ID / MRN"
            fullWidth
            required
            error={!!errors.patientId}
            helperText={errors.patientId?.message}
            placeholder="e.g. PT-00123"
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            {...register("dateOfBirth")}
            label="Date of Birth"
            type="date"
            fullWidth
            required
            error={!!errors.dateOfBirth}
            helperText={errors.dateOfBirth?.message}
            InputLabelProps={{ shrink: true }}
            inputProps={{ max: new Date().toISOString().split("T")[0] }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl fullWidth required error={!!errors.relationship}>
            <InputLabel>Relationship to Patient</InputLabel>
            <Select {...register("relationship")} label="Relationship to Patient" defaultValue={defaultValues?.relationship || ""}>
              {RELATIONSHIP_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </Select>
            {errors.relationship && <FormHelperText>{errors.relationship.message}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "text.secondary", mb: 2, textTransform: "uppercase", letterSpacing: "0.05em", fontSize: "0.75rem" }}>
            Contact Information
          </Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            {...register("contactEmail")}
            label="Email Address"
            type="email"
            fullWidth
            required
            error={!!errors.contactEmail}
            helperText={errors.contactEmail?.message}
            placeholder="e.g. jane.smith@email.com"
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            {...register("contactPhone")}
            label="Phone Number"
            type="tel"
            fullWidth
            required
            error={!!errors.contactPhone}
            helperText={errors.contactPhone?.message}
            placeholder="e.g. 555-123-4567"
          />
        </Grid>
      </Grid>
    </Box>
  );
}
