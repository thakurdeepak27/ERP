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
import { Email, Lock } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { authService } from "@/services/auth";
import { CustomButton, BaseTextField, PasswordField } from "@/components";
import { LoginFormData, AuthError } from "@/types/common.types";
import { sanitizeInput, encryptPassword } from "@/utils";

export default function LoginPage() {
  const theme = useTheme();
  const navigate = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<AuthError>({});

  const handleInputChange = (field: keyof LoginFormData, value: string) => {
    const sanitizedValue = sanitizeInput(value);

    setFormData((prev) => ({ ...prev, [field]: sanitizedValue }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const newErrors: AuthError = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }
    try {
      const encryptedPassword = encryptPassword(formData.password);
      const response = await authService.login({
        ...formData,
        password: encryptedPassword,
      });
      if (response && response?.data?.token) {
        document.cookie = `auth-token=${response.data.token}; path=/; max-age=3600; SameSite=Strict`;
        localStorage.setItem("auth-token", response?.data?.token);
        sessionStorage.setItem("successMessage", "Login successful!");
        localStorage.setItem("user-id", response?.data?.userId);

        navigate.push("/dashboard");
        return;
      } else {
        setIsLoading(false);
        throw new Error("Login failed: No token received");
      }
    } catch (error) {
      console.log("dfsdf", error);

      const errorMessage =
        error instanceof Error
          ? error.message
          : "Login failed. Please try again.";

      setErrors({ general: errorMessage });
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("auth-token");
    console.log("token====", token);
    if (token) {
      navigate.push("/dashboard");
    }
  }, []);
  const hasErrors = Object.keys(errors).length > 0;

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
                Login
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
                Sign in to your organization account to continue
              </Typography>
            </Box>

            {errors.general && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {errors.general}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <BaseTextField
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={(value: string) => handleInputChange("email", value)}
                error={errors.email}
                disabled={isLoading}
                icon={
                  <Email
                    sx={{ color: theme.palette.global.colors.icon.primary }}
                  />
                }
              />

              <PasswordField
                label="Password"
                type={showPassword ? "text" : "password"}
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

              <CustomButton
                type="submit"
                variant="primary"
                fullWidth
                disabled={isLoading}
                sx={{
                  py: 1.5,
                  background: `linear-gradient(45deg, ${theme.palette.global.colors.button.gradient} 0%, ${theme.palette.global.colors.button.gradientSecondary} 100%)`,
                  fontSize: "1rem",
                  fontWeight: 600,
                  "&:hover": {
                    background: `linear-gradient(45deg, ${theme.palette.global.colors.button.hoverGradient} 0%, ${theme.palette.global.colors.button.hoverGradientSecondary} 100%)`,
                  },
                }}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </CustomButton>

              <Box sx={{ mt: 3, textAlign: "center" }}>
                <Typography
                  variant="body2"
                  sx={{ color: theme.palette.global.colors.text.secondary }}
                >
                  Don't have an account?{" "}
                  <Link
                    href="/register"
                    sx={{
                      color: theme.palette.global.colors.text.primary,
                      fontWeight: 500,
                      textDecoration: "none",
                      "&:hover": {
                        textDecoration: "underline",
                      },
                    }}
                  >
                    Register here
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
