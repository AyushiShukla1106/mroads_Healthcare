"use client";

import { createTheme, ThemeProvider, alpha } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { ReactNode } from "react";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1a3a6b", light: "#2d5aa0", dark: "#0f2347", contrastText: "#ffffff" },
    secondary: { main: "#c8932a", light: "#e8b040", dark: "#9a6e1a", contrastText: "#ffffff" },
    error: { main: "#dc2626", light: "#ef4444", dark: "#b91c1c" },
    warning: { main: "#d97706", light: "#f59e0b", dark: "#92400e" },
    success: { main: "#16a34a", light: "#22c55e", dark: "#15803d" },
    info: { main: "#0891b2", light: "#06b6d4", dark: "#0e7490" },
    background: { default: "#f1f5f9", paper: "#ffffff" },
    text: { primary: "#0f172a", secondary: "#64748b" },
    divider: "#e2e8f0",
  },
  typography: {
    fontFamily: '"Sora", "Inter", "Helvetica Neue", Arial, sans-serif',
    h1: { fontWeight: 800, letterSpacing: "-0.03em" },
    h2: { fontWeight: 800, letterSpacing: "-0.025em" },
    h3: { fontWeight: 700, letterSpacing: "-0.02em" },
    h4: { fontWeight: 700, letterSpacing: "-0.015em" },
    h5: { fontWeight: 700, letterSpacing: "-0.01em" },
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 600 },
    subtitle2: { fontWeight: 600 },
    body1: { fontSize: "0.9375rem", lineHeight: 1.65 },
    body2: { fontSize: "0.875rem", lineHeight: 1.6 },
    button: { fontWeight: 700, letterSpacing: "0.005em", textTransform: "none", fontFamily: '"Sora", sans-serif' },
    caption: { fontSize: "0.75rem", letterSpacing: "0.01em" },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 10, padding: "10px 22px", fontSize: "0.9rem", fontWeight: 700, transition: "all 0.18s cubic-bezier(0.4,0,0.2,1)" },
        contained: { "&:hover": { transform: "translateY(-1px)", boxShadow: "0 6px 20px rgba(26,58,107,0.28)" }, "&:active": { transform: "translateY(0)" } },
        outlined: { borderWidth: "1.5px", "&:hover": { borderWidth: "1.5px" } },
        text: { "&:hover": { backgroundColor: alpha("#1a3a6b", 0.06) } },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { boxShadow: "0 1px 3px rgba(15,23,42,0.06), 0 1px 2px rgba(15,23,42,0.04)", borderRadius: 16, border: "1px solid #e8edf5", transition: "box-shadow 0.2s ease" },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": { borderRadius: 10, transition: "all 0.15s ease", "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#1a3a6b" }, "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderWidth: 2 } },
          "& .MuiInputLabel-root": { fontWeight: 500 },
        },
      },
    },
    MuiSelect: { styleOverrides: { outlined: { borderRadius: 10 } } },
    MuiChip: { styleOverrides: { root: { borderRadius: 8, fontWeight: 600, fontSize: "0.75rem" }, sizeSmall: { height: 24, fontSize: "0.7rem" } } },
    MuiTableHead: {
      styleOverrides: {
        root: { "& .MuiTableCell-head": { fontWeight: 700, background: "linear-gradient(0deg,#f8fafc 0%,#f1f5f9 100%)", color: "#475569", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.07em", borderBottom: "2px solid #e2e8f0", padding: "14px 16px" } },
      },
    },
    MuiTableCell: { styleOverrides: { root: { borderBottom: "1px solid #f1f5f9", padding: "14px 16px" }, body: { fontSize: "0.875rem", color: "#0f172a" } } },
    MuiTableRow: { styleOverrides: { root: { "&.MuiTableRow-hover:hover": { backgroundColor: "#f8fafc !important" } } } },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 10, fontSize: "0.875rem" },
        standardInfo: { background: "#eff6ff", border: "1px solid #bfdbfe" },
        standardSuccess: { background: "#f0fdf4", border: "1px solid #bbf7d0" },
        standardWarning: { background: "#fffbeb", border: "1px solid #fde68a" },
        standardError: { background: "#fef2f2", border: "1px solid #fecaca" },
      },
    },
    MuiAppBar: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiTooltip: { styleOverrides: { tooltip: { backgroundColor: "#0f172a", borderRadius: 8, fontSize: "0.8rem", padding: "6px 12px", fontWeight: 500 }, arrow: { color: "#0f172a" } } },
    MuiLinearProgress: { styleOverrides: { root: { borderRadius: 4, backgroundColor: "#e2e8f0" }, bar: { borderRadius: 4 } } },
    MuiDivider: { styleOverrides: { root: { borderColor: "#e2e8f0" } } },
    MuiIconButton: { styleOverrides: { root: { borderRadius: 8, transition: "all 0.15s ease", "&:hover": { backgroundColor: alpha("#1a3a6b", 0.07) } } } },
    MuiSkeleton: { styleOverrides: { root: { borderRadius: 8, backgroundColor: "#f1f5f9" } } },
  },
});

export function MuiProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
