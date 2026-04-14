"use client";

import { useState } from "react";
import {
  Box, Grid, TextField, MenuItem, Button, InputAdornment,
  Typography, Collapse, Chip, IconButton, Tooltip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import ClearIcon from "@mui/icons-material/Clear";
import TuneIcon from "@mui/icons-material/Tune";
import { DashboardFilters } from "@/types";
import { GRIEVANCE_TYPES, SEVERITY_LEVELS, DEPARTMENTS, SUBMISSION_STATUSES } from "@/lib/utils";

const DEFAULT_FILTERS: DashboardFilters = { status: "all", type: "all", severity: "all", department: "all", search: "", dateFrom: "", dateTo: "" };

const selectSx = {
  "& .MuiOutlinedInput-root": { borderRadius: 2.5, backgroundColor: "white", fontSize: "0.875rem", "&:hover": { backgroundColor: "white" } },
};

export function DashboardFiltersPanel({ filters, onFiltersChange }: { filters: DashboardFilters; onFiltersChange: (f: DashboardFilters) => void }) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const activeCount = Object.entries(filters).filter(([k, v]) => v && v !== "all" && v !== "" && k !== "search").length;
  const set = (key: keyof DashboardFilters, value: string) => onFiltersChange({ ...filters, [key]: value });
  const reset = () => { onFiltersChange(DEFAULT_FILTERS); setShowAdvanced(false); };

  return (
    <Box>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} md={4}>
          <TextField
            fullWidth size="small" placeholder="Search by name, reference, patient ID..."
            value={filters.search || ""}
            onChange={(e) => set("search", e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: "#94a3b8", fontSize: 18 }} /></InputAdornment>,
              endAdornment: filters.search ? (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => set("search", "")} sx={{ color: "#94a3b8" }}>
                    <ClearIcon sx={{ fontSize: 16 }} />
                  </IconButton>
                </InputAdornment>
              ) : null,
              sx: { borderRadius: 2.5, backgroundColor: "white", fontSize: "0.875rem" },
            }}
          />
        </Grid>

        {[
          { key: "status" as keyof DashboardFilters, label: "Status", options: SUBMISSION_STATUSES, allLabel: "All Statuses" },
          { key: "type" as keyof DashboardFilters, label: "Type", options: GRIEVANCE_TYPES, allLabel: "All Types" },
          { key: "severity" as keyof DashboardFilters, label: "Severity", options: SEVERITY_LEVELS, allLabel: "All Severities" },
        ].map(({ key, label, options, allLabel }) => (
          <Grid item xs={6} md={2} key={key}>
            <TextField select fullWidth label={label} size="small" value={filters[key] || "all"} onChange={(e) => set(key, e.target.value)} sx={selectSx}>
              <MenuItem value="all" sx={{ fontSize: "0.875rem" }}>{allLabel}</MenuItem>
              {options.map((o) => <MenuItem key={o.value} value={o.value} sx={{ fontSize: "0.875rem" }}>{o.label}</MenuItem>)}
            </TextField>
          </Grid>
        ))}

        <Grid item xs={6} md={2}>
          <Box sx={{ display: "flex", gap: 1 }}>
            <Tooltip title="Advanced filters" arrow>
              <Button
                variant={showAdvanced ? "contained" : "outlined"} size="small" startIcon={<TuneIcon fontSize="small" />}
                onClick={() => setShowAdvanced((v) => !v)}
                sx={{
                  flex: 1, borderRadius: 2.5, borderColor: "#e2e8f0", color: showAdvanced ? "white" : "#64748b", fontSize: "0.8125rem",
                  backgroundColor: showAdvanced ? "#1a3a6b" : "white",
                  "&:hover": { backgroundColor: showAdvanced ? "#0f2347" : "#f8fafc", borderColor: "#cbd5e1" },
                }}
              >
                Filters
                {activeCount > 0 && (
                  <Box component="span" sx={{ ml: 0.75, width: 18, height: 18, borderRadius: "50%", backgroundColor: showAdvanced ? "rgba(255,255,255,0.3)" : "#1a3a6b", color: showAdvanced ? "white" : "white", fontSize: "0.65rem", fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    {activeCount}
                  </Box>
                )}
              </Button>
            </Tooltip>
          </Box>
        </Grid>
      </Grid>

      <Collapse in={showAdvanced}>
        <Box sx={{ mt: 2.5, pt: 2.5, borderTop: "1px dashed #e2e8f0" }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={3}>
              <TextField select fullWidth label="Department" size="small" value={filters.department || "all"} onChange={(e) => set("department", e.target.value)} sx={selectSx}>
                <MenuItem value="all" sx={{ fontSize: "0.875rem" }}>All Departments</MenuItem>
                {DEPARTMENTS.map((d) => <MenuItem key={d.value} value={d.value} sx={{ fontSize: "0.875rem" }}>{d.label}</MenuItem>)}
              </TextField>
            </Grid>
            <Grid item xs={6} md={2}>
              <TextField fullWidth label="Date From" type="date" size="small" value={filters.dateFrom || ""} onChange={(e) => set("dateFrom", e.target.value)} InputLabelProps={{ shrink: true }} sx={selectSx} />
            </Grid>
            <Grid item xs={6} md={2}>
              <TextField fullWidth label="Date To" type="date" size="small" value={filters.dateTo || ""} onChange={(e) => set("dateTo", e.target.value)} InputLabelProps={{ shrink: true }} sx={selectSx} />
            </Grid>
            <Grid item xs={12} md={2}>
              <Button variant="text" color="error" size="small" startIcon={<ClearIcon />} onClick={reset} fullWidth
                sx={{ borderRadius: 2.5, fontSize: "0.875rem", "&:hover": { backgroundColor: "#fef2f2" } }}>
                Clear All
              </Button>
            </Grid>
          </Grid>

          {activeCount > 0 && (
            <Box sx={{ mt: 2, display: "flex", gap: 1, flexWrap: "wrap", alignItems: "center" }}>
              <Typography sx={{ fontSize: "0.75rem", color: "#94a3b8", fontWeight: 600 }}>Active:</Typography>
              {filters.status && filters.status !== "all" && <Chip label={`Status: ${filters.status}`} size="small" onDelete={() => set("status", "all")} sx={{ fontWeight: 600, fontSize: "0.72rem" }} />}
              {filters.type && filters.type !== "all" && <Chip label={`Type: ${filters.type}`} size="small" onDelete={() => set("type", "all")} sx={{ fontWeight: 600, fontSize: "0.72rem" }} />}
              {filters.severity && filters.severity !== "all" && <Chip label={`Severity: ${filters.severity}`} size="small" onDelete={() => set("severity", "all")} sx={{ fontWeight: 600, fontSize: "0.72rem" }} />}
              {filters.department && filters.department !== "all" && <Chip label={`Dept: ${filters.department}`} size="small" onDelete={() => set("department", "all")} sx={{ fontWeight: 600, fontSize: "0.72rem" }} />}
              {filters.dateFrom && <Chip label={`From: ${filters.dateFrom}`} size="small" onDelete={() => set("dateFrom", "")} sx={{ fontWeight: 600, fontSize: "0.72rem" }} />}
              {filters.dateTo && <Chip label={`To: ${filters.dateTo}`} size="small" onDelete={() => set("dateTo", "")} sx={{ fontWeight: 600, fontSize: "0.72rem" }} />}
            </Box>
          )}
        </Box>
      </Collapse>
    </Box>
  );
}
