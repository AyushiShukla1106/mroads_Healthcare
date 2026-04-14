import { Box, Typography, Breadcrumbs, Link as MuiLink } from "@mui/material";
import Link from "next/link";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { ReactNode } from "react";

interface BreadcrumbItem { label: string; href?: string; }

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  accentColor?: string;
}

export function PageHeader({ title, subtitle, breadcrumbs, actions, accentColor = "#1a3a6b" }: PageHeaderProps) {
  return (
    <Box sx={{ background: "white", borderBottom: "1px solid #e8edf5", px: { xs: 2, md: 4 }, py: 3 }}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <Breadcrumbs separator={<NavigateNextIcon sx={{ fontSize: 14 }} />} sx={{ mb: 1.5, "& .MuiBreadcrumbs-separator": { color: "#cbd5e1" } }}>
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            if (isLast || !crumb.href) return (
              <Typography key={index} sx={{ fontSize: "0.8125rem", color: isLast ? "#0f172a" : "#94a3b8", fontWeight: isLast ? 600 : 400 }}>{crumb.label}</Typography>
            );
            return (
              <MuiLink key={index} component={Link} href={crumb.href} sx={{ fontSize: "0.8125rem", color: "#94a3b8", textDecoration: "none", fontWeight: 500, "&:hover": { color: "#1a3a6b" } }}>{crumb.label}</MuiLink>
            );
          })}
        </Breadcrumbs>
      )}

      <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 2 }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
          <Box sx={{ width: 4, height: 36, borderRadius: 2, background: `linear-gradient(180deg, ${accentColor} 0%, ${accentColor}60 100%)`, mt: 0.25, flexShrink: 0 }} />
          <Box>
            <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, color: "#0f172a", lineHeight: 1.2, fontSize: { xs: "1.4rem", md: "1.65rem" } }}>
              {title}
            </Typography>
            {subtitle && <Typography variant="body2" sx={{ color: "#64748b", mt: 0.5 }}>{subtitle}</Typography>}
          </Box>
        </Box>
        {actions && <Box sx={{ flexShrink: 0 }}>{actions}</Box>}
      </Box>
    </Box>
  );
}
