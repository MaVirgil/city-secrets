const METERS_PER_DEGREE_LAT = 111320;

function degreesToRadians(degrees) {
  return degrees * Math.PI / 180;
}

export function randomizeLocation(lat, lng, maxMeters = 20) {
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
