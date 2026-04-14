"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  InputAdornment,
  IconButton,
  Alert,
  CircularProgress,
  Divider,
  Chip,
} from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import LockPersonOutlinedIcon from "@mui/icons-material/LockPersonOutlined";
import { validateCredentials, setAuthCookie, isAuthenticated } from "@/lib/auth";

const FEATURES = [
  { icon: ShieldOutlinedIcon, text: "End-to-end encrypted submissions" },
  { icon: VerifiedUserOutlinedIcon, text: "HIPAA compliant data handling" },
  { icon: LockPersonOutlinedIcon, text: "Role-based access control" },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    if (isAuthenticated()) router.replace("/dashboard");
  }, [router]);

  const validateForm = (): boolean => {
    let valid = true;
    setEmailError("");
    setPasswordError("");
    if (!email.trim()) { setEmailError("Email address is required"); valid = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setEmailError("Enter a valid email address"); valid = false; }
    if (!password) { setPasswordError("Password is required"); valid = false; }
    else if (password.length < 6) { setPasswordError("Password must be at least 6 characters"); valid = false; }
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setError("");
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    if (validateCredentials(email, password)) {
      setAuthCookie();
      router.push("/dashboard");
    } else {
      setError("Invalid email or password. Please check your credentials and try again.");
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        background: "linear-gradient(135deg, #0f2347 0%, #1a3a6b 40%, #1e4d8c 70%, #0d3060 100%)",
        position: "relative",
      }}
    >
      {/* Background decorative elements */}
      <Box sx={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        {[
          { w: 600, h: 600, top: "-200px", left: "-200px" },
          { w: 400, h: 400, bottom: "-100px", right: "10%" },
          { w: 300, h: 300, top: "20%", right: "-100px" },
        ].map((s, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              width: s.w, height: s.h,
              top: s.top, left: s.left, bottom: s.bottom, right: s.right,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.12)",
              background: "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)",
            }}
          />
        ))}
        <Box sx={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      </Box>

      {/* Left panel */}
      <Box
        sx={{
          flex: 1,
          display: { xs: "none", lg: "flex" },
          flexDirection: "column",
          justifyContent: "center",
          px: 8,
          position: "relative",
          zIndex: 1,
          overflow: "hidden",
        }}
      >
        <Box sx={{ maxWidth: 460 }}>
          {/* Logo */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 5 }}>
            <Box sx={{ width: 48, height: 48, borderRadius: 2.5, background: "rgba(255,255,255,0.12)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <LocalHospitalIcon sx={{ color: "white", fontSize: 26 }} />
            </Box>
            <Box>
              <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: "1.4rem", color: "white", lineHeight: 1 }}>CareVoice</Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.5)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>Healthcare Grievance System</Typography>
            </Box>
          </Box>

          {/* Headline */}
          <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: "2.4rem", color: "white", lineHeight: 1.15, mb: 2 }}>
            Patient Safety<br />
            <Box component="span" sx={{ color: "#60a5fa" }}>Starts Here.</Box>
          </Typography>

          <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9375rem", lineHeight: 1.7, mb: 5 }}>
            A secure platform for submitting and tracking healthcare grievances, incidents, and complaints.
          </Typography>

          {/* Features */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {FEATURES.map(({ icon: Icon, text }, i) => (
              <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ width: 38, height: 38, borderRadius: 2, background: "rgba(96,165,250,0.15)", border: "1px solid rgba(96,165,250,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon sx={{ color: "#60a5fa", fontSize: 19 }} />
                </Box>
                <Typography sx={{ color: "rgba(255,255,255,0.72)", fontSize: "0.9rem" }}>{text}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Right panel — login card */}
      <Box
        sx={{
          flex: { xs: 1, lg: "0 0 500px" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 2, sm: 3 },
          position: "relative",
          zIndex: 1,
          overflow: "hidden",
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 440 }}>
          {/* Mobile logo */}
          <Box sx={{ display: { xs: "flex", lg: "none" }, alignItems: "center", gap: 1.5, mb: 3, justifyContent: "center" }}>
            <Box sx={{ width: 36, height: 36, borderRadius: 2, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <LocalHospitalIcon sx={{ color: "white", fontSize: 20 }} />
            </Box>
            <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: "1.2rem", color: "white" }}>CareVoice</Typography>
          </Box>

          <Card
            sx={{
              borderRadius: 4,
              background: "rgba(255,255,255,0.98)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 25px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.1)",
              overflow: "visible",
            }}
          >
            <CardContent sx={{ p: { xs: 3, sm: 3.5 } }}>
              {/* Heading */}
              <Box sx={{ mb: 3 }}>
                <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: "1.6rem", color: "#0f172a", lineHeight: 1.2, mb: 0.5 }}>
                  Welcome back
                </Typography>
                <Typography sx={{ color: "#64748b", fontSize: "0.9rem" }}>
                  Sign in to access the grievance portal
                </Typography>
              </Box>

              {error && (
                <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2, fontSize: "0.875rem" }} onClose={() => setError("")}>
                  {error}
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit} noValidate>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  {/* Email */}
                  <Box>
                    <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: "#374151", mb: 0.625 }}>Email Address</Typography>
                    <TextField
                      fullWidth type="email" placeholder="Enter your email"
                      value={email} onChange={(e) => { setEmail(e.target.value); setEmailError(""); }}
                      error={!!emailError} helperText={emailError}
                      disabled={isLoading} autoComplete="email"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <EmailOutlinedIcon sx={{ color: emailError ? "error.main" : "#94a3b8", fontSize: 19 }} />
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2.5, backgroundColor: "#f8fafc", fontSize: "0.9rem", transition: "all 0.2s",
                          "&:hover": { backgroundColor: "#f1f5f9" },
                          "&.Mui-focused": { backgroundColor: "white", "& .MuiOutlinedInput-notchedOutline": { borderWidth: 2, borderColor: "#1a3a6b" } },
                        },
                      }}
                    />
                  </Box>

                  {/* Password */}
                  <Box>
                    <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: "#374151", mb: 0.625 }}>Password</Typography>
                    <TextField
                      fullWidth type={showPassword ? "text" : "password"} placeholder="Enter your password"
                      value={password} onChange={(e) => { setPassword(e.target.value); setPasswordError(""); }}
                      error={!!passwordError} helperText={passwordError}
                      disabled={isLoading} autoComplete="current-password"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <LockOutlinedIcon sx={{ color: passwordError ? "error.main" : "#94a3b8", fontSize: 19 }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton onClick={() => setShowPassword((v) => !v)} edge="end" size="small" tabIndex={-1}>
                              {showPassword
                                ? <VisibilityOffIcon sx={{ fontSize: 19, color: "#94a3b8" }} />
                                : <VisibilityIcon sx={{ fontSize: 19, color: "#94a3b8" }} />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 2.5, backgroundColor: "#f8fafc", fontSize: "0.9rem", transition: "all 0.2s",
                          "&:hover": { backgroundColor: "#f1f5f9" },
                          "&.Mui-focused": { backgroundColor: "white", "& .MuiOutlinedInput-notchedOutline": { borderWidth: 2, borderColor: "#1a3a6b" } },
                        },
                      }}
                    />
                  </Box>

                  {/* Submit */}
                  <Button
                    type="submit" fullWidth variant="contained" disabled={isLoading}
                    sx={{
                      mt: 0.5, py: 1.5, borderRadius: 2.5, fontSize: "0.9375rem", fontWeight: 700,
                      fontFamily: '"Sora", sans-serif', letterSpacing: "0.01em",
                      background: "linear-gradient(135deg, #1a3a6b 0%, #2d5aa0 100%)",
                      boxShadow: "0 4px 14px rgba(26,58,107,0.35)", textTransform: "none",
                      "&:hover": { background: "linear-gradient(135deg, #0f2347 0%, #1a3a6b 100%)", boxShadow: "0 6px 20px rgba(26,58,107,0.45)", transform: "translateY(-1px)" },
                      "&:disabled": { background: "#e2e8f0", color: "#94a3b8", boxShadow: "none", transform: "none" },
                      transition: "all 0.2s ease",
                    }}
                  >
                    {isLoading ? (
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <CircularProgress size={17} sx={{ color: "white" }} />
                        <span>Signing in...</span>
                      </Box>
                    ) : "Sign In to Portal"}
                  </Button>
                </Box>
              </Box>

              <Divider sx={{ my: 2.5 }}>
                <Typography sx={{ fontSize: "0.72rem", color: "#94a3b8", px: 1 }}>Demo Credentials</Typography>
              </Divider>

              {/* Demo credentials card */}
              <Box
                onClick={() => { setEmail("mroads@gmail.com"); setPassword("mroadsayushi"); setError(""); setEmailError(""); setPasswordError(""); }}
                sx={{
                  p: 2, borderRadius: 2.5,
                  background: "linear-gradient(135deg, #eff6ff 0%, #f0fdf4 100%)",
                  border: "1px solid #bfdbfe", cursor: "pointer", transition: "all 0.15s",
                  "&:hover": { borderColor: "#93c5fd", background: "linear-gradient(135deg, #dbeafe 0%, #dcfce7 100%)" },
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.875 }}>
                  <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#1a3a6b", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    Click to auto-fill
                  </Typography>
                  <Chip label="Demo" size="small" sx={{ height: 18, fontSize: "0.62rem", backgroundColor: "#1a3a6b", color: "white", fontWeight: 700 }} />
                </Box>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 0.375 }}>
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Typography sx={{ fontSize: "0.8rem", color: "#64748b", minWidth: 58 }}>Email:</Typography>
                    <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: "#1a3a6b", fontFamily: "monospace" }}>mroads@gmail.com</Typography>
                  </Box>
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Typography sx={{ fontSize: "0.8rem", color: "#64748b", minWidth: 58 }}>Password:</Typography>
                    <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: "#1a3a6b", fontFamily: "monospace" }}>mroadsayushi</Typography>
                  </Box>
                </Box>
              </Box>

              <Typography sx={{ mt: 2, textAlign: "center", fontSize: "0.72rem", color: "#94a3b8", lineHeight: 1.6 }}>
                Protected by enterprise-grade security. By signing in, you agree to our{" "}
                <Box component="span" sx={{ color: "#1a3a6b", fontWeight: 600, cursor: "pointer" }}>Terms of Service</Box>
                {" & "}
                <Box component="span" sx={{ color: "#1a3a6b", fontWeight: 600, cursor: "pointer" }}>Privacy Policy</Box>.
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}