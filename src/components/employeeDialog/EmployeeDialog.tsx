"use client";

import React, { useState } from "react";
import MapPicker from "@/components/mapPicker/MapPicker";
import useUserLocation from "@/hooks/common/useUserLocation";

export default function EmployeeDialog() {
  const userLocation = useUserLocation();
  const [newEmployee, setNewEmployee] = useState({
    latitude: 0,
    longitude: 0,
  });

  return (
    <div>
      {userLocation && (
        <MapPicker
          initialPosition={userLocation}
          onSelectPosition={(lat, lng) =>
            setNewEmployee((prev) => ({
              ...prev,
              latitude: lat,
              longitude: lng,
            }))
          }
          height={300}
        />
      )}
      <p>
        Selected Coordinates: {newEmployee.latitude?.toFixed(6)},{" "}
        {newEmployee.longitude?.toFixed(6)}
      </p>
    </div>
  );
}
