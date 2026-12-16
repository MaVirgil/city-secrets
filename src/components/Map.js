import * as theme from '../theme.js';
import MapView, { Circle } from "react-native-maps";
import { SEARCH_CIRCLE_RADIUS_METERS } from "../constants.js";

const MAP_STYLE = [
  { featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', elementType: 'labels', stylers: [{ visibility: 'off' }] },
];

export default function Map({ curiosity, style }) {
  return (
    <MapView
      style={style}
      initialRegion={{
        latitude: curiosity.lat,
        longitude: curiosity.lng,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      }}
      customMapStyle={MAP_STYLE}
      showsUserLocation={true}
      showsScale={true}
      showsCompass={false}
      userInterfaceStyle='light'
      mapPadding={{ bottom: theme.radius.lg, top: 40 + theme.spacing.xlarge }}
    >
      <Circle
        center={{
          latitude: curiosity.lat,
          longitude: curiosity.lng,
        }}
        radius={SEARCH_CIRCLE_RADIUS_METERS}
        strokeColor={theme.colors.primary}
        strokeWidth={2}
        fillColor={theme.colors.mapCircleFill}
      />
    </MapView>
  );
}