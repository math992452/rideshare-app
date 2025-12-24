export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 100) / 100;
}

export function calculateFare(
  distanceKm: number,
  baseFare: number = 2.0,
  costPerKm: number = 1.5
): number {
  const fare = baseFare + distanceKm * costPerKm;
  return Math.round(fare * 100) / 100;
}

export function estimateDuration(distanceKm: number, avgSpeed: number = 30): number {
  return Math.max(Math.round((distanceKm / avgSpeed) * 60), 5);
}
