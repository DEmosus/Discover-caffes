"use client";
import { useStore } from "@/store/useStore";
import { useState } from "react";

const useTrackLocation = () => {
  const [locationErrorMsg, setLocationErrorMsg] = useState("");
  const [isFindingLocation, setIsFindingLocation] = useState(false);
  const setLatLong = useStore((s) => s.setLatLong);

  const handleTrackLocation = () => {
    setIsFindingLocation(true);
    if (!navigator.geolocation) {
      setLocationErrorMsg("Geolocation is not supported by your browser");
      setIsFindingLocation(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLatLong(`${coords.latitude},${coords.longitude}`);
        setLocationErrorMsg("");
        setIsFindingLocation(false);
      },
      () => {
        setLocationErrorMsg("Unable to retrieve your location");
        setIsFindingLocation(false);
      },
    );
  };

  return { handleTrackLocation, locationErrorMsg, isFindingLocation };
};

export default useTrackLocation;
