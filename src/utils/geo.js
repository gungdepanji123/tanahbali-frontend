// Small geometry helpers. Coordinates are [lat, lng].

const R = 6371000; // earth radius in metres

export function distanceMeters([lat1, lng1], [lat2, lng2]) {
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export function pointInPolygon([lat, lng], polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [yi, xi] = polygon[i];
    const [yj, xj] = polygon[j];
    const intersect =
      yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function shapeContains(shape, point) {
  if (shape.type === 'circle') return distanceMeters(shape.center, point) <= shape.radius;
  return pointInPolygon(point, shape.coords);
}

export function shapeCenter(shape) {
  if (shape.type === 'circle') return shape.center;
  const n = shape.coords.length;
  const sum = shape.coords.reduce((acc, [a, b]) => [acc[0] + a, acc[1] + b], [0, 0]);
  return [sum[0] / n, sum[1] / n];
}

// Approximate area in hectares (equirectangular projection; fine at Bali's scale)
export function areaHectares(shape) {
  if (shape.type === 'circle') return (Math.PI * shape.radius ** 2) / 10000;
  const lat0 = (shapeCenter(shape)[0] * Math.PI) / 180;
  const pts = shape.coords.map(([la, ln]) => [
    ((ln * Math.PI) / 180) * R * Math.cos(lat0),
    ((la * Math.PI) / 180) * R,
  ]);
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    s += x1 * y2 - x2 * y1;
  }
  return Math.abs(s / 2) / 10000;
}

export const formatCoord = ([lat, lng]) => `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
