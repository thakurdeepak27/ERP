'use client';

import { useState, useEffect } from 'react';
import { Box, Typography, TextField, InputAdornment, IconButton, Grid, Paper, Divider } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import { useTheme } from '@mui/material/styles';

import { CustomTable,CustomButton,DashboardLayout } from '@/components';
import { attendanceTableColumns, DEFAULT_PAGE, DEFAULT_PAGE_SIZE, DEFAULT_ROW_COUNT, INITIAL_LOADING_STATE } from '@/constants';
import { AttendanceRow } from '@/types/common.types';
import { authService } from '@/services/auth';

export default function AttendanceReportsPage() {
    const theme = useTheme();

    const [name, setName] = useState<string>(''); 
    const [startDate, setStartDate] = useState<string>('');
    const [endDate, setEndDate] = useState<string>('');
    const [rows, setRows] = useState<AttendanceRow[]>([]);
    const [loading, setLoading] = useState<boolean>(INITIAL_LOADING_STATE);
    const [page, setPage] = useState<number>(DEFAULT_PAGE);
    const [pageSize, setPageSize] = useState<number>(DEFAULT_PAGE_SIZE);
    const [rowCount, setRowCount] = useState<number>(DEFAULT_ROW_COUNT);

    const handleExport = async () => {
      if (!rows.length) return;
      setLoading(true);
      try {
        const headers = attendanceTableColumns.map(col => col.label).join(",");
        const csvRows = rows.map(row => {
          return attendanceTableColumns.map(col => {
            let value = row[col.key as keyof AttendanceRow];
            if (col.key === 'date' && value) {
              return `"${new Date(value as string).toLocaleDateString()}"`;
            }
            if (col.key === 'loginTime' && value) {
              return `"${new Date(value as string).toLocaleTimeString()}"`;
            }
            if (col.key === 'logoutTime' && value) {
              return `"${new Date(value as string).toLocaleTimeString()}"`;
            }
            return `"${value ?? ""}"`;
          }).join(",");
        });
        const csvContent = [headers, ...csvRows].join("\n");
        const blob = new Blob([csvContent], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `attendance_report_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);
      } catch (error) {
        console.error('Export failed:', error);
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => {
        setPage(0);
    }, [name, startDate, endDate]);

    useEffect(() => {
        setLoading(true);
        
        authService.getAttendanceReport(name,startDate,endDate)
        .then((res: any) => {
            setRows(res.data || []); 
            setRowCount(res.total || 0); 
        })
        .catch((error) => {
            console.error('Failed to fetch attendance data:', error);
            setRows([]);
            setRowCount(0);
        })
        .finally(() => setLoading(false));
    }, [name, startDate, endDate, page, pageSize]);
    
    return (
      <>
      <DashboardLayout/>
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
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
            <Typography variant="h4" fontWeight="bold" sx={{ textAlign: "center", flex: 1 }}>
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
              {"EXPORT"}
            </CustomButton>
          </Box>
          <Divider sx={{ mb: 3, bgcolor: theme.palette.divider }} />
          {/* Filters */}
          <Grid container spacing={2} justifyContent="center" sx={{ mb: 2 }}>
            {/* First Row */}
            <Grid item xs={12} md={4}>
              <TextField
                label="Name"
                variant="outlined"
                fullWidth
                value={name}
                onChange={e => setName(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton>
                        <SearchIcon />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{ borderRadius: 2, background: theme.palette.background.default }}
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
                onChange={e => setStartDate(e.target.value)}
                sx={{ borderRadius: 2, background: theme.palette.background.default }}
              />
            </Grid>
            {/* Second Row */}
            <Grid item xs={12} md={4}>
              <TextField
                label="End Date"
                type="date"
                InputLabelProps={{ shrink: true }}
                variant="outlined"
                fullWidth
                value={endDate}
                onChange={e => setEndDate(e.target.value)}    
                sx={{ borderRadius: 2, background: theme.palette.background.default }}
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
        </Paper>
      </Box>
      </>
    );
}