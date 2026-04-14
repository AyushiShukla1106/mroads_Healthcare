import { Chip, ChipProps, Box } from "@mui/material";
import { SubmissionStatus, SeverityLevel, GrievanceType } from "@/types";
import { formatLabel } from "@/lib/utils";

const STATUS_CONFIG: Record<SubmissionStatus, { color: string; bg: string; border: string; dot: string }> = {
  draft:        { color: "#475569", bg: "#f8fafc", border: "#e2e8f0", dot: "#94a3b8" },
  submitted:    { color: "#1d4ed8", bg: "#eff6ff", border: "#bfdbfe", dot: "#3b82f6" },
  under_review: { color: "#b45309", bg: "#fffbeb", border: "#fde68a", dot: "#f59e0b" },
  resolved:     { color: "#15803d", bg: "#f0fdf4", border: "#bbf7d0", dot: "#22c55e" },
  closed:       { color: "#475569", bg: "#f1f5f9", border: "#e2e8f0", dot: "#64748b" },
};

const SEVERITY_CONFIG: Record<SeverityLevel, { color: string; bg: string; border: string }> = {
  low:      { color: "#15803d", bg: "#f0fdf4", border: "#bbf7d0" },
  medium:   { color: "#b45309", bg: "#fffbeb", border: "#fde68a" },
  high:     { color: "#b91c1c", bg: "#fef2f2", border: "#fecaca" },
  critical: { color: "#7f1d1d", bg: "#fee2e2", border: "#fca5a5" },
};

const TYPE_CONFIG: Record<GrievanceType, { color: string; bg: string; border: string }> = {
  grievance: { color: "#1a3a6b", bg: "#eff6ff", border: "#bfdbfe" },
  incident:  { color: "#7c2d12", bg: "#fff7ed", border: "#fed7aa" },
  complaint: { color: "#713f12", bg: "#fefce8", border: "#fef08a" },
  feedback:  { color: "#064e3b", bg: "#ecfdf5", border: "#a7f3d0" },
};

export function StatusBadge({ status, size = "small" }: { status: SubmissionStatus; size?: ChipProps["size"] }) {
  const cfg = STATUS_CONFIG[status];
  return (
    <Chip
      label={
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
          <Box sx={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: cfg.dot, flexShrink: 0 }} />
          {formatLabel(status)}
        </Box>
      }
      size={size}
      sx={{ backgroundColor: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`, fontWeight: 700, fontSize: size === "small" ? "0.72rem" : "0.8rem", letterSpacing: "0.02em" }}
    />
  );
}

export function SeverityBadge({ severity, size = "small" }: { severity: SeverityLevel; size?: ChipProps["size"] }) {
  const cfg = SEVERITY_CONFIG[severity];
  return (
    <Chip
      label={formatLabel(severity).toUpperCase()}
      size={size}
      sx={{ backgroundColor: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`, fontWeight: 800, fontSize: size === "small" ? "0.65rem" : "0.75rem", letterSpacing: "0.08em" }}
    />
  );
}

export function TypeBadge({ type, size = "small" }: { type: GrievanceType; size?: ChipProps["size"] }) {
  const cfg = TYPE_CONFIG[type];
  return (
    <Chip
      label={formatLabel(type)}
      size={size}
      sx={{ backgroundColor: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`, fontWeight: 700, fontSize: size === "small" ? "0.72rem" : "0.8rem" }}
    />
  );
}
