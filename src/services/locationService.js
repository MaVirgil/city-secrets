import * as Location from 'expo-location';
import { GPS_ACCURACY_BUFFER_METERS } from '../constants.js';
const ONE_MINUTE_MS = 60 * 1000;

async function getCurrentLocation() {
  const { granted } = await Location.requestForegroundPermissionsAsync();
  if (!granted) {
    throw new Error('Location permission denied');
  }

  const lastKnownPosition = await Location.getLastKnownPositionAsync({
    maxAge: ONE_MINUTE_MS,
    requiredAccuracy: GPS_ACCURACY_BUFFER_METERS,
  });

  if (lastKnownPosition) {
    return { 
      lat: lastKnownPosition.coords.latitude, 
      lng: lastKnownPosition.coords.longitude 
    };
  }

  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

  return { 
    lat: position.coords.latitude, 
    lng: position.coords.longitude 
  };
}

export default { getCurrentLocation };