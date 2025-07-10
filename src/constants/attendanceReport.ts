import { AttendanceRow } from "@/types/common.types";
import { GridColDef } from "@mui/x-data-grid";
import { TableColumn } from "@/types/common.types";

export const attendanceColumns: GridColDef<AttendanceRow>[] = [
  { field: 'name', headerName: 'Name', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
  { field: 'date', headerName: 'Date', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
  { field: 'login', headerName: 'Login', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
  { field: 'logout', headerName: 'Logout', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
  { field: 'totalHours', headerName: 'Total Hours', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
];

export const attendanceTableColumns: TableColumn<AttendanceRow>[] = [
  { key: 'name', label: 'Name', width: '20%' },
  { key: 'date', label: 'Date', width: '20%' },
  { key: 'login', label: 'Login', width: '20%' },
  { key: 'logout', label: 'Logout', width: '20%' },
  { key: 'totalHours', label: 'Total Hours', width: '20%' },
];

export const DEFAULT_PAGE = 0;
export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_ROW_COUNT = 0;
export const INITIAL_LOADING_STATE = false;