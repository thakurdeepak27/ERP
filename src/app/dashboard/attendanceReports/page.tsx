"use client";

import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Grid,
  Paper,
  Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useTheme } from "@mui/material/styles";

import { CustomTable, CustomButton, DashboardLayout } from "@/components";
import {
  attendanceTableColumns,
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  DEFAULT_ROW_COUNT,
  INITIAL_LOADING_STATE,
} from "@/constants";
import { AttendanceRow } from "@/types/common.types";
import { authService } from "@/services/auth";

export default function AttendanceReportsPage() {
  const theme = useTheme();

  const [name, setName] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [rows, setRows] = useState<AttendanceRow[]>([]);
  const [loading, setLoading] = useState<boolean>(INITIAL_LOADING_STATE);
  const [page, setPage] = useState<number>(DEFAULT_PAGE);
  const [pageSize, setPageSize] = useState<number>(DEFAULT_PAGE_SIZE);
  const [rowCount, setRowCount] = useState<number>(DEFAULT_ROW_COUNT);
  const [summary, setSummary] = useState({
    totalHours: 0,
    totalDays: 0,
    totalLeave: 0,
    totalHalfDays: 0,
    totalFullDays: 0,
  });

  const getSummaryData = () => [
    { label: "Employee Name", value: rows[0]?.employee?.name || "N/A" },
    { label: "Total Hours", value: summary.totalHours },
    { label: "Total Days", value: summary.totalDays },
    { label: "Total Leave", value: summary.totalLeave },
    { label: "Total Half Days", value: summary.totalHalfDays },
    { label: "Total Full Days", value: summary.totalFullDays },
  ];

  const handleExport = async () => {
    if (!rows.length) return;
    setLoading(true);
    try {
      const headers = attendanceTableColumns.map((col) => col.label).join(",");
      const csvRows = rows.map((row) =>
        attendanceTableColumns
          .map((col) => {
            let value = row[col.key as keyof AttendanceRow];
            if (col.key === "date" && value)
              return `"${new Date(value as string).toLocaleDateString()}"`;
            if (["loginTime", "logoutTime"].includes(col.key) && value)
              return `"${new Date(value as string).toLocaleTimeString()}"`;
            return `"${value ?? ""}"`;
          })
          .join(",")
      );
      const csvContent = [headers, ...csvRows].join("\n");
      const blob = new Blob([csvContent], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `attendance_report_${
        new Date().toISOString().split("T")[0]
      }.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(0);
  }, [name, startDate, endDate]);

  useEffect(() => {
    setLoading(true);
    authService
      .getAttendanceReport(name, startDate, endDate)
      .then((res: any) => {
        console.log("attendance report res===", res);
        setRows(res.data || []);
        setRowCount(res.total || 0);
      })
      .catch((error) => {
        console.error("Failed to fetch attendance data:", error);
        setRows([]);
        setRowCount(0);
      })
      .finally(() => setLoading(false));
  }, [name, startDate, endDate, page, pageSize]);
  console.log("employees===", rows);

  useEffect(() => {
    if (rows.length > 0) {
      const totalHours = rows.reduce(
        (sum, row) => sum + (row.totalHours || 0),
        0
      );
      const totalLeave = rows.filter(
        (row) => row.totalHours < row.dailyWorkHours / 2
      ).length;
      const totalHalfDays = rows.filter(
        (row) =>
          row.totalHours >= row.dailyWorkHours / 2 &&
          row.totalHours < row.dailyWorkHours
      ).length;
      const totalFullDays = rows.filter(
        (row) => row.totalHours >= row.dailyWorkHours
      ).length;

      setSummary({
        totalHours,
        totalDays: rows.length,
        totalLeave,
        totalHalfDays,
        totalFullDays,
      });
    } else {
      setSummary({
        totalHours: 0,
        totalDays: 0,
        totalLeave: 0,
        totalHalfDays: 0,
        totalFullDays: 0,
      });
    }
  }, [rows]);

  return (
    <>
      <DashboardLayout />
      <Box
        sx={{
          minHeight: "100vh",
          width: "100vw",
          bgcolor: `linear-gradient(135deg, ${theme.palette.background.default} 0%, ${theme.palette.primary.light} 100%)`,
          p: 4,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <Paper
          elevation={4}
          sx={{
            width: "100%",
            maxWidth: 1200,
            borderRadius: 4,
            p: 4,
            boxShadow: theme.shadows[8],
            background: theme.palette.background.paper,
          }}
        >
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 2,
            }}
          >
            <Typography
              variant="h4"
              fontWeight="bold"
              sx={{ textAlign: "center", flex: 1 }}
            >
              Attendance Details
            </Typography>
            <CustomButton
              variant="primary"
              size="small"
              onClick={handleExport}
              disabled={loading || rows.length === 0}
              sx={{
                minWidth: 100,
                ml: 2,
                borderRadius: 2,
                fontWeight: "bold",
                boxShadow: theme.shadows[2],
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": {
                  background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.light} 100%)`,
                  transform: "scale(1.05)",
                  boxShadow: theme.shadows[4],
                },
                "&:disabled": {
                  opacity: 0.6,
                  cursor: "not-allowed",
                },
              }}
            >
              EXPORT
            </CustomButton>
          </Box>

          <Divider sx={{ mb: 3, bgcolor: theme.palette.divider }} />

          {/* Filters */}
          <Grid container spacing={2} justifyContent="center" sx={{ mb: 2 }}>
            <Grid item xs={12} md={4}>
              <TextField
                label="Name"
                variant="outlined"
                fullWidth
                value={name}
                onChange={(e) => setName(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton>
                        <SearchIcon />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  borderRadius: 2,
                  background: theme.palette.background.default,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label="Start Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                variant="outlined"
                fullWidth
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                sx={{
                  borderRadius: 2,
                  background: theme.palette.background.default,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label="End Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                variant="outlined"
                fullWidth
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                sx={{
                  borderRadius: 2,
                  background: theme.palette.background.default,
                }}
              />
            </Grid>
          </Grid>

          {/* Data Table */}
          <Box sx={{ mt: 4 }}>
            <CustomTable
              data={rows}
              columns={attendanceTableColumns}
              emptyMessage="No attendance records found"
              sx={{
                background: theme.palette.background.paper,
                "& .MuiTableRow-root:nth-of-type(even)": {
                  backgroundColor: theme.palette.background.default,
                },
                "& .MuiTableHead-root .MuiTableRow-root": {
                  background: theme.palette.primary.light,
                },
              }}
              pagination={{
                enabled: true,
                page,
                pageSize,
                totalCount: rowCount,
                pageSizeOptions: [10, 20, 50],
                onPageChange: setPage,
                onPageSizeChange: setPageSize,
              }}
              loading={loading}
            />
          </Box>

          {name && rows?.length > 0 && (
            <Box
              sx={{
                mt: 4,
                p: 3,
                borderRadius: 3,
                bgcolor: theme.palette.background.default,
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
                border: `1px solid ${theme.palette.divider}`,
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  mb: 2.5,
                  color: theme.palette.text.primary,
                  borderBottom: `2px solid ${theme.palette.primary.main}`,
                  display: "inline-block",
                  pb: 0.5,
                }}
              >
                Search Summary
              </Typography>

              <Grid container spacing={2}>
                {getSummaryData().map(
                  (item) =>
                    item.value !== undefined && (
                      <Grid item xs={12} sm={6} md={4} key={item.label}>
                        <Box
                          sx={{
                            p: 2,
                            borderRadius: 2,
                            bgcolor: theme.palette.background.paper,
                            border: `1px solid ${theme.palette.divider}`,
                            transition:
                              "transform 0.2s ease, box-shadow 0.2s ease",
                            "&:hover": {
                              transform: "translateY(-2px)",
                              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                            },
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 600,
                              color: theme.palette.text.secondary,
                            }}
                          >
                            {item.label}
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              fontWeight: 700,
                              color: theme.palette.text.primary,
                              mt: 0.5,
                            }}
                          >
                            {item.value}
                          </Typography>
                        </Box>
                      </Grid>
                    )
                )}
              </Grid>
            </Box>
          )}
        </Paper>
      </Box>
    </>
  );
}
