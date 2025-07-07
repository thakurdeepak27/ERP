'use client';
import { useState, useEffect } from 'react';
import { Box, Typography, TextField, InputAdornment, IconButton, Grid, Paper, Divider } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { AttendanceRow } from '@/types/common.types';
import { useTheme } from '@mui/material/styles';
import CustomButton from '@/components/common/Button/Button';
import { authService } from '@/services/auth';
import { attendanceColumns } from '@/constants/attendanceColumns';

export default function AttendanceReportsPage() {
    const theme = useTheme();
    const [name, setName] = useState<string>('');
    const [startDate, setStartDate] = useState<string>('');
    const [endDate, setEndDate] = useState<string>('');
    // Table data
    const [rows, setRows] = useState<AttendanceRow[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    // Pagination
    const [page, setPage] = useState<number>(0);
    const [pageSize, setPageSize] = useState<number>(10);
    const [rowCount, setRowCount] = useState<number>(0);

    // CSV export handler
    const handleExport = async () => {
      if (!rows.length) return;
      setLoading(true);
      try {
        // Export current filtered data
        const headers = attendanceColumns.map((col: GridColDef<AttendanceRow>) => col.headerName).join(",");
        const csvRows = rows.map(row =>
          attendanceColumns.map((col: GridColDef<AttendanceRow>) => JSON.stringify(row[col.field as keyof AttendanceRow] ?? "")).join(",")
        );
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

    // Reset page when filters change
    useEffect(() => {
        setPage(0);
    }, [name, startDate, endDate]);

    // Fetch data from API
    useEffect(() => {
        setLoading(true);
        
        authService.getAttendanceReport({
            name: name.trim(), 
            startDate: startDate, 
            endDate: endDate,  
            page: page + 1, 
            pageSize
        })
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
              disabled={loading}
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
              {loading ? "EXPORTING..." : "EXPORT"}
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
            <DataGrid
              rows={rows}
              columns={attendanceColumns}
              pageSizeOptions={[10, 20, 50]}
              paginationModel={{ page, pageSize }}
              onPaginationModelChange={({ page, pageSize }) => {
                setPage(page);
                setPageSize(pageSize);
              }}
              rowCount={rowCount}
              pagination
              paginationMode="server"
              loading={loading}
              disableColumnMenu
              disableColumnFilter
              disableColumnSelector
              disableRowSelectionOnClick={false}
              hideFooterSelectedRowCount={false}
              sx={{
                borderRadius: 2,
                background: theme.palette.background.paper,
                "& .MuiDataGrid-row:nth-of-type(even)": {
                  backgroundColor: theme.palette.background.default,
                },
                "& .MuiDataGrid-columnHeaders": {
                  background: theme.palette.primary.light,
                  fontWeight: "bold",
                  fontSize: "1rem",
                },
              }}
            />
          </Box>
        </Paper>
      </Box>
    );
}