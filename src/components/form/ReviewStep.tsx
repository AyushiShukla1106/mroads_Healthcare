"use client";

import {
  Box,
  Grid,
  Typography,
  Paper,
  Divider,
  Button,
  Alert,
  Chip,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditIcon from "@mui/icons-material/Edit";
import PersonIcon from "@mui/icons-material/Person";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import DescriptionIcon from "@mui/icons-material/Description";
import ContactPhoneIcon from "@mui/icons-material/ContactPhone";
import { GrievanceSubmission, FormStep } from "@/types";
import { formatLabel, formatDate } from "@/lib/utils";
import { StatusBadge, SeverityBadge, TypeBadge } from "@/components/ui/StatusBadge";

interface ReviewField {
  label: string;
  value: string | boolean | undefined;
}

function ReviewSection({
  title,
  icon,
  accentColor,
  fields,
  onEdit,
  step,
}: {
  title: string;
  icon: React.ReactNode;
  accentColor: string;
  fields: ReviewField[];
  onEdit: (step: FormStep) => void;
  step: FormStep;
}) {
  return (
    <Paper
      variant="outlined"
      sx={{ borderRadius: 3, overflow: "hidden", border: "1px solid", borderColor: "grey.200" }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 3,
          py: 2,
          backgroundColor: "grey.50",
          borderBottom: "1px solid",
          borderColor: "grey.200",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box sx={{ color: accentColor }}>{icon}</Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>
        </Box>
        <Button
          size="small"
          startIcon={<EditIcon fontSize="small" />}
          onClick={() => onEdit(step)}
          sx={{ color: "text.secondary", fontSize: "0.8125rem" }}
        >
          Edit
        </Button>
      </Box>

      <Box sx={{ px: 3, py: 2 }}>
        <Grid container spacing={2}>
          {fields.map(({ label, value }) => (
            <Grid item xs={12} sm={6} key={label}>
              <Typography variant="caption" sx={{ color: "text.secondary", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>
                {label}
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.25, fontWeight: 500, color: "text.primary", wordBreak: "break-word" }}>
                {typeof value === "boolean" ? (value ? "Yes" : "No") : value || "—"}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Paper>
  );
}

interface ReviewStepProps {
  formData: Partial<GrievanceSubmission>;
  onSubmit: () => void;
  onEditStep: (step: FormStep) => void;
  isSubmitting: boolean;
}

export function ReviewStep({ formData, onSubmit, onEditStep, isSubmitting }: ReviewStepProps) {
  const { patientInfo, incidentDetails, narrativeInfo, contactPreferences } = formData;

  const patientFields: ReviewField[] = [
    { label: "Full Name", value: patientInfo?.fullName },
    { label: "Patient ID", value: patientInfo?.patientId },
    { label: "Date of Birth", value: patientInfo?.dateOfBirth ? formatDate(patientInfo.dateOfBirth) : undefined },
    { label: "Relationship", value: patientInfo?.relationship ? formatLabel(patientInfo.relationship) : undefined },
    { label: "Email", value: patientInfo?.contactEmail },
    { label: "Phone", value: patientInfo?.contactPhone },
  ];

  const incidentFields: ReviewField[] = [
    { label: "Type", value: incidentDetails?.type ? formatLabel(incidentDetails.type) : undefined },
    { label: "Severity", value: incidentDetails?.severity ? formatLabel(incidentDetails.severity) : undefined },
    { label: "Department", value: incidentDetails?.department ? formatLabel(incidentDetails.department) : undefined },
    { label: "Date", value: incidentDetails?.dateOfIncident ? formatDate(incidentDetails.dateOfIncident) : undefined },
    { label: "Time", value: incidentDetails?.timeOfIncident },
    { label: "Location", value: incidentDetails?.locationDescription },
    { label: "Staff Involved", value: incidentDetails?.staffInvolved || "Not specified" },
  ];

  const narrativeFields: ReviewField[] = [
    { label: "Description", value: narrativeInfo?.description },
    { label: "Desired Resolution", value: narrativeInfo?.desiredResolution },
    { label: "Immediate Actions Taken", value: narrativeInfo?.immediateAction || "None specified" },
    { label: "Witnesses", value: narrativeInfo?.witnesses || "None specified" },
    { label: "Has Supporting Documentation", value: narrativeInfo?.hasDocumentation },
  ];

  const contactFields: ReviewField[] = [
    { label: "Contact Method", value: contactPreferences?.preferredContactMethod ? formatLabel(contactPreferences.preferredContactMethod) : undefined },
    { label: "Best Time to Contact", value: contactPreferences?.preferredContactTime ? formatLabel(contactPreferences.preferredContactTime) : undefined },
    { label: "Consent to Contact", value: contactPreferences?.consentToContact },
    { label: "Share with Department", value: contactPreferences?.consentToShareWithDepartment },
    { label: "Requires Interpreter", value: contactPreferences?.requiresInterpreter },
    { label: "Interpreter Language", value: contactPreferences?.requiresInterpreter ? contactPreferences?.interpreterLanguage || "Not specified" : undefined },
  ].filter((f) => f.value !== undefined);

  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            backgroundColor: "#15803d",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CheckCircleIcon sx={{ color: "white", fontSize: 20 }} />
        </Box>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: "text.primary", lineHeight: 1.2 }}>
            Review Your Submission
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Please review all details carefully before submitting
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mb: 3 }}>
        {incidentDetails?.type && <TypeBadge type={incidentDetails.type} size="medium" />}
        {incidentDetails?.severity && <SeverityBadge severity={incidentDetails.severity} size="medium" />}
        <Chip label="Draft" color="default" size="medium" sx={{ fontWeight: 600 }} />
      </Box>

      <Alert severity="warning" sx={{ mb: 3 }}>
        Once submitted, you cannot edit this report. Please ensure all information is accurate.
      </Alert>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
        {patientInfo && (
          <ReviewSection
            title="Patient Information"
            icon={<PersonIcon fontSize="small" />}
            accentColor="#1a3a6b"
            fields={patientFields}
            onEdit={onEditStep}
            step={1}
          />
        )}

        {incidentDetails && (
          <ReviewSection
            title="Incident Details"
            icon={<ReportProblemIcon fontSize="small" />}
            accentColor="#b91c1c"
            fields={incidentFields}
            onEdit={onEditStep}
            step={2}
          />
        )}

        {narrativeInfo && (
          <ReviewSection
            title="Narrative Account"
            icon={<DescriptionIcon fontSize="small" />}
            accentColor="#4f46e5"
            fields={narrativeFields}
            onEdit={onEditStep}
            step={3}
          />
        )}

        {contactPreferences && (
          <ReviewSection
            title="Contact Preferences"
            icon={<ContactPhoneIcon fontSize="small" />}
            accentColor="#0891b2"
            fields={contactFields}
            onEdit={onEditStep}
            step={4}
          />
        )}
      </Box>

      <Divider sx={{ my: 3 }} />

      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={onSubmit}
          disabled={isSubmitting}
          startIcon={<CheckCircleIcon />}
          sx={{ minWidth: 200, py: 1.5 }}
        >
          {isSubmitting ? "Submitting..." : "Submit Grievance"}
        </Button>
      </Box>
    </Box>
  );
}
