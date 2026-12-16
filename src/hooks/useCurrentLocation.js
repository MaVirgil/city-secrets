import { useEffect, useState } from "react";
import locationService from "../services/locationService.js";

export default function useCurrentLocation() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLocation(await locationService.getCurrentLocation());
      } catch (error) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    }

    load();
  },[]);

  return { location, error, isLoading };
}