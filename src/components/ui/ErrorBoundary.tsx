"use client";

import React from "react";
import { Box, Button, Typography, Container } from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import RefreshIcon from "@mui/icons-material/Refresh";
import HomeIcon from "@mui/icons-material/Home";

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <ErrorFallback
          error={this.state.error}
          onReset={() => this.setState({ hasError: false, error: undefined })}
        />
      );
    }
    return this.props.children;
  }
}

interface ErrorFallbackProps {
  error?: Error;
  onReset?: () => void;
  title?: string;
  description?: string;
}

export function ErrorFallback({ error, onReset, title, description }: ErrorFallbackProps) {
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "50vh",
          textAlign: "center",
          py: 8,
        }}
      >
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)",
            border: "2px solid #fca5a5",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 3,
            animation: "pulse 2s ease-in-out infinite",
            "@keyframes pulse": {
              "0%, 100%": { boxShadow: "0 0 0 0 rgba(239,68,68,0.2)" },
              "50%": { boxShadow: "0 0 0 12px rgba(239,68,68,0)" },
            },
          }}
        >
          <ErrorOutlineIcon sx={{ fontSize: 40, color: "#dc2626" }} />
        </Box>

        <Typography
          sx={{
            fontFamily: '"Sora", sans-serif',
            fontWeight: 800,
            fontSize: "1.5rem",
            color: "#0f172a",
            mb: 1,
          }}
        >
          {title || "Something went wrong"}
        </Typography>

        <Typography sx={{ color: "#64748b", fontSize: "0.9375rem", mb: 2, maxWidth: 380, lineHeight: 1.7 }}>
          {description || "An unexpected error occurred. This has been logged and our team has been notified."}
        </Typography>

        {error?.message && (
          <Box
            sx={{
              mb: 4,
              px: 3,
              py: 2,
              borderRadius: 2,
              background: "#fef2f2",
              border: "1px solid #fecaca",
              maxWidth: 400,
              width: "100%",
            }}
          >
            <Typography sx={{ fontFamily: "monospace", fontSize: "0.8125rem", color: "#dc2626", wordBreak: "break-word" }}>
              {error.message}
            </Typography>
          </Box>
        )}

        <Box sx={{ display: "flex", gap: 2 }}>
          {onReset && (
            <Button
              variant="contained"
              startIcon={<RefreshIcon />}
              onClick={onReset}
              sx={{
                background: "linear-gradient(135deg, #1a3a6b 0%, #2d5aa0 100%)",
                borderRadius: 2.5,
                textTransform: "none",
                fontWeight: 700,
                px: 3,
              }}
            >
              Try Again
            </Button>
          )}
          <Button
            variant="outlined"
            startIcon={<HomeIcon />}
            onClick={() => (window.location.href = "/dashboard")}
            sx={{ borderRadius: 2.5, textTransform: "none", fontWeight: 600, px: 3, borderWidth: 1.5 }}
          >
            Go to Dashboard
          </Button>
        </Box>
      </Box>
    </Container>
  );
}

export function SectionErrorFallback({ onReset }: { onReset?: () => void }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        py: 6,
        px: 4,
        textAlign: "center",
        background: "#fef2f2",
        borderRadius: 3,
        border: "1px solid #fecaca",
      }}
    >
      <ErrorOutlineIcon sx={{ fontSize: 36, color: "#dc2626", mb: 1.5 }} />
      <Typography sx={{ fontWeight: 700, color: "#0f172a", mb: 0.5 }}>
        Failed to load this section
      </Typography>
      <Typography sx={{ color: "#64748b", fontSize: "0.875rem", mb: 2.5 }}>
        There was a problem rendering this component.
      </Typography>
      {onReset && (
        <Button size="small" variant="outlined" color="error" startIcon={<RefreshIcon />} onClick={onReset} sx={{ borderRadius: 2, textTransform: "none" }}>
          Retry
        </Button>
      )}
    </Box>
  );
}
