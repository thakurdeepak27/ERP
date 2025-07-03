import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Typography,
} from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';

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

function CustomTable<T extends { id: number | string }>({
  data,
  columns,
  onDelete,
  deleteIcon = <DeleteIcon />,
  emptyMessage = 'No data found',
  sx = {},
}: CustomTableProps<T>) {
  const hasActions = !!onDelete;

  return (
    <TableContainer component={Paper} sx={{ borderRadius: 2, overflow: 'hidden', ...sx }}>
      <Table>
        <TableHead>
          <TableRow sx={{ bgcolor: 'grey.50' }}>
            {columns.map((column) => (
              <TableCell
                key={String(column.key)}
                align={column.align || 'left'}
                sx={{ 
                  fontWeight: 600, 
                  fontSize: 15,
                  width: column.width 
                }}
              >
                {column.label}
              </TableCell>
            ))}
            {hasActions && (
              <TableCell align="right" sx={{ fontWeight: 600, fontSize: 15 }}>
                Actions
              </TableCell>
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell 
                colSpan={hasActions ? columns.length + 1 : columns.length} 
                align="center" 
                sx={{ py: 4, color: 'text.secondary' }}
              >
                <Typography variant="body2">{emptyMessage}</Typography>
              </TableCell>
            </TableRow>
          ) : (
            data.map((row) => (
              <TableRow key={row.id} hover sx={{ '&:hover': { bgcolor: 'grey.50' } }}>
                {columns.map((column) => (
                  <TableCell
                    key={String(column.key)}
                    align={column.align || 'left'}
                    sx={column.key === 'name' ? { fontWeight: 500 } : {}}
                  >
                    {column.render 
                      ? column.render(row[column.key], row)
                      : String(row[column.key])
                    }
                  </TableCell>
                ))}
                {hasActions && (
                  <TableCell align="right">
                    <IconButton
                      onClick={() => onDelete!(row)}
                      title="Delete"
                      sx={{
                        color: 'error.main',
                        '&:hover': {
                          bgcolor: 'error.light',
                          color: 'error.contrastText'
                        }
                      }}
                    >
                      {deleteIcon}
                    </IconButton>
                  </TableCell>
                )}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default CustomTable; 