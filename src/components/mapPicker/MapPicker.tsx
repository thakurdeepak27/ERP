"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  GoogleMap,
  Marker,
  Circle,
  useJsApiLoader,
} from "@react-google-maps/api";
import useUserLocation from "@/hooks/common/useUserLocation";

interface MapPickerProps {
  zoom?: number;
  radius?: number;
  onPointsChange?: (points: { lat: number; lng: number }[]) => void;
}

const containerStyle = {
  width: "100%",
  height: "100%",
};

const MapPicker: React.FC<MapPickerProps> = ({
  zoom = 15,
  radius = 0,
  onPointsChange,
}) => {
  const userLocation = useUserLocation();
  const [center, setCenter] = useState<{ lat: number; lng: number } | null>(
    null
  );

  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey,
    id: "google-map-script",
  });

  // Set initial center ONCE
  useEffect(() => {
    if (userLocation && !center) {
      const c = { lat: userLocation[0], lng: userLocation[1] };
      setCenter(c);
      onPointsChange?.(c);
    }
  }, [userLocation, center, onPointsChange]);

  const handleMapClick = useCallback(
    (e: google.maps.MapMouseEvent) => {
      if (!e.latLng) return;
      const newPoint = { lat: e.latLng.lat(), lng: e.latLng.lng() };
      setCenter(newPoint);
      onPointsChange?.([newPoint]);
    },
    [onPointsChange]
  );

  const handleMarkerDrag = (e: google.maps.MapMouseEvent) => {
    if (!e.latLng) return;

    const newPoint = { lat: e.latLng.lat(), lng: e.latLng.lng() };
    setCenter(newPoint);
    onPointsChange?.([newPoint]);
  };

  if (!isLoaded) return <div>Loading map...</div>;
  if (!center) return <div>Fetching location...</div>;

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={zoom}
      onClick={handleMapClick}
    >
      <Marker position={center} draggable onDragEnd={handleMarkerDrag} />

      {radius > 0 && (
        <Circle
          center={center}
          radius={radius}
          options={{
            fillColor: "rgba(255, 0, 0, 0.2)",
            strokeColor: "red",
            strokeWeight: 2,
          }}
        />
      )}
    </GoogleMap>
  );
};

export default MapPicker;
