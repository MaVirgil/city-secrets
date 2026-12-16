import { useCallback, useState } from "react";
import curiosityService from "../services/curiosityService.js";
import { useFocusEffect } from "@react-navigation/native";

export default function useNearbyCuriosities(location) {
  const [nearbyCuriosities, setNearbyCuriosities] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useFocusEffect(useCallback(() => {
    if (!location) {
      return;
    }

    async function load() {
      setError(null);
      try {
        const curiosities = await curiosityService.getNearbyCuriosities(location);
        setNearbyCuriosities(curiosities);
      } catch (error) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    }

    load();
  }, [location]))

  return { nearbyCuriosities, error, isLoading };
}