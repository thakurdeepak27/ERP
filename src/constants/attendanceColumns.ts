import { AttendanceRow } from "@/types/common.types";
import { GridColDef } from "@mui/x-data-grid";

export const attendanceColumns: GridColDef<AttendanceRow>[] = [
    { field: 'name', headerName: 'Name', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
    { field: 'date', headerName: 'Date', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
    { field: 'login', headerName: 'Login', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
    { field: 'logout', headerName: 'Logout', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
    { field: 'totalHours', headerName: 'Total Hours', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
  ];