"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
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
  Button,
  CircularProgress,
} from "@mui/material";
import {
  Person as PersonIcon,
  Add as AddIcon,
  PhotoCamera,
  Close as CloseIcon,
} from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import ReactWebcam from "react-webcam";

import { encryptPassword } from "@/utils";
import { CustomTable, CustomButton, DashboardLayout } from "@/components";
import { Employee, TableColumn } from "@/types/common.types";
import { authService } from "@/services/auth";

function base64ToFile(base64: string, filename: string): File {
  const arr = base64.split(",");
  const mime = arr[0].match(/:(.*?);/)?.[1] || "image/jpeg";
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], filename, { type: mime });
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function isValidName(name: string) {
  return name.trim().length >= 2;
}

export default function EmployeeManagementPage() {
  const theme = useTheme();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [snackbar, setSnackbar] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success"
  );
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [cameraDialogOpen, setCameraDialogOpen] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    email: "",
    password: "",
    roleId: "",
    dailyWorkHours: 0,
  });
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [roles, setRoles] = useState<{ id: string; title: string }[]>([]);
  const [isLoadingRoles, setIsLoadingRoles] = useState(false);
  const [showAddRoleInput, setShowAddRoleInput] = useState(false);
  const [newRole, setNewRole] = useState("");
  const [isLoadingEmployees, setIsLoadingEmployees] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    startDate: "",
    endDate: "",
  });

  const webcamRef = useRef<any>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const tableColumns: TableColumn<Employee>[] = [
    {
      key: "name",
      label: "Name",
    },
    {
      key: "email",
      label: "Email",
    },
    {
      key: "role",
      label: "Role",
      render: (value: string) => (
        <Chip
          label={getRoleTitle(value)}
          size="small"
          sx={{
            bgcolor: "primary.light",
            color: "primary.contrastText",
            fontWeight: 500,
          }}
        />
      ),
    },
  ];

  const handleDelete = (emp: Employee) => {
    setEmployees((prev) => prev.filter((e) => e.id !== emp.id));
    setSnackbar("Employee deleted");
  };
  const handleAddDialogOpen = () => {
    setNewEmployee({
      name: "",
      email: "",
      password: "",
      roleId: "",
      dailyWorkHours: 0,
    });
    setAddDialogOpen(true);
  };

  const handleAddDialogClose = () => {
    setAddDialogOpen(false);
  };

  const handleTextFieldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewEmployee((prev) => ({
      ...prev,
      [name]: name === "dailyWorkHours" ? Number(value) : value,
    }));
  };

  const handleSelectChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;

    if (value === "__add_new__") {
      setShowAddRoleInput(true);
      return;
    }
    setNewEmployee((prev) => ({ ...prev, [name]: value }));
  };

  const handleCameraDialogOpen = () => {
    setCameraDialogOpen(true);
    setCapturedImage(null);
    setTimeout(() => {}, 100);
  };

  const handleCameraDialogClose = () => {
    setCameraDialogOpen(false);
    setCapturedImage(null);
    setNewEmployee({
      name: "",
      email: "",
      password: "",
      roleId: "",
      dailyWorkHours: 0,
    });
  };

  const capturePhoto = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      setCapturedImage(imageSrc);
    }
  }, []);

  const retakePhoto = () => {
    setCapturedImage(null);
  };

  const fetchEmployees = async () => {
    setIsLoadingEmployees(true);
    try {
      const response = await authService.getEmployees();
      setEmployees(
        (response || []).map((emp: any) => ({
          ...emp,
          role: emp.role?.title || "",
        }))
      );
    } catch (error) {
      setSnackbar("Failed to load employees");
    } finally {
      setIsLoadingEmployees(false);
    }
  };

  useEffect(() => {
    fetchRoles();
    fetchEmployees();
  }, []);

  const fetchRoles = async () => {
    setIsLoadingRoles(true);
    try {
      const response = await authService.getRoles();
      if (response.data && Array.isArray(response.data.data)) {
        setRoles(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching roles:", error);
      setSnackbar("Failed to load roles. Please try again.");
    } finally {
      setIsLoadingRoles(false);
    }
  };

  const handleAddRole = async () => {
    if (!newRole.trim()) {
      setSnackbar("Please enter a role name");
      return;
    }

    try {
      const response = await authService.addRole(newRole);
      if (response.data && response.data.title) {
        setShowAddRoleInput(false);
        console.log("Role added successfully:", response.data.role);
        try {
          const result = await authService.getRoles();
          if (result.data && Array.isArray(result.data.data)) {
            setRoles(result.data.data);
          }
        } catch (error) {
          console.error("Error fetching updated roles:", error);
        }
        setNewRole("");
        setSnackbar("Role added successfully!");
      } else {
        console.error("Invalid response structure:", response);
        setSnackbar("Failed to add role. Invalid response.");
      }
    } catch (error) {
      console.error("Error adding role:", error);
      setSnackbar("Failed to add role. Please try again.");
    }
  };

  const getRoleTitle = (roleId: string) => {
    const role = roles.find((r) => r.id === roleId);
    return role ? role.title : roleId;
  };

  const handleAddEmployeeDialog = () => {
    if (
      !newEmployee.name ||
      !newEmployee.email ||
      !newEmployee.password ||
      !newEmployee.roleId ||
      !newEmployee.dailyWorkHours
    ) {
      setSnackbar("Please fill all fields before proceeding.");
      setSnackbarSeverity("error");
      return;
    }
    setAddDialogOpen(false);
    handleCameraDialogOpen();
  };

  const handleFinish = async () => {
    if (!capturedImage) {
      setSnackbar("Please capture a photo first.");
      return;
    }
    if (
      !newEmployee.name ||
      !newEmployee.email ||
      !newEmployee.password ||
      !newEmployee.roleId ||
      !newEmployee.dailyWorkHours
    ) {
      setSnackbar("Please fill all fields");
      return;
    }
    setLoading(true);
    try {
      const encryptedPassword = encryptPassword(newEmployee.password);
      console.log("add emp====", newEmployee);
      const response = await authService.addEmployee({
        ...newEmployee,
        password: encryptedPassword,
      });
      const userId =
        response?.userId || response?.data?.id || response?.data?._id;
      if (!userId) {
        setSnackbar("Failed to get user ID after adding employee.");
        return;
      }
      const imageFile = base64ToFile(capturedImage, "employee-photo.jpg");
      await authService.uploadPhoto(imageFile, userId);
      setSnackbar("Employee and photo registered successfully!");
      setSnackbarSeverity("success");
      fetchEmployees();
      setTimeout(() => {
        handleCameraDialogClose();
      }, 200);
    } catch (error) {
      setSnackbar("Failed to register employee. Please try again.");
      setSnackbarSeverity("error");
    } finally {
      setLoading(false);
    }
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNewEmployee((prev) => ({ ...prev, name: value }));
    setErrors((prev) => ({
      ...prev,
      name: isValidName(value) ? "" : "Name must be at least 2 characters",
    }));
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNewEmployee((prev) => ({ ...prev, email: value }));
    setErrors((prev) => ({
      ...prev,
      email: isValidEmail(value) ? "" : "Enter a valid email address",
    }));
  };

  return (
    <>
      {loading && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <CircularProgress size={80} thickness={4} />
        </Box>
      )}
      <DashboardLayout />
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Paper
          sx={{
            p: 4,
            borderRadius: 3,
            boxShadow: `0 4px 20px ${
              theme.palette.mode === "dark"
                ? "rgba(0,0,0,0.3)"
                : "rgba(0,0,0,0.1)"
            }`,
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              mb: 4,
            }}
          >
            <PersonIcon sx={{ fontSize: 40, color: "primary.main", mb: 2 }} />
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                mb: 1,
                textAlign: "center",
                color: "text.primary",
              }}
            >
              Employee Management
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "text.secondary", mb: 3, textAlign: "center" }}
            >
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
                fontSize: 16,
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
            loading={isLoadingEmployees}
          />
        </Paper>

        {/* Add Employee Dialog */}
        <Dialog
          open={addDialogOpen}
          onClose={handleAddDialogClose}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle sx={{ pb: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Add New Employee
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Enter employee information to add them to the system
            </Typography>
          </DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 1 }}>
              <TextField
                label="Name"
                variant="outlined"
                fullWidth
                value={newEmployee.name}
                onChange={handleNameChange}
                error={!!errors.name}
                helperText={errors.name}
                required
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
              />
              <TextField
                label="Email"
                variant="outlined"
                fullWidth
                value={newEmployee.email}
                onChange={handleEmailChange}
                error={!!errors.email}
                helperText={errors.email}
                required
                type="email"
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
              />
              <FormControl fullWidth required key={roles.length}>
                <InputLabel>Role</InputLabel>
                <Select
                  name="roleId"
                  value={newEmployee.roleId}
                  label="Role"
                  onChange={handleSelectChange}
                  disabled={isLoadingRoles}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
                >
                  {roles.map((role) => (
                    <MenuItem key={role.id} value={role.id}>
                      {role.title}
                    </MenuItem>
                  ))}
                  <MenuItem
                    value="__add_new__"
                    sx={{
                      borderTop: "1px solid",
                      borderColor: "divider",
                      fontStyle: "italic",
                      color: "primary.main",
                    }}
                  >
                    + Add New Role
                  </MenuItem>
                </Select>
              </FormControl>

              {showAddRoleInput && (
                <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                  <TextField
                    label="New Role"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    size="small"
                    sx={{
                      flex: 1,
                      "& .MuiOutlinedInput-root": { borderRadius: 2 },
                    }}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        handleAddRole();
                      }
                    }}
                  />
                  <CustomButton
                    variant="primary"
                    size="small"
                    onClick={handleAddRole}
                    disabled={!newRole.trim()}
                    sx={{ px: 2, py: 1, borderRadius: 2 }}
                  >
                    Add
                  </CustomButton>
                  <CustomButton
                    variant="text"
                    size="small"
                    onClick={() => {
                      setShowAddRoleInput(false);
                      setNewRole("");
                    }}
                    sx={{ px: 2, py: 1, borderRadius: 2 }}
                  >
                    Cancel
                  </CustomButton>
                </Box>
              )}
              <TextField
                label="Initial Password"
                name="password"
                value={newEmployee.password}
                onChange={handleTextFieldChange}
                fullWidth
                required
                type="password"
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
              />
              <TextField
                label="working Hours"
                name="dailyWorkHours"
                value={newEmployee.dailyWorkHours}
                onChange={handleTextFieldChange}
                fullWidth
                required
                type="text"
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 3, pt: 1 }}>
            <CustomButton
              variant="text"
              onClick={handleAddDialogClose}
              sx={{
                px: 3,
                py: 1,
              }}
            >
              Cancel
            </CustomButton>
            <CustomButton
              variant="primary"
              onClick={handleAddEmployeeDialog}
              sx={{
                px: 3,
                py: 1,
                borderRadius: 2,
              }}
            >
              Next
            </CustomButton>
          </DialogActions>
        </Dialog>

        {/* Camera Dialog */}
        <Dialog
          open={cameraDialogOpen}
          onClose={handleCameraDialogClose}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: { borderRadius: 3 },
          }}
        >
          <DialogTitle sx={{ pb: 1 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Employee Photo Capture
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Take a photo for {newEmployee.name}
                </Typography>
              </Box>
              <Button
                onClick={handleCameraDialogClose}
                sx={{ minWidth: "auto", p: 1 }}
              >
                <CloseIcon />
              </Button>
            </Box>
          </DialogTitle>
          <DialogContent>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 3,
                py: 2,
              }}
            >
              {!capturedImage ? (
                <>
                  <Box
                    sx={{
                      position: "relative",
                      width: "100%",
                      maxWidth: 500,
                      height: 400,
                      bgcolor: "grey.100",
                      borderRadius: 2,
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ReactWebcam
                      audio={false}
                      ref={webcamRef}
                      screenshotFormat="image/jpeg"
                      width="100%"
                      height="100%"
                      videoConstraints={{
                        width: 640,
                        height: 480,
                        facingMode: "user",
                      }}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </Box>
                  <CustomButton
                    variant="primary"
                    size="large"
                    startIcon={<PhotoCamera />}
                    onClick={capturePhoto}
                    sx={{
                      px: 4,
                      py: 1.5,
                      borderRadius: 2,
                      fontSize: 16,
                    }}
                  >
                    Capture Photo
                  </CustomButton>
                </>
              ) : (
                <>
                  <Box
                    sx={{
                      width: "100%",
                      maxWidth: 500,
                      height: 400,
                      borderRadius: 2,
                      overflow: "hidden",
                      border: "2px solid",
                      borderColor: "primary.main",
                    }}
                  >
                    <img
                      src={capturedImage}
                      alt="Captured employee photo"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </Box>

                  <Stack direction="row" spacing={2}>
                    <CustomButton
                      variant="outlined"
                      onClick={retakePhoto}
                      sx={{
                        px: 3,
                        py: 1,
                        borderRadius: 2,
                      }}
                    >
                      Retake Photo
                    </CustomButton>
                    <CustomButton
                      variant="primary"
                      onClick={handleFinish}
                      sx={{
                        px: 3,
                        py: 1,
                        borderRadius: 2,
                      }}
                    >
                      Finish
                    </CustomButton>
                  </Stack>
                </>
              )}
            </Box>
          </DialogContent>
        </Dialog>

        <Snackbar
          open={!!snackbar}
          autoHideDuration={4000}
          onClose={() => setSnackbar("")}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        >
          <Alert
            onClose={() => setSnackbar("")}
            severity={snackbarSeverity}
            sx={{ width: "100%" }}
          >
            {snackbar}
          </Alert>
        </Snackbar>
      </Container>

      <canvas ref={canvasRef} style={{ display: "none" }} />
    </>
  );
}
