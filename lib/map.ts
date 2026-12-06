/*
 * Position on public/assets/world-map.svg (1000 x 389, equirectangular), as a
 * percentage of the map's width and height. Fitted to the map's coastlines
 * and checked against London, Raleigh, Mumbai, Sydney and Melbourne.
 */
export function mapPosition({ lat, lng }: { lat: number; lng: number }) {
  return {
    x: +(47.23 + 0.279 * lng).toFixed(2),
    y: +(23.2 + 0.716 * (51.5 - lat)).toFixed(2),
  };
}
