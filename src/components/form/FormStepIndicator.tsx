"use client";

import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import { FormStep, StepConfig } from "@/types";

interface FormStepIndicatorProps {
  steps: StepConfig[];
  currentStep: FormStep;
  onStepClick?: (step: FormStep) => void;
  completedSteps?: Set<number>;
}

export function FormStepIndicator({ steps, currentStep, onStepClick, completedSteps = new Set() }: FormStepIndicatorProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  if (isMobile) {
    const current = steps.find((s) => s.step === currentStep);
    const progress = (currentStep / steps.length) * 100;
    return (
      <Box sx={{ px: 3, py: 2.5, borderBottom: "1px solid #f1f5f9", background: "white" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
          <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Step {currentStep} of {steps.length}
          </Typography>
          <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#1a3a6b" }}>{Math.round(progress)}%</Typography>
        </Box>
        <Box sx={{ height: 6, borderRadius: 3, backgroundColor: "#f1f5f9", overflow: "hidden", mb: 1.5 }}>
          <Box sx={{ height: "100%", borderRadius: 3, background: "linear-gradient(90deg, #1a3a6b 0%, #2d5aa0 100%)", width: `${progress}%`, transition: "width 0.4s cubic-bezier(0.4,0,0.2,1)" }} />
        </Box>
        {current && (
          <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, color: "#1a3a6b", fontSize: "0.9375rem" }}>{current.title}</Typography>
        )}
      </Box>
    );
  }

  return (
    <Box sx={{ px: 4, py: 3, borderBottom: "1px solid #f1f5f9", background: "linear-gradient(0deg, #fafbfc 0%, white 100%)" }}>
      <Box sx={{ display: "flex", alignItems: "flex-start", position: "relative" }}>
        <Box sx={{ position: "absolute", top: 19, left: 0, right: 0, height: 2, backgroundColor: "#f1f5f9", zIndex: 0 }}>
          <Box sx={{ height: "100%", background: "linear-gradient(90deg, #1a3a6b 0%, #2d5aa0 100%)", width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`, transition: "width 0.4s cubic-bezier(0.4,0,0.2,1)" }} />
        </Box>

        {steps.map((step) => {
          const isActive = step.step === currentStep;
          const isDone = step.step < currentStep || completedSteps.has(step.step);
          const isClickable = onStepClick && (isDone || step.step < currentStep);

          return (
            <Box
              key={step.step}
              onClick={() => isClickable && onStepClick?.(step.step)}
              sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1, zIndex: 1, flex: 1, cursor: isClickable ? "pointer" : "default" }}
            >
              <Box
                sx={{
                  width: 40, height: 40, borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: '"Sora", sans-serif', fontWeight: 800, fontSize: "0.875rem",
                  transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
                  ...(isActive && {
                    background: "linear-gradient(135deg, #1a3a6b 0%, #2d5aa0 100%)",
                    color: "white",
                    boxShadow: "0 0 0 4px rgba(26,58,107,0.15), 0 4px 12px rgba(26,58,107,0.3)",
                    transform: "scale(1.08)",
                  }),
                  ...(isDone && !isActive && {
                    background: "linear-gradient(135deg, #16a34a 0%, #22c55e 100%)",
                    color: "white",
                    boxShadow: "0 2px 8px rgba(22,163,74,0.3)",
                  }),
                  ...(!isActive && !isDone && {
                    backgroundColor: "white",
                    color: "#94a3b8",
                    border: "2px solid #e2e8f0",
                  }),
                }}
              >
                {isDone && !isActive ? <CheckIcon sx={{ fontSize: 18 }} /> : step.step}
              </Box>

              <Box sx={{ textAlign: "center" }}>
                <Typography sx={{
                  display: "block", fontSize: "0.75rem", lineHeight: 1.3, maxWidth: 90,
                  fontWeight: isActive ? 700 : isDone ? 600 : 500,
                  color: isActive ? "#1a3a6b" : isDone ? "#16a34a" : "#94a3b8",
                  transition: "color 0.2s",
                }}>
                  {step.title}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
