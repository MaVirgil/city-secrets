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
        await setNearbyCuriosities(curiosityService.getNearbyCuriosities(location));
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