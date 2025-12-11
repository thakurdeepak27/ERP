"use client";

import { Box, Typography, TextField, Button } from "@mui/material";
import { useState, useCallback } from "react";
import { DashboardLayout } from "@/components";
import MapPicker from "@/components/mapPicker/MapPicker";
import { authService } from "@/services/auth";
import { useRouter } from "next/navigation";
import { validateGeofenceRadius } from "@/utils";

export default function AttendanceSettingsPage() {
  const navigate = useRouter();
  const [radius, setRadius] = useState("");
  const [errors, setErrors] = useState({ geofenceRadius: "" });
  const [geofencePoint, setGeofencePoint] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePointChange = useCallback(
    (points: { lat: number; lng: number }[]) => {
      if (points && points.length > 0) {
        setGeofencePoint(points[0]);
      }
    },
    []
  );

  const handleRadiusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setRadius(value);

    const error = validateGeofenceRadius("geofenceRadius", value);

    setErrors((prev) => ({
      ...prev,
      geofenceRadius: error || "",
    }));
  };

  const handleValidationTypeUpdate = async () => {
    if (!geofencePoint) {
      alert("Please select a location on the map.");
      return;
    }
    const numericRadius = Number(radius);
    if (isNaN(numericRadius) || numericRadius < 1) {
      alert("Radius must be at least 1 meter.");
      return;
    }
    if (errors.geofenceRadius || !radius) {
      alert(errors.geofenceRadius || "Invalid radius value");
      return;
    }

    setLoading(true);
    try {
      const response = await authService.updateValidationType({
        validationType: "geofence",
        radius: numericRadius,
        center: geofencePoint,
      });

      alert("Geofence updated successfully!");
      navigate.push("/dashboard");
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Failed to update validation type");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <DashboardLayout />

      <Box sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
          Attendance Settings
        </Typography>

        {/* Radius input */}
        <Box sx={{ mb: 2, mt: 1 }}>
          {/* <TextField
            label="Geofence Radius (meters)"
            type="number"
            value={radius}
            onChange={(e) => setRadius(e.target.value)}
            helperText="Set radius in meters for geofence"
            fullWidth
          /> */}
          <TextField
            label="Geofence Radius (meters)"
            type="number"
            value={radius}
            onChange={handleRadiusChange}
            error={Boolean(errors.geofenceRadius)}
            helperText={
              errors.geofenceRadius || "Set radius in meters for geofence"
            }
            fullWidth
          />
        </Box>

        {/* Update Validation Type Button */}
        <Box sx={{ mb: 2 }}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleValidationTypeUpdate}
            disabled={loading}
          >
            {loading ? "Updating..." : "Save Geofence Settings"}
          </Button>
        </Box>

        {/* Map */}
        <Box sx={{ width: "100%", height: "80vh", mt: 3 }}>
          <MapPicker
            radius={Number(radius)}
            onPointsChange={setGeofencePoint}
          />
        </Box>
      </Box>
    </>
  );
}
