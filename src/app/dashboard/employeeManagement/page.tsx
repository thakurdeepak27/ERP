'use client';

import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Snackbar,
  Alert,
  Stack,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
} from '@mui/material';
import {
  Person as PersonIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import DashboardLayout from '@/components/layout/page';
import { useTheme } from '@mui/material/styles';
import CustomButton from '@/components/common/Button';
import { CustomTable } from '@/components/common/Table';
import { Employee, TableColumn } from '@/types/common.types';

const ROLES = [
  'Senior Developer',
  'Junior Developer',
  'Product Manager',
  'UX Designer',
  'HR Specialist',
  'Marketing Manager',
  'Sales Representative',
  'Data Analyst',
  'Project Manager',
  'QA Engineer'
];

export default function EmployeeManagementPage() {
  const theme = useTheme();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [snackbar, setSnackbar] = useState('');
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [newEmployee, setNewEmployee] = useState({ name: '', email: '', password: '', role: '' });

  const tableColumns: TableColumn<Employee>[] = [
    {
      key: 'name',
      label: 'Name',
    },
    {
      key: 'email',
      label: 'Email',
    },
    {
      key: 'role',
      label: 'Role',
      render: (value: string) => (
        <Chip
          label={value}
          size="small"
          sx={{
            bgcolor: 'primary.light',
            color: 'primary.contrastText',
            fontWeight: 500
          }}
        />
      ),
    },
  ];

  const handleDelete = (emp: Employee) => {
    setEmployees((prev) => prev.filter((e) => e.id !== emp.id));
    setSnackbar('Employee deleted');
  };

  // Add Employee Handlers
  const handleAddDialogOpen = () => {
    setNewEmployee({ name: '', email: '', password: '', role: '' });
    setAddDialogOpen(true);
  };
  const handleAddDialogClose = () => {
    setAddDialogOpen(false);
  };

  // Handle TextField changes
  const handleTextFieldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewEmployee((prev) => ({ ...prev, [name]: value }));
  };

  // Handle Select changes
  const handleSelectChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setNewEmployee((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddEmployee = () => {
    if (!newEmployee.name || !newEmployee.email || !newEmployee.password || !newEmployee.role) {
      setSnackbar('Please fill all fields');
      return;
    }
    setEmployees((prev) => [
      ...prev,
      {
        id: prev.length ? Math.max(...prev.map(e => e.id)) + 1 : 1,
        name: newEmployee.name,
        email: newEmployee.email,
        role: newEmployee.role,
      },
    ]);
    setSnackbar('Employee added');
    setAddDialogOpen(false);
  };

  return (
    <>
      <DashboardLayout />
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Paper sx={{ 
          p: 4, 
          borderRadius: 3, 
          boxShadow: `0 4px 20px ${theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.1)'}` 
        }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
            <PersonIcon sx={{ fontSize: 40, color: 'primary.main', mb: 2 }} />
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, textAlign: 'center', color: 'text.primary' }}>
              Employee Management
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3, textAlign: 'center' }}>
              Manage your organization's workforce efficiently
            </Typography>
            <CustomButton
              variant="primary"
              size="large"
              startIcon={<AddIcon />}
              onClick={handleAddDialogOpen}
              sx={{
                mb: 2,
                px: 4,
                py: 1.5,
                borderRadius: 2,
                fontSize: 16
              }}
            >
              Add Employee
            </CustomButton>
          </Box>
          <CustomTable
            data={employees}
            columns={tableColumns}
            onDelete={handleDelete}
            emptyMessage="No employees found. Add your first employee to get started."
          />
        </Paper>

        {/* Add Employee Dialog */}
        <Dialog open={addDialogOpen} onClose={handleAddDialogClose} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ pb: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Add New Employee
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Enter employee information to add them to the system
            </Typography>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 1 }}>
              <TextField
                label="Full Name"
                name="name"
                value={newEmployee.name}
                onChange={handleTextFieldChange}
                fullWidth
                required
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
              <TextField
                label="Email Address"
                name="email"
                value={newEmployee.email}
                onChange={handleTextFieldChange}
                fullWidth
                required
                type="email"
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
              <FormControl fullWidth required>
                <InputLabel>Role</InputLabel>
                <Select
                  name="role"
                  value={newEmployee.role}
                  label="Role"
                  onChange={handleSelectChange}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                >
                  {ROLES.map(role => (
                    <MenuItem key={role} value={role}>{role}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                label="Initial Password"
                name="password"
                value={newEmployee.password}
                onChange={handleTextFieldChange}
                fullWidth
                required
                type="password"
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3, pt: 1 }}>
            <CustomButton
              variant="text"
              onClick={handleAddDialogClose}
              sx={{
                px: 3,
                py: 1
              }}
            >
              Cancel
            </CustomButton>
            <CustomButton
              variant="primary"
              onClick={handleAddEmployee}
              sx={{
                px: 3,
                py: 1,
                borderRadius: 2
              }}
            >
              Add Employee
            </CustomButton>
          </DialogActions>
        </Dialog>

        <Snackbar
          open={!!snackbar}
          autoHideDuration={4000}
          onClose={() => setSnackbar('')}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert onClose={() => setSnackbar('')} severity="success" sx={{ width: '100%' }}>
            {snackbar}
          </Alert>
        </Snackbar>
      </Container>
    </>
  );
} 