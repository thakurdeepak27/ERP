"use client";

import React, { useState, useRef, useCallback } from "react";
import { Box, Modal, Button, Typography, Stack } from "@mui/material";
import { PhotoCamera, Close as CloseIcon } from "@mui/icons-material";
import ReactWebcam from "react-webcam";
import { CustomButton } from "@/components";
import { toast } from "react-toastify";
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

interface CameraCaptureModalProps {
  open: boolean;
  onClose: () => void;
  onUploadSuccess?: (imageBase64: string) => void;
  userId?: string;
}

export const CameraCaptureModal: React.FC<CameraCaptureModalProps> = ({
  open,
  onClose,
  onUploadSuccess,
  userId,
}) => {
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const webcamRef = useRef<any>(null);

  const capturePhoto = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      setCapturedImage(imageSrc);
    }
  }, []);

  const retakePhoto = () => setCapturedImage(null);

  const handleFinish = async () => {
    if (!capturedImage) {
      toast.info("Please capture a photo first.");
      return;
    }
    if (!userId) {
      toast.error("User ID not found.");
      return;
    }

    setLoading(true);
    try {
      const imageFile = base64ToFile(capturedImage, "admin-photo.jpg");
      await authService.uploadPhoto(imageFile, userId);
      toast.success("Photo captured successfully!");
      onUploadSuccess?.(capturedImage);
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to upload photo. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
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
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Box>
            <Typography variant="h6" fontWeight={600}>
              Admin Photo Capture
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Take a clear photo for registration
            </Typography>
          </Box>
          <Button onClick={onClose} sx={{ minWidth: "auto", p: 1 }}>
            <CloseIcon />
          </Button>
        </Box>

        {/* Camera / Preview */}
        <Box display="flex" flexDirection="column" alignItems="center" gap={3}>
          {!capturedImage ? (
            <>
              <Box
                sx={{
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
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </Box>
              <CustomButton
                variant="primary"
                size="large"
                startIcon={<PhotoCamera />}
                onClick={capturePhoto}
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
                  alt="Captured admin photo"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </Box>
              <Stack direction="row" spacing={2}>
                <CustomButton variant="outlined" onClick={retakePhoto}>
                  Retake Photo
                </CustomButton>
                <CustomButton
                  variant="primary"
                  onClick={handleFinish}
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Finish"}
                </CustomButton>
              </Stack>
            </>
          )}
        </Box>
      </Box>
    </Modal>
  );
};
