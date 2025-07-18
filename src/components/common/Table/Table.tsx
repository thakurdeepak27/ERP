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
  Box,
  CircularProgress,
  Pagination,
  FormControl,
  Select,
  MenuItem,
  SelectChangeEvent,
} from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';
import { CustomTableProps } from '@/types/common.types';

function CustomTable<T extends { id: number | string }>({
  data,
  columns,
  onDelete,
  deleteIcon = <DeleteIcon />,
  emptyMessage = 'No data found',
  sx = {},
  pagination,
  loading = false,
}: CustomTableProps<T> & { loading?: boolean }) {
  const hasActions = !!onDelete;

  return (
    <Box>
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
            {loading ? (
              <TableRow>
                <TableCell colSpan={hasActions ? columns.length + 1 : columns.length} align="center" sx={{ py: 4 }}>
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : data.length === 0 ? (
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

      {/* Pagination */}
      {pagination?.enabled && pagination.totalCount > 0 && (
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          mt: 3,
          px: 2 
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Rows per page:
            </Typography>
            <FormControl size="small" sx={{ minWidth: 80 }}>
              <Select
                value={pagination.pageSize.toString()}
                onChange={(e: SelectChangeEvent) => pagination.onPageSizeChange(Number(e.target.value))}
                sx={{ height: 40 }}
              >
                {(pagination.pageSizeOptions || [10, 20, 50]).map((size) => (
                  <MenuItem key={size} value={size}>
                    {size}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Typography variant="body2" color="text.secondary">
              {`${pagination.page * pagination.pageSize + 1}-${Math.min((pagination.page + 1) * pagination.pageSize, pagination.totalCount)} of ${pagination.totalCount}`}
            </Typography>
          </Box>
          
          <Pagination
            count={Math.ceil(pagination.totalCount / pagination.pageSize)}
            page={pagination.page + 1}
            onChange={(_, newPage) => pagination.onPageChange(newPage - 1)}
            color="primary"
            showFirstButton
            showLastButton
          />
        </Box>
      )}
    </Box>
  );
}

export default CustomTable; 