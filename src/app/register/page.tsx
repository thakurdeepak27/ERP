"use client";

import {
  Box,
  Typography,
  Container,
  Paper,
  Link,
  Alert,
  useTheme,
  CircularProgress,
} from "@mui/material";
import { Business, Person, Email, Lock, LocationOn } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { useState, useCallback } from "react";

import { authService } from "@/services/auth";
import {
  CustomButton,
  BaseTextField,
  PasswordField,
  FormSection,
} from "@/components";
import {
  validateRegistrationForm,
  validateRegistrationField,
  sanitizeInput,
  encryptPassword,
} from "@/utils";
import { RegisterFormData, AuthError } from "@/types/common.types";

export default function RegisterPage() {
  const theme = useTheme();
  const navigate = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<RegisterFormData>({
    adminName: "",
    adminEmail: "",
    password: "",
    confirmPassword: "",
    organizationName: "",
    organizationAddress: "",
  });
  const [errors, setErrors] = useState<AuthError>({});

  const handleInputChange = useCallback(
    (field: keyof RegisterFormData, value: string) => {
      const sanitizedValue = sanitizeInput(value);
      setFormData((prev) => ({ ...prev, [field]: sanitizedValue }));

      const fieldError = validateRegistrationField(
        field,
        sanitizedValue,
        formData
      );

      if (fieldError) {
        setErrors((prev) => ({ ...prev, [field]: fieldError }));
      } else {
        setErrors((prev) => ({ ...prev, [field]: "" }));
      }
    },
    [formData]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setIsLoading(true);

      const validation = validateRegistrationForm(formData);

      if (!validation.isValid) {
        setErrors(validation.errors);
        setIsLoading(false);
        return;
      }

      try {
        const encryptedPassword = encryptPassword(formData.password);
        const encryptedConfirmPassword = encryptPassword(
          formData.confirmPassword
        );
        const response = await authService.register({
          ...formData,
          password: encryptedPassword,
          confirmPassword: encryptedConfirmPassword,
        });
        if (response && response?.data?.token) {
          document.cookie = `auth-token=${response.data.token}; path=/; max-age=3600; SameSite=Strict`;
          localStorage.setItem("auth-token", response?.data?.token);
          sessionStorage.setItem("successMessage", "Registration successful!");
          navigate.push("/dashboard");
          return;
        } else {
          throw new Error("Registration failed: No token received");
        }
        // let token='123456789'
        // if(token='123456789'){
        //   document.cookie = `auth-token=${token}; path=/; max-age=3600; SameSite=Strict`;
        //   localStorage.setItem("auth-token", token);
        //   sessionStorage.setItem("successMessage", "Registration successful!");
        //   navigate.push("/dashboard");
        //   return;
        // }else {
        //   throw new Error("Registration failed: No token received");
        // }
      } catch (error) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "Registration failed. Please try again.";

        setErrors({ general: errorMessage });
        setIsLoading(false);
      }
    },
    [formData, navigate]
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: `linear-gradient(135deg, ${theme.palette.global.colors.background.primary} 0%, ${theme.palette.global.colors.background.secondary} 100%)`,
        py: 4,
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "40vh",
          background: `linear-gradient(45deg, ${theme.palette.global.colors.button.gradient} 0%, ${theme.palette.global.colors.button.gradientSecondary} 100%)`,
          clipPath: "polygon(0 0, 100% 0, 100% 85%, 0 100%)",
          zIndex: 0,
        },
      }}
    >
      {isLoading ? (
        <Box>
          <CircularProgress />
        </Box>
      ) : (
        <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1 }}>
          <Paper
            elevation={4}
            sx={{
              p: { xs: 3, md: 5 },
              borderRadius: theme.shape.borderRadius,
              background: theme.palette.global.colors.background.paper,
              backdropFilter: "blur(10px)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
              border: `1px solid ${theme.palette.global.colors.border.light}`,
            }}
          >
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <Typography
                variant="h4"
                component="h1"
                sx={{
                  mb: 1,
                  color: theme.palette.global.colors.text.primary,
                  fontWeight: "bold",
                  fontSize: { xs: "1.75rem", md: "2.125rem" },
                }}
              >
                Organization Registration
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: theme.palette.global.colors.text.secondary,
                  maxWidth: "600px",
                  mx: "auto",
                  lineHeight: 1.6,
                }}
              >
                Create your organization account to get started with our
                platform
              </Typography>
            </Box>

            {errors.general && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {errors.general}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              {/* Admin Details Section */}
              <FormSection
                title="Admin Details"
                icon={<Person sx={{ fontSize: 20 }} />}
              >
                <BaseTextField
                  label="Organization Admin Name"
                  value={formData.adminName}
                  onChange={(value: string) =>
                    handleInputChange("adminName", value)
                  }
                  error={errors.adminName}
                  disabled={isLoading}
                  icon={
                    <Person
                      sx={{ color: theme.palette.global.colors.icon.primary }}
                    />
                  }
                />

                <BaseTextField
                  label="Organization Admin Email"
                  value={formData.adminEmail}
                  onChange={(value: string) =>
                    handleInputChange("adminEmail", value)
                  }
                  error={errors.adminEmail}
                  disabled={isLoading}
                  type="email"
                  icon={
                    <Email
                      sx={{ color: theme.palette.global.colors.icon.primary }}
                    />
                  }
                />

                <PasswordField
                  label="Password"
                  value={formData.password}
                  onChange={(value: string) =>
                    handleInputChange("password", value)
                  }
                  error={errors.password}
                  disabled={isLoading}
                  icon={
                    <Lock
                      sx={{ color: theme.palette.global.colors.icon.primary }}
                    />
                  }
                  showPassword={showPassword}
                  onTogglePassword={() => setShowPassword(!showPassword)}
                />

                <PasswordField
                  label="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={(value: string) =>
                    handleInputChange("confirmPassword", value)
                  }
                  error={errors.confirmPassword}
                  disabled={isLoading}
                  icon={
                    <Lock
                      sx={{ color: theme.palette.global.colors.icon.primary }}
                    />
                  }
                  showPassword={showConfirmPassword}
                  onTogglePassword={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                />
              </FormSection>

              {/* Organization Details Section */}
              <FormSection
                title="Organization Details"
                icon={<Business sx={{ fontSize: 20 }} />}
              >
                <BaseTextField
                  label="Organization Name"
                  value={formData.organizationName}
                  onChange={(value: string) =>
                    handleInputChange("organizationName", value)
                  }
                  error={errors.organizationName}
                  disabled={isLoading}
                  icon={
                    <Business
                      sx={{ color: theme.palette.global.colors.icon.primary }}
                    />
                  }
                />

                <BaseTextField
                  label="Organization Address"
                  value={formData.organizationAddress}
                  onChange={(value: string) =>
                    handleInputChange("organizationAddress", value)
                  }
                  error={errors.organizationAddress}
                  disabled={isLoading}
                  multiline
                  minRows={1}
                  maxRows={4}
                  icon={
                    <LocationOn
                      sx={{ color: theme.palette.global.colors.icon.primary }}
                    />
                  }
                />
              </FormSection>

              <CustomButton
                type="submit"
                variant="primary"
                fullWidth
                disabled={isLoading}
                sx={{
                  mb: 3,
                  py: 1.5,
                  background: `linear-gradient(45deg, ${theme.palette.global.colors.button.gradient} 0%, ${theme.palette.global.colors.button.gradientSecondary} 100%)`,
                  "&:hover": {
                    background: `linear-gradient(45deg, ${theme.palette.global.colors.button.hoverGradient} 0%, ${theme.palette.global.colors.button.hoverGradientSecondary} 100%)`,
                    transform: "translateY(-1px)",
                    boxShadow: "0 6px 20px rgba(26, 35, 126, 0.4)",
                  },
                  "&:disabled": {
                    background: "#ccc",
                    transform: "none",
                    boxShadow: "none",
                  },
                  transition: "all 0.3s ease",
                  boxShadow: "0 3px 12px rgba(26, 35, 126, 0.3)",
                  borderRadius: theme.shape.borderRadius,
                  textTransform: "none",
                  fontSize: "1.1rem",
                  fontWeight: "medium",
                }}
              >
                {isLoading
                  ? "Creating Account..."
                  : "Create Organization Account"}
              </CustomButton>

              <Box sx={{ textAlign: "center" }}>
                <Typography
                  variant="body2"
                  sx={{
                    color: theme.palette.global.colors.text.secondary,
                    mb: 1,
                  }}
                >
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    sx={{
                      color: theme.palette.global.colors.text.primary,
                      textDecoration: "none",
                      fontWeight: "medium",
                      "&:hover": {
                        textDecoration: "underline",
                      },
                    }}
                  >
                    Sign in here
                  </Link>
                </Typography>
              </Box>
            </form>
          </Paper>
        </Container>
      )}
    </Box>
  );
}

//
