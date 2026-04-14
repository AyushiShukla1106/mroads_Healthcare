import { Card, CardContent, Box, Typography } from "@mui/material";
import { ReactNode } from "react";

interface InfoCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  accentColor: string;
  bgColor?: string;
  trend?: { value: number; label: string; positive?: boolean };
}

export function InfoCard({ title, value, subtitle, icon, accentColor, bgColor, trend }: InfoCardProps) {
  return (
    <Card
      sx={{
        height: "100%",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.2s ease",
        "&:hover": { transform: "translateY(-2px)", boxShadow: "0 8px 24px rgba(15,23,42,0.10)" },
        "&::before": { content: '""', position: "absolute", top: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg, ${accentColor} 0%, ${accentColor}99 100%)` },
      }}
    >
      <CardContent sx={{ pt: 3, pb: "20px !important" }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 2.5 }}>
          <Box
            sx={{
              width: 52, height: 52, borderRadius: 3,
              background: bgColor || `${accentColor}12`,
              border: `1px solid ${accentColor}20`,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: accentColor, "& svg": { fontSize: 26 },
            }}
          >
            {icon}
          </Box>
          {trend && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, px: 1.5, py: 0.5, borderRadius: 5, backgroundColor: trend.positive ? "#f0fdf4" : "#fef2f2", border: `1px solid ${trend.positive ? "#bbf7d0" : "#fecaca"}` }}>
              <Typography sx={{ fontWeight: 700, fontSize: "0.75rem", color: trend.positive ? "#16a34a" : "#dc2626" }}>
                {trend.positive ? "+" : ""}{trend.value}%
              </Typography>
            </Box>
          )}
        </Box>

        <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, color: "#0f172a", lineHeight: 1, mb: 0.75, fontSize: { xs: "2rem", md: "2.5rem" } }}>
          {value}
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 600, color: "#475569", mb: 0.25 }}>{title}</Typography>
        {subtitle && <Typography variant="caption" sx={{ color: "#94a3b8" }}>{subtitle}</Typography>}
        {trend && (
          <Typography variant="caption" sx={{ color: "#94a3b8", mt: 0.5, display: "block" }}>{trend.label}</Typography>
        )}
      </CardContent>
    </Card>
  );
}
