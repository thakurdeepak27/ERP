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
  Modal,
} from "@mui/material";
import {
  Person as PersonIcon,
  Add as AddIcon,
  PhotoCamera,
  Close as CloseIcon,
} from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import ReactWebcam from "react-webcam";
import { toast, ToastContainer } from "react-toastify";

import {
  encryptPassword,
  validateGeofenceRadius,
  validateRegistrationField,
} from "@/utils";
import { CustomTable, CustomButton, DashboardLayout } from "@/components";
import { Employee, TableColumn } from "@/types/common.types";
import { authService } from "@/services/auth";
import MapPicker from "@/components/mapPicker/MapPicker";
import useUserLocation from "@/hooks/common/useUserLocation";
import getPublicIp from "@/utils/getPublicIp";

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
  const userLocation = useUserLocation();

  const [employees, setEmployees] = useState<Employee[]>([]);

  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [cameraDialogOpen, setCameraDialogOpen] = useState(false);
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    email: "",
    password: "",
    roleId: "",
    dailyWorkHours: "",
    validationType: "none",
    latitude: null as number | null,
    longitude: null as number | null,
    ipAddress: "",
  });

  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [roles, setRoles] = useState<{ id: string; title: string }[]>([]);
  const [isLoadingRoles, setIsLoadingRoles] = useState(false);
  const [showAddRoleInput, setShowAddRoleInput] = useState(false);
  const [newRole, setNewRole] = useState("");
  const [isLoadingEmployees, setIsLoadingEmployees] = useState(false);
  const [loading, setLoading] = useState(false);
  const [publicIp, setPublicIp] = useState<string | null>(null);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    dailyWorkHours: "",
    startDate: "",
    endDate: "",
    geofenceRadius: "",
    ipAddress: "",
  });
  const [geofenceRadius, setGeofenceRadius] = useState<string>("");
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
  const validationTypes = [
    { id: "none", title: "None" },
    { id: "geofence", title: "Geofence" },
    { id: "ip", title: "IP" },
  ];

  const handleDelete = (emp: Employee) => {
    setEmployees((prev) => prev.filter((e) => e.id !== emp.id));
    toast.success("Employee deleted");
  };
  const handleAddDialogOpen = () => {
    setNewEmployee({
      name: "",
      email: "",
      password: "",
      roleId: "",
      dailyWorkHours: "",
      validationType: "none",
      latitude: null as number | null,
      longitude: null as number | null,
      ipAddress: "",
    });
    setAddDialogOpen(true);
  };

  const handleAddDialogClose = () => {
    setAddDialogOpen(false);

    setGeofenceRadius("");
    setNewEmployee((prev) => ({
      ...prev,
      latitude: null,
      longitude: null,
      validationType: "none",
    }));
  };

  function isValidIp(ip: string) {
    // Matches IPv4 only
    const ipv4Regex =
      /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;

    return ipv4Regex.test(ip);
  }

  const updateEmployeeField = (name: string, value: any) => {
    // Update employee field
    setNewEmployee((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Validation logic
    setErrors((prev) => {
      const newErrors = { ...prev };

      // Validate IP
      if (name === "ipAddress") {
        newErrors.ipAddress = isValidIp(value)
          ? ""
          : "Enter a valid IPv4 address";
      }

      return newErrors;
    });
  };

  const handleTextFieldChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "dailyWorkHours") {
      if (/^\d*\.?\d{0,3}$/.test(value)) {
        setNewEmployee((prev) => ({
          ...prev,
          dailyWorkHours: value,
        }));

        const num = Number(value);
        let errorMessage = "";
        if (!value) errorMessage = "Work hours are required";
        else if (num <= 0) errorMessage = "Hours must be greater than 0";
        else if (num > 12) errorMessage = "Hours cannot exceed 12";

        setErrors((prev) => ({
          ...prev,
          dailyWorkHours: errorMessage,
        }));
      }
      return;
    }

    if (name === "password") {
      const fieldError = validateRegistrationField("password", value);

      setErrors((prev) => ({
        ...prev,
        password: fieldError || "",
      }));
    }

    setNewEmployee((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = async (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;

    if (value === "geofence") {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            setNewEmployee((prev) => ({
              ...prev,
              latitude,
              longitude,
              validationType: value,
            }));
          },
          (error) => {
            toast.error("Location permission denied or unavailable.");
            setNewEmployee((prev) => ({
              ...prev,
              validationType: "none",
              latitude: null,
              longitude: null,
            }));
          }
        );
      } else {
        toast.error("Geolocation is not supported by your browser.");

        setNewEmployee((prev) => ({
          ...prev,
          validationType: "none",
        }));
      }
      return;
    }

    if (value === "__add_new__") {
      setShowAddRoleInput(true);
      return;
    }

    if (value === "ip") {
      const ip = await getPublicIp();
      console.log("ip=======", ip);
      setPublicIp(ip);
    }

    // Reset public IP when changed to other validation types
    if (value !== "ip") {
      setPublicIp(null);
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
          role: emp.role || "",
        }))
      );
    } catch (error) {
      toast.error("Failed to load employees");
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
      toast.error("Failed to load roles. Please try again.");
    } finally {
      setIsLoadingRoles(false);
    }
  };

  const handleAddRole = async () => {
    if (!newRole.trim()) {
      toast.error("Please enter a role name");

      return;
    }

    try {
      const response = await authService.addRole(newRole);
      if (response.data && response.data.title) {
        setShowAddRoleInput(false);
        try {
          const result = await authService.getRoles();
          if (result.data && Array.isArray(result.data.data)) {
            setRoles(result.data.data);
            toast.success("Role added successfully!");
          }
        } catch (error) {
          console.error("Error fetching updated roles:", error);
        }
        setNewRole("");
      } else {
        console.error("Invalid response structure:", response);
        toast.error("Failed to add role. Invalid response.");
      }
    } catch (error) {
      console.error("Error adding role:", error);
      toast.error("Failed to add role. Please try again.");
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
      !newEmployee.dailyWorkHours ||
      !newEmployee.validationType
    ) {
      toast.error("Please fill all fields before proceeding.");

      return;
    }
    if (
      newEmployee.validationType === "geofence" &&
      (newEmployee.latitude === null || newEmployee.longitude === null)
    ) {
      toast.error("Please select a location for geofence validation.");
      return;
    }
    handleCameraDialogOpen();
  };

  const handleFinish = async () => {
    const {
      name,
      email,
      password,
      roleId,
      dailyWorkHours,
      validationType,
      latitude,
      longitude,
    } = newEmployee;

    if (!capturedImage) {
      toast.info("Please capture a photo first.");
      return;
    }
    if (
      !name ||
      !email ||
      !password ||
      !roleId ||
      !dailyWorkHours ||
      !validationType
    ) {
      toast.error("Please fill all fields");

      return;
    }
    if (validationType === "geofence") {
      if (latitude === null || longitude === null) {
        toast.error("Please select a location for geofence validation.");

        return;
      }
      const radiusNumber = Number(geofenceRadius);
      if (!radiusNumber || radiusNumber <= 0) {
        toast.error("Please enter a valid radius for geofence validation.");

        return;
      }
    }

    // if (validationType === "ip") {
    //   const publicIp = await getPublicIp();

    //   if (
    //     !publicIp ||
    //     publicIp === "unknown" ||
    //     publicIp === "undefined" ||
    //     publicIp === null
    //   ) {
    //     toast.error("IP is found.");

    //     return;
    //   }
    // }

    if (validationType === "ip") {
      if (!isValidIp(newEmployee?.ipAddress)) {
        toast.error("Please enter a valid IP address.");
        return;
      }
      if (
        !newEmployee?.ipAddress ||
        newEmployee?.ipAddress === "unknown" ||
        newEmployee?.ipAddress === "undefined" ||
        newEmployee?.ipAddress === null
      ) {
        toast.error("IP not found.");

        return;
      }
    }

    const hoursNumber = Number(newEmployee.dailyWorkHours);

    // Check if valid number
    if (isNaN(hoursNumber)) {
      toast.error("Enter a valid number for working hours.");
      return;
    }

    // Prevent zero
    if (hoursNumber === 0) {
      toast.error("Working hours cannot be 0.");
      return;
    }

    // Max 12 hours
    if (hoursNumber > 12) {
      toast.error("Working hours cannot be greater than 12.");

      return;
    }

    setLoading(true);
    try {
      const encryptedPassword = encryptPassword(newEmployee.password);
      const payload: any = {
        name,
        email,
        password: encryptedPassword,
        roleId,
        dailyWorkHours: Number(dailyWorkHours),
        validationType,
      };

      if (validationType === "geofence") {
        payload.geofence = {
          latitude,
          longitude,
          radius: Number(geofenceRadius),
        };
      }

      if (validationType === "ip") {
        payload.ipAddress = newEmployee?.ipAddress;
      }

      const response = await authService.addEmployee(payload);

      const userId =
        response?.userId || response?.data?.id || response?.data?._id;
      if (!userId) {
        toast.error("Failed to get user ID after adding employee.");

        return;
      }
      const imageFile = base64ToFile(capturedImage, "employee-photo.jpg");
      await authService.uploadPhoto(imageFile, userId);
      toast.success("Employee and photo registered successfully!");

      fetchEmployees();
      if (response?.userId) {
        setAddDialogOpen(false);
        handleCameraDialogClose();
      }
    } catch (error) {
      const message =
        error?.response?.data?.detail ||
        error?.message ||
        "Failed to register employee. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const fieldError = validateRegistrationField("adminName", value);
    setErrors((prev) => ({
      ...prev,
      name: fieldError || "",
    }));
    setNewEmployee((prev) => ({ ...prev, name: value }));
  };

  function validateDailyWorkHours(value: string) {
    const num = Number(value);

    if (!value) return "Work hours are required";
    if (isNaN(num)) return "Enter a valid number";
    if (num <= 0) return "Hours must be greater than 0";
    if (num > 12) return "Hours cannot exceed 12";

    return "";
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNewEmployee((prev) => ({ ...prev, email: value }));
    setErrors((prev) => ({
      ...prev,
      email: isValidEmail(value) ? "" : "Enter a valid email address",
    }));
  };

  const handleRadiusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setGeofenceRadius(value);

    // let errorMessage = "";
    const num = Number(value);
    // if (!value) errorMessage = "Radius is required";
    // else if (isNaN(num)) errorMessage = "Enter a valid number";
    // else if (num <= 0) errorMessage = "Radius must be greater than 0";
    // else if (num > 12) errorMessage = "Radius must not be more than 12";

    const errorMessage = validateGeofenceRadius("geofenceRadius", value);
    setErrors((prev) => ({ ...prev, geofenceRadius: errorMessage }));
  };

  const isNextDisabled = () => {
    const {
      name,
      email,
      password,
      roleId,
      dailyWorkHours,
      validationType,
      latitude,
      longitude,
    } = newEmployee;
    // Check if any required field is empty
    if (
      !name ||
      !email ||
      !password ||
      !roleId ||
      !dailyWorkHours ||
      !validationType
    ) {
      return true;
    }

    if (
      validationType === "geofence" &&
      (latitude === null || longitude === null)
    ) {
      return true;
    }

    if (
      errors.name ||
      errors.email ||
      errors.dailyWorkHours ||
      errors.geofenceRadius
    )
      return true;

    if (newEmployee.validationType === "ip") {
      if (!newEmployee.ipAddress || !isValidIp(newEmployee.ipAddress)) {
        return true;
      }
    }

    return false;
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
          onClose={(event, reason) => {
            if (reason === "backdropClick" || reason === "escapeKeyDown") {
              return;
            }
            handleAddDialogClose();
          }}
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
                sx={{
                  "& .MuiOutlinedInput-root": { borderRadius: 2 },
                  "& input:-webkit-autofill": {
                    WebkitBoxShadow: "0 0 0 1000px white inset !important",
                    WebkitTextFillColor: "inherit !important",
                    caretColor: "inherit !important",
                  },
                }}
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
                sx={{
                  "& .MuiOutlinedInput-root": { borderRadius: 2 },
                  "& input:-webkit-autofill": {
                    WebkitBoxShadow: "0 0 0 1000px white inset !important",
                    WebkitTextFillColor: "inherit !important",
                    caretColor: "inherit !important",
                  },
                }}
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
                error={!!errors.password}
                helperText={errors.password}
                fullWidth
                required
                type="password"
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
              />
              <TextField
                label="Working Hours"
                name="dailyWorkHours"
                value={newEmployee.dailyWorkHours}
                onChange={handleTextFieldChange}
                fullWidth
                required
                error={!!errors.dailyWorkHours}
                helperText={errors.dailyWorkHours}
                type="text"
                sx={{
                  "& .MuiOutlinedInput-root": { borderRadius: 2 },
                  "& input:-webkit-autofill": {
                    WebkitBoxShadow: "0 0 0 1000px white inset !important",
                    WebkitTextFillColor: "inherit !important",
                    caretColor: "inherit !important",
                  },
                }}
              />

              <FormControl fullWidth sx={{ mt: 2 }}>
                <InputLabel>Validation Type</InputLabel>
                <Select
                  name="validationType"
                  value={newEmployee.validationType}
                  label="Validation Type"
                  onChange={handleSelectChange}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
                >
                  {validationTypes.map((type) => (
                    <MenuItem key={type.id} value={type.id}>
                      {type.title}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              {newEmployee.validationType === "ip" && (
                <Typography
                  variant="body2"
                  sx={{ mt: 1, color: publicIp ? "green" : "error.main" }}
                >
                  {publicIp ? `Your IP is : ${publicIp}` : "Fetching IP..."}
                </Typography>
              )}
              {newEmployee.validationType === "ip" && (
                <TextField
                  fullWidth
                  label="IP Address"
                  name="ipAddress"
                  value={newEmployee.ipAddress}
                  onChange={(e) =>
                    updateEmployeeField("ipAddress", e.target.value)
                  }
                  error={!!errors.ipAddress}
                  helperText={errors.ipAddress}
                  required
                  placeholder="Enter IP address"
                  sx={{
                    "& .MuiOutlinedInput-root": { borderRadius: 2 },
                    "& input:-webkit-autofill": {
                      WebkitBoxShadow: "0 0 0 1000px white inset !important",
                      WebkitTextFillColor: "inherit !important",
                      caretColor: "inherit !important",
                    },
                  }}
                />
              )}
              {newEmployee.validationType === "geofence" && userLocation && (
                <Box
                  sx={{
                    width: "100%",
                    borderRadius: 2,
                    overflow: "hidden",
                    mt: 2,
                  }}
                >
                  <Typography variant="subtitle1" sx={{ mb: 1 }}>
                    Select Geofence Location
                  </Typography>

                  {/* Radius Input */}
                  <TextField
                    label="Radius (meters)"
                    type="number"
                    value={geofenceRadius}
                    onChange={handleRadiusChange}
                    error={!!errors.geofenceRadius}
                    helperText={errors.geofenceRadius}
                    fullWidth
                    required
                    sx={{ mb: 2 }}
                    InputProps={{ inputProps: { min: 0 } }}
                  />

                  <Box
                    sx={{
                      width: "100%",
                      height: 300,
                      borderRadius: 2,
                      overflow: "hidden",
                    }}
                  >
                    <MapPicker
                      zoom={15}
                      radius={Number(geofenceRadius)}
                      onPointsChange={(points) => {
                        if (points && points.length > 0) {
                          const p = points[0];
                          setNewEmployee((prev) => ({
                            ...prev,
                            latitude: p.lat,
                            longitude: p.lng,
                          }));
                        }
                      }}
                    />
                  </Box>

                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Selected Coordinates:{" "}
                    {newEmployee.latitude != null &&
                    newEmployee.longitude != null
                      ? `${newEmployee.latitude.toFixed(
                          6
                        )}, ${newEmployee.longitude.toFixed(6)}`
                      : "Click the map to choose a location"}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 0.5 }}>
                    Radius: {geofenceRadius} meters
                  </Typography>
                </Box>
              )}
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
              disabled={isNextDisabled()}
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
        <Modal open={cameraDialogOpen} onClose={handleCameraDialogClose}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "100%",
              maxWidth: 600,
              bgcolor: "background.paper",
              borderRadius: 3,
              boxShadow: 24,
              p: 3,
            }}
          >
            {/* Header */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Box>
                <Typography variant="h6" fontWeight={600}>
                  Employee Photo Capture
                </Typography>
                <Typography variant="body2" color="text.secondary">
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

            {/* Content */}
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
                    sx={{ px: 4, py: 1.5, borderRadius: 2, fontSize: 16 }}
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
                    <CustomButton variant="outlined" onClick={retakePhoto}>
                      Retake Photo
                    </CustomButton>

                    <CustomButton variant="primary" onClick={handleFinish}>
                      Finish
                    </CustomButton>
                  </Stack>
                </>
              )}
            </Box>
          </Box>
        </Modal>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
        />
      </Container>

      <canvas ref={canvasRef} style={{ display: "none" }} />
    </>
  );
}
