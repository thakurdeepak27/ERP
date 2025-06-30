import { Feature } from '@/types/dashboard.types';
import PeopleIcon from '@mui/icons-material/People';
import AssessmentIcon from '@mui/icons-material/Assessment';
import SettingsIcon from '@mui/icons-material/Settings';
import SecurityIcon from '@mui/icons-material/Security';

export const features: Feature[] = [
  {
    title: 'Employee Management',
    description: 'Manage employee accounts, roles, and permissions',
    icon: PeopleIcon,
    path: '/dashboard/employee-management/',
    color: 'blue',
    gradient: 'gradientBlue',
  },
  {
    title: 'Attendance Reports',
    description: 'Generate comprehensive attendance analytics',
    icon: AssessmentIcon,
    path: '/dashboard/attendance-reports',
    color: 'green',
    gradient: 'gradientGreen',
  },
  {
    title: 'System Configuration',
    description: 'Configure system settings and attendance rules',
    icon: SettingsIcon,
    path: '/dashboard/system-configuration',
    color: 'orange',
    gradient: 'gradientOrange',
  },
  {
    title: 'User Role Management',
    description: 'Manage user roles and access permissions',
    icon: SecurityIcon,
    path: '/dashboard/user-role-management',
    color: 'purple',
    gradient: 'gradientPurple',
  },
]; 