import { SxProps, Theme, ButtonProps as MuiButtonProps } from "@mui/material";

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