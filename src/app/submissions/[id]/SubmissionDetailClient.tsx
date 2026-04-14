"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box, Container, Grid, Card, CardContent, Typography, Button,
  Divider, Alert, MenuItem, Select, FormControl, InputLabel,
  Snackbar, Fade, Chip,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PersonIcon from "@mui/icons-material/Person";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import DescriptionIcon from "@mui/icons-material/Description";
import ContactPhoneIcon from "@mui/icons-material/ContactPhone";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import UpdateIcon from "@mui/icons-material/Update";
import TagIcon from "@mui/icons-material/Tag";
import { GrievanceSubmission, SubmissionStatus } from "@/types";
import { StatusBadge, SeverityBadge, TypeBadge } from "@/components/ui/StatusBadge";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatDate, formatDateTime, formatLabel, SUBMISSION_STATUSES } from "@/lib/utils";
import { updateSubmissionStatusAction } from "@/lib/actions/grievance.actions";

function DetailRow({ label, value, fullWidth }: { label: string; value: string | boolean | undefined; fullWidth?: boolean }) {
  return (
    <Grid item xs={12} sm={fullWidth ? 12 : 6}>
      <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", mb: 0.5 }}>
        {label}
      </Typography>
      <Typography sx={{ fontSize: "0.9rem", fontWeight: 500, color: "#0f172a", wordBreak: "break-word", lineHeight: 1.6 }}>
        {typeof value === "boolean" ? (value ? "Yes" : "No") : value || "—"}
      </Typography>
    </Grid>
  );
}

function SectionCard({ title, icon, accentColor, children }: { title: string; icon: React.ReactNode; accentColor: string; children: React.ReactNode }) {
  return (
    <Card sx={{
      position: "relative", overflow: "hidden",
      transition: "box-shadow 0.2s ease",
      "&:hover": { boxShadow: "0 4px 16px rgba(15,23,42,0.08)" },
      "&::before": { content: '""', position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${accentColor} 0%, ${accentColor}70 100%)` },
    }}>
      <CardContent sx={{ pt: 2.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2.5, pb: 2, borderBottom: "1px solid #f1f5f9" }}>
          <Box sx={{ width: 34, height: 34, borderRadius: 2, backgroundColor: `${accentColor}12`, border: `1px solid ${accentColor}20`, display: "flex", alignItems: "center", justifyContent: "center", color: accentColor }}>
            {icon}
          </Box>
          <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: "0.9375rem", color: "#0f172a" }}>
            {title}
          </Typography>
        </Box>
        <Grid container spacing={2.5}>{children}</Grid>
      </CardContent>
    </Card>
  );
}

export function SubmissionDetailClient({ submission, justSubmitted = false }: { submission: GrievanceSubmission; justSubmitted?: boolean }) {
  const router = useRouter();
  const [status, setStatus] = useState<SubmissionStatus>(submission.status);
  const [isUpdating, setIsUpdating] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" as "success" | "error" });

  const handleStatusUpdate = async (newStatus: SubmissionStatus) => {
    setIsUpdating(true);
    try {
      const result = await updateSubmissionStatusAction(submission.id, newStatus);
      if (result.success) {
        setStatus(newStatus);
        setSnackbar({ open: true, message: "Status updated successfully", severity: "success" });
      } else {
        setSnackbar({ open: true, message: result.error || "Failed to update status", severity: "error" });
      }
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Box sx={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#f1f5f9" }}>
      <PageHeader
        title={submission.referenceNumber}
        subtitle={`Submitted by ${submission.patientInfo.fullName}`}
        breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Submissions" }, { label: submission.referenceNumber }]}
        actions={
          <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => router.push("/dashboard")}
            sx={{ color: "#64748b", borderColor: "#e2e8f0", borderRadius: 2.5, "&:hover": { borderColor: "#cbd5e1", backgroundColor: "#f8fafc" } }}>
            Back
          </Button>
        }
      />

      <Container maxWidth="xl" sx={{ py: 4 }}>
        {justSubmitted && (
          <Fade in timeout={600}>
            <Alert severity="success" icon={<CheckCircleIcon />} sx={{ mb: 3, borderRadius: 3, boxShadow: "0 2px 8px rgba(22,163,74,0.15)" }}>
              <Typography sx={{ fontWeight: 700, fontSize: "0.9375rem" }}>Report submitted successfully!</Typography>
              <Typography variant="body2">Reference: <strong>{submission.referenceNumber}</strong>. Our team will contact you within 5–7 business days.</Typography>
            </Alert>
          </Fade>
        )}

        <Grid container spacing={3}>
          <Grid item xs={12} lg={8}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
              <SectionCard title="Patient Information" icon={<PersonIcon sx={{ fontSize: 18 }} />} accentColor="#1a3a6b">
                <DetailRow label="Full Name" value={submission.patientInfo.fullName} />
                <DetailRow label="Patient ID" value={submission.patientInfo.patientId} />
                <DetailRow label="Date of Birth" value={formatDate(submission.patientInfo.dateOfBirth)} />
                <DetailRow label="Relationship" value={formatLabel(submission.patientInfo.relationship)} />
                <DetailRow label="Email" value={submission.patientInfo.contactEmail} />
                <DetailRow label="Phone" value={submission.patientInfo.contactPhone} />
              </SectionCard>

              <SectionCard title="Incident Details" icon={<ReportProblemIcon sx={{ fontSize: 18 }} />} accentColor="#dc2626">
                <DetailRow label="Type" value={formatLabel(submission.incidentDetails.type)} />
                <DetailRow label="Severity" value={formatLabel(submission.incidentDetails.severity)} />
                <DetailRow label="Department" value={formatLabel(submission.incidentDetails.department)} />
                <DetailRow label="Date" value={formatDate(submission.incidentDetails.dateOfIncident)} />
                <DetailRow label="Time" value={submission.incidentDetails.timeOfIncident} />
                <DetailRow label="Location" value={submission.incidentDetails.locationDescription} fullWidth />
                <DetailRow label="Staff Involved" value={submission.incidentDetails.staffInvolved || "Not specified"} fullWidth />
              </SectionCard>

              <SectionCard title="Narrative Account" icon={<DescriptionIcon sx={{ fontSize: 18 }} />} accentColor="#4f46e5">
                <DetailRow label="Full Description" value={submission.narrativeInfo.description} fullWidth />
                <DetailRow label="Immediate Actions Taken" value={submission.narrativeInfo.immediateAction || "None specified"} fullWidth />
                <DetailRow label="Desired Resolution" value={submission.narrativeInfo.desiredResolution} fullWidth />
                <DetailRow label="Witnesses" value={submission.narrativeInfo.witnesses || "None"} />
                <DetailRow label="Has Documentation" value={submission.narrativeInfo.hasDocumentation} />
                {submission.narrativeInfo.additionalComments && (
                  <DetailRow label="Additional Comments" value={submission.narrativeInfo.additionalComments} fullWidth />
                )}
              </SectionCard>

              <SectionCard title="Contact Preferences" icon={<ContactPhoneIcon sx={{ fontSize: 18 }} />} accentColor="#0891b2">
                <DetailRow label="Contact Method" value={formatLabel(submission.contactPreferences.preferredContactMethod)} />
                <DetailRow label="Best Contact Time" value={formatLabel(submission.contactPreferences.preferredContactTime)} />
                <DetailRow label="Consented to Contact" value={submission.contactPreferences.consentToContact} />
                <DetailRow label="Share with Department" value={submission.contactPreferences.consentToShareWithDepartment} />
                <DetailRow label="Requires Interpreter" value={submission.contactPreferences.requiresInterpreter} />
                {submission.contactPreferences.requiresInterpreter && (
                  <DetailRow label="Interpreter Language" value={submission.contactPreferences.interpreterLanguage} />
                )}
              </SectionCard>
            </Box>
          </Grid>

          <Grid item xs={12} lg={4}>
            <Box sx={{ position: "sticky", top: 80, display: "flex", flexDirection: "column", gap: 2.5 }}>
              <Card sx={{ boxShadow: "0 4px 16px rgba(15,23,42,0.08)" }}>
                <CardContent>
                  <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: "0.9375rem", mb: 2.5, color: "#0f172a" }}>
                    Submission Overview
                  </Typography>

                  <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <Box sx={{ p: 2, borderRadius: 2.5, background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)", border: "1px solid #e2e8f0" }}>
                      <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em", mb: 1 }}>Current Status</Typography>
                      <StatusBadge status={status} size="medium" />
                    </Box>

                    <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                      <TypeBadge type={submission.incidentDetails.type} size="medium" />
                      <SeverityBadge severity={submission.incidentDetails.severity} size="medium" />
                    </Box>

                    <Divider />

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      <Box sx={{ width: 32, height: 32, borderRadius: 2, backgroundColor: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <TagIcon sx={{ fontSize: 16, color: "#1a3a6b" }} />
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em" }}>Reference</Typography>
                        <Typography sx={{ fontFamily: "monospace", fontWeight: 700, color: "#1a3a6b", fontSize: "0.875rem" }}>{submission.referenceNumber}</Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      <Box sx={{ width: 32, height: 32, borderRadius: 2, backgroundColor: "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <CalendarTodayIcon sx={{ fontSize: 16, color: "#16a34a" }} />
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em" }}>Created</Typography>
                        <Typography sx={{ fontSize: "0.875rem", fontWeight: 500, color: "#0f172a" }}>{formatDateTime(submission.createdAt)}</Typography>
                      </Box>
                    </Box>

                    {submission.submittedAt && (
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Box sx={{ width: 32, height: 32, borderRadius: 2, backgroundColor: "#f0fdf4", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <CheckCircleIcon sx={{ fontSize: 16, color: "#16a34a" }} />
                        </Box>
                        <Box>
                          <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em" }}>Submitted</Typography>
                          <Typography sx={{ fontSize: "0.875rem", fontWeight: 500, color: "#0f172a" }}>{formatDateTime(submission.submittedAt)}</Typography>
                        </Box>
                      </Box>
                    )}
                  </Box>
                </CardContent>
              </Card>

              <Card sx={{ boxShadow: "0 4px 16px rgba(15,23,42,0.08)" }}>
                <CardContent>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2.5 }}>
                    <Box sx={{ width: 34, height: 34, borderRadius: 2, backgroundColor: "#fffbeb", border: "1px solid #fde68a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <UpdateIcon sx={{ fontSize: 18, color: "#d97706" }} />
                    </Box>
                    <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: "0.9375rem", color: "#0f172a" }}>
                      Update Status
                    </Typography>
                  </Box>
                  <FormControl fullWidth size="small">
                    <InputLabel>Status</InputLabel>
                    <Select value={status} label="Status" onChange={(e) => handleStatusUpdate(e.target.value as SubmissionStatus)} disabled={isUpdating}
                      sx={{ borderRadius: 2.5 }}>
                      {SUBMISSION_STATUSES.map((s) => (
                        <MenuItem key={s.value} value={s.value}>{s.label}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <Typography sx={{ fontSize: "0.75rem", color: "#94a3b8", mt: 1.5 }}>
                    Last updated: {formatDateTime(submission.updatedAt)}
                  </Typography>
                </CardContent>
              </Card>

              <Card sx={{ background: "linear-gradient(135deg, #eff6ff 0%, #f0fdf4 100%)", border: "1px solid #bfdbfe" }}>
                <CardContent sx={{ py: "16px !important" }}>
                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                    <Chip label={`Dept: ${formatLabel(submission.incidentDetails.department)}`} size="small" sx={{ backgroundColor: "white", fontWeight: 600, fontSize: "0.72rem" }} />
                    {submission.contactPreferences.requiresInterpreter && (
                      <Chip label={`🌐 ${submission.contactPreferences.interpreterLanguage}`} size="small" sx={{ backgroundColor: "white", fontWeight: 600, fontSize: "0.72rem" }} />
                    )}
                    {submission.contactPreferences.consentToShareWithDepartment && (
                      <Chip label="✓ Shared with dept" size="small" sx={{ backgroundColor: "#dcfce7", color: "#15803d", fontWeight: 600, fontSize: "0.72rem" }} />
                    )}
                    {submission.narrativeInfo.hasDocumentation && (
                      <Chip label="📎 Has docs" size="small" sx={{ backgroundColor: "#ede9fe", color: "#6d28d9", fontWeight: 600, fontSize: "0.72rem" }} />
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Box>
          </Grid>
        </Grid>
      </Container>

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar((s) => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
        <Alert severity={snackbar.severity} onClose={() => setSnackbar((s) => ({ ...s, open: false }))} sx={{ boxShadow: "0 8px 24px rgba(15,23,42,0.15)" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
