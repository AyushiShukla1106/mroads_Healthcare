"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Grid,
  TextField,
  Typography,
  FormControl,
  FormControlLabel,
  Switch,
  FormHelperText,
  ToggleButtonGroup,
  ToggleButton,
  Alert,
  Paper,
  Checkbox,
  FormGroup,
} from "@mui/material";
import ContactPhoneIcon from "@mui/icons-material/ContactPhone";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import MailIcon from "@mui/icons-material/Mail";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import Brightness5Icon from "@mui/icons-material/Brightness5";
import NightsStayIcon from "@mui/icons-material/NightsStay";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { contactPreferencesSchema, ContactPreferencesFormData } from "@/lib/validations/grievance.schema";
import { ContactPreferences } from "@/types";

const CONTACT_METHODS = [
  { value: "email", label: "Email", icon: EmailIcon },
  { value: "phone", label: "Phone", icon: PhoneIcon },
  { value: "mail", label: "Post / Mail", icon: MailIcon },
];

const CONTACT_TIMES = [
  { value: "morning", label: "Morning", sublabel: "8am – 12pm", icon: WbSunnyIcon },
  { value: "afternoon", label: "Afternoon", sublabel: "12pm – 5pm", icon: Brightness5Icon },
  { value: "evening", label: "Evening", sublabel: "5pm – 8pm", icon: NightsStayIcon },
  { value: "anytime", label: "Anytime", sublabel: "No preference", icon: AccessTimeIcon },
];

interface ContactPreferencesStepProps {
  defaultValues?: Partial<ContactPreferences>;
  onNext: (data: ContactPreferences) => void;
  formId: string;
}

export function ContactPreferencesStep({ defaultValues, onNext, formId }: ContactPreferencesStepProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<ContactPreferencesFormData>({
    resolver: zodResolver(contactPreferencesSchema),
    defaultValues: {
      consentToContact: false,
      consentToShareWithDepartment: false,
      requiresInterpreter: false,
      interpreterLanguage: "",
      ...defaultValues,
    },
  });

  const requiresInterpreter = watch("requiresInterpreter");
  const consentToContact = watch("consentToContact");

  const onSubmit = (data: ContactPreferencesFormData) => {
    onNext(data as ContactPreferences);
  };

  return (
    <Box component="form" id={formId} onSubmit={handleSubmit(onSubmit)} noValidate>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            backgroundColor: "#0891b2",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ContactPhoneIcon sx={{ color: "white", fontSize: 20 }} />
        </Box>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: "text.primary", lineHeight: 1.2 }}>
            Contact Preferences
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            How and when would you like us to contact you
          </Typography>
        </Box>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "text.secondary", mb: 2, textTransform: "uppercase", letterSpacing: "0.05em", fontSize: "0.75rem" }}>
            Preferred Contact Method
          </Typography>
          <Controller
            name="preferredContactMethod"
            control={control}
            render={({ field }) => (
              <FormControl error={!!errors.preferredContactMethod} fullWidth>
                <ToggleButtonGroup
                  value={field.value || null}
                  exclusive
                  onChange={(_, val) => val && field.onChange(val)}
                  sx={{ gap: 2, flexWrap: "wrap" }}
                >
                  {CONTACT_METHODS.map(({ value, label, icon: Icon }) => (
                    <ToggleButton
                      key={value}
                      value={value}
                      sx={{
                        flex: 1,
                        minWidth: 120,
                        py: 2,
                        border: "1.5px solid !important",
                        borderColor: "grey.300 !important",
                        borderRadius: "8px !important",
                        flexDirection: "column",
                        gap: 1,
                        "&.Mui-selected": {
                          backgroundColor: "primary.main",
                          color: "white",
                          borderColor: "primary.main !important",
                          "&:hover": { backgroundColor: "primary.dark" },
                        },
                      }}
                    >
                      <Icon fontSize="small" />
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{label}</Typography>
                    </ToggleButton>
                  ))}
                </ToggleButtonGroup>
                {errors.preferredContactMethod && (
                  <FormHelperText>{errors.preferredContactMethod.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />
        </Grid>

        <Grid item xs={12}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "text.secondary", mb: 2, textTransform: "uppercase", letterSpacing: "0.05em", fontSize: "0.75rem" }}>
            Preferred Contact Time
          </Typography>
          <Controller
            name="preferredContactTime"
            control={control}
            render={({ field }) => (
              <FormControl error={!!errors.preferredContactTime} fullWidth>
                <Grid container spacing={2}>
                  {CONTACT_TIMES.map(({ value, label, sublabel, icon: Icon }) => {
                    const isSelected = field.value === value;
                    return (
                      <Grid item xs={6} md={3} key={value}>
                        <Paper
                          variant="outlined"
                          onClick={() => field.onChange(value)}
                          sx={{
                            p: 2,
                            cursor: "pointer",
                            textAlign: "center",
                            border: "1.5px solid",
                            borderColor: isSelected ? "primary.main" : "grey.200",
                            backgroundColor: isSelected ? "primary.main" + "08" : "white",
                            transition: "all 0.15s ease",
                            "&:hover": { borderColor: "primary.main", backgroundColor: "primary.main" + "05" },
                          }}
                        >
                          <Icon sx={{ color: isSelected ? "primary.main" : "grey.400", mb: 0.5, fontSize: 24 }} />
                          <Typography variant="body2" sx={{ fontWeight: 700, color: isSelected ? "primary.main" : "text.primary" }}>
                            {label}
                          </Typography>
                          <Typography variant="caption" sx={{ color: "text.secondary" }}>
                            {sublabel}
                          </Typography>
                        </Paper>
                      </Grid>
                    );
                  })}
                </Grid>
                {errors.preferredContactTime && (
                  <FormHelperText error>{errors.preferredContactTime.message}</FormHelperText>
                )}
              </FormControl>
            )}
          />
        </Grid>

        <Grid item xs={12}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "text.secondary", mb: 2, textTransform: "uppercase", letterSpacing: "0.05em", fontSize: "0.75rem" }}>
            Additional Needs
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", p: 2, border: "1px solid", borderColor: "grey.200", borderRadius: 2, mb: 2 }}>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>Requires Language Interpreter</Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                Do you need an interpreter for any meetings or calls?
              </Typography>
            </Box>
            <Controller
              name="requiresInterpreter"
              control={control}
              render={({ field }) => (
                <Switch checked={field.value} onChange={(e) => field.onChange(e.target.checked)} color="primary" />
              )}
            />
          </Box>

          {requiresInterpreter && (
            <TextField
              {...register("interpreterLanguage")}
              label="Preferred Language"
              fullWidth
              error={!!errors.interpreterLanguage}
              helperText={errors.interpreterLanguage?.message}
              placeholder="e.g. Spanish, Mandarin, Arabic..."
              sx={{ mb: 2 }}
            />
          )}
        </Grid>

        <Grid item xs={12}>
          <Paper
            variant="outlined"
            sx={{
              p: 3,
              backgroundColor: "grey.50",
              border: "1.5px solid",
              borderColor: errors.consentToContact ? "error.main" : consentToContact ? "success.main" : "grey.200",
            }}
          >
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
              Consents & Permissions
            </Typography>
            <FormGroup>
              <Controller
                name="consentToContact"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={<Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)} color="primary" />}
                    label={
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          I consent to being contacted regarding this submission *
                        </Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          Required to process your grievance/incident report
                        </Typography>
                      </Box>
                    }
                    sx={{ alignItems: "flex-start", mb: 1.5 }}
                  />
                )}
              />
              {errors.consentToContact && (
                <FormHelperText error sx={{ ml: 4, mt: -1, mb: 1.5 }}>
                  {errors.consentToContact.message}
                </FormHelperText>
              )}

              <Controller
                name="consentToShareWithDepartment"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={<Checkbox checked={field.value} onChange={(e) => field.onChange(e.target.checked)} color="primary" />}
                    label={
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          I consent to sharing this report with the relevant department
                        </Typography>
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          Helps expedite resolution but is not required
                        </Typography>
                      </Box>
                    }
                    sx={{ alignItems: "flex-start" }}
                  />
                )}
              />
            </FormGroup>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Alert severity="warning" variant="outlined">
            By submitting this form, you confirm that the information provided is accurate to the best of your knowledge. False submissions may impact the integrity of our grievance process.
          </Alert>
        </Grid>
      </Grid>
    </Box>
  );
}
