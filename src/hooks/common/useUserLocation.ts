import { useState, useEffect, useRef } from "react";

export default function useUserLocation(
  defaultLocation: [number, number] = [28.6139, 77.209]
) {
  const [location, setLocation] = useState<[number, number] | null>(null);
  const locationRef = useRef<[number, number] | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && navigator.geolocation) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          const coords: [number, number] = [
            position.coords.latitude,
            position.coords.longitude,
          ];
          locationRef.current = coords;
          setLocation(coords);
        },
        (error) => {
          console.error("Geolocation error:", error);
          locationRef.current = defaultLocation;
          setLocation(defaultLocation);
        },
        {
          enableHighAccuracy: true,
          maximumAge: 0,
          timeout: 5000,
        }
      );

      return () => navigator.geolocation.clearWatch(watchId);
    } else {
      locationRef.current = defaultLocation;
      setLocation(defaultLocation);
    }
  }, [defaultLocation]);

  return location;
}
