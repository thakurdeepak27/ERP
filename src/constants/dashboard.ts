import { Feature } from "@/types/common.types";
import PeopleIcon from "@mui/icons-material/People";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";
import SecurityIcon from "@mui/icons-material/Security";

export const features: Feature[] = [
  {
    title: "Employee Management",
    description: "Manage employee accounts, roles, and permissions",
    icon: PeopleIcon,
    path: "/dashboard/employeeManagement/",
    color: "blue",
    gradient: "gradientBlue",
  },
  {
    title: "Attendance Reports",
    description: "Generate comprehensive attendance analytics",
    icon: AssessmentIcon,
    path: "/dashboard/attendanceReports",
    color: "green",
    gradient: "gradientGreen",
  },
  // {
  //   title: "System Configuration",
  //   description: "Configure system settings and attendance rules",
  //   icon: SettingsIcon,
  //   path: "/dashboard/systemConfiguration",
  //   color: "orange",
  //   gradient: "gradientOrange",
  // },
  // {
  //   title: "User Role Management",
  //   description: "Manage user roles and acces s permissions",
  //   icon: SecurityIcon,
  //   path: "/dashboard/userRoleManagement",
  //   color: "purple",
  //   gradient: "gradientPurple",
  // },
];
