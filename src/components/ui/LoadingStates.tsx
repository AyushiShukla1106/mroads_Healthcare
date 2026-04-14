"use client";

import { Box, Skeleton, Card, CardContent, Grid, CircularProgress, Typography } from "@mui/material";

export function PageLoader() {
  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(248,250,252,0.9)",
        backdropFilter: "blur(6px)",
        zIndex: 9999,
        gap: 2,
      }}
    >
      <Box sx={{ position: "relative", width: 64, height: 64 }}>
        <CircularProgress size={64} thickness={2} sx={{ color: "#e2e8f0", position: "absolute" }} variant="determinate" value={100} />
        <CircularProgress size={64} thickness={2} sx={{ color: "#1a3a6b", position: "absolute", animationDuration: "800ms" }} />
      </Box>
      <Typography sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 600, color: "#475569", fontSize: "0.9375rem" }}>
        Loading...
      </Typography>
    </Box>
  );
}

export function DashboardSkeleton() {
  return (
    <Box>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {Array.from({ length: 4 }).map((_, i) => (
          <Grid item xs={12} sm={6} lg={3} key={i}>
            <Card sx={{ borderRadius: 3, overflow: "hidden", position: "relative", "&::before": { content: '""', position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "#e2e8f0" } }}>
              <CardContent sx={{ pt: 3 }}>
                <Skeleton variant="rounded" width={48} height={48} sx={{ borderRadius: 2, mb: 2 }} />
                <Skeleton variant="text" width="55%" height={40} sx={{ mb: 0.5 }} />
                <Skeleton variant="text" width="70%" height={20} />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Card sx={{ borderRadius: 3 }}>
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ px: 3, py: 2.5, borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between" }}>
            <Box><Skeleton variant="text" width={140} height={28} /><Skeleton variant="text" width={80} height={18} /></Box>
            <Skeleton variant="rounded" width={130} height={40} sx={{ borderRadius: 2 }} />
          </Box>
          <Box sx={{ px: 3, py: 2, borderBottom: "1px solid #f1f5f9" }}>
            <Grid container spacing={2}>
              {Array.from({ length: 4 }).map((_, i) => (
                <Grid item xs={12} md={3} key={i}>
                  <Skeleton variant="rounded" height={40} sx={{ borderRadius: 2 }} />
                </Grid>
              ))}
            </Grid>
          </Box>
          <Box sx={{ p: 2 }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 2, py: 1.5, borderBottom: i < 5 ? "1px solid #f8fafc" : "none" }}>
                <Skeleton variant="text" width={110} height={20} />
                <Skeleton variant="text" width={130} height={20} />
                <Skeleton variant="rounded" width={80} height={24} sx={{ borderRadius: 1.5 }} />
                <Skeleton variant="rounded" width={70} height={24} sx={{ borderRadius: 1.5 }} />
                <Skeleton variant="text" width={90} height={20} />
                <Skeleton variant="rounded" width={85} height={24} sx={{ borderRadius: 1.5 }} />
                <Box sx={{ flex: 1 }} />
                <Skeleton variant="circular" width={32} height={32} />
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export function FormSkeleton() {
  return (
    <Card sx={{ borderRadius: 3, overflow: "hidden" }}>
      <Box sx={{ px: 4, py: 3, borderBottom: "1px solid #f1f5f9" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Box key={i} sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1, flex: 1 }}>
              <Skeleton variant="circular" width={40} height={40} />
              <Skeleton variant="text" width={80} height={16} />
            </Box>
          ))}
        </Box>
      </Box>
      <CardContent sx={{ p: 4 }}>
        <Skeleton variant="text" width={220} height={32} sx={{ mb: 0.5 }} />
        <Skeleton variant="text" width={300} height={20} sx={{ mb: 3 }} />
        <Grid container spacing={3}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Grid item xs={12} md={6} key={i}>
              <Skeleton variant="text" width={100} height={18} sx={{ mb: 0.75 }} />
              <Skeleton variant="rounded" height={56} sx={{ borderRadius: 2 }} />
            </Grid>
          ))}
        </Grid>
      </CardContent>
      <Box sx={{ px: 4, py: 2.5, borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between" }}>
        <Skeleton variant="rounded" width={100} height={40} sx={{ borderRadius: 2 }} />
        <Skeleton variant="rounded" width={130} height={40} sx={{ borderRadius: 2 }} />
      </Box>
    </Card>
  );
}

export function SubmissionDetailSkeleton() {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} lg={8}>
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} sx={{ mb: 3, borderRadius: 3, overflow: "hidden" }}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
                <Skeleton variant="circular" width={20} height={20} />
                <Skeleton variant="text" width={160} height={24} />
              </Box>
              <Grid container spacing={2.5}>
                {Array.from({ length: 6 }).map((_, j) => (
                  <Grid item xs={12} sm={6} key={j}>
                    <Skeleton variant="text" width={80} height={14} sx={{ mb: 0.5 }} />
                    <Skeleton variant="text" width="90%" height={20} />
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        ))}
      </Grid>
      <Grid item xs={12} lg={4}>
        <Card sx={{ borderRadius: 3 }}>
          <CardContent>
            <Skeleton variant="text" width={140} height={24} sx={{ mb: 2 }} />
            {Array.from({ length: 5 }).map((_, i) => (
              <Box key={i} sx={{ mb: 2 }}>
                <Skeleton variant="text" width={80} height={14} sx={{ mb: 0.5 }} />
                <Skeleton variant="rounded" width={100} height={26} sx={{ borderRadius: 1.5 }} />
              </Box>
            ))}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export function CardSkeleton({ count = 1 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} sx={{ borderRadius: 3, mb: 2 }}>
          <CardContent>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
              <Skeleton variant="text" width="40%" height={24} />
              <Skeleton variant="rounded" width={80} height={24} sx={{ borderRadius: 1.5 }} />
            </Box>
            <Skeleton variant="text" width="60%" height={18} sx={{ mb: 1 }} />
            <Skeleton variant="text" width="80%" height={18} />
          </CardContent>
        </Card>
      ))}
    </>
  );
}

export function TableRowSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <Box key={i} sx={{ display: "flex", gap: 2, alignItems: "center", px: 2, py: 1.75, borderBottom: "1px solid #f1f5f9" }}>
          <Skeleton variant="text" width={110} />
          <Skeleton variant="text" width={130} />
          <Skeleton variant="rounded" width={75} height={24} sx={{ borderRadius: 1.5 }} />
          <Skeleton variant="rounded" width={65} height={24} sx={{ borderRadius: 1.5 }} />
          <Skeleton variant="text" width={90} />
          <Skeleton variant="rounded" width={82} height={24} sx={{ borderRadius: 1.5 }} />
          <Box sx={{ flex: 1 }} />
          <Skeleton variant="circular" width={30} height={30} />
        </Box>
      ))}
    </>
  );
}
