const METERS_PER_DEGREE_LAT = 111320;
const EARTH_RADIUS_METERS = 6371000;

function degreesToRadians(degrees) {
  return degrees * Math.PI / 180;
}

export function randomizeLocation(lat, lng, maxMeters) {
  const angle = Math.random() * 2 * Math.PI;

  const distance = maxMeters * Math.sqrt(Math.random());

  const metersEast = distance * Math.cos(angle);
  const metersNorth = distance * Math.sin(angle);

  const metersPerDegreeLng = METERS_PER_DEGREE_LAT * Math.cos(degreesToRadians(lat));

  return {
    lat: lat + metersNorth / METERS_PER_DEGREE_LAT,
    lng: lng + metersEast / metersPerDegreeLng,
  };
}

export function distanceInMeters(from, to) {
  const dLat = degreesToRadians(to.lat - from.lat);
  const dLng = degreesToRadians(to.lng - from.lng);
  const fromLat = degreesToRadians(from.lat);
  const toLat = degreesToRadians(to.lat);

  const a = Math.sin(dLat / 2) ** 2
    + Math.cos(fromLat) * Math.cos(toLat) * Math.sin(dLng / 2) ** 2;

  return 2 * EARTH_RADIUS_METERS * Math.asin(Math.sqrt(a));
}
