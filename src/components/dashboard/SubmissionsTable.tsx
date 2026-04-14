"use client";

import { useRouter } from "next/navigation";
import {
  Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TablePagination, Typography, IconButton, Tooltip, Skeleton,
} from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import InboxIcon from "@mui/icons-material/Inbox";
import { GrievanceSubmission, PaginationMeta } from "@/types";
import { StatusBadge, SeverityBadge, TypeBadge } from "@/components/ui/StatusBadge";
import { formatDateTime, formatLabel } from "@/lib/utils";
import { EmptyState } from "@/components/ui/EmptyState";

function SkeletonRow() {
  return (
    <TableRow>
      {[110, 140, 80, 70, 90, 85, 100, 32].map((w, i) => (
        <TableCell key={i}>{i === 7 ? <Skeleton variant="circular" width={w} height={w} /> : <Skeleton variant="text" width={w} height={20} />}</TableCell>
      ))}
    </TableRow>
  );
}

interface SubmissionsTableProps {
  submissions: GrievanceSubmission[];
  pagination: PaginationMeta;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  isLoading?: boolean;
}

export function SubmissionsTable({ submissions, pagination, onPageChange, onPageSizeChange, isLoading = false }: SubmissionsTableProps) {
  const router = useRouter();

  if (!isLoading && submissions.length === 0) {
    return <EmptyState icon={<InboxIcon />} title="No submissions found" description="No records match your current filters. Try adjusting your search criteria." action={{ label: "Clear Filters", onClick: () => router.push("/dashboard") }} />;
  }

  return (
    <Box>
      <TableContainer>
        <Table sx={{ minWidth: 800 }}>
          <TableHead>
            <TableRow>
              {["Reference", "Patient", "Type", "Severity", "Department", "Status", "Submitted", ""].map((h) => (
                <TableCell key={h} align={h === "" ? "right" : "left"}>{h}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading
              ? Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
              : submissions.map((s, idx) => (
                <TableRow
                  key={s.id} hover
                  onClick={() => router.push(`/submissions/${s.id}`)}
                  sx={{ cursor: "pointer", animation: "fadeInUp 0.3s ease both", animationDelay: `${idx * 0.04}s`, "@keyframes fadeInUp": { from: { opacity: 0, transform: "translateY(6px)" }, to: { opacity: 1, transform: "translateY(0)" } }, "&:last-child td": { borderBottom: 0 } }}
                >
                  <TableCell>
                    <Typography sx={{ fontFamily: "monospace", fontWeight: 700, color: "#1a3a6b", fontSize: "0.8125rem", letterSpacing: "0.02em" }}>{s.referenceNumber}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontWeight: 600, fontSize: "0.875rem", color: "#0f172a" }}>{s.patientInfo.fullName}</Typography>
                    <Typography sx={{ fontSize: "0.75rem", color: "#94a3b8" }}>{s.patientInfo.patientId}</Typography>
                  </TableCell>
                  <TableCell><TypeBadge type={s.incidentDetails.type} /></TableCell>
                  <TableCell><SeverityBadge severity={s.incidentDetails.severity} /></TableCell>
                  <TableCell><Typography sx={{ fontSize: "0.875rem", color: "#475569" }}>{formatLabel(s.incidentDetails.department)}</Typography></TableCell>
                  <TableCell><StatusBadge status={s.status} /></TableCell>
                  <TableCell><Typography sx={{ fontSize: "0.8125rem", color: "#94a3b8" }}>{formatDateTime(s.createdAt)}</Typography></TableCell>
                  <TableCell align="right">
                    <Tooltip title="View details" arrow>
                      <IconButton size="small" onClick={(e) => { e.stopPropagation(); router.push(`/submissions/${s.id}`); }}
                        sx={{ color: "#94a3b8", "&:hover": { color: "#1a3a6b", backgroundColor: "#eff6ff" } }}>
                        <OpenInNewIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, py: 1, borderTop: "1px solid #f1f5f9", backgroundColor: "#fafbfc" }}>
        <Typography variant="caption" sx={{ color: "#94a3b8" }}>
          Showing {Math.min((pagination.page - 1) * pagination.pageSize + 1, pagination.total)}–{Math.min(pagination.page * pagination.pageSize, pagination.total)} of {pagination.total}
        </Typography>
        <TablePagination
          component="div" count={pagination.total} page={pagination.page - 1} rowsPerPage={pagination.pageSize}
          onPageChange={(_, p) => onPageChange(p + 1)} onRowsPerPageChange={(e) => onPageSizeChange(parseInt(e.target.value, 10))}
          rowsPerPageOptions={[5, 10, 25, 50]} sx={{ border: "none", "& .MuiTablePagination-toolbar": { pl: 0 } }}
        />
      </Box>
    </Box>
  );
}
