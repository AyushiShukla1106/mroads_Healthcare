"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Grid,
  TextField,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormLabel,
  Paper,
} from "@mui/material";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import { incidentDetailsSchema, IncidentDetailsFormData } from "@/lib/validations/grievance.schema";
import { IncidentDetails } from "@/types";
import { GRIEVANCE_TYPES, SEVERITY_LEVELS, DEPARTMENTS } from "@/lib/utils";

const SEVERITY_COLORS: Record<string, string> = {
  low: "#15803d",
  medium: "#d97706",
  high: "#b91c1c",
  critical: "#7f1d1d",
};

interface IncidentDetailsStepProps {
  defaultValues?: Partial<IncidentDetails>;
  onNext: (data: IncidentDetails) => void;
  formId: string;
}

export function IncidentDetailsStep({ defaultValues, onNext, formId }: IncidentDetailsStepProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<IncidentDetailsFormData>({
    resolver: zodResolver(incidentDetailsSchema),
    defaultValues: defaultValues || {},
  });

  const selectedSeverity = watch("severity");

  const onSubmit = (data: IncidentDetailsFormData) => {
    onNext(data as IncidentDetails);
  };

  return (
    <Box component="form" id={formId} onSubmit={handleSubmit(onSubmit)} noValidate>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            backgroundColor: "#b91c1c",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ReportProblemIcon sx={{ color: "white", fontSize: 20 }} />
        </Box>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: "text.primary", lineHeight: 1.2 }}>
            Incident Details
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Describe the nature and circumstances of the incident
          </Typography>
        </Box>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "text.secondary", mb: 1.5, textTransform: "uppercase", letterSpacing: "0.05em", fontSize: "0.75rem" }}>
            Classification
          </Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl fullWidth required error={!!errors.type}>
            <InputLabel>Grievance Type</InputLabel>
            <Controller
              name="type"
              control={control}
              defaultValue={defaultValues?.type}
              render={({ field }) => (
                <Select {...field} label="Grievance Type" value={field.value || ""}>
                  {GRIEVANCE_TYPES.map((t) => (
                    <MenuItem key={t.value} value={t.value}>
                      {t.label}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            {errors.type && <FormHelperText>{errors.type.message}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl fullWidth required error={!!errors.department}>
            <InputLabel>Department</InputLabel>
            <Controller
              name="department"
              control={control}
              defaultValue={defaultValues?.department}
              render={({ field }) => (
                <Select {...field} label="Department" value={field.value || ""}>
                  {DEPARTMENTS.map((d) => (
                    <MenuItem key={d.value} value={d.value}>
                      {d.label}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            {errors.department && <FormHelperText>{errors.department.message}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <FormControl component="fieldset" error={!!errors.severity} required>
            <FormLabel
              component="legend"
              sx={{ fontSize: "0.875rem", fontWeight: 600, color: "text.primary", mb: 1.5, "&.Mui-focused": { color: "text.primary" } }}
            >
              Severity Level *
            </FormLabel>
            <Controller
              name="severity"
              control={control}
              defaultValue={defaultValues?.severity}
              render={({ field }) => (
                <RadioGroup row {...field} value={field.value || ""}>
                  <Grid container spacing={2}>
                    {SEVERITY_LEVELS.map((level) => {
                      const isSelected = selectedSeverity === level.value;
                      return (
                        <Grid item xs={12} sm={6} md={3} key={level.value}>
                          <Paper
                            variant="outlined"
                            sx={{
                              p: 2,
                              cursor: "pointer",
                              border: "2px solid",
                              borderColor: isSelected ? SEVERITY_COLORS[level.value] : "grey.200",
                              backgroundColor: isSelected ? SEVERITY_COLORS[level.value] + "08" : "white",
                              transition: "all 0.15s ease",
                              "&:hover": { borderColor: SEVERITY_COLORS[level.value], backgroundColor: SEVERITY_COLORS[level.value] + "05" },
                            }}
                            onClick={() => field.onChange(level.value)}
                          >
                            <FormControlLabel
                              value={level.value}
                              control={
                                <Radio
                                  size="small"
                                  sx={{ color: SEVERITY_COLORS[level.value], "&.Mui-checked": { color: SEVERITY_COLORS[level.value] } }}
                                />
                              }
                              label={
                                <Box>
                                  <Typography variant="body2" sx={{ fontWeight: 700, color: SEVERITY_COLORS[level.value] }}>
                                    {level.label}
                                  </Typography>
                                  <Typography variant="caption" sx={{ color: "text.secondary", lineHeight: 1.3 }}>
                                    {level.description}
                                  </Typography>
                                </Box>
                              }
                              sx={{ m: 0, alignItems: "flex-start" }}
                            />
                          </Paper>
                        </Grid>
                      );
                    })}
                  </Grid>
                </RadioGroup>
              )}
            />
            {errors.severity && <FormHelperText>{errors.severity.message}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "text.secondary", mb: 1, textTransform: "uppercase", letterSpacing: "0.05em", fontSize: "0.75rem" }}>
            When & Where
          </Typography>
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            {...register("dateOfIncident")}
            label="Date of Incident"
            type="date"
            fullWidth
            required
            error={!!errors.dateOfIncident}
            helperText={errors.dateOfIncident?.message}
            InputLabelProps={{ shrink: true }}
            inputProps={{ max: new Date().toISOString().split("T")[0] }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <TextField
            {...register("timeOfIncident")}
            label="Approximate Time"
            type="time"
            fullWidth
            required
            error={!!errors.timeOfIncident}
            helperText={errors.timeOfIncident?.message}
            InputLabelProps={{ shrink: true }}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            {...register("locationDescription")}
            label="Location Description"
            fullWidth
            required
            error={!!errors.locationDescription}
            helperText={errors.locationDescription?.message || "e.g. Emergency Room, Bay 3 or 2nd Floor Corridor near Radiology"}
            placeholder="Describe specifically where the incident occurred"
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            {...register("staffInvolved")}
            label="Staff Involved (Optional)"
            fullWidth
            multiline
            rows={2}
            error={!!errors.staffInvolved}
            helperText={errors.staffInvolved?.message || "Names or descriptions of staff involved, if known"}
            placeholder="e.g. Dr. Smith, Nurse on duty in Bay 3"
          />
        </Grid>
      </Grid>
    </Box>
  );
}
