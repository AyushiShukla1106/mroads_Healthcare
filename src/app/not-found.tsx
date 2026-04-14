import { Box, Container, Typography, Button } from "@mui/material";
import Link from "next/link";

export default function NotFound() {
  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 64px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ textAlign: "center", py: 8 }}>
          <Typography
            sx={{
              fontFamily: '"Sora", sans-serif', fontWeight: 800,
              fontSize: { xs: "6rem", md: "9rem" }, lineHeight: 1,
              background: "linear-gradient(135deg, #1a3a6b 0%, #2d5aa0 60%, #60a5fa 100%)",
              backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              mb: 2,
            }}
          >
            404
          </Typography>
          <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: "1.5rem", color: "#0f172a", mb: 1.5 }}>
            Page Not Found
          </Typography>
          <Typography sx={{ color: "#64748b", mb: 4, maxWidth: 360, mx: "auto", lineHeight: 1.7 }}>
            The submission or page you are looking for does not exist or may have been removed.
          </Typography>
          <Button component={Link} href="/dashboard" variant="contained" size="large"
            sx={{ background: "linear-gradient(135deg, #1a3a6b 0%, #2d5aa0 100%)", borderRadius: 3, px: 4, py: 1.5, fontFamily: '"Sora", sans-serif', fontWeight: 700, boxShadow: "0 4px 14px rgba(26,58,107,0.35)" }}>
            Back to Dashboard
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
