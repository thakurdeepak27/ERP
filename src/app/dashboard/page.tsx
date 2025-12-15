"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  useTheme,
} from "@mui/material";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { features } from "@/constants";
import { useRouter } from "next/navigation";
import { CameraCaptureModal, DashboardLayout } from "@/components";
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

export default function DashboardPage() {
  const router = useRouter();
  const theme = useTheme();
  const [showCameraModal, setShowCameraModal] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const msg = sessionStorage.getItem("successMessage");
    if (msg) {
      toast.success(msg);
      const id = localStorage.getItem("user-id");
      setUserId(id);
      setShowCameraModal(true);
      setTimeout(() => {
        sessionStorage.removeItem("successMessage");
      }, 100);
    }
  }, []);

  const handleCameraClose = () => {
    setShowCameraModal(false);
  };

  const handleUploadSuccess = (image: string) => {
    toast.success("Photo captured successfully!");
    setShowCameraModal(false);
  };

  const handleUploadPhoto = async (imageBase64: string) => {
    setLoading(true);
    try {
      const userId = localStorage.getItem("user-id");
      const imageFile = base64ToFile(imageBase64, "employee-photo.jpg");
      await authService.uploadPhoto(imageFile, userId);
      toast.success("Photo uploaded successfully!");
      setShowCameraModal(false);
    } catch (error) {
      toast.error("Failed to upload photo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <DashboardLayout />

      <Box
        component="main"
        sx={{ flexGrow: 1, background: theme.palette.background.default }}
      >
        <Container
          maxWidth="lg"
          sx={{ py: { xs: 3, sm: 4, md: 5 }, px: { xs: 2, sm: 3 } }}
        >
          <Typography
            variant="h6"
            sx={{
              color: theme.palette.text.secondary,
              fontWeight: 500,
              maxWidth: "600px",
              mx: "auto",
              mb: { xs: 3, sm: 4 },
              textAlign: "center",
              fontSize: { xs: 16, sm: 18 },
            }}
          >
            Manage your organization operations efficiently
          </Typography>

          <Grid
            container
            spacing={{ xs: 2, sm: 3, md: 4 }}
            justifyContent="center"
          >
            {features.map((feature) => {
              const gradient =
                theme.palette.global.gradients[
                  feature.gradient
                    .replace("gradient", "")
                    .toLowerCase() as keyof typeof theme.palette.global.gradients
                ];
              const color =
                theme.palette.global.colors[
                  feature.color as keyof typeof theme.palette.global.colors
                ];

              return (
                <Grid item xs={12} sm={6} md={6} key={feature.title}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: { xs: 3, sm: 4 },
                      textAlign: "center",
                      cursor: "pointer",
                      borderRadius: "24px",
                      background: theme.palette.background.paper,
                      border: `1px solid ${theme.palette.divider}`,
                      boxShadow: theme.shadows[2],
                      position: "relative",
                      overflow: "hidden",
                      "&::before": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "4px",
                        background: gradient,
                      },
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: theme.shadows[6],
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      },
                    }}
                    onClick={() => router.push(feature.path)}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        mb: 2,
                      }}
                    >
                      <Box
                        sx={{
                          width: { xs: 70, sm: 80 },
                          height: { xs: 70, sm: 80 },
                          borderRadius: "20px",
                          background: gradient,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mb: { xs: 2, sm: 3 },
                          boxShadow: theme.shadows[3],
                          transition:
                            "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                        }}
                      >
                        <feature.icon
                          sx={{
                            fontSize: { xs: 32, sm: 36 },
                            color: theme.palette.primary.contrastText,
                          }}
                        />
                      </Box>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 700,
                          mb: { xs: 1.5, sm: 2 },
                          color: color,
                          fontSize: { xs: 20, sm: 24 },
                        }}
                      >
                        {feature.title}
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          color: theme.palette.text.secondary,
                          lineHeight: 1.6,
                          fontWeight: 500,
                          fontSize: { xs: 14, sm: 16 },
                        }}
                      >
                        {feature.description}
                      </Typography>
                    </Box>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>
      {userId && (
        <CameraCaptureModal
          open={showCameraModal}
          onClose={handleCameraClose}
          // onUploadSuccess={handleUploadSuccess}
          onUploadSuccess={handleUploadPhoto}
          userId={userId}
        />
      )}
    </>
  );
}
