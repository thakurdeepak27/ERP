import { AttendanceRow } from "@/types/common.types";
import { GridColDef } from "@mui/x-data-grid";
import { TableColumn } from "@/types/common.types";

export const attendanceColumns: GridColDef<AttendanceRow>[] = [
  { field: 'employee.name', headerName: 'Name', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
  { field: 'date', headerName: 'Date', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
  { field: 'loginTime', headerName: 'Login', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
  { field: 'logoutTime', headerName: 'Logout', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
  { field: 'totalHours', headerName: 'Total Hours', flex: 1, sortable: false, filterable: false, disableColumnMenu: true },
];

export const attendanceTableColumns: TableColumn<AttendanceRow>[] = [
  { 
    key: 'employeeId', 
    label: 'Name', 
    width: '20%',
    render: (_, row) => row.employee.name
  },
  { 
    key: 'date', 
    label: 'Date', 
    width: '20%',
    render: (value) => value ? new Date(value).toLocaleDateString() : ''
  },
  { 
    key: 'loginTime', 
    label: 'Login', 
    width: '20%',
    render: (value) => value ? new Date(value).toLocaleTimeString() : ''
  },
  { 
    key: 'logoutTime', 
    label: 'Logout', 
    width: '20%',
    render: (value) => value ? new Date(value).toLocaleTimeString() : ''
  },
  { key: 'totalHours', label: 'Total Hours', width: '20%' },
];

export const DEFAULT_PAGE = 0;
export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_ROW_COUNT = 0;
export const INITIAL_LOADING_STATE = false;