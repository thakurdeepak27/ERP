import { SxProps, Theme, ButtonProps as MuiButtonProps } from "@mui/material";
import { SvgIconComponent } from '@mui/icons-material';

export interface TableColumn<T> {
    key: keyof T;
    label: string;
    render?: (value: any, row: T) => React.ReactNode;
    align?: 'left' | 'center' | 'right';
    width?: string | number;
  }
  
  export interface CustomTableProps<T> {
    data: T[];
    columns: TableColumn<T>[];
    onDelete?: (item: T) => void;
    deleteIcon?: React.ReactNode;
    emptyMessage?: string;
    sx?: any;
    // Pagination props
    pagination?: {
      enabled: boolean;
      page: number;
      pageSize: number;
      totalCount: number;
      pageSizeOptions?: number[];
      onPageChange: (page: number) => void;
      onPageSizeChange: (pageSize: number) => void;
    };
  }
  export interface CustomButtonProps extends Omit<MuiButtonProps, 'variant' | 'size' | 'style'> {
    variant?: 'primary' | 'secondary' | 'outlined' | 'text';
    size?: 'small' | 'medium' | 'large';
    startIcon?: React.ReactNode;
    endIcon?: React.ReactNode;
    fullWidth?: boolean;
    disabled?: boolean;
    onClick?: () => void;
    sx?: SxProps<Theme>;
  } 
  export interface Employee {
    id: number;
    name: string;
    email: string;
    role: string;
  } 
  export interface LoginFormData {
    email: string;
    password: string;
  }
  
  export interface RegisterFormData {
    adminName: string;
    adminEmail: string;
    password: string;
    confirmPassword: string;
    organizationName: string;
    organizationAddress: string;
  }
  
  export interface AuthError {
    [key: string]: string;
  }
  
  export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'user';
    organizationId: string;
  }
  
  export interface Organization {
    id: string;
    name: string;
    address: string;
    adminId: string;
    createdAt: Date;
  }
  
  export interface ValidationResult {
    isValid: boolean;
    errors: AuthError;
  }
  
export interface Feature {
  title: string;
  description: string;
  icon: SvgIconComponent;
  path: string;
  color: string;
  gradient: string;
} 
export interface BaseTextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled: boolean;
  icon: React.ReactNode;
  type?: string;
  multiline?: boolean;
  rows?: number;
}

export interface PasswordFieldProps extends BaseTextFieldProps {
  showPassword: boolean;
  onTogglePassword: () => void;
}

export interface FormSectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

export interface AttendanceRow {
  id: string;
  employeeId: string;
  date: string;
  loginTime: string;
  logoutTime: string;
  totalHours: number;
  createdAt: string;
  updatedAt: string;
  dailyWorkHours: number;
  employee: {
    id: string;
    name: string;
    email: string;
  };
} 