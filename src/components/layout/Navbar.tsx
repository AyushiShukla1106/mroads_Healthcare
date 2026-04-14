"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  AppBar, Toolbar, Typography, Button, Box, Container, Chip,
  Avatar, Menu, MenuItem, Divider, Tooltip, ListItemIcon,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { clearAuthCookie } from "@/lib/auth";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: DashboardIcon },
  { href: "/submit", label: "New Report", icon: AddCircleOutlineIcon },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleLogout = () => {
    clearAuthCookie();
    router.push("/login");
  };

  return (
    <AppBar position="sticky" elevation={0} sx={{ backgroundColor: "white", borderBottom: "1px solid #e8edf5", color: "text.primary" }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ py: 0.75, gap: 2 }}>
          <Link href="/dashboard" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
            <Box sx={{ width: 38, height: 38, borderRadius: 2.5, background: "linear-gradient(135deg, #1a3a6b 0%, #2d5aa0 100%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 8px rgba(26,58,107,0.3)" }}>
              <LocalHospitalIcon sx={{ color: "white", fontSize: 20 }} />
            </Box>
            <Box>
              <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, color: "#1a3a6b", lineHeight: 1.1, fontSize: "1.05rem" }}>CareVoice</Typography>
              <Typography variant="caption" sx={{ color: "#94a3b8", lineHeight: 1, fontSize: "0.65rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>Grievance Portal</Typography>
            </Box>
          </Link>

          <Chip label="v1.0" size="small" sx={{ backgroundColor: "#eff6ff", color: "#1a3a6b", fontWeight: 700, fontSize: "0.65rem", height: 20, border: "1px solid #bfdbfe" }} />
          <Box sx={{ flexGrow: 1 }} />

          <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
            {navItems.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href || pathname.startsWith(href + "/");
              return (
                <Button
                  key={href}
                  component={Link}
                  href={href}
                  variant={isActive ? "contained" : "text"}
                  startIcon={<Icon fontSize="small" />}
                  sx={{
                    color: isActive ? "white" : "#64748b",
                    backgroundColor: isActive ? "#1a3a6b" : "transparent",
                    borderRadius: 2.5, px: 2, py: 1, fontSize: "0.875rem", fontWeight: isActive ? 700 : 600,
                    "&:hover": { backgroundColor: isActive ? "#0f2347" : "#f1f5f9", color: isActive ? "white" : "#1a3a6b" },
                    boxShadow: isActive ? "0 2px 8px rgba(26,58,107,0.25)" : "none",
                  }}
                >
                  {label}
                </Button>
              );
            })}
          </Box>

          <Divider orientation="vertical" flexItem sx={{ mx: 0.5, height: 28, alignSelf: "center" }} />

          <Tooltip title="Account options" arrow>
            <Box onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ display: "flex", alignItems: "center", gap: 1, cursor: "pointer", px: 1.5, py: 0.75, borderRadius: 2.5, border: "1px solid #e2e8f0", transition: "all 0.15s", "&:hover": { backgroundColor: "#f8fafc", borderColor: "#cbd5e1" } }}>
              <Avatar sx={{ width: 30, height: 30, fontSize: "0.75rem", fontWeight: 700, background: "linear-gradient(135deg, #1a3a6b 0%, #2d5aa0 100%)", fontFamily: '"Sora", sans-serif' }}>MR</Avatar>
              <Box sx={{ display: { xs: "none", sm: "block" } }}>
                <Typography sx={{ fontSize: "0.8125rem", fontWeight: 700, color: "#0f172a", lineHeight: 1.2 }}>Admin</Typography>
                <Typography sx={{ fontSize: "0.65rem", color: "#94a3b8", lineHeight: 1 }}>mroads@gmail.com</Typography>
              </Box>
              <KeyboardArrowDownIcon sx={{ fontSize: 16, color: "#94a3b8" }} />
            </Box>
          </Tooltip>

          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)} transformOrigin={{ horizontal: "right", vertical: "top" }} anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            PaperProps={{ sx: { mt: 1, minWidth: 200, borderRadius: 3, border: "1px solid #e8edf5", boxShadow: "0 8px 24px rgba(15,23,42,0.12)", p: 0.5 } }}>
            <Box sx={{ px: 2, py: 1.5, mb: 0.5 }}>
              <Typography sx={{ fontWeight: 700, fontSize: "0.875rem", color: "#0f172a" }}>mroads@gmail.com</Typography>
              <Typography sx={{ fontSize: "0.75rem", color: "#64748b" }}>Administrator</Typography>
            </Box>
            <Divider sx={{ my: 0.5 }} />
            <MenuItem onClick={() => setAnchorEl(null)} sx={{ borderRadius: 2, mx: 0.5, fontSize: "0.875rem", fontWeight: 500 }}>
              <ListItemIcon><PersonOutlineIcon fontSize="small" /></ListItemIcon>
              Profile Settings
            </MenuItem>
            <Divider sx={{ my: 0.5 }} />
            <MenuItem onClick={handleLogout} sx={{ borderRadius: 2, mx: 0.5, fontSize: "0.875rem", fontWeight: 600, color: "#dc2626", "&:hover": { backgroundColor: "#fef2f2" } }}>
              <ListItemIcon><LogoutIcon fontSize="small" sx={{ color: "#dc2626" }} /></ListItemIcon>
              Sign Out
            </MenuItem>
          </Menu>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
