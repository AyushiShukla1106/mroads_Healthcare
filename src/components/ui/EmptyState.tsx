import { Box, Typography, Button } from "@mui/material";
import { ReactNode } from "react";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", py: 10, px: 4, textAlign: "center" }}>
      <Box sx={{
        width: 80, height: 80, borderRadius: "50%",
        background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
        border: "2px solid #e2e8f0",
        display: "flex", alignItems: "center", justifyContent: "center",
        mb: 3, color: "#94a3b8", "& svg": { fontSize: 36 },
      }}>
        {icon}
      </Box>
      <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: "1.25rem", color: "#0f172a", mb: 1 }}>{title}</Typography>
      <Typography variant="body2" sx={{ color: "#64748b", maxWidth: 380, mb: 3, lineHeight: 1.7 }}>{description}</Typography>
      {action && (
        <Button variant="contained" onClick={action.onClick}
          sx={{ background: "linear-gradient(135deg, #1a3a6b 0%, #2d5aa0 100%)", borderRadius: 2.5, px: 3, minWidth: 150 }}>
          {action.label}
        </Button>
      )}
    </Box>
  );
}
