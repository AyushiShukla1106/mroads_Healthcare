"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Box, Card, CardContent, Button, Typography, CircularProgress, Fade } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { getSubmissionsAction } from "@/lib/actions/grievance.actions";
import { DashboardFilters, GrievanceSubmission, PaginationMeta } from "@/types";
import { DashboardFiltersPanel } from "@/components/dashboard/DashboardFilters";
import { SubmissionsTable } from "@/components/dashboard/SubmissionsTable";
import { TableRowSkeleton } from "@/components/ui/LoadingStates";

const DEFAULT_FILTERS: DashboardFilters = { status: "all", type: "all", severity: "all", department: "all", search: "", dateFrom: "", dateTo: "" };
const DEFAULT_PAGINATION: PaginationMeta = { page: 1, pageSize: 10, total: 0, totalPages: 0 };

export function DashboardClient() {
  const router = useRouter();
  const [filters, setFilters] = useState<DashboardFilters>(DEFAULT_FILTERS);
  const [submissions, setSubmissions] = useState<GrievanceSubmission[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>(DEFAULT_PAGINATION);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const fetchSubmissions = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await getSubmissionsAction(filters, page, pageSize);
      if (result.success && result.data) {
        setSubmissions(result.data.submissions);
        setPagination(result.data.pagination);
      }
    } finally {
      setIsLoading(false);
    }
  }, [filters, page, pageSize]);

  useEffect(() => { fetchSubmissions(); }, [fetchSubmissions]);

  const handleFiltersChange = (f: DashboardFilters) => { setFilters(f); setPage(1); };

  return (
    <Fade in timeout={400}>
      <Card sx={{ overflow: "visible" }}>
        <CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 3, py: 2.5, borderBottom: "1px solid #f1f5f9" }}>
            <Box>
              <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: "1.0625rem", color: "#0f172a" }}>All Submissions</Typography>
              <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                {isLoading ? "Loading..." : `${pagination.total} total record${pagination.total !== 1 ? "s" : ""}`}
              </Typography>
            </Box>
            <Button variant="contained" startIcon={<AddIcon />} onClick={() => router.push("/submit")}
              sx={{ background: "linear-gradient(135deg, #1a3a6b 0%, #2d5aa0 100%)", borderRadius: 2.5, whiteSpace: "nowrap", boxShadow: "0 2px 8px rgba(26,58,107,0.3)" }}>
              New Report
            </Button>
          </Box>

          <Box sx={{ px: 3, py: 2.5, borderBottom: "1px solid #f1f5f9", backgroundColor: "#fafbfc" }}>
            <DashboardFiltersPanel filters={filters} onFiltersChange={handleFiltersChange} />
          </Box>

          {isLoading && submissions.length === 0 ? (
            <Box sx={{ p: 2 }}><TableRowSkeleton rows={6} /></Box>
          ) : (
            <SubmissionsTable submissions={submissions} pagination={pagination}
              onPageChange={setPage} onPageSizeChange={(s) => { setPageSize(s); setPage(1); }} isLoading={isLoading} />
          )}
        </CardContent>
      </Card>
    </Fade>
  );
}
