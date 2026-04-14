import { Suspense } from "react";
import type { Metadata } from "next";
import { Box, Container, Grid } from "@mui/material";
import AssignmentIcon from "@mui/icons-material/Assignment";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import { getDashboardStatsAction } from "@/lib/actions/grievance.actions";
import { PageHeader } from "@/components/ui/PageHeader";
import { InfoCard } from "@/components/ui/InfoCard";
import { DashboardSkeleton } from "@/components/ui/LoadingStates";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { DashboardClient } from "./DashboardClient";

export const metadata: Metadata = { title: "Dashboard" };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const statsResult = await getDashboardStatsAction();
  const stats = statsResult.data;

  return (
    <Box sx={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#f1f5f9" }}>
      <PageHeader
        title="Grievance Dashboard"
        subtitle="Monitor and manage all submitted grievances and incident reports"
        breadcrumbs={[{ label: "Dashboard" }]}
      />
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {stats && (
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} lg={3}>
              <InfoCard title="Total Submissions" value={stats.total} subtitle="All time" icon={<AssignmentIcon />} accentColor="#1a3a6b" />
            </Grid>
            <Grid item xs={12} sm={6} lg={3}>
              <InfoCard title="Under Review" value={stats.byStatus?.under_review || 0} subtitle="Being processed" icon={<HourglassEmptyIcon />} accentColor="#d97706" trend={{ value: 12, label: "vs last week", positive: false }} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3}>
              <InfoCard title="Resolved" value={stats.byStatus?.resolved || 0} subtitle="Successfully closed" icon={<CheckCircleIcon />} accentColor="#16a34a" trend={{ value: 8, label: "vs last week", positive: true }} />
            </Grid>
            <Grid item xs={12} sm={6} lg={3}>
              <InfoCard title="Critical Incidents" value={stats.bySeverity?.critical || 0} subtitle="Needs immediate attention" icon={<ReportProblemIcon />} accentColor="#dc2626" />
            </Grid>
          </Grid>
        )}
        <ErrorBoundary>
          <Suspense fallback={<DashboardSkeleton />}>
            <DashboardClient />
          </Suspense>
        </ErrorBoundary>
      </Container>
    </Box>
  );
}
